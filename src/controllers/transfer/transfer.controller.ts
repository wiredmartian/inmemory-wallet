import { Body, Controller, Post } from '@nestjs/common';
import { CreateTransferDto } from '../../dto/create-transfer.dto';
import { TransferService } from '../../services/transfer/transfer.service';

@Controller('transfer')
export class TransferController {
  constructor(private readonly transferService: TransferService) {}

  @Post()
  async transfer(@Body() createTransferDto: CreateTransferDto) {
    return this.transferService.transfer(createTransferDto);
  }
}
