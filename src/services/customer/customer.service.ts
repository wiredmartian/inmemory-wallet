import {
  ConflictException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateCustomerDto } from '../../dto/create-customer.dto';
import type { CustomerRepository } from '../../repository/customer-repository';
import type { Customer } from '../../repository/database';
import { randomUUID } from 'node:crypto';

@Injectable()
export class CustomerService {
  constructor(
    @Inject('CustomerRepository')
    private readonly customerRepository: CustomerRepository,
  ) {}

  async create(createCustomerDto: CreateCustomerDto): Promise<Customer> {
    const existingCustomer = await this.customerRepository.findByEmail(
      createCustomerDto.email,
    );
    if (existingCustomer) {
      throw new ConflictException(
        `Customer with email ${createCustomerDto.email} already exists`,
      );
    }

    const now = new Date();
    const accountNumber = this.generateAccountNumber();

    const customer: Customer = {
      id: randomUUID(),
      name: createCustomerDto.name,
      surname: createCustomerDto.surname,
      email: createCustomerDto.email,
      balance: 0,
      accountNumber,
      createdAt: now,
      updatedAt: now,
    };

    return this.customerRepository.create(customer);
  }

  async findById(id: string): Promise<Customer> {
    const customer = await this.customerRepository.findById(id);
    if (!customer) {
      throw new NotFoundException(`Customer with id ${id} not found`);
    }
    return customer;
  }

  async findByAccountNumber(accountNumber: string): Promise<Customer> {
    const customer =
      await this.customerRepository.findByAccountNumber(accountNumber);
    if (!customer) {
      throw new NotFoundException(
        `Customer with account number ${accountNumber} not found`,
      );
    }
    return customer;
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
