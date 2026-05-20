import { Test, TestingModule } from '@nestjs/testing';
import { TransferService } from './transfer.service';
import { BadRequestException, NotFoundException } from '@nestjs/common';
import type { CustomerRepository } from '../../repository/customer-repository';
import type { TransferRepository } from '../../repository/transfer-repository';

describe('TransferService', () => {
  let service: TransferService;
  let mockCustomerRepository: jest.Mocked<CustomerRepository>;
  let mockTransferRepository: jest.Mocked<TransferRepository>;

  const sourceCustomer = {
    id: 'source-id',
    name: 'John',
    surname: 'Doe',
    email: 'john@example.com',
    balance: 500,
    accountNumber: '1111111111',
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const targetCustomer = {
    id: 'target-id',
    name: 'Jane',
    surname: 'Smith',
    email: 'jane@example.com',
    balance: 100,
    accountNumber: '2222222222',
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  beforeEach(async () => {
    mockCustomerRepository = {
      findById: jest.fn(),
      findByAccountNumber: jest.fn(),
      findByEmail: jest.fn(),
      create: jest.fn(),
    };

    mockTransferRepository = {
      transfer: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TransferService,
        {
          provide: 'CustomerRepository',
          useValue: mockCustomerRepository,
        },
        {
          provide: 'TransferRepository',
          useValue: mockTransferRepository,
        },
      ],
    }).compile();

    service = module.get<TransferService>(TransferService);
  });

  describe('transfer', () => {
    it('should transfer funds between accounts', async () => {
      mockCustomerRepository.findByAccountNumber
        .mockResolvedValueOnce(sourceCustomer)
        .mockResolvedValueOnce(targetCustomer);

      mockTransferRepository.transfer.mockResolvedValue({
        id: 'transfer-1',
        fromAccountNumber: '1111111111',
        toAccountNumber: '2222222222',
        amount: 100,
        createdAt: new Date(),
      });

      const result = await service.transfer({
        sourceNumber: '1111111111',
        targetNumber: '2222222222',
        amount: 100,
      });

      expect(result).toEqual({
        id: 'transfer-1',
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
        amount: 100,
        createdAt: expect.any(Date) as unknown,
      });
      expect(mockCustomerRepository.findByAccountNumber.mock.calls[0]).toEqual([
        '1111111111',
      ]);
      expect(mockCustomerRepository.findByAccountNumber.mock.calls[1]).toEqual([
        '2222222222',
      ]);
      expect(mockTransferRepository.transfer.mock.calls[0]).toEqual([
        {
          amount: 100,
          createdAt: expect.any(Date) as unknown,
          fromAccountNumber: '1111111111',
          id: expect.any(String) as unknown,
          toAccountNumber: '2222222222',
        },
      ]);
    });

    it('should throw NotFoundException when source account not found', async () => {
      mockCustomerRepository.findByAccountNumber.mockResolvedValue(null);

      await expect(
        service.transfer({
          sourceNumber: 'invalid',
          targetNumber: '2222222222',
          amount: 100,
        }),
      ).rejects.toThrow(NotFoundException);
    });

    it('should throw NotFoundException when target account not found', async () => {
      mockCustomerRepository.findByAccountNumber
        .mockResolvedValueOnce(sourceCustomer)
        .mockResolvedValueOnce(null);

      await expect(
        service.transfer({
          sourceNumber: '1111111111',
          targetNumber: 'invalid',
          amount: 100,
        }),
      ).rejects.toThrow(NotFoundException);
    });

    it('should throw BadRequestException when insufficient funds', async () => {
      mockCustomerRepository.findByAccountNumber
        .mockResolvedValueOnce({ ...sourceCustomer, balance: 50 })
        .mockResolvedValueOnce(targetCustomer);

      await expect(
        service.transfer({
          sourceNumber: '1111111111',
          targetNumber: '2222222222',
          amount: 100,
        }),
      ).rejects.toThrow(BadRequestException);
    });
  });
});
