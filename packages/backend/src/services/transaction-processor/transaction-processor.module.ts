import { Module } from '@nestjs/common';
import { TransactionProcessorService } from './transaction-processor.service';

@Module({
  providers: [TransactionProcessorService],
  exports: [TransactionProcessorService],
})
export class TransactionProcessorModule {}