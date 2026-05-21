import { Test, TestingModule } from '@nestjs/testing';
import { WalletService } from './wallet.service';
import { NotFoundException } from '@nestjs/common';
import type { Wallet } from '../../repository/database';

describe('WalletService', () => {
  let service: WalletService;
  let mockWalletRepository: {
    findById: jest.Mock<Promise<Wallet | null>>;
    findByAccountNumber: jest.Mock<Promise<Wallet | null>>;
    create: jest.Mock<Promise<Wallet>>;
    update: jest.Mock<Promise<Wallet>>;
  };

  const mockWallet: Wallet = {
    id: 'wallet-123',
    accountNumber: '1234567890',
    balance: 100,
    deposits: [
      { id: 'dep-1', amount: 50, createdAt: new Date() },
      { id: 'dep-2', amount: 50, createdAt: new Date() },
    ],
    transfers: [
      {
        id: 'trans-1',
        fromAccount: '1234567890',
        toAccount: '0987654321',
        amount: 25,
        createdAt: new Date(),
      },
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  beforeEach(async () => {
    mockWalletRepository = {
      findById: jest.fn<Promise<Wallet | null>, [string]>(),
      findByAccountNumber: jest.fn<Promise<Wallet | null>, [string]>(),
      create: jest.fn<Promise<Wallet>, [Wallet]>(),
      update: jest.fn<Promise<Wallet>, [Wallet]>(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        WalletService,
        {
          provide: 'WalletRepository',
          useValue: mockWalletRepository,
        },
      ],
    }).compile();

    service = module.get<WalletService>(WalletService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findByAccountNumber', () => {
    it('should return wallet without transactions when found', async () => {
      mockWalletRepository.findByAccountNumber.mockResolvedValue(mockWallet);

      const result = await service.findByAccountNumber('1234567890');

      expect(result.id).toBe('wallet-123');
      expect(result.accountNumber).toBe('1234567890');
      expect(result.balance).toBe(100);
      expect(result).not.toHaveProperty('deposits');
      expect(result).not.toHaveProperty('transfers');
    });

    it('should throw NotFoundException when wallet not found', async () => {
      mockWalletRepository.findByAccountNumber.mockResolvedValue(null);

      await expect(service.findByAccountNumber('0000000000')).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('findById', () => {
    it('should return wallet without transactions when found', async () => {
      mockWalletRepository.findById.mockResolvedValue(mockWallet);

      const result = await service.findById('wallet-123');

      expect(result.id).toBe('wallet-123');
      expect(result.balance).toBe(100);
      expect(result).not.toHaveProperty('deposits');
      expect(result).not.toHaveProperty('transfers');
    });

    it('should throw NotFoundException when wallet not found', async () => {
      mockWalletRepository.findById.mockResolvedValue(null);

      await expect(service.findById('non-existent')).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('getTransactions', () => {
    it('should return wallet with transactions when found', async () => {
      mockWalletRepository.findById.mockResolvedValue(mockWallet);

      const result = await service.getTransactions('wallet-123');

      expect(result.id).toBe('wallet-123');
      expect(result.deposits).toHaveLength(2);
      expect(result.transfers).toHaveLength(1);
    });

    it('should throw NotFoundException when wallet not found', async () => {
      mockWalletRepository.findById.mockResolvedValue(null);

      await expect(service.getTransactions('non-existent')).rejects.toThrow(
        NotFoundException,
      );
    });
  });
});
