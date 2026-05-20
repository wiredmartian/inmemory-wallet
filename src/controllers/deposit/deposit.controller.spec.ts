import { Test, TestingModule } from '@nestjs/testing';
import { DepositController } from './deposit.controller';
import { DepositService } from '../../services/deposit/deposit.service';

describe('DepositController', () => {
  let controller: DepositController;
  let mockService: jest.Mocked<Partial<DepositService>>;

  beforeEach(async () => {
    mockService = {
      deposit: jest.fn(),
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
      const depositResponse = {
        id: 'deposit-1',
        accountNumber: '1234567890',
        amount: 100,
        newBalance: 200,
        createdAt: new Date(),
      };

      mockService.deposit!.mockReturnValue(depositResponse);

      const result = controller.create({
        amount: 100,
        accountNumber: '1234567890',
      });

      expect(result).toEqual(depositResponse);
    });
  });
});
