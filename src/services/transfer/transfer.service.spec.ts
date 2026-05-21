import { Test, TestingModule } from '@nestjs/testing';
import { TransferService } from './transfer.service';
import { BadRequestException, NotFoundException } from '@nestjs/common';
import type { CustomerRepository } from '../../repository/customer-repository';
import type { WalletRepository } from '../../repository/wallet-repository';
import type { TransferRepository } from '../../repository/transfer-repository';
import type { Customer, Transfer, Wallet } from '../../repository/database';

describe('TransferService', () => {
  let service: TransferService;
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
  let mockTransferRepository: {
    transfer: jest.Mock<
      Promise<Transfer & { fromBalance: number; toBalance: number }>
    >;
  };

  const sourceWallet: Wallet = {
    id: 'source-wallet-id',
    accountNumber: '1111111111',
    balance: 500,
    deposits: [],
    transfers: [],
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const targetWallet: Wallet = {
    id: 'target-wallet-id',
    accountNumber: '2222222222',
    balance: 100,
    deposits: [],
    transfers: [],
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const sourceCustomer: Customer = {
    id: 'source-id',
    name: 'John',
    surname: 'Doe',
    email: 'john@example.com',
    walletId: 'source-wallet-id',
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const targetCustomer: Customer = {
    id: 'target-id',
    name: 'Jane',
    surname: 'Smith',
    email: 'jane@example.com',
    walletId: 'target-wallet-id',
    createdAt: new Date(),
    updatedAt: new Date(),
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

    mockTransferRepository = {
      transfer: jest.fn<
        Promise<Transfer & { fromBalance: number; toBalance: number }>,
        [string, string, number]
      >(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TransferService,
        {
          provide: 'CustomerRepository',
          useValue: mockCustomerRepository,
        },
        {
          provide: 'WalletRepository',
          useValue: mockWalletRepository,
        },
        {
          provide: 'TransferRepository',
          useValue: mockTransferRepository,
        },
      ],
    }).compile();

    service = module.get<TransferService>(TransferService);
  });

  describe('transfer', () => {
    it('should transfer funds between accounts', async () => {
      mockWalletRepository.findByAccountNumber
        .mockResolvedValueOnce(sourceWallet)
        .mockResolvedValueOnce(targetWallet);
      mockCustomerRepository.findByWalletId
        .mockResolvedValueOnce(sourceCustomer)
        .mockResolvedValueOnce(targetCustomer);

      mockTransferRepository.transfer.mockResolvedValue({
        id: 'transfer-1',
        fromWalletId: 'source-wallet-id',
        toWalletId: 'target-wallet-id',
        amount: 100,
        fromBalance: 400,
        toBalance: 200,
        createdAt: new Date(),
      });

      const result = await service.transfer({
        sourceAccountNumber: '1111111111',
        targetAccountNumber: '2222222222',
        amount: 100,
      });

      expect(result.amount).toBe(100);
      expect(result.from.accountNumber).toBe('1111111111');
      expect(result.to.accountNumber).toBe('2222222222');
    });

    it('should throw NotFoundException when source account not found', async () => {
      mockWalletRepository.findByAccountNumber.mockResolvedValue(null);

      await expect(
        service.transfer({
          sourceAccountNumber: '0000000000',
          targetAccountNumber: '2222222222',
          amount: 100,
        }),
      ).rejects.toThrow(NotFoundException);
    });

    it('should throw NotFoundException when target account not found', async () => {
      mockWalletRepository.findByAccountNumber
        .mockResolvedValueOnce(sourceWallet)
        .mockResolvedValueOnce(null);

      await expect(
        service.transfer({
          sourceAccountNumber: '1111111111',
          targetAccountNumber: '0000000000',
          amount: 100,
        }),
      ).rejects.toThrow(NotFoundException);
    });

    it('should throw BadRequestException when transferring to same account', async () => {
      mockWalletRepository.findByAccountNumber
        .mockResolvedValueOnce(sourceWallet)
        .mockResolvedValueOnce(sourceWallet);

      await expect(
        service.transfer({
          sourceAccountNumber: '1111111111',
          targetAccountNumber: '1111111111',
          amount: 100,
        }),
      ).rejects.toThrow(BadRequestException);
    });

    it('should throw BadRequestException when insufficient funds', async () => {
      mockWalletRepository.findByAccountNumber
        .mockResolvedValueOnce(sourceWallet)
        .mockResolvedValueOnce(targetWallet);
      mockCustomerRepository.findByWalletId
        .mockResolvedValueOnce(sourceCustomer)
        .mockResolvedValueOnce(targetCustomer);

      mockTransferRepository.transfer.mockRejectedValue(
        new Error('Insufficient funds'),
      );

      await expect(
        service.transfer({
          sourceAccountNumber: '1111111111',
          targetAccountNumber: '2222222222',
          amount: 1000,
        }),
      ).rejects.toThrow(BadRequestException);
    });
  });
});
