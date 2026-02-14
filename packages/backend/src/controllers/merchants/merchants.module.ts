import { Module } from '@nestjs/common';
import { MerchantsRepositoryModule } from '@app/repositories';
import { MerchantsController } from './merchants.controller';

@Module({
  imports: [MerchantsRepositoryModule],
  controllers: [MerchantsController],
})
export class MerchantsModule {}