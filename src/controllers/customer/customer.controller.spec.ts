import { Test, TestingModule } from '@nestjs/testing';
import { CustomerController } from './customer.controller';
import { CustomerService } from '../../services/customer/customer.service';

describe('CustomerController', () => {
  let controller: CustomerController;
  let mockService: jest.Mocked<Partial<CustomerService>>;

  beforeEach(async () => {
    mockService = {
      create: jest.fn(),
      findById: jest.fn(),
      findByAccountNumber: jest.fn(),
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
      const customer = {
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
