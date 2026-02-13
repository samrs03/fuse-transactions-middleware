export interface RawTransaction {
  txnId: string;
  description: string;
  amount: string;
  currency: string;
  date: string;
}

export interface Merchant {
  id: number;
  pattern: string;
  name: string;
}

export interface PreparedTransaction {
  txnId: string;
  rawDescription: string;
  amount: string;
  currency: string;
  date: Date | null;
  rawDate: string;
  merchantId: number | null;
}

export interface ITransactionProcessorService {
  normalize(data: string): RawTransaction[];
  prepareForStorage(transactions: RawTransaction[], merchants: Merchant[]): PreparedTransaction[];
}