import { Injectable } from '@nestjs/common';
import { Merchant } from '@prisma/client';
import { PrismaService } from '@app/repositories';
import { CreateMerchantDto } from '@app/dtos';
import { IMerchantsRepository } from './merchants-repository.interface';

@Injectable()
export class MerchantsRepository implements IMerchantsRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<Merchant[]> {
    return this.prisma.merchant.findMany();
  }

  async create(data: CreateMerchantDto): Promise<Merchant> {
    return this.prisma.merchant.create({ data });
  }

async updateUnmatchedTransactions(merchantId: number, pattern: string): Promise<number> {
  const result = await this.prisma.$executeRaw`
    UPDATE transactions
    SET merchant_id = ${merchantId}, updated_at = NOW()
    WHERE merchant_id IS NULL
    AND raw_description ~* ${pattern}
  `;
  return result;
}
}