import { DbInstance, Wallet } from './database';

export interface WalletRepository {
  findById(id: string): Promise<Wallet | null>;
  findByAccountNumber(accountNumber: string): Promise<Wallet | null>;
  create(wallet: Wallet): Promise<Wallet>;
  update(wallet: Wallet): Promise<Wallet>;
}

export class InMemoryWalletRepository implements WalletRepository {
  private readonly db: DbInstance;

  constructor(db: DbInstance) {
    this.db = db;
  }

  async findById(id: string): Promise<Wallet | null> {
    return Promise.resolve(this.db.get().wallets.get(id) ?? null);
  }

  async findByAccountNumber(accountNumber: string): Promise<Wallet | null> {
    const wallets = this.db.get().wallets;
    for (const wallet of wallets.values()) {
      if (wallet.accountNumber === accountNumber) {
        return Promise.resolve(wallet);
      }
    }
    return Promise.resolve(null);
  }

  async create(wallet: Wallet): Promise<Wallet> {
    this.db.get().wallets.set(wallet.id, wallet);
    return Promise.resolve(wallet);
  }

  async update(wallet: Wallet): Promise<Wallet> {
    this.db.get().wallets.set(wallet.id, {
      ...wallet,
      updatedAt: new Date(),
    });
    return Promise.resolve(wallet);
  }
}
