import { InMemoryDepositRepository } from './deposit-repository';
import type { DbInstance, Customer, Wallet, Database } from './database';

describe('DepositRepository', () => {
  let repository: InMemoryDepositRepository;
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

    repository = new InMemoryDepositRepository(mockDb);

    // Create a test wallet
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
  });

  describe('deposit', () => {
    it('should add funds to wallet and return new balance', () => {
      const result = repository.deposit('1234567890', 50);

      expect(result.amount).toBe(50);
      expect(result.newBalance).toBe(150);
      expect(typeof result.id).toBe('string');
      expect(result.createdAt).toBeInstanceOf(Date);
    });

    it('should throw error when account not found', () => {
      expect(() => repository.deposit('0000000000', 50)).toThrow(
        'Account not found',
      );
    });

    it('should update wallet balance in the map', () => {
      repository.deposit('1234567890', 200);

      const wallet = walletsMap.get('wallet-123');
      expect(wallet?.balance).toBe(300);
    });

    it('should add deposit to wallet deposits array', () => {
      repository.deposit('1234567890', 75);

      const wallet = walletsMap.get('wallet-123');
      expect(wallet?.deposits.length).toBe(1);
      expect(wallet?.deposits[0].amount).toBe(75);
    });
  });
});
