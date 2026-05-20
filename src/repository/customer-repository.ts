import { Customer, DbInstance } from './database';

export interface CustomerRepository {
  findById(id: string): Promise<Customer | null>;
  findByAccountNumber(accountNumber: string): Promise<Customer | null>;
  findByEmail(email: string): Promise<Customer | null>;
  create(item: Customer): Promise<Customer>;
}

export class InMemoryCustomerRepository implements CustomerRepository {
  private readonly db: DbInstance;

  constructor(db: DbInstance) {
    this.db = db;
  }

  async findById(id: string): Promise<Customer | null> {
    return new Promise((resolve) => {
      resolve(this.db.get().customers.get(id) || null);
    });
  }

  async findByAccountNumber(accountNumber: string): Promise<Customer | null> {
    return new Promise((resolve) => {
      resolve(this.db.get().customers.get(accountNumber) || null);
    });
  }

  async findByEmail(email: string): Promise<Customer | null> {
    return new Promise((resolve) => {
      const customers = this.db.get().customers;
      for (const customer of customers.values()) {
        if (customer.email === email) {
          resolve(customer);
          return;
        }
      }
      resolve(null);
    });
  }

  async create(item: Customer): Promise<Customer> {
    this.db.get().customers.set(item.id, item);
    this.db.get().customers.set(item.accountNumber, item);
    return new Promise((resolve) => {
      resolve(item);
    });
  }
}
