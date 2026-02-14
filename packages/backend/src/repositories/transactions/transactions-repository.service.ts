import { Injectable, Logger } from '@nestjs/common';
import { isEmpty } from 'lodash';
import { PrismaService } from '@app/repositories';
import { PreparedTransaction } from '@app/services';
import { ITransactionsRepository, SaveResult } from './transactions-repository.interface';

@Injectable()
export class TransactionsRepository implements ITransactionsRepository {
  private readonly logger = new Logger(TransactionsRepository.name);

  constructor(private readonly prisma: PrismaService) { }

async findAll(category?: string) {
  return this.prisma.transaction.findMany({
    where: isEmpty(category)
      ? undefined
      : {
          merchant: {
            category: {
              contains: category,
              mode: 'insensitive',
            },
          },
        },
    include: { merchant: true },
    orderBy: { date: 'desc' },
  });
}

  async saveMany(transactions: PreparedTransaction[]): Promise<SaveResult> {
    try {
      const result = await this.prisma.transaction.createMany({
        data: transactions.map((txn) => ({
          txnId: txn.txnId,
          rawDescription: txn.rawDescription,
          amount: txn.amount,
          currency: txn.currency,
          date: txn.date,
          rawDate: txn.rawDate,
          merchantId: txn.merchantId,
        })),
        skipDuplicates: true,
      });

      this.logger.log(`Saved ${result.count} transactions, skipped ${transactions.length - result.count} duplicates`);
      return { saved: result.count, total: transactions.length };
    } catch (error) {
      this.logger.error('Failed to save transactions', error);
      return { saved: 0, total: transactions.length };
    }
  }
}