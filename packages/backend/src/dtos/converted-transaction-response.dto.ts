import { ApiProperty } from '@nestjs/swagger';

export class ConvertedTransactionResponseDto {
  @ApiProperty({ example: 'tx_001' })
  txnId: string;

  @ApiProperty({ example: 'AMZN Mktp US*123' })
  rawDescription: string;

  @ApiProperty({ example: '120.50' })
  originalAmount: string;

  @ApiProperty({ example: 'USD' })
  originalCurrency: string;

  @ApiProperty({ example: '110.86' })
  convertedAmount: string;

  @ApiProperty({ example: 'EUR' })
  convertedCurrency: string;

  @ApiProperty({ example: '2023-10-01', type: String, nullable: true })
  date: string | null;

  @ApiProperty({ example: 'Amazon', type: String, nullable: true })
  merchantName: string | null;

  @ApiProperty({ example: 'eCommerce', type: String, nullable: true })
  category: string | null;
}