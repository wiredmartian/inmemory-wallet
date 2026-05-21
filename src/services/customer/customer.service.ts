import {
  ConflictException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateCustomerDto } from '../../dto/create-customer.dto';
import type { CustomerRepository } from '../../repository/customer-repository';
import type { WalletRepository } from '../../repository/wallet-repository';
import type { Customer, Wallet } from '../../repository/database';
import { randomUUID } from 'node:crypto';

export interface CustomerWithWallet extends Customer {
  wallet: Wallet;
}

@Injectable()
export class CustomerService {
  constructor(
    @Inject('CustomerRepository')
    private readonly customerRepository: CustomerRepository,
    @Inject('WalletRepository')
    private readonly walletRepository: WalletRepository,
  ) {}

  async create(
    createCustomerDto: CreateCustomerDto,
  ): Promise<CustomerWithWallet> {
    const existingCustomer = await this.customerRepository.findByEmail(
      createCustomerDto.email,
    );
    if (existingCustomer) {
      throw new ConflictException(
        `Customer with email ${createCustomerDto.email} already exists`,
      );
    }

    const now = new Date();

    // Create wallet first with generated account number
    const wallet: Wallet = {
      id: randomUUID(),
      accountNumber: this.generateAccountNumber(),
      balance: 0,
      deposits: [],
      transfers: [],
      createdAt: now,
      updatedAt: now,
    };
    await this.walletRepository.create(wallet);

    // Create customer with wallet reference
    const customer: Customer = {
      id: randomUUID(),
      name: createCustomerDto.name,
      surname: createCustomerDto.surname,
      email: createCustomerDto.email,
      walletId: wallet.id,
      createdAt: now,
      updatedAt: now,
    };
    await this.customerRepository.create(customer);

    return {
      ...customer,
      wallet,
    };
  }

  async findById(id: string): Promise<CustomerWithWallet> {
    const customer = await this.customerRepository.findById(id);
    if (!customer) {
      throw new NotFoundException(`Customer with id ${id} not found`);
    }

    const wallet = await this.walletRepository.findById(customer.walletId);
    if (!wallet) {
      throw new NotFoundException(`Wallet for customer ${id} not found`);
    }

    return {
      ...customer,
      wallet,
    };
  }

  async findByAccountNumber(
    accountNumber: string,
  ): Promise<CustomerWithWallet> {
    const wallet =
      await this.walletRepository.findByAccountNumber(accountNumber);
    if (!wallet) {
      throw new NotFoundException(`Account ${accountNumber} not found`);
    }

    const customer = await this.customerRepository.findByWalletId(wallet.id);
    if (!customer) {
      throw new NotFoundException(
        `Customer for account ${accountNumber} not found`,
      );
    }

    return {
      ...customer,
      wallet,
    };
  }

  private generateAccountNumber(): string {
    // Generate a 10-digit account number
    const timestamp = Date.now().toString().slice(-6);
    const random = Math.floor(Math.random() * 10000)
      .toString()
      .padStart(4, '0');
    return `${timestamp}${random}`;
  }
}
