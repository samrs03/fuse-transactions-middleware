import { Module } from '@nestjs/common';
import { TransactionsController } from './transactions.controller';
import { TransactionsRepositoryModule } from '@app/repositories';
import { CurrencyModule } from '@app/services';

@Module({
  imports: [TransactionsRepositoryModule, CurrencyModule],
  controllers: [TransactionsController],
})
export class TransactionsModule {}