import { InMemoryWalletRepository } from './wallet-repository';
import type { DbInstance, Database, Customer, Wallet } from './database';

describe('WalletRepository', () => {
  let repository: InMemoryWalletRepository;
  let mockDb: DbInstance;
  let walletsMap: Map<string, Wallet>;

  beforeEach(() => {
    walletsMap = new Map<string, Wallet>();

    const database: Database = {
      customers: new Map<string, Customer>(),
      wallets: walletsMap,
    };

    mockDb = {
      get: (): Database => database,
    };

    repository = new InMemoryWalletRepository(mockDb);
  });

  describe('create', () => {
    it('should create a wallet and store it by id', async () => {
      const wallet: Wallet = {
        id: 'wallet-123',
        accountNumber: '1234567890',
        balance: 0,
        deposits: [],
        transfers: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const result = await repository.create(wallet);

      expect(result).toEqual(wallet);
      expect(walletsMap.get('wallet-123')).toEqual(wallet);
    });
  });

  describe('findById', () => {
    it('should return wallet when found', async () => {
      const wallet: Wallet = {
        id: 'wallet-123',
        accountNumber: '1234567890',
        balance: 100,
        deposits: [],
        transfers: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      walletsMap.set('wallet-123', wallet);

      const result = await repository.findById('wallet-123');

      expect(result).toEqual(wallet);
    });

    it('should return null when wallet not found', async () => {
      const result = await repository.findById('non-existent');

      expect(result).toBeNull();
    });
  });

  describe('findByAccountNumber', () => {
    it('should return wallet when found', async () => {
      const wallet: Wallet = {
        id: 'wallet-123',
        accountNumber: '1234567890',
        balance: 100,
        deposits: [],
        transfers: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      walletsMap.set('wallet-123', wallet);

      const result = await repository.findByAccountNumber('1234567890');

      expect(result).toEqual(wallet);
    });

    it('should return null when account number not found', async () => {
      const result = await repository.findByAccountNumber('0000000000');

      expect(result).toBeNull();
    });
  });

  describe('update', () => {
    it('should update wallet balance', async () => {
      const wallet: Wallet = {
        id: 'wallet-123',
        accountNumber: '1234567890',
        balance: 100,
        deposits: [],
        transfers: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      walletsMap.set('wallet-123', wallet);

      const updatedWallet = { ...wallet, balance: 200 };
      await repository.update(updatedWallet);

      const stored = walletsMap.get('wallet-123');
      expect(stored?.balance).toBe(200);
    });
  });
});
