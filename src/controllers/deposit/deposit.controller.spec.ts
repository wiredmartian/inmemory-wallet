import { Test, TestingModule } from '@nestjs/testing';
import { DepositController } from './deposit.controller';
import { DepositService } from '../../services/deposit/deposit.service';
import type { DepositResponse } from '../../dto/deposit-response.dto';
import type { CreateDepositDto } from '../../dto/create-deposit.dto';

describe('DepositController', () => {
  let controller: DepositController;
  let mockService: {
    deposit: jest.Mock<DepositResponse>;
  };

  beforeEach(async () => {
    mockService = {
      deposit: jest.fn<DepositResponse, [CreateDepositDto]>(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [DepositController],
      providers: [
        {
          provide: DepositService,
          useValue: mockService,
        },
      ],
    }).compile();

    controller = module.get<DepositController>(DepositController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should deposit funds', () => {
      const depositResponse: DepositResponse = {
        id: 'deposit-1',
        accountNumber: '1234567890',
        amount: 100,
        newBalance: 200,
        createdAt: new Date(),
      };

      mockService.deposit.mockReturnValue(depositResponse);

      const result = controller.create({
        amount: 100,
        accountNumber: '1234567890',
      });

      expect(result).toEqual(depositResponse);
    });
  });
});
