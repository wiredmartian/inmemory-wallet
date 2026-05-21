import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CreateCustomerDto } from '../../dto/create-customer.dto';
import {
  CustomerService,
  CustomerWithWallet,
} from '../../services/customer/customer.service';

@Controller('customer')
export class CustomerController {
  constructor(private readonly customerService: CustomerService) {}

  @Post()
  async create(
    @Body() createCustomerDto: CreateCustomerDto,
  ): Promise<CustomerWithWallet> {
    return this.customerService.create(createCustomerDto);
  }

  @Get(':id')
  async findById(@Param('id') id: string) {
    return this.customerService.findById(id);
  }

  @Get('account/:accountNumber')
  async findByAccountNumber(@Param('accountNumber') accountNumber: string) {
    return this.customerService.findByAccountNumber(accountNumber);
  }
}
