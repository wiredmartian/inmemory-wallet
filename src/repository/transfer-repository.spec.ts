import { InMemoryTransferRepository } from './transfer-repository';
import type { DbInstance, Customer, Wallet, Database } from './database';

describe('TransferRepository', () => {
  let repository: InMemoryTransferRepository;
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

    repository = new InMemoryTransferRepository(mockDb);

    // Create source wallet
    const sourceWallet: Wallet = {
      id: 'source-wallet',
      accountNumber: '1111111111',
      balance: 500,
      deposits: [],
      transfers: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    walletsMap.set('source-wallet', sourceWallet);

    // Create target wallet
    const targetWallet: Wallet = {
      id: 'target-wallet',
      accountNumber: '2222222222',
      balance: 100,
      deposits: [],
      transfers: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    walletsMap.set('target-wallet', targetWallet);
  });

  describe('transfer', () => {
    it('should transfer funds between wallets', async () => {
      const result = await repository.transfer('1111111111', '2222222222', 200);

      expect(result.amount).toBe(200);
      expect(result.fromWalletId).toBe('source-wallet');
      expect(result.toWalletId).toBe('target-wallet');
      expect(result.fromBalance).toBe(300);
      expect(result.toBalance).toBe(300);

      const source = walletsMap.get('source-wallet');
      const target = walletsMap.get('target-wallet');

      expect(source?.balance).toBe(300);
      expect(target?.balance).toBe(300);
    });

    it('should add transfer to both wallets', async () => {
      await repository.transfer('1111111111', '2222222222', 100);

      const source = walletsMap.get('source-wallet');
      const target = walletsMap.get('target-wallet');

      expect(source?.transfers.length).toBe(1);
      expect(target?.transfers.length).toBe(1);
    });

    it('should throw error when source account not found', async () => {
      await expect(
        repository.transfer('0000000000', '2222222222', 100),
      ).rejects.toThrow('Source account not found');
    });

    it('should throw error when target account not found', async () => {
      await expect(
        repository.transfer('1111111111', '0000000000', 100),
      ).rejects.toThrow('Target account not found');
    });

    it('should throw error when insufficient funds', async () => {
      await expect(
        repository.transfer('1111111111', '2222222222', 1000),
      ).rejects.toThrow('Insufficient funds');
    });
  });
});
