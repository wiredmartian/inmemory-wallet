import { Deposit } from '../repository/database';

export type DepositResponse = Deposit & {
  accountNumber: string;
  newBalance: number;
};
