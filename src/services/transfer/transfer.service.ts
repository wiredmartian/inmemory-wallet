import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateTransferDto } from '../../dto/create-transfer.dto';
import type { TransferRepository } from '../../repository/transfer-repository';
import type { WalletRepository } from '../../repository/wallet-repository';
import type { CustomerRepository } from '../../repository/customer-repository';
import type { TransferResponse } from '../../dto/transfer-response.dto';

@Injectable()
export class TransferService {
  constructor(
    @Inject('CustomerRepository')
    private readonly customerRepository: CustomerRepository,
    @Inject('WalletRepository')
    private readonly walletRepository: WalletRepository,
    @Inject('TransferRepository')
    private readonly transferRepository: TransferRepository,
  ) {}

  async transfer(
    createTransferDto: CreateTransferDto,
  ): Promise<TransferResponse> {
    const { sourceAccountNumber, targetAccountNumber, amount } =
      createTransferDto;

    // Get wallets by account numbers
    const sourceWallet =
      await this.walletRepository.findByAccountNumber(sourceAccountNumber);
    if (!sourceWallet) {
      throw new NotFoundException(`Account ${sourceAccountNumber} not found`);
    }

    const targetWallet =
      await this.walletRepository.findByAccountNumber(targetAccountNumber);
    if (!targetWallet) {
      throw new NotFoundException(`Account ${targetAccountNumber} not found`);
    }

    if (sourceAccountNumber === targetAccountNumber) {
      throw new BadRequestException('Cannot transfer to the same account');
    }

    // Get customers for response
    const sourceCustomer = await this.customerRepository.findByWalletId(
      sourceWallet.id,
    );
    const targetCustomer = await this.customerRepository.findByWalletId(
      targetWallet.id,
    );

    if (!sourceCustomer || !targetCustomer) {
      throw new NotFoundException('Customer not found');
    }

    try {
      const result = await this.transferRepository.transfer(
        sourceAccountNumber,
        targetAccountNumber,
        amount,
      );

      return {
        id: result.id,
        amount: result.amount,
        from: {
          accountNumber: sourceAccountNumber,
          name: sourceCustomer.name,
          surname: sourceCustomer.surname,
        },
        to: {
          accountNumber: targetAccountNumber,
          name: targetCustomer.name,
          surname: targetCustomer.surname,
        },
        createdAt: result.createdAt,
      };
    } catch (error) {
      if (error instanceof Error && error.message === 'Insufficient funds') {
        throw new BadRequestException(
          `Insufficient funds in account ${sourceAccountNumber}`,
        );
      }
      throw error;
    }
  }
}
