import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CustomerController } from './controllers/customer/customer.controller';
import { CustomerService } from './services/customer/customer.service';
import { TransferService } from './services/transfer/transfer.service';
import { DepositService } from './services/deposit/deposit.service';
import { InMemoryDepositRepository } from './repository/deposit-repository';
import { InMemoryCustomerRepository } from './repository/customer-repository';
import { InMemoryWalletRepository } from './repository/wallet-repository';
import { InMemoryDatabase } from './repository/database';
import { InMemoryTransferRepository } from './repository/transfer-repository';
import { WalletController } from './controllers/wallet/wallet.controller';
import { WalletService } from './services/wallet/wallet.service';

const database = new InMemoryDatabase();

@Module({
  imports: [],
  controllers: [AppController, CustomerController, WalletController],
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
      provide: 'WalletRepository',
      useValue: new InMemoryWalletRepository(database),
    },
    {
      provide: 'TransferRepository',
      useValue: new InMemoryTransferRepository(database),
    },
    WalletService,
  ],
})
export class AppModule {}
