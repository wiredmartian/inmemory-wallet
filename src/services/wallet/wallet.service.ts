import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import type { WalletRepository } from '../../repository/wallet-repository';
import type { Wallet } from '../../repository/database';

@Injectable()
export class WalletService {
  constructor(
    @Inject('WalletRepository')
    private readonly walletRepository: WalletRepository,
  ) {}

  async findByAccountNumber(
    accountNumber: string,
  ): Promise<Omit<Wallet, 'deposits' | 'transfers'>> {
    const wallet =
      await this.walletRepository.findByAccountNumber(accountNumber);

    if (!wallet) {
      throw new NotFoundException(
        `Wallet with account number ${accountNumber} not found`,
      );
    }

    return {
      id: wallet.id,
      accountNumber: wallet.accountNumber,
      balance: wallet.balance,
      createdAt: wallet.createdAt,
      updatedAt: wallet.updatedAt,
    };
  }

  async findById(
    walletId: string,
  ): Promise<Omit<Wallet, 'deposits' | 'transfers'>> {
    const wallet = await this.walletRepository.findById(walletId);

    if (!wallet) {
      throw new NotFoundException(`Wallet with id ${walletId} not found`);
    }

    return {
      id: wallet.id,
      accountNumber: wallet.accountNumber,
      balance: wallet.balance,
      createdAt: wallet.createdAt,
      updatedAt: wallet.updatedAt,
    };
  }

  async getTransactions(walletId: string): Promise<Wallet> {
    const wallet = await this.walletRepository.findById(walletId);

    if (!wallet) {
      throw new NotFoundException(`Wallet with id ${walletId} not found`);
    }

    return wallet;
  }
}
