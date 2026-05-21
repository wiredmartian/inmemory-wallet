import { Test, TestingModule } from '@nestjs/testing';
import { WalletController } from './wallet.controller';
import { WalletService } from '../../services/wallet/wallet.service';
import { TransferService } from '../../services/transfer/transfer.service';
import { DepositService } from '../../services/deposit/deposit.service';

describe('WalletController', () => {
  let controller: WalletController;
  let mockWalletService: {
    findById: jest.Mock;
    findByAccountNumber: jest.Mock;
    getTransactions: jest.Mock;
  };
  let mockTransferService: {
    transfer: jest.Mock;
  };
  let mockDepositService: {
    deposit: jest.Mock;
  };

  beforeEach(async () => {
    mockWalletService = {
      findById: jest.fn(),
      findByAccountNumber: jest.fn(),
      getTransactions: jest.fn(),
    };
    mockTransferService = {
      transfer: jest.fn(),
    };
    mockDepositService = {
      deposit: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [WalletController],
      providers: [
        {
          provide: WalletService,
          useValue: mockWalletService,
        },
        {
          provide: TransferService,
          useValue: mockTransferService,
        },
        {
          provide: DepositService,
          useValue: mockDepositService,
        },
      ],
    }).compile();

    controller = module.get<WalletController>(WalletController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findById', () => {
    it('should call walletService.findById', async () => {
      const mockResult = { id: 'wallet-123', balance: 100 };
      mockWalletService.findById.mockResolvedValue(mockResult);

      const result = await controller.findById('wallet-123');

      expect(mockWalletService.findById).toHaveBeenCalledWith('wallet-123');
      expect(result).toEqual(mockResult);
    });
  });

  describe('findByAccountNumber', () => {
    it('should call walletService.findByAccountNumber', async () => {
      const mockResult = { id: 'wallet-123', accountNumber: '1234567890' };
      mockWalletService.findByAccountNumber.mockResolvedValue(mockResult);

      const result = await controller.findByAccountNumber('1234567890');

      expect(mockWalletService.findByAccountNumber).toHaveBeenCalledWith(
        '1234567890',
      );
      expect(result).toEqual(mockResult);
    });
  });

  describe('getTransactions', () => {
    it('should call walletService.getTransactions', async () => {
      const mockResult = {
        id: 'wallet-123',
        deposits: [],
        transfers: [],
      };
      mockWalletService.getTransactions.mockResolvedValue(mockResult);

      const result = await controller.getTransactions('wallet-123');

      expect(mockWalletService.getTransactions).toHaveBeenCalledWith(
        'wallet-123',
      );
      expect(result).toEqual(mockResult);
    });
  });

  describe('deposit', () => {
    it('should call depositService.deposit', async () => {
      const mockResult = { id: 'dep-123', amount: 100 };
      mockDepositService.deposit.mockReturnValue(mockResult);

      const result = controller.create({
        accountNumber: '1234567890',
        amount: 100,
      });

      expect(mockDepositService.deposit).toHaveBeenCalledWith({
        accountNumber: '1234567890',
        amount: 100,
      });
      expect(result).toEqual(mockResult);
    });
  });

  describe('transfer', () => {
    it('should call transferService.transfer', async () => {
      const mockResult = { id: 'trans-123', amount: 50 };
      mockTransferService.transfer.mockResolvedValue(mockResult);

      const result = await controller.transfer({
        sourceAccountNumber: '1111111111',
        targetAccountNumber: '2222222222',
        amount: 50,
      });

      expect(mockTransferService.transfer).toHaveBeenCalledWith({
        sourceAccountNumber: '1111111111',
        targetAccountNumber: '2222222222',
        amount: 50,
      });
      expect(result).toEqual(mockResult);
    });
  });
});
