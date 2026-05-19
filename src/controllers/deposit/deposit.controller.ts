import { Body, Controller, Post } from '@nestjs/common';
import { CreateDepositDto } from '../../dto/create-deposit.dto';
import { DepositService } from '../../services/deposit/deposit.service';

@Controller('deposit')
export class DepositController {
  constructor(private readonly depositService: DepositService) {}

  @Post()
  create(@Body() createDepositDto: CreateDepositDto): { message: string } {
    return this.depositService.create(createDepositDto);
  }
}
