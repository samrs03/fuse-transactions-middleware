# Stage 1: Build
FROM node:22-alpine AS builder

RUN corepack enable && corepack prepare pnpm@latest --activate

WORKDIR /app

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY packages/backend/package.json ./packages/backend/
RUN pnpm install --frozen-lockfile --filter @fuse/backend

WORKDIR /app/packages/backend

COPY packages/backend/prisma ./prisma
RUN pnpm exec prisma generate

COPY packages/backend/ .
RUN pnpm build

# Stage 2: Production
FROM node:22-alpine AS production

RUN apk add --no-cache openssl
RUN corepack enable && corepack prepare pnpm@latest --activate

WORKDIR /app

COPY --from=builder /app/package.json /app/pnpm-lock.yaml /app/pnpm-workspace.yaml ./
COPY --from=builder /app/packages/backend/package.json ./packages/backend/

RUN pnpm install --frozen-lockfile --filter @fuse/backend

WORKDIR /app/packages/backend

COPY --from=builder /app/packages/backend/dist ./dist
COPY --from=builder /app/packages/backend/prisma ./prisma
COPY --from=builder /app/packages/backend/src/clients ./src/clients

RUN pnpm exec prisma generate

EXPOSE 3000

CMD ["sh", "-c", "pnpm exec prisma migrate deploy && node dist/main"]