import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CustomerService } from './customer/customer.service';
import { DepositService } from './deposit/deposit.service';
import { TransferService } from './transfer/transfer.service';
import { TransferController } from './transfer/transfer.controller';
import { CustomerController } from './customer/customer.controller';
import { DepositController } from './deposit/deposit.controller';
import { DepositController } from './controllers/deposit/deposit.controller';
import { TransferController } from './controllers/transfer/transfer.controller';
import { CustomerController } from './controllers/customer/customer.controller';
import { CustomerService } from './services/customer/customer.service';
import { TransferService } from './services/transfer/transfer.service';
import { DepositService } from './services/deposit/deposit.service';

@Module({
  imports: [],
  controllers: [AppController, TransferController, CustomerController, DepositController],
  providers: [AppService, CustomerService, DepositService, TransferService],
})
export class AppModule {}
