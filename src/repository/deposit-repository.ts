import { DbInstance, Deposit, Wallet } from './database';

export interface DepositRepository {
  deposit(
    accountNumber: string,
    amount: number,
  ): Deposit & { newBalance: number };
}

export class InMemoryDepositRepository implements DepositRepository {
  private readonly db: DbInstance;

  constructor(db: DbInstance) {
    this.db = db;
  }

  deposit(
    accountNumber: string,
    amount: number,
  ): Deposit & { newBalance: number } {
    // Find wallet by account number
    const wallets = this.db.get().wallets;
    let wallet: Wallet | null = null;
    for (const w of wallets.values()) {
      if (w.accountNumber === accountNumber) {
        wallet = w;
        break;
      }
    }

    if (!wallet) {
      throw new Error('Account not found');
    }

    const deposit: Deposit = {
      id: crypto.randomUUID(),
      amount,
      createdAt: new Date(),
    };

    const newBalance = wallet.balance + amount;

    this.db.get().wallets.set(wallet.id, {
      ...wallet,
      balance: newBalance,
      deposits: [...wallet.deposits, deposit],
      updatedAt: new Date(),
    });

    return {
      ...deposit,
      newBalance,
    };
  }
}
