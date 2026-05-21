import { Test, TestingModule } from '@nestjs/testing';
import { DepositService } from './deposit.service';
import { NotFoundException } from '@nestjs/common';
import type { DepositRepository } from '../../repository/deposit-repository';
import type { Deposit } from '../../repository/database';

describe('DepositService', () => {
  let service: DepositService;
  let mockRepository: {
    deposit: jest.Mock<Deposit & { newBalance: number }>;
  };

  beforeEach(async () => {
    mockRepository = {
      deposit: jest.fn<Deposit & { newBalance: number }, [string, number]>(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DepositService,
        {
          provide: 'DepositRepository',
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<DepositService>(DepositService);
  });

  describe('deposit', () => {
    it('should deposit funds and return response', () => {
      mockRepository.deposit.mockReturnValue({
        id: 'deposit-1',
        amount: 100,
        newBalance: 200,
        createdAt: new Date('2024-01-01'),
      });

      const result = service.deposit({
        amount: 100,
        accountNumber: '1234567890',
      });

      expect(result.id).toBe('deposit-1');
      expect(result.amount).toBe(100);
      expect(result.newBalance).toBe(200);
      expect(result.accountNumber).toBe('1234567890');
      expect(mockRepository.deposit.mock.calls[0]).toEqual(['1234567890', 100]);
    });

    it('should throw NotFoundException when account not found', () => {
      mockRepository.deposit.mockImplementation(() => {
        throw new Error('Account not found');
      });

      expect(() =>
        service.deposit({
          amount: 100,
          accountNumber: '0000000000',
        }),
      ).toThrow(NotFoundException);
    });
  });
});
