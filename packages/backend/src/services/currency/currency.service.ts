import { Injectable, Logger } from '@nestjs/common';
import { HttpClientService } from '@app/http';
import { ExchangeRateResponse } from './currency.interface';

@Injectable()
export class CurrencyService {
  private readonly logger = new Logger(CurrencyService.name);
  private readonly apiUrl = 'https://api.frankfurter.dev/v1/latest';

  constructor(private readonly httpClient: HttpClientService) {}

  async getRate(from: string, to: string): Promise<number | null> {
    try {
      const data = await this.httpClient.get<ExchangeRateResponse>(
        `${this.apiUrl}?base=${from}&symbols=${to}`,
      );
      return data.rates[to] ?? null;
    } catch (error) {
      this.logger.error(`Failed to fetch exchange rate ${from} → ${to}`, error);
      return null;
    }
  }

  convertAmount(amount: string, rate: number): string {
    const converted = parseFloat(amount) * rate;
    return converted.toFixed(2);
  }
}