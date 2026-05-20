import { Customer, Transfer } from 'src/repository/database';

export type TransferResponse = Omit<
  Transfer,
  'fromAccountNumber' | 'toAccountNumber'
> & {
  from: Pick<Customer, 'accountNumber' | 'name' | 'surname'>;
  to: Pick<Customer, 'accountNumber' | 'name' | 'surname'>;
};
