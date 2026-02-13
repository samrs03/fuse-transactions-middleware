import { Injectable, Logger } from '@nestjs/common';
import { parse, isValid } from 'date-fns';
import { XMLParser } from 'fast-xml-parser';
import { ITransactionProcessorService, Merchant, PreparedTransaction, RawTransaction } from './transaction-processor.interface';


@Injectable()
export class TransactionProcessorService implements ITransactionProcessorService {
  private readonly xmlParser: XMLParser;
  private readonly logger = new Logger(TransactionProcessorService.name);
  private readonly dateFormats: string[] = [
    'yyyy/MM/dd',
    'yyyy-MM-dd',
    'MMM dd, yyyy',
    'MMM d, yyyy',
    'MM/dd/yyyy',
    'MM-dd-yyyy',
  ];

  constructor() {
    this.xmlParser = new XMLParser();
  }

  normalize(xml: string): RawTransaction[] {
    const parsed = this.xmlParser.parse(xml);
    const transactions = parsed?.transactions?.transaction;

    if (!transactions) {
      return [];
    }

    const transactionList = Array.isArray(transactions)
      ? transactions
      : [transactions];

    return transactionList.map((txn) => ({
      txnId: String(txn.txn_id),
      description: String(txn.description),
      amount: this.cleanAmount(String(txn.amount)),
      currency: String(txn.currency),
      date: String(txn.date),
    }));
  }

  prepareForStorage(transactions: RawTransaction[], merchants: Merchant[]): PreparedTransaction[] {
    return transactions.map((txn) => {
      const cleanedAmount = this.cleanAmount(txn.amount);
      const cleanedDate = this.cleanDate(txn.date);

      if (!cleanedAmount) {
        this.logger.warn(`Could not clean amount "${txn.amount}" for txn ${txn.txnId}`);
      }

      if (!cleanedDate) {
        this.logger.warn(`Could not parse date "${txn.date}" for txn ${txn.txnId}`);
      }

      return {
        txnId: txn.txnId,
        rawDescription: txn.description,
        amount: cleanedAmount ?? txn.amount,
        currency: txn.currency,
        date: cleanedDate ? new Date(cleanedDate) : null,
        rawDate: txn.date,
        merchantId: this.matchMerchant(txn.description, merchants),
      };
    });
  }

  private matchMerchant(description: string, merchants: Merchant[]): number | null {
    for (const merchant of merchants) {
      const regex = new RegExp(merchant.pattern, 'i');
      if (regex.test(description)) {
        return merchant.id;
      }
    }
    return null;
  }

  private cleanAmount(raw: string): string {
    const cleaned = raw
      .replace(/[^0-9.,]/g, '')
      .replace(/,/g, '');

    const normalizedAmountRegexExp = /^\d+(\.\d+)?$/
    const isInvalidNormalizedAmount = !normalizedAmountRegexExp.test(cleaned)

    if (!cleaned || isInvalidNormalizedAmount) {
      return raw;
    }

    const [whole, cents] = cleaned.split('.');
    return cents ? `${whole}.${cents}` : `${whole}.00`;
  }

  private cleanDate(raw: string): Date | null {
    for (const fmt of this.dateFormats) {
      const result = parse(raw.trim(), fmt, new Date());
      if (isValid(result)) {
        return result
      }
    }
    return null;
  }
}