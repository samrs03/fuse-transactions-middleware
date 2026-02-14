import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty } from 'class-validator';

export class CreateMerchantDto {
  @ApiProperty({ example: 'Starbucks' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 'Transport & Food' })
  @IsString()
  @IsNotEmpty()
  category: string;

  @ApiProperty({ example: 'starbucks|sbx', description: 'Regex pattern to match transaction descriptions' })
  @IsString()
  @IsNotEmpty()
  pattern: string;
}