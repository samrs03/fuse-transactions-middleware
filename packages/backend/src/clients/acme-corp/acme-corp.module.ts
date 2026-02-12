import { Module } from '@nestjs/common';
import { AcmeCorpController } from './acme-corp.controller';

@Module({
  controllers: [AcmeCorpController],
})
export class AcmeCorpModule {}