import { InMemoryCustomerRepository } from './customer-repository';
import { InMemoryDatabase } from './database';

describe('CustomerRepository', () => {
  let repository: InMemoryCustomerRepository;
  let database: InMemoryDatabase;

  beforeEach(() => {
    database = new InMemoryDatabase();
    repository = new InMemoryCustomerRepository(database);
  });

  describe('create', () => {
    it('should create a customer and store it by id and accountNumber', async () => {
      const customer = {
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
      expect(await repository.findById('test-id-123')).toEqual(customer);
      expect(await repository.findByAccountNumber('1234567890')).toEqual(
        customer,
      );
    });
  });

  describe('findById', () => {
    it('should return null when customer not found', async () => {
      const result = await repository.findById('non-existent');
      expect(result).toBeNull();
    });
  });

  describe('findByEmail', () => {
    it('should find customer by email', async () => {
      const customer = {
        id: 'test-id',
        name: 'Jane',
        surname: 'Doe',
        email: 'jane@example.com',
        balance: 100,
        accountNumber: '9876543210',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      await repository.create(customer);
      const result = await repository.findByEmail('jane@example.com');

      expect(result).toEqual(customer);
    });

    it('should return null when email not found', async () => {
      const result = await repository.findByEmail('notfound@example.com');
      expect(result).toBeNull();
    });
  });
});
