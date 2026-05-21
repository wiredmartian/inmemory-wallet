import { Test, TestingModule } from '@nestjs/testing';
import { CustomerController } from './customer.controller';
import {
  CustomerService,
  CustomerWithWallet,
} from '../../services/customer/customer.service';
import type { CreateCustomerDto } from '../../dto/create-customer.dto';

describe('CustomerController', () => {
  let controller: CustomerController;
  let mockService: {
    create: jest.Mock<Promise<CustomerWithWallet>>;
    findById: jest.Mock<Promise<CustomerWithWallet>>;
    findByAccountNumber: jest.Mock<Promise<CustomerWithWallet>>;
  };

  beforeEach(async () => {
    mockService = {
      create: jest.fn<Promise<CustomerWithWallet>, [CreateCustomerDto]>(),
      findById: jest.fn<Promise<CustomerWithWallet>, [string]>(),
      findByAccountNumber: jest.fn<Promise<CustomerWithWallet>, [string]>(),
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
    it('should create a customer with wallet', async () => {
      const customerWithWallet: CustomerWithWallet = {
        id: 'test-id',
        name: 'John',
        surname: 'Doe',
        email: 'john@example.com',
        walletId: 'wallet-123',
        createdAt: new Date(),
        updatedAt: new Date(),
        wallet: {
          id: 'wallet-123',
          accountNumber: '1234567890',
          balance: 0,
          deposits: [],
          transfers: [],
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      };

      mockService.create.mockResolvedValue(customerWithWallet);

      const result = await controller.create({
        name: 'John',
        surname: 'Doe',
        email: 'john@example.com',
      });

      expect(result).toEqual(customerWithWallet);
    });
  });
});
