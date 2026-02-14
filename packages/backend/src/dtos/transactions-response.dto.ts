import { ApiProperty } from '@nestjs/swagger';

export class TransactionResponseDto {
  @ApiProperty({ example: 'tx_001' })
  txnId: string;

  @ApiProperty({ example: 'AMZN Mktp US*123' })
  rawDescription: string;

  @ApiProperty({ example: '120.50' })
  amount: string;

  @ApiProperty({ example: 'USD' })
  currency: string;

  @ApiProperty({ example: '2023-10-01', type: String, nullable: true })
  date: string | null;

  @ApiProperty({ example: 'Amazon', type: String, nullable: true })
  merchantName: string | null;

  @ApiProperty({ example: 'eCommerce', type: String, nullable: true })
  category: string | null;
}