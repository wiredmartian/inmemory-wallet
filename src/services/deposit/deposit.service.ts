import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { CreateDepositDto } from '../../dto/create-deposit.dto';
import type { DepositRepository } from '../../repository/desposit-respository';
import { DepositResponse } from 'src/dto/deposit-response.dto';

@Injectable()
export class DepositService {
  constructor(
    @Inject('DepositRepository')
    private readonly depositRepository: DepositRepository,
  ) {}

  deposit(createDepositDto: CreateDepositDto): DepositResponse {
    try {
      const { id, accountNumber, amount, balance, createdAt } =
        this.depositRepository.deposit(
          createDepositDto.amount,
          createDepositDto.accountNumber,
        );
      return {
        id,
        accountNumber,
        amount,
        newBalance: balance,
        createdAt,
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
