import { Module } from '@nestjs/common';
import { PrismaModule } from '@app/repositories'
import { MerchantsRepository } from './merchants-repository.service';

@Module({
  imports: [PrismaModule],
  providers: [MerchantsRepository],
  exports: [MerchantsRepository],
})
export class MerchantsRepositoryModule {}