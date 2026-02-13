import { Module } from '@nestjs/common';
import { TransactionsController } from './transactions.controller';
import { TransactionsRepositoryModule } from '@app/repositories';

@Module({
  imports: [TransactionsRepositoryModule],
  controllers: [TransactionsController],
})
export class TransactionsModule {}