export interface Customer {
  id: string;
  name: string;
  surname: string;
  email: string;
  balance: number;
  accountNumber: string;
  createdAt: Date | string;
  updatedAt: Date | string;
}

export interface Deposit {
  id: string;
  accountNumber: string;
  amount: number;
  createdAt: Date | string;
}

export interface Transfer {
  id: string;
  fromAccountNumber: string;
  toAccountNumber: string;
  amount: number;
  createdAt: Date | string;
}

export type Database = {
  customers: Map<string, Customer>;
  deposits: Map<string, Deposit>;
  transfers: Map<string, Transfer>;
};

export interface DbInstance {
  get(): Database;
}
export class InMemoryDatabase implements DbInstance {
  private customers: Map<string, Customer> = new Map();
  private deposits: Map<string, Deposit> = new Map();
  private transfers: Map<string, Transfer> = new Map();

  private _Db: Database;

  constructor() {
    this._Db = {
      customers: this.customers,
      deposits: this.deposits,
      transfers: this.transfers,
    };
  }

  get() {
    return this._Db;
  }
}
