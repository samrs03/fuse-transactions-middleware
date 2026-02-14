import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { writeFileSync } from 'fs';
import { join } from 'path';

async function generate() {
  const app = await NestFactory.create(AppModule, { logger: false });

  const config = new DocumentBuilder()
    .setTitle('Fuse Transactions Middleware')
    .setDescription('Middleware integration for Acme Corp legacy transaction data')
    .setVersion('1.0')
    .build();

  const document = SwaggerModule.createDocument(app, config);

  writeFileSync(
    join(process.cwd(), 'openapi-spec.json'),
    JSON.stringify(document, null, 2),
  );

  console.log('OpenAPI spec generated at openapi-spec.json');
  await app.close();
}

generate();