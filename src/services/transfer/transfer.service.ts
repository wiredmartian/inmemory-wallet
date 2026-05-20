import {
  BadRequestException,
  Inject,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import type { CustomerRepository } from '../../repository/customer-repository';
import { CreateTransferDto } from '../../dto/create-transfer.dto';
import type { TransferRepository } from '../../repository/transfer-repository';
import { Transfer } from '../../repository/database';
import { TransferResponse } from '../../dto/transfer-response.dto';

@Injectable()
export class TransferService {
  constructor(
    @Inject('CustomerRepository')
    private readonly customerRepository: CustomerRepository,
    @Inject('TransferRepository')
    private readonly transferRepository: TransferRepository,
  ) {}

  async transfer(
    createTransferDto: CreateTransferDto,
  ): Promise<TransferResponse> {
    try {
      const sourceAccount = await this.customerRepository.findByAccountNumber(
        createTransferDto.sourceNumber,
      );

      if (!sourceAccount) {
        throw new NotFoundException(
          `Account with number ${createTransferDto.sourceNumber} does not exist`,
        );
      }

      const targetAccount = await this.customerRepository.findByAccountNumber(
        createTransferDto.targetNumber,
      );
      if (!targetAccount) {
        throw new NotFoundException(
          `Account with number ${createTransferDto.targetNumber} does not exist`,
        );
      }

      if (sourceAccount.balance < createTransferDto.amount) {
        throw new BadRequestException(
          `Insufficient funds in account ${createTransferDto.sourceNumber}`,
        );
      }

      const transfer: Transfer = {
        id: crypto.randomUUID(),
        amount: createTransferDto.amount,
        fromAccountNumber: createTransferDto.sourceNumber,
        toAccountNumber: createTransferDto.targetNumber,
        createdAt: new Date(),
      };

      const response = await this.transferRepository.transfer(transfer);

      return {
        id: response.id,
        amount: response.amount,
        from: {
          accountNumber: response.fromAccountNumber,
          name: sourceAccount.name,
          surname: sourceAccount.surname,
        },
        to: {
          accountNumber: response.toAccountNumber,
          name: targetAccount.name,
          surname: targetAccount.surname,
        },
        createdAt: response.createdAt,
      };
    } catch (error) {
      if (
        error instanceof NotFoundException ||
        error instanceof BadRequestException
      ) {
        throw error;
      }
      throw new InternalServerErrorException(
        'An error occurred during the transfer',
      );
    }
  }
}
