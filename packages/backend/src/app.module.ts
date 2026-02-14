import { Module } from '@nestjs/common';
import { AcmeCorpModule } from '@app/clients';
import { IngestionModule, TransactionsModule, MerchantsModule} from '@app/controllers';

@Module({
  imports: [
    // Simulates Acme Corp legacy API. Would not exist in production.
    AcmeCorpModule,
    IngestionModule,
    TransactionsModule,
    MerchantsModule,
  ],
})
export class AppModule {}