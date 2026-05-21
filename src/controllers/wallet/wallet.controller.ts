import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { TransferService } from '../../services/transfer/transfer.service';
import { DepositService } from '../../services/deposit/deposit.service';
import { CreateDepositDto } from '../../dto/create-deposit.dto';
import { CreateTransferDto } from '../../dto/create-transfer.dto';
import { WalletService } from '../../services/wallet/wallet.service';
import { Wallet } from 'src/repository/database';

@Controller('wallet')
export class WalletController {
  constructor(
    private readonly transferService: TransferService,
    private readonly depositService: DepositService,
    private readonly walletService: WalletService,
  ) {}

  @Post('deposit')
  create(@Body() createDepositDto: CreateDepositDto) {
    return this.depositService.deposit(createDepositDto);
  }

  @Post('transfer')
  @Post()
  async transfer(@Body() createTransferDto: CreateTransferDto) {
    return this.transferService.transfer(createTransferDto);
  }

  @Get('account/:accountNumber')
  async findByAccountNumber(@Param('accountNumber') accountNumber: string) {
    return this.walletService.findByAccountNumber(accountNumber);
  }

  @Get(':walletId')
  async findById(@Param('walletId') walletId: string) {
    return this.walletService.findById(walletId);
  }

  @Get(':walletId/transactions')
  async getTransactions(@Param('walletId') walletId: string): Promise<Wallet> {
    return this.walletService.getTransactions(walletId);
  }
}
