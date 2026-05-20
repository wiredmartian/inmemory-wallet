import { Test, TestingModule } from '@nestjs/testing';
import { CustomerService } from './customer.service';
import { ConflictException, NotFoundException } from '@nestjs/common';
import type { CustomerRepository } from '../../repository/customer-repository';

describe('CustomerService', () => {
  let service: CustomerService;
  let mockRepository: jest.Mocked<CustomerRepository>;

  beforeEach(async () => {
    mockRepository = {
      findById: jest.fn(),
      findByAccountNumber: jest.fn(),
      findByEmail: jest.fn(),
      create: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CustomerService,
        {
          provide: 'CustomerRepository',
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<CustomerService>(CustomerService);
  });

  describe('create', () => {
    it('should create a customer with zero balance', async () => {
      mockRepository.findByEmail.mockResolvedValue(null);
      mockRepository.create.mockImplementation(async (customer) =>
        Promise.resolve(customer),
      );

      const result = await service.create({
        name: 'John',
        surname: 'Doe',
        email: 'john@example.com',
      });

      expect(result).toEqual({
        id: expect.any(String) as unknown,
        name: 'John',
        surname: 'Doe',
        email: 'john@example.com',
        balance: 0,
        accountNumber: expect.any(String) as unknown,
        createdAt: expect.any(Date) as unknown,
        updatedAt: expect.any(Date) as unknown,
      });
    });

    it('should throw ConflictException when email already exists', async () => {
      mockRepository.findByEmail.mockResolvedValue({
        id: 'existing',
        name: 'Existing',
        surname: 'User',
        email: 'john@example.com',
        balance: 0,
        accountNumber: '1234567890',
        createdAt: new Date(),
        updatedAt: new Date(),
      });

      await expect(
        service.create({
          name: 'John',
          surname: 'Doe',
          email: 'john@example.com',
        }),
      ).rejects.toThrow(ConflictException);
    });
  });

  describe('findById', () => {
    it('should return customer when found', async () => {
      const customer = {
        id: 'test-id',
        name: 'John',
        surname: 'Doe',
        email: 'john@example.com',
        balance: 100,
        accountNumber: '1234567890',
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      mockRepository.findById.mockResolvedValue(customer);

      const result = await service.findById('test-id');

      expect(result).toEqual(customer);
    });

    it('should throw NotFoundException when customer not found', async () => {
      mockRepository.findById.mockResolvedValue(null);

      await expect(service.findById('non-existent')).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('findByAccountNumber', () => {
    it('should return customer when found', async () => {
      const customer = {
        id: 'test-id',
        name: 'John',
        surname: 'Doe',
        email: 'john@example.com',
        balance: 100,
        accountNumber: '1234567890',
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      mockRepository.findByAccountNumber.mockResolvedValue(customer);

      const result = await service.findByAccountNumber('1234567890');

      expect(result).toEqual(customer);
    });

    it('should throw NotFoundException when account not found', async () => {
      mockRepository.findByAccountNumber.mockResolvedValue(null);

      await expect(service.findByAccountNumber('invalid')).rejects.toThrow(
        NotFoundException,
      );
    });
  });
});
