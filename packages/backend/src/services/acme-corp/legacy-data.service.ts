import { Injectable } from '@nestjs/common';
import { HttpClientService } from '@app/http';

@Injectable()
export class LegacyDataService {
  private readonly legacyUrl: string;

  constructor(private readonly httpClient: HttpClientService) {
    this.legacyUrl = 'http://localhost:3000/acme-corp/legacy/transactions';
  }

  async getRawData(): Promise<string> {
    return this.httpClient.get<string>(this.legacyUrl, {
      headers: { 'Accept': 'application/xml' },
      responseType: 'text',
    });
  }
}