import { ApiProperty } from '@nestjs/swagger';

export class IngestionResultDto {
  @ApiProperty({ example: 'successful', enum: ['successful', 'error'] })
  result: string;

  @ApiProperty({ example: 10, description: 'Total transactions received from legacy API' })
  totalReceived: number;

  @ApiProperty({ example: 8, description: 'New transactions saved to database' })
  totalSaved: number;

  @ApiProperty({ example: 2, description: 'Transactions skipped due to duplicates' })
  totalSkipped: number;

  @ApiProperty({ example: 7, description: 'Transactions matched with a merchant' })
  totalMatched: number;
}