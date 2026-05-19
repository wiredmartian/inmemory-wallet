import { Customer, DbInstance } from './database';
import { randomUUID } from 'node:crypto';

export interface CustomerRepository {
  findById(id: string): Promise<Customer | null>;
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

  async create(item: Customer): Promise<Customer> {
    const id = randomUUID();
    this.db.get().customers.set(id, item);
    this.db.get().customers.set(item.accountNumber, item);
    return new Promise((resolve) => {
      resolve(item);
    });
  }
}
