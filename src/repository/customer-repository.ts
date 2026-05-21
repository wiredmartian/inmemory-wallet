import { Customer, DbInstance } from './database';

export interface CustomerRepository {
  findById(id: string): Promise<Customer | null>;
  findByWalletId(walletId: string): Promise<Customer | null>;
  findByEmail(email: string): Promise<Customer | null>;
  create(customer: Customer): Promise<Customer>;
}

export class InMemoryCustomerRepository implements CustomerRepository {
  private readonly db: DbInstance;

  constructor(db: DbInstance) {
    this.db = db;
  }

  async findById(id: string): Promise<Customer | null> {
    return Promise.resolve(this.db.get().customers.get(id) ?? null);
  }

  async findByWalletId(walletId: string): Promise<Customer | null> {
    const customers = this.db.get().customers;
    for (const customer of customers.values()) {
      if (customer.walletId === walletId) {
        return Promise.resolve(customer);
      }
    }
    return Promise.resolve(null);
  }

  async findByEmail(email: string): Promise<Customer | null> {
    const customers = this.db.get().customers;
    for (const customer of customers.values()) {
      if (customer.email === email) {
        return Promise.resolve(customer);
      }
    }
    return Promise.resolve(null);
  }

  async create(customer: Customer): Promise<Customer> {
    this.db.get().customers.set(customer.id, customer);
    return Promise.resolve(customer);
  }
}
