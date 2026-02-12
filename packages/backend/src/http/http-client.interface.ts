export interface IHttpClientConfig {
  headers?: Record<string, string>;
  responseType?: 'json' | 'text' | 'arraybuffer';
}

export interface IHttpClientOptions {
  baseURL?: string;
  headers?: Record<string, string>;
  timeout?: number;
}

export interface IHttpClient {
  get<T>(url: string, config?: IHttpClientConfig): Promise<T>;
}