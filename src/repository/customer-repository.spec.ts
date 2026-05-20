import { InMemoryCustomerRepository } from './customer-repository';
import type {
  DbInstance,
  Customer,
  Database,
  Deposit,
  Transfer,
} from './database';

describe('CustomerRepository', () => {
  let repository: InMemoryCustomerRepository;
  let mockDb: DbInstance;
  let customersMap: Map<string, Customer>;

  beforeEach(() => {
    customersMap = new Map<string, Customer>();

    const database: Database = {
      customers: customersMap,
      deposits: new Map<string, Deposit>(),
      transfers: new Map<string, Transfer>(),
    };

    mockDb = {
      get: (): Database => database,
    };

    repository = new InMemoryCustomerRepository(mockDb);
  });

  describe('create', () => {
    it('should create a customer and store it by id and accountNumber', async () => {
      const customer: Customer = {
        id: 'test-id-123',
        name: 'John',
        surname: 'Doe',
        email: 'john@example.com',
        balance: 0,
        accountNumber: '1234567890',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const result = await repository.create(customer);

      expect(result).toEqual(customer);
      expect(customersMap.get('test-id-123')).toEqual(customer);
      expect(customersMap.get('1234567890')).toEqual(customer);
    });
  });

  describe('findById', () => {
    it('should return customer when found', async () => {
      const customer: Customer = {
        id: 'existing-id',
        name: 'John',
        surname: 'Doe',
        email: 'john@example.com',
        balance: 100,
        accountNumber: '1234567890',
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

  describe('findByAccountNumber', () => {
    it('should return customer when found', async () => {
      const customer: Customer = {
        id: 'test-id',
        name: 'John',
        surname: 'Doe',
        email: 'john@example.com',
        balance: 100,
        accountNumber: '1234567890',
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      customersMap.set('1234567890', customer);

      const result = await repository.findByAccountNumber('1234567890');

      expect(result).toEqual(customer);
    });

    it('should return null when account number not found', async () => {
      const result = await repository.findByAccountNumber('invalid');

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
        balance: 100,
        accountNumber: '9876543210',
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
