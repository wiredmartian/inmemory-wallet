import { Test, TestingModule } from '@nestjs/testing';
import { TransferController } from './transfer.controller';
import { TransferService } from '../../services/transfer/transfer.service';
import type { TransferResponse } from '../../dto/transfer-response.dto';
import type { CreateTransferDto } from '../../dto/create-transfer.dto';

describe('TransferController', () => {
  let controller: TransferController;
  let mockService: {
    transfer: jest.Mock<Promise<TransferResponse>>;
  };

  beforeEach(async () => {
    mockService = {
      transfer: jest.fn<Promise<TransferResponse>, [CreateTransferDto]>(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [TransferController],
      providers: [
        {
          provide: TransferService,
          useValue: mockService,
        },
      ],
    }).compile();

    controller = module.get<TransferController>(TransferController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('transfer', () => {
    it('should transfer funds between accounts', async () => {
      const transferResponse: TransferResponse = {
        id: 'transfer-1',
        amount: 100,
        from: {
          accountNumber: '1111111111',
          name: 'John',
          surname: 'Doe',
        },
        to: {
          accountNumber: '2222222222',
          name: 'Jane',
          surname: 'Smith',
        },
        createdAt: new Date(),
      };

      mockService.transfer.mockResolvedValue(transferResponse);

      const result = await controller.transfer({
        sourceNumber: '1111111111',
        targetNumber: '2222222222',
        amount: 100,
      });

      expect(result).toEqual(transferResponse);
    });
  });
});
