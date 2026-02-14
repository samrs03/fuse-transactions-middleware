# Fuse Transactions Middleware

Middleware integration for Acme Corp legacy transaction data. Ingests raw XML transactions from a legacy system, normalizes and categorizes the data, and serves it through a modern API to a React frontend.

## Prerequisites

- Docker and Docker Compose
- Node.js 22+ (for local development)
- pnpm (for local development)

## Running the Project Locally

### Option A: Docker (recommended)
```bash
docker compose up --build
```

This starts three services:

| Service    | URL                          |
|------------|------------------------------|
| Frontend   | http://localhost:8080         |
| Backend    | http://localhost:3000         |
| Swagger    | http://localhost:3000/api/docs|

To stop and remove all data:
```bash
docker compose down -v
```

### Option B: Local Development

#### 1. Start PostgreSQL
```bash
docker compose up postgres -d
```

#### 2. Install dependencies
```bash
pnpm install
```

#### 3. Run migrations and seed
```bash
cd packages/backend
pnpm exec prisma migrate dev
pnpm db:seed
cd ../..
```

#### 4. Start backend and frontend
```bash
pnpm dev
```

Backend runs on `http://localhost:3000`, frontend on `http://localhost:5173`.

## API Endpoints

| Method | Endpoint                          | Description                                      |
|--------|-----------------------------------|--------------------------------------------------|
| GET    | /acme-corp/legacy/transactions    | Simulates legacy API returning raw XML            |
| POST   | /ingest                           | Fetches, normalizes, and saves transactions to DB |
| GET    | /transactions?category=           | Returns transactions with optional category filter|
| GET    | /transactions/convert?currency=   | Returns transactions converted to target currency |
| POST   | /merchants                        | Creates merchant and re-categorizes transactions  |

## Seeding Merchants

After ingesting transactions, add merchants to categorize them:
```bash
curl -X POST http://localhost:3000/merchants \
  -H "Content-Type: application/json" \
  -d '{"name": "Amazon", "category": "eCommerce", "pattern": "amzn|amazon|amz"}'
```
```bash
curl -X POST http://localhost:3000/merchants \
  -H "Content-Type: application/json" \
  -d '{"name": "Starbucks", "category": "Transport & Food", "pattern": "starbucks|sbx"}'
```
```bash
curl -X POST http://localhost:3000/merchants \
  -H "Content-Type: application/json" \
  -d '{"name": "Uber", "category": "Transport & Food", "pattern": "uber"}'
```
```bash
curl -X POST http://localhost:3000/merchants \
  -H "Content-Type: application/json" \
  -d '{"name": "eBay", "category": "eCommerce", "pattern": "ebay"}'
```
```bash
curl -X POST http://localhost:3000/merchants \
  -H "Content-Type: application/json" \
  -d '{"name": "Netflix", "category": "Entertainment", "pattern": "netflix"}'
```

## Database Schema

The schema separates **merchants** and **transactions** into two normalized tables linked by a foreign key.

**Why two tables instead of one?** A flat table would repeat merchant name and category on every transaction. Normalizing into separate entities means a merchant's name or category is updated in one place and reflected across all its transactions. It also enables re-categorization: when a new merchant is added, all existing unmatched transactions are scanned and linked automatically.

**merchants** stores the clean merchant identity: a unique `name`, a `category` for classification, and a `pattern` (regex string) used to match raw transaction descriptions. Storing the pattern in the database rather than in code means new matching rules can be added via the API without redeploying.

**transactions** stores both raw and processed data. `raw_description` and `raw_date` preserve the original dirty values from the legacy system for auditing and reprocessing. `amount` uses `Decimal(10,2)` instead of float to avoid precision loss with financial data. `date` is nullable because some legacy dates are unparseable (e.g. "pending"). `merchant_id` is a nullable foreign key: null means the transaction hasn't been matched to a merchant yet, making it easy to query what remains uncategorized (`WHERE merchant_id IS NULL`).

Indexes on `merchant_id` and `date` optimize the two most common query patterns: filtering by merchant/category and filtering by date range.

## Error Handling: Legacy API Bad Data

The middleware is designed to never lose data, even when the legacy API returns bad or unexpected input. The strategy is: **ingest everything, clean what you can, flag what you can't**.

**XML parsing failure:** If the XML is malformed or empty, `NormalizerService.normalize()` returns an empty array and the ingestion completes with `totalReceived: 0`. No partial data is saved.

**Unparseable amounts:** `cleanAmount()` strips currency symbols and non-numeric characters. If the result is still not a valid number (e.g. "N/A", "pending"), the original string is preserved as-is. The transaction is still saved to the database so no data is lost. A warning is logged with the transaction ID and the problematic value.

**Unparseable dates:** `cleanDate()` attempts multiple date formats (`yyyy/MM/dd`, `MMM dd, yyyy`, `MM-dd-yyyy`, etc). If none match, `date` is stored as `null` while `raw_date` preserves the original string. This allows future reprocessing if new formats are added. A warning is logged.

**Unmatched merchants:** Transactions that don't match any merchant pattern are saved with `merchant_id: null`. When a new merchant is added via `POST /merchants`, a re-categorization process automatically scans all unmatched transactions and links those whose `raw_description` matches the new pattern.

**Duplicate transactions:** `createMany` uses `skipDuplicates` based on the unique `txn_id` constraint. Running the ingestion multiple times is idempotent — duplicates are silently skipped and the count is reported in the response.

**In a production environment**, we would extend this with: structured logging (e.g. Winston or Pino with JSON output), a dead-letter queue for transactions that fail validation, alerting thresholds on error rates, and retry logic with exponential backoff for transient legacy API failures.

## Architecture Decisions

- **Nx was considered** for monorepo management but discarded to avoid unnecessary boilerplate for the scope of this project. pnpm workspaces provide sufficient workspace management.
- **OpenAPI as single source of truth** for frontend types. Types are generated from backend DTOs, ensuring zero drift between API contract and frontend consumption.
- **Regex-based merchant matching** balances simplicity with real-world pattern variability in transaction descriptors. Patterns are stored in the database and can be updated without code changes.
- **Currency conversion** uses the Frankfurter API (European Central Bank data) with per-request rate caching. No persistence — conversion is for visualization only.

## Tech Stack

**Backend:** NestJS, TypeScript, Prisma 5, PostgreSQL, axios, fast-xml-parser, date-fns, lodash, class-validator, @nestjs/swagger

**Frontend:** React, Vite 8, TanStack Query, openapi-typescript

**Infrastructure:** Docker, pnpm workspaces, nginx

