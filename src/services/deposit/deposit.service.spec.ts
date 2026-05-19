import { Test, TestingModule } from '@nestjs/testing';
import { DepositService } from './deposit.service';
import type { DepositRepository } from '../../repository/desposit-respository';

describe('DepositService', () => {
  let service: DepositService;
  let mockDepositRepository: jest.Mocked<DepositRepository>;

  beforeEach(async () => {
    mockDepositRepository = {
      deposit: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DepositService,
        {
          provide: 'DepositRepository',
          useValue: mockDepositRepository,
        },
      ],
    }).compile();

    service = module.get<DepositService>(DepositService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
