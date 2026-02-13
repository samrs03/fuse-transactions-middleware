import { Module } from '@nestjs/common';
import { LegacyDataModule, TransactionProcessorModule } from '@app/services';
import { MerchantsRepositoryModule, TransactionsRepositoryModule } from '@app/repositories';
import { IngestionController } from './ingestion.controller';

@Module({
  imports: [LegacyDataModule, TransactionProcessorModule, MerchantsRepositoryModule, TransactionsRepositoryModule],
  controllers: [IngestionController],
})
export class IngestionModule { }