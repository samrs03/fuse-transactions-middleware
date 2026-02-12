import { Module } from '@nestjs/common';
import { HttpClientModule } from '@app/http';
import { LegacyDataService } from './legacy-data.service';

@Module({
  imports:[HttpClientModule],
  providers: [LegacyDataService],
  exports: [LegacyDataService],
})
export class LegacyDataModule {}