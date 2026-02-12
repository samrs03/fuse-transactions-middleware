import { readFileSync } from 'fs';
import { join } from 'path';
import { Controller, Get, Header, InternalServerErrorException } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiProduces, ApiResponse } from '@nestjs/swagger';

@ApiTags('legacy')
@Controller('acme-corp/legacy')
export class AcmeCorpController {
  private readonly xmlData: string;

  constructor() {
    try {
      this.xmlData = readFileSync(
        join(process.cwd(), 'src', 'clients', 'acme-corp', 'data', 'transactions.xml'),
        'utf-8',
      );
    } catch {
      this.xmlData = '';
    }
  }

  @Get('transactions')
  @Header('Content-Type', 'application/xml')
  @ApiOperation({
    summary: 'Simulates Acme Corp legacy API returning raw XML transactions',
    description: 'Returns raw XML transaction data as it would come from the client legacy system. In production, this endpoint would be replaced by the actual client API.',
  })
  @ApiProduces('application/xml')
  @ApiResponse({
    status: 200,
    description: 'Raw XML transaction data returned successfully',
    content: {
      'application/xml': {
        schema: {
          type: 'string',
          example: `<?xml version="1.0" encoding="UTF-8"?>
<transactions>
  <transaction>
    <txn_id>tx_001</txn_id>
    <description>AMZN Mktp US*123</description>
    <amount>120.50</amount>
    <currency>USD</currency>
    <date>2023/10/01</date>
  </transaction>
</transactions>`,
        },
      },
    },
  })
  @ApiResponse({ status: 500, description: 'Failed to read legacy data source' })
  getTransactions(): string {
    if (!this.xmlData) {
      throw new InternalServerErrorException('Legacy data source unavailable');
    }
    return this.xmlData;
  }
}