import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DepositController } from './controllers/deposit/deposit.controller';
import { TransferController } from './controllers/transfer/transfer.controller';
import { CustomerController } from './controllers/customer/customer.controller';
import { CustomerService } from './services/customer/customer.service';
import { TransferService } from './services/transfer/transfer.service';
import { DepositService } from './services/deposit/deposit.service';
import { InMemoryDepositRepository } from './repository/desposit-respository';
import { InMemoryCustomerRepository } from './repository/customer-repository';
import { InMemoryDatabase } from './repository/database';
import { InMemoryTransferRepository } from './repository/transfer-repository';

const database = new InMemoryDatabase();

@Module({
  imports: [],
  controllers: [
    AppController,
    TransferController,
    CustomerController,
    DepositController,
  ],
  providers: [
    AppService,
    CustomerService,
    DepositService,
    TransferService,
    {
      provide: 'DepositRepository',
      useValue: new InMemoryDepositRepository(database),
    },
    {
      provide: 'CustomerRepository',
      useValue: new InMemoryCustomerRepository(database),
    },
    {
      provide: 'TransferRepository',
      useValue: new InMemoryTransferRepository(database),
    },
  ],
})
export class AppModule {}
