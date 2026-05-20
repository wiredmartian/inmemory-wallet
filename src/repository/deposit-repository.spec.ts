import { InMemoryDepositRepository } from './deposit-repository';
import type {
  DbInstance,
  Customer,
  Deposit,
  Database,
  Transfer,
} from './database';

describe('DepositRepository', () => {
  let repository: InMemoryDepositRepository;
  let mockDb: DbInstance;
  let customersMap: Map<string, Customer>;
  let depositsMap: Map<string, Deposit>;

  beforeEach(() => {
    customersMap = new Map<string, Customer>();
    depositsMap = new Map<string, Deposit>();

    const database: Database = {
      customers: customersMap,
      deposits: depositsMap,
      transfers: new Map<string, Transfer>(),
    };

    mockDb = {
      get: (): Database => database,
    };

    repository = new InMemoryDepositRepository(mockDb);

    // Create a test customer
    const customer: Customer = {
      id: 'customer-1',
      name: 'John',
      surname: 'Doe',
      email: 'john@example.com',
      balance: 100,
      accountNumber: '1234567890',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    customersMap.set('1234567890', customer);
    customersMap.set('customer-1', customer);
  });

  describe('deposit', () => {
    it('should add funds to account and return new balance', () => {
      const result = repository.deposit(50, '1234567890');

      expect(result).toEqual({
        id: expect.any(String) as unknown,
        amount: 50,
        balance: 150,
        accountNumber: '1234567890',
        createdAt: expect.any(Date) as unknown,
      });
    });

    it('should throw error when account not found', () => {
      expect(() => repository.deposit(50, 'invalid-account')).toThrow(
        'Account not found',
      );
    });

    it('should update customer balance in the map', () => {
      repository.deposit(200, '1234567890');

      const customer = customersMap.get('1234567890');
      expect(customer?.balance).toBe(300);
    });

    it('should store the deposit in deposits map', () => {
      const result = repository.deposit(75, '1234567890');

      const storedDeposit = depositsMap.get(result.id);
      expect(storedDeposit?.amount).toBe(75);
      expect(storedDeposit?.accountNumber).toBe('1234567890');
    });
  });
});
