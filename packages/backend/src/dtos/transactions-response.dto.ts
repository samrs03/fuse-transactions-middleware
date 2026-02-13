import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class TransactionResponseDto {
  @ApiProperty({ example: 'tx_001' })
  txnId: string;

  @ApiProperty({ example: 'AMZN Mktp US*123' })
  rawDescription: string;

  @ApiProperty({ example: '120.50' })
  amount: string;

  @ApiProperty({ example: 'USD' })
  currency: string;

  @ApiPropertyOptional({ example: '2023-10-01' })
  date: string | null;

  @ApiPropertyOptional({ example: 'Amazon' })
  merchantName: string | null;

  @ApiPropertyOptional({ example: 'eCommerce' })
  category: string | null;
}