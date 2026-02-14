import { Controller, Post, Body, Logger } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { MerchantsRepository } from '@app/repositories';
import { CreateMerchantDto } from '@app/dtos';

@ApiTags('merchants')
@Controller('merchants')
export class MerchantsController {
    private readonly logger = new Logger(MerchantsController.name);

    constructor(private readonly merchantsRepository: MerchantsRepository) { }

    @Post()
    @ApiOperation({ summary: 'Creates a new merchant and re-categorizes unmatched transactions' })
    @ApiResponse({ status: 201, description: 'Merchant created and transactions re-categorized' })
    async create(@Body() dto: CreateMerchantDto) {
        const merchant = await this.merchantsRepository.create(dto);
        const updated = await this.merchantsRepository.updateUnmatchedTransactions(merchant.id, dto.pattern);

        this.logger.log(`Created merchant "${merchant.name}", re-categorized ${updated} transactions`);

        return {
            merchant,
            transactionsRecategorized: updated,
        };
    }
}