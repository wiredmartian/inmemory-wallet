import { DbInstance } from './database';

export interface DepositRepository {
  deposit(amount: number, accountNumber: string): number;
}

export class InMemoryDepositRepository implements DepositRepository {
  private readonly db: DbInstance;

  constructor(db: DbInstance) {
    this.db = db;
  }

  deposit(amount: number, accountNumber: string): number {
    const id = crypto.randomUUID();
    const account = this.db.get().customers.get(accountNumber);
    if (!account) {
      throw new Error('Account not found');
    }
    const newBalance = account.balance + amount;

    this.db.get().deposits.set(id, {
      id,
      accountNumber,
      amount,
      createdAt: new Date(),
    });
    this.db.get().customers.set(accountNumber, {
      ...account,
      balance: newBalance,
      updatedAt: new Date(),
    });
    this.db.get().customers.set(account.id, {
      ...account,
      balance: newBalance,
      updatedAt: new Date(),
    });
    return newBalance;
  }
}
