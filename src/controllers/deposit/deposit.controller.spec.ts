import { Test, TestingModule } from '@nestjs/testing';
import { DepositController } from './deposit.controller';
import { DepositService } from '../../services/deposit/deposit.service';

describe('DepositController', () => {
  let controller: DepositController;
  let mockDepositService: jest.Mocked<Partial<DepositService>>;

  beforeEach(async () => {
    mockDepositService = {
      deposit: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [DepositController],
      providers: [
        {
          provide: DepositService,
          useValue: mockDepositService,
        },
      ],
    }).compile();

    controller = module.get<DepositController>(DepositController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
