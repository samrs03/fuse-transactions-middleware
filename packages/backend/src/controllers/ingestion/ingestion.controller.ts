import { Controller, Post } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { IngestionResultDto } from '@app/dtos';
import { LegacyDataService, TransactionProcessorService } from '@app/services';
import { MerchantsRepository, TransactionsRepository } from '@app/repositories';

@ApiTags('ingestion')
@Controller('ingest')
export class IngestionController {
  constructor(
    private readonly legacyDataService: LegacyDataService,
    private readonly transactionProcessor: TransactionProcessorService,
    private readonly merchantsRepository: MerchantsRepository,
    private readonly transactionsRepository: TransactionsRepository
  ) { }

@Post()
  @ApiOperation({ summary: 'Fetches raw data from legacy API, normalizes, and saves to database' })
  @ApiResponse({ status: 201, type: IngestionResultDto })
  async ingest(): Promise<IngestionResultDto> {
    try {
      const rawXml = await this.legacyDataService.getRawData();
      const normalized = this.transactionProcessor.normalize(rawXml);
      const merchants = await this.merchantsRepository.findAll();
      const prepared = this.transactionProcessor.prepareForStorage(normalized, merchants);
      const saveResult = await this.transactionsRepository.saveMany(prepared);

      return {
        result: 'successful',
        totalReceived: normalized.length,
        totalSaved: saveResult.saved,
        totalSkipped: saveResult.total - saveResult.saved,
        totalMatched: prepared.filter((txn) => txn.merchantId !== null).length,
      };
    } catch {
      return {
        result: 'error',
        totalReceived: 0,
        totalSaved: 0,
        totalSkipped: 0,
        totalMatched: 0,
      };
    }
  }
}