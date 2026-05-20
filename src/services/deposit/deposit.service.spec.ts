import { Test, TestingModule } from '@nestjs/testing';
import { DepositService } from './deposit.service';
import { NotFoundException } from '@nestjs/common';
import type { DepositRepository } from '../../repository/deposit-repository';

describe('DepositService', () => {
  let service: DepositService;
  let mockRepository: jest.Mocked<DepositRepository>;

  beforeEach(async () => {
    mockRepository = {
      deposit: jest.fn(),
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
        accountNumber: '1234567890',
        amount: 100,
        balance: 200,
        createdAt: new Date('2024-01-01'),
      });

      const result = service.deposit({
        amount: 100,
        accountNumber: '1234567890',
      });

      expect(result).toEqual({
        id: 'deposit-1',
        accountNumber: '1234567890',
        amount: 100,
        newBalance: 200,
        createdAt: new Date('2024-01-01'),
      });
      expect(mockRepository.deposit.mock.calls[0]).toEqual([100, '1234567890']);
    });

    it('should throw NotFoundException when account not found', () => {
      mockRepository.deposit.mockImplementation(() => {
        throw new Error('Account not found');
      });

      expect(() =>
        service.deposit({
          amount: 100,
          accountNumber: 'invalid',
        }),
      ).toThrow(NotFoundException);
    });
  });
});
