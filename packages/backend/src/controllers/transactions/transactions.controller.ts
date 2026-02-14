import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { TransactionsRepository } from '@app/repositories';
import { ConvertedTransactionResponseDto, TransactionResponseDto } from '@app/dtos';
import { CurrencyService } from '@app/services';

@ApiTags('transactions')
@Controller('transactions')
export class TransactionsController {
  constructor(private readonly transactionsRepository: TransactionsRepository, private readonly currencyService: CurrencyService,) { }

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

  @Get('convert')
  @ApiOperation({ summary: 'Returns transactions with amounts converted to target currency' })
  @ApiQuery({ name: 'currency', required: true, example: 'EUR' })
  @ApiResponse({ status: 200, type: [ConvertedTransactionResponseDto] })
  async convert(@Query('currency') targetCurrency: string): Promise<ConvertedTransactionResponseDto[]> {
    const transactions = await this.transactionsRepository.findAll();
    const ratesCache: Record<string, number> = {};

    const results: ConvertedTransactionResponseDto[] = [];

    for (const txn of transactions) {
      const from = txn.currency;
      const originalAmount = txn.amount.toString();

      if (from === targetCurrency) {
        results.push({
          txnId: txn.txnId,
          rawDescription: txn.rawDescription,
          originalAmount,
          originalCurrency: from,
          convertedAmount: originalAmount,
          convertedCurrency: from,
          date: txn.date ? txn.date.toISOString().split('T')[0] : null,
          merchantName: txn.merchant?.name ?? null,
          category: txn.merchant?.category ?? null,
        });
        continue;
      }

      const cacheKey = `${from}_${targetCurrency}`;

      if (!ratesCache[cacheKey]) {
        const rate = await this.currencyService.getRate(from, targetCurrency);
        if (rate) ratesCache[cacheKey] = rate;
      }

      const rate = ratesCache[cacheKey];

      results.push({
        txnId: txn.txnId,
        rawDescription: txn.rawDescription,
        originalAmount,
        originalCurrency: from,
        convertedAmount: rate
          ? this.currencyService.convertAmount(originalAmount, rate)
          : originalAmount,
        convertedCurrency: rate ? targetCurrency : from,
        date: txn.date ? txn.date.toISOString().split('T')[0] : null,
        merchantName: txn.merchant?.name ?? null,
        category: txn.merchant?.category ?? null,
      });
    }
    return results;
  }
}