import axios, { AxiosInstance } from 'axios';
import { Injectable } from '@nestjs/common';
import { IHttpClient, IHttpClientConfig, type IHttpClientOptions } from './http-client.interface';

@Injectable()
export class HttpClientService implements IHttpClient {
  private readonly client: AxiosInstance;
  private readonly timeout: number = 5000;

  constructor() {
    this.client = axios.create({
      timeout: this.timeout,
    });
  }

  async get<T>(url: string, config?: IHttpClientConfig): Promise<T> {
    const response = await this.client.get<T>(url, {
      headers: config?.headers,
      responseType: config?.responseType ?? 'json',
    });
    return response.data;
  }
}