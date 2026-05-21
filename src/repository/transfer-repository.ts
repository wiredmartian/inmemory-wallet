import { DbInstance, Transfer, Wallet } from './database';

export interface TransferRepository {
  transfer(
    sourceAccountNumber: string,
    targetAccountNumber: string,
    amount: number,
  ): Promise<Transfer & { fromBalance: number; toBalance: number }>;
}

export class InMemoryTransferRepository implements TransferRepository {
  private readonly db: DbInstance;

  constructor(db: DbInstance) {
    this.db = db;
  }

  private findWalletByAccountNumber(accountNumber: string): Wallet | null {
    const wallets = this.db.get().wallets;
    for (const wallet of wallets.values()) {
      if (wallet.accountNumber === accountNumber) {
        return wallet;
      }
    }
    return null;
  }

  async transfer(
    sourceAccountNumber: string,
    targetAccountNumber: string,
    amount: number,
  ): Promise<Transfer & { fromBalance: number; toBalance: number }> {
    const sourceWallet = this.findWalletByAccountNumber(sourceAccountNumber);
    const targetWallet = this.findWalletByAccountNumber(targetAccountNumber);

    if (!sourceWallet) {
      throw new Error('Source account not found');
    }
    if (!targetWallet) {
      throw new Error('Target account not found');
    }

    if (sourceWallet.balance < amount) {
      throw new Error('Insufficient funds');
    }

    const transfer: Transfer = {
      id: crypto.randomUUID(),
      fromAccount: sourceWallet.accountNumber,
      toAccount: targetWallet.accountNumber,
      amount,
      createdAt: new Date(),
    };

    const newSourceBalance = sourceWallet.balance - amount;
    const newTargetBalance = targetWallet.balance + amount;

    // Update source wallet
    this.db.get().wallets.set(sourceWallet.id, {
      ...sourceWallet,
      balance: newSourceBalance,
      transfers: [...sourceWallet.transfers, transfer],
      updatedAt: new Date(),
    });

    // Update target wallet
    this.db.get().wallets.set(targetWallet.id, {
      ...targetWallet,
      balance: newTargetBalance,
      transfers: [...targetWallet.transfers, transfer],
      updatedAt: new Date(),
    });

    return Promise.resolve({
      ...transfer,
      fromBalance: newSourceBalance,
      toBalance: newTargetBalance,
    });
  }
}
