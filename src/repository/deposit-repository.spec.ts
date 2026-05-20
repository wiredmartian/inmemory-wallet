import { InMemoryDepositRepository } from './deposit-repository';
import { InMemoryDatabase } from './database';

describe('DepositRepository', () => {
  let repository: InMemoryDepositRepository;
  let database: InMemoryDatabase;

  beforeEach(() => {
    database = new InMemoryDatabase();
    repository = new InMemoryDepositRepository(database);

    // Create a test customer
    database.get().customers.set('1234567890', {
      id: 'customer-1',
      name: 'John',
      surname: 'Doe',
      email: 'john@example.com',
      balance: 100,
      accountNumber: '1234567890',
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    database.get().customers.set('customer-1', {
      id: 'customer-1',
      name: 'John',
      surname: 'Doe',
      email: 'john@example.com',
      balance: 100,
      accountNumber: '1234567890',
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  });

  describe('deposit', () => {
    it('should add funds to account and return new balance', () => {
      const result = repository.deposit(50, '1234567890');

      expect(result.amount).toBe(50);
      expect(result.balance).toBe(150);
      expect(result.accountNumber).toBe('1234567890');
      expect(result.id).toBeDefined();
    });

    it('should throw error when account not found', () => {
      expect(() => repository.deposit(50, 'invalid-account')).toThrow(
        'Account not found',
      );
    });

    it('should update customer balance in database', () => {
      repository.deposit(200, '1234567890');

      const customer = database.get().customers.get('1234567890');
      expect(customer?.balance).toBe(300);
    });
  });
});
