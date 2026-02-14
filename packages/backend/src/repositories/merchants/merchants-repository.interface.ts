import { Merchant } from '@prisma/client';
import { CreateMerchantDto } from '@app/dtos/create-merchant.dto';

export interface IMerchantsRepository {
  findAll(): Promise<Merchant[]>;
  create(data: CreateMerchantDto): Promise<Merchant>;
  updateUnmatchedTransactions(merchantId: number, pattern: string): Promise<number>;
}