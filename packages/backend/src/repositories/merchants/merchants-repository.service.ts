import { Injectable } from '@nestjs/common';
import { Merchant } from '@prisma/client';
import { PrismaService } from '@app/repositories';

@Injectable()
export class MerchantsRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<Merchant[]> {
    return this.prisma.merchant.findMany();
  }
}