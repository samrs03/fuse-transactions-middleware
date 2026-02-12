import { Module } from '@nestjs/common';
import { AcmeCorpModule } from './clients/acme-corp/acme-corp.module';

@Module({
  imports: [
     // Simulates Acme Corp legacy API. Would not exist in production.
    AcmeCorpModule,
  ],
})
export class AppModule {}
