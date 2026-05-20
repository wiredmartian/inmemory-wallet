import { DbInstance, Transfer } from './database';

export interface TransferRepository {
  transfer(item: Transfer): Promise<Transfer>;
}

export class InMemoryTransferRepository implements TransferRepository {
  private readonly db: DbInstance;

  constructor(db: DbInstance) {
    this.db = db;
  }

  async transfer(item: Transfer): Promise<Transfer> {
    const sourceAccount = this.db.get().customers.get(item.fromAccountNumber);
    const targetAccount = this.db.get().customers.get(item.toAccountNumber);

    if (!sourceAccount) {
      throw new Error('Source account not found');
    }
    if (!targetAccount) {
      throw new Error('Target account not found');
    }

    const newSourceBalance = sourceAccount.balance - item.amount;
    const newTargetBalance = targetAccount.balance + item.amount;

    if (newSourceBalance < 0) {
      throw new Error('Insufficient funds in source account');
    }

    this.db.get().transfers.set(item.id, item);

    this.db.get().customers.set(item.fromAccountNumber, {
      ...sourceAccount,
      balance: newSourceBalance,
      updatedAt: new Date(),
    });
    this.db.get().customers.set(sourceAccount.id, {
      ...sourceAccount,
      balance: newSourceBalance,
      updatedAt: new Date(),
    });

    this.db.get().customers.set(item.toAccountNumber, {
      ...targetAccount,
      balance: newTargetBalance,
      updatedAt: new Date(),
    });
    this.db.get().customers.set(targetAccount.id, {
      ...targetAccount,
      balance: newTargetBalance,
      updatedAt: new Date(),
    });

    return Promise.resolve(item);
  }
}
