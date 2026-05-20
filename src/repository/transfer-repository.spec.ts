import { InMemoryTransferRepository } from './transfer-repository';
import { InMemoryDatabase } from './database';
import { Transfer } from './database';

describe('TransferRepository', () => {
  let repository: InMemoryTransferRepository;
  let database: InMemoryDatabase;

  beforeEach(() => {
    database = new InMemoryDatabase();
    repository = new InMemoryTransferRepository(database);

    // Create source customer
    const sourceCustomer = {
      id: 'source-id',
      name: 'John',
      surname: 'Doe',
      email: 'john@example.com',
      balance: 500,
      accountNumber: '1111111111',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    database.get().customers.set('1111111111', sourceCustomer);
    database.get().customers.set('source-id', sourceCustomer);

    // Create target customer
    const targetCustomer = {
      id: 'target-id',
      name: 'Jane',
      surname: 'Doe',
      email: 'jane@example.com',
      balance: 100,
      accountNumber: '2222222222',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    database.get().customers.set('2222222222', targetCustomer);
    database.get().customers.set('target-id', targetCustomer);
  });

  describe('transfer', () => {
    it('should transfer funds between accounts', async () => {
      const transfer: Transfer = {
        id: 'transfer-1',
        fromAccountNumber: '1111111111',
        toAccountNumber: '2222222222',
        amount: 200,
        createdAt: new Date(),
      };

      const result = await repository.transfer(transfer);

      expect(result).toEqual(transfer);

      const source = database.get().customers.get('1111111111');
      const target = database.get().customers.get('2222222222');

      expect(source?.balance).toBe(300); // 500 - 200
      expect(target?.balance).toBe(300); // 100 + 200
    });

    it('should throw error when source account not found', async () => {
      const transfer: Transfer = {
        id: 'transfer-1',
        fromAccountNumber: 'invalid',
        toAccountNumber: '2222222222',
        amount: 100,
        createdAt: new Date(),
      };

      await expect(repository.transfer(transfer)).rejects.toThrow(
        'Source account not found',
      );
    });

    it('should throw error when insufficient funds', async () => {
      const transfer: Transfer = {
        id: 'transfer-1',
        fromAccountNumber: '1111111111',
        toAccountNumber: '2222222222',
        amount: 1000, // More than balance of 500
        createdAt: new Date(),
      };

      await expect(repository.transfer(transfer)).rejects.toThrow(
        'Insufficient funds in source account',
      );
    });
  });
});
