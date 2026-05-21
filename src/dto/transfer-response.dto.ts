import { Transfer } from '../repository/database';

export interface AccountOwner {
  accountNumber: string;
  name: string;
  surname: string;
}

export type TransferResponse = Omit<Transfer, 'fromAccount' | 'toAccount'> & {
  from: AccountOwner;
  to: AccountOwner;
};
