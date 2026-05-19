import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { CreateDepositDto } from '../../dto/create-deposit.dto';
import type { DepositRepository } from '../../repository/desposit-respository';

@Injectable()
export class DepositService {
  constructor(
    @Inject('DepositRepository')
    private readonly depositRepository: DepositRepository,
  ) {}

  create(createDepositDto: CreateDepositDto): { message: string } {
    try {
      this.depositRepository.deposit(
        createDepositDto.amount,
        createDepositDto.accountNumber,
      );
      return {
        message: `Successfully deposited ${createDepositDto.amount} to account ${createDepositDto.accountNumber}`,
      };
    } catch (error) {
      if (error instanceof Error && error.message === 'Account not found') {
        throw new NotFoundException(
          `Account with number ${createDepositDto.accountNumber} not found`,
        );
      }
      throw error;
    }
  }
}
