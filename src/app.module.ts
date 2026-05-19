import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CustomerService } from './customer/customer.service';
import { DepositService } from './deposit/deposit.service';
import { TransferService } from './transfer/transfer.service';
import { TransferController } from './transfer/transfer.controller';
import { CustomerController } from './customer/customer.controller';
import { DepositController } from './deposit/deposit.controller';

@Module({
  imports: [],
  controllers: [AppController, TransferController, CustomerController, DepositController],
  providers: [AppService, CustomerService, DepositService, TransferService],
})
export class AppModule {}
