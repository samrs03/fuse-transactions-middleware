import { Module } from '@nestjs/common';
import { CurrencyService } from './currency.service';
import { HttpClientModule } from '@app/http/http-client.module';

@Module({
  imports: [HttpClientModule],
  providers: [CurrencyService],
  exports: [CurrencyService],
})
export class CurrencyModule {}