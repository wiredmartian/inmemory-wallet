import {
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsString,
  Min,
} from 'class-validator';

export class CreateDepositDto {
  @IsNumber()
  @IsPositive({ message: 'Amount must be a positive number' })
  @Min(0.01, { message: 'Amount must be at least 0.01' })
  amount: number;

  @IsString()
  @IsNotEmpty({ message: 'Account number is required' })
  accountNumber: string;
}
