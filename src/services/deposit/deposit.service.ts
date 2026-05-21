import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { CreateDepositDto } from '../../dto/create-deposit.dto';
import type { DepositRepository } from '../../repository/deposit-repository';
import type { DepositResponse } from '../../dto/deposit-response.dto';

@Injectable()
export class DepositService {
  constructor(
    @Inject('DepositRepository')
    private readonly depositRepository: DepositRepository,
  ) {}

  deposit(createDepositDto: CreateDepositDto): DepositResponse {
    try {
      const result = this.depositRepository.deposit(
        createDepositDto.accountNumber,
        createDepositDto.amount,
      );

      return {
        id: result.id,
        accountNumber: createDepositDto.accountNumber,
        amount: result.amount,
        newBalance: result.newBalance,
        createdAt: result.createdAt,
      };
    } catch (error) {
      if (error instanceof Error && error.message === 'Account not found') {
        throw new NotFoundException(
          `Account ${createDepositDto.accountNumber} not found`,
        );
      }
      throw error;
    }
  }
}
