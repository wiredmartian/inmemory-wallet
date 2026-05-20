import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CreateCustomerDto } from '../../dto/create-customer.dto';
import { CustomerService } from '../../services/customer/customer.service';
import type { Customer } from '../../repository/database';

@Controller('customer')
export class CustomerController {
  constructor(private readonly customerService: CustomerService) {}

  @Post()
  async create(
    @Body() createCustomerDto: CreateCustomerDto,
  ): Promise<Customer> {
    return this.customerService.create(createCustomerDto);
  }

  @Get(':id')
  async findById(@Param('id') id: string): Promise<Customer> {
    return this.customerService.findById(id);
  }

  @Get('account/:accountNumber')
  async findByAccountNumber(
    @Param('accountNumber') accountNumber: string,
  ): Promise<Customer> {
    return this.customerService.findByAccountNumber(accountNumber);
  }
}
