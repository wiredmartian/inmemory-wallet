import { Test, TestingModule } from '@nestjs/testing';
import { CustomerService } from './customer.service';
import { ConflictException, NotFoundException } from '@nestjs/common';
import type { CustomerRepository } from '../../repository/customer-repository';
import type { WalletRepository } from '../../repository/wallet-repository';
import type { Customer, Wallet } from '../../repository/database';

describe('CustomerService', () => {
  let service: CustomerService;
  let mockCustomerRepository: {
    findById: jest.Mock<Promise<Customer | null>>;
    findByWalletId: jest.Mock<Promise<Customer | null>>;
    findByEmail: jest.Mock<Promise<Customer | null>>;
    create: jest.Mock<Promise<Customer>>;
  };
  let mockWalletRepository: {
    findById: jest.Mock<Promise<Wallet | null>>;
    findByAccountNumber: jest.Mock<Promise<Wallet | null>>;
    create: jest.Mock<Promise<Wallet>>;
    update: jest.Mock<Promise<Wallet>>;
  };

  beforeEach(async () => {
    mockCustomerRepository = {
      findById: jest.fn<Promise<Customer | null>, [string]>(),
      findByWalletId: jest.fn<Promise<Customer | null>, [string]>(),
      findByEmail: jest.fn<Promise<Customer | null>, [string]>(),
      create: jest.fn<Promise<Customer>, [Customer]>(),
    };

    mockWalletRepository = {
      findById: jest.fn<Promise<Wallet | null>, [string]>(),
      findByAccountNumber: jest.fn<Promise<Wallet | null>, [string]>(),
      create: jest.fn<Promise<Wallet>, [Wallet]>(),
      update: jest.fn<Promise<Wallet>, [Wallet]>(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CustomerService,
        {
          provide: 'CustomerRepository',
          useValue: mockCustomerRepository,
        },
        {
          provide: 'WalletRepository',
          useValue: mockWalletRepository,
        },
      ],
    }).compile();

    service = module.get<CustomerService>(CustomerService);
  });

  describe('create', () => {
    it('should create a customer with a wallet', async () => {
      mockCustomerRepository.findByEmail.mockResolvedValue(null);
      mockWalletRepository.create.mockImplementation(async (wallet) => wallet);
      mockCustomerRepository.create.mockImplementation(
        async (customer) => customer,
      );

      const result = await service.create({
        name: 'John',
        surname: 'Doe',
        email: 'john@example.com',
      });

      expect(result.name).toBe('John');
      expect(result.surname).toBe('Doe');
      expect(result.email).toBe('john@example.com');
      expect(result.walletId).toBeDefined();
      expect(result.wallet).toBeDefined();
      expect(result.wallet.balance).toBe(0);
      expect(result.wallet.accountNumber).toBeDefined();
    });

    it('should throw ConflictException when email already exists', async () => {
      mockCustomerRepository.findByEmail.mockResolvedValue({
        id: 'existing',
        name: 'Existing',
        surname: 'User',
        email: 'john@example.com',
        walletId: 'wallet-123',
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
    it('should return customer with wallet when found', async () => {
      const customer: Customer = {
        id: 'test-id',
        name: 'John',
        surname: 'Doe',
        email: 'john@example.com',
        walletId: 'wallet-123',
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      const wallet: Wallet = {
        id: 'wallet-123',
        accountNumber: '1234567890',
        balance: 100,
        deposits: [],
        transfers: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockCustomerRepository.findById.mockResolvedValue(customer);
      mockWalletRepository.findById.mockResolvedValue(wallet);

      const result = await service.findById('test-id');

      expect(result.id).toBe('test-id');
      expect(result.wallet.balance).toBe(100);
    });

    it('should throw NotFoundException when customer not found', async () => {
      mockCustomerRepository.findById.mockResolvedValue(null);

      await expect(service.findById('non-existent')).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('findByAccountNumber', () => {
    it('should return customer with wallet when found', async () => {
      const customer: Customer = {
        id: 'test-id',
        name: 'John',
        surname: 'Doe',
        email: 'john@example.com',
        walletId: 'wallet-123',
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      const wallet: Wallet = {
        id: 'wallet-123',
        accountNumber: '1234567890',
        balance: 100,
        deposits: [],
        transfers: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockWalletRepository.findByAccountNumber.mockResolvedValue(wallet);
      mockCustomerRepository.findByWalletId.mockResolvedValue(customer);

      const result = await service.findByAccountNumber('1234567890');

      expect(result.wallet.accountNumber).toBe('1234567890');
    });

    it('should throw NotFoundException when account not found', async () => {
      mockWalletRepository.findByAccountNumber.mockResolvedValue(null);

      await expect(service.findByAccountNumber('0000000000')).rejects.toThrow(
        NotFoundException,
      );
    });
  });
});
