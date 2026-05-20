import { Deposit } from 'src/repository/database';

export type DepositResponse = Deposit & {
  newBalance: number;
};
