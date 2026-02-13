import { Module } from '@nestjs/common';
import { PrismaModule } from '@app/repositories';
import { TransactionsRepository } from './transactions-repository.service';

@Module({
  imports: [PrismaModule],
  providers: [TransactionsRepository],
  exports: [TransactionsRepository],
})
export class TransactionsRepositoryModule {}