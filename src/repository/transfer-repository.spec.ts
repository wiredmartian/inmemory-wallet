import { InMemoryTransferRepository } from './transfer-repository';
import type {
  DbInstance,
  Customer,
  Transfer,
  Database,
  Deposit,
} from './database';

describe('TransferRepository', () => {
  let repository: InMemoryTransferRepository;
  let mockDb: DbInstance;
  let customersMap: Map<string, Customer>;
  let transfersMap: Map<string, Transfer>;

  const createCustomer = (
    id: string,
    accountNumber: string,
    balance: number,
    name: string,
  ): Customer => ({
    id,
    name,
    surname: 'Doe',
    email: `${name.toLowerCase()}@example.com`,
    balance,
    accountNumber,
    createdAt: new Date(),
    updatedAt: new Date(),
  });

  beforeEach(() => {
    customersMap = new Map<string, Customer>();
    transfersMap = new Map<string, Transfer>();

    const database: Database = {
      customers: customersMap,
      deposits: new Map<string, Deposit>(),
      transfers: transfersMap,
    };

    mockDb = {
      get: (): Database => database,
    };

    repository = new InMemoryTransferRepository(mockDb);

    // Create source customer
    const sourceCustomer = createCustomer(
      'source-id',
      '1111111111',
      500,
      'John',
    );
    customersMap.set('1111111111', sourceCustomer);
    customersMap.set('source-id', sourceCustomer);

    // Create target customer
    const targetCustomer = createCustomer(
      'target-id',
      '2222222222',
      100,
      'Jane',
    );
    customersMap.set('2222222222', targetCustomer);
    customersMap.set('target-id', targetCustomer);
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

      const source = customersMap.get('1111111111');
      const target = customersMap.get('2222222222');

      expect(source?.balance).toBe(300); // 500 - 200
      expect(target?.balance).toBe(300); // 100 + 200
    });

    it('should store the transfer in transfers map', async () => {
      const transfer: Transfer = {
        id: 'transfer-1',
        fromAccountNumber: '1111111111',
        toAccountNumber: '2222222222',
        amount: 100,
        createdAt: new Date(),
      };

      await repository.transfer(transfer);

      expect(transfersMap.size).toBe(1);
      expect(transfersMap.get('transfer-1')).toEqual(transfer);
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

    it('should throw error when target account not found', async () => {
      const transfer: Transfer = {
        id: 'transfer-1',
        fromAccountNumber: '1111111111',
        toAccountNumber: 'invalid',
        amount: 100,
        createdAt: new Date(),
      };

      await expect(repository.transfer(transfer)).rejects.toThrow(
        'Target account not found',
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
