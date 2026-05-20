import { Test, TestingModule } from '@nestjs/testing';
import { CustomerController } from './customer.controller';
import { CustomerService } from '../../services/customer/customer.service';
import type { Customer } from '../../repository/database';
import type { CreateCustomerDto } from '../../dto/create-customer.dto';

describe('CustomerController', () => {
  let controller: CustomerController;
  let mockService: {
    create: jest.Mock<Promise<Customer>>;
    findById: jest.Mock<Promise<Customer>>;
    findByAccountNumber: jest.Mock<Promise<Customer>>;
  };

  beforeEach(async () => {
    mockService = {
      create: jest.fn<Promise<Customer>, [CreateCustomerDto]>(),
      findById: jest.fn<Promise<Customer>, [string]>(),
      findByAccountNumber: jest.fn<Promise<Customer>, [string]>(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [CustomerController],
      providers: [
        {
          provide: CustomerService,
          useValue: mockService,
        },
      ],
    }).compile();

    controller = module.get<CustomerController>(CustomerController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should create a customer', async () => {
      const customer: Customer = {
        id: 'test-id',
        name: 'John',
        surname: 'Doe',
        email: 'john@example.com',
        balance: 0,
        accountNumber: '1234567890',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockService.create.mockResolvedValue(customer);

      const result = await controller.create({
        name: 'John',
        surname: 'Doe',
        email: 'john@example.com',
      });

      expect(result).toEqual(customer);
    });
  });
});
