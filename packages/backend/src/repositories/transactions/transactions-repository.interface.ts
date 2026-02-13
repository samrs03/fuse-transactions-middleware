import { PreparedTransaction } from "@app/services";

export interface ITransactionsRepository {
    saveMany(transactions: PreparedTransaction[]): Promise<boolean>;
}

export interface SaveResult {
    saved: number;  
    total: number;
}