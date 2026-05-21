import { InMemoryCustomerRepository } from './customer-repository';
import type { DbInstance, Customer, Database, Wallet } from './database';

describe('CustomerRepository', () => {
  let repository: InMemoryCustomerRepository;
  let mockDb: DbInstance;
  let customersMap: Map<string, Customer>;

  beforeEach(() => {
    customersMap = new Map<string, Customer>();

    const database: Database = {
      customers: customersMap,
      wallets: new Map<string, Wallet>(),
    };

    mockDb = {
      get: (): Database => database,
    };

    repository = new InMemoryCustomerRepository(mockDb);
  });

  describe('create', () => {
    it('should create a customer and store it by id', async () => {
      const customer: Customer = {
        id: 'test-id-123',
        name: 'John',
        surname: 'Doe',
        email: 'john@example.com',
        walletId: 'wallet-123',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const result = await repository.create(customer);

      expect(result).toEqual(customer);
      expect(customersMap.get('test-id-123')).toEqual(customer);
    });
  });

  describe('findById', () => {
    it('should return customer when found', async () => {
      const customer: Customer = {
        id: 'existing-id',
        name: 'John',
        surname: 'Doe',
        email: 'john@example.com',
        walletId: 'wallet-123',
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      customersMap.set('existing-id', customer);

      const result = await repository.findById('existing-id');

      expect(result).toEqual(customer);
    });

    it('should return null when customer not found', async () => {
      const result = await repository.findById('non-existent');

      expect(result).toBeNull();
    });
  });

  describe('findByWalletId', () => {
    it('should return customer when found', async () => {
      const customer: Customer = {
        id: 'test-id',
        name: 'John',
        surname: 'Doe',
        email: 'john@example.com',
        walletId: 'wallet-123',
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      customersMap.set('test-id', customer);

      const result = await repository.findByWalletId('wallet-123');

      expect(result).toEqual(customer);
    });

    it('should return null when wallet id not found', async () => {
      const result = await repository.findByWalletId('invalid');

      expect(result).toBeNull();
    });
  });

  describe('findByEmail', () => {
    it('should find customer by email', async () => {
      const customer: Customer = {
        id: 'test-id',
        name: 'Jane',
        surname: 'Doe',
        email: 'jane@example.com',
        walletId: 'wallet-456',
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      customersMap.set('test-id', customer);

      const result = await repository.findByEmail('jane@example.com');

      expect(result).toEqual(customer);
    });

    it('should return null when email not found', async () => {
      const result = await repository.findByEmail('notfound@example.com');

      expect(result).toBeNull();
    });
  });
});
