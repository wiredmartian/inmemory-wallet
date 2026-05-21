import {
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsString,
  Min,
} from 'class-validator';

export class CreateTransferDto {
  @IsNumber()
  @IsPositive({ message: 'Amount must be a positive number' })
  @Min(0.01, { message: 'Amount must be at least 0.01' })
  amount: number;

  @IsString()
  @IsNotEmpty({ message: 'Source account number is required' })
  sourceAccountNumber: string;

  @IsString()
  @IsNotEmpty({ message: 'Target account number is required' })
  targetAccountNumber: string;
}
