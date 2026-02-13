import { PreparedTransaction } from "@app/services";

export interface SaveResult {
    saved: number;  
    total: number;
}

export interface ITransactionsRepository {
  findAll(category?: string): Promise<any[]>;
  saveMany(transactions: PreparedTransaction[]): Promise<SaveResult>;
}