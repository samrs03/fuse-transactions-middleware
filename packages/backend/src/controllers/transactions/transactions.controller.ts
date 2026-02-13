import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { TransactionsRepository } from '@app/repositories';
import { TransactionResponseDto } from '@app/dtos';

@ApiTags('transactions')
@Controller('transactions')
export class TransactionsController {
  constructor(private readonly transactionsRepository: TransactionsRepository) {}

  @Get()
  @ApiOperation({ summary: 'Returns processed transactions with merchant and category info' })
  @ApiQuery({ name: 'category', required: false, example: 'eCommerce' })
  @ApiResponse({ status: 200, type: [TransactionResponseDto] })
  async findAll(@Query('category') category?: string): Promise<TransactionResponseDto[]> {
    const transactions = await this.transactionsRepository.findAll(category);

    return transactions.map((txn) => ({
      txnId: txn.txnId,
      rawDescription: txn.rawDescription,
      amount: txn.amount.toString(),
      date: txn.date ? txn.date.toISOString().split('T')[0] : null,
      currency: txn.currency,
      merchantName: txn.merchant?.name ?? null,
      category: txn.merchant?.category ?? null,
    }));
  }
}