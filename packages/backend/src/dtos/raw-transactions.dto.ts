import { ApiProperty } from '@nestjs/swagger';

export class RawTransactionDto {
  @ApiProperty({ example: 'tx_001' })
  txnId: string;

  @ApiProperty({ example: 'AMZN Mktp US*123' })
  description: string;

  @ApiProperty({ example: '$120.50' })
  amount: string;

  @ApiProperty({ example: 'USD' })
  currency: string;

  @ApiProperty({ example: 'Oct 02, 2023' })
  date: string;
}