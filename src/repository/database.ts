export interface Customer {
  id: string;
  name: string;
  surname: string;
  email: string;
  walletId: string;
  createdAt: Date | string;
  updatedAt: Date | string;
}

export interface Deposit {
  id: string;
  amount: number;
  createdAt: Date | string;
}

export interface Transfer {
  id: string;
  fromAccount: string;
  toAccount: string;
  amount: number;
  createdAt: Date | string;
}

export interface Wallet {
  id: string;
  accountNumber: string;
  balance: number;
  deposits: Deposit[];
  transfers: Transfer[];
  createdAt: Date | string;
  updatedAt: Date | string;
}

export type Database = {
  customers: Map<string, Customer>;
  wallets: Map<string, Wallet>;
};

export interface DbInstance {
  get(): Database;
}

export class InMemoryDatabase implements DbInstance {
  private customers: Map<string, Customer> = new Map();
  private wallets: Map<string, Wallet> = new Map();

  private _Db: Database;

  constructor() {
    this._Db = {
      customers: this.customers,
      wallets: this.wallets,
    };
  }

  get() {
    return this._Db;
  }
}
