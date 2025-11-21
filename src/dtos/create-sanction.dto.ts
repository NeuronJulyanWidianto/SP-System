import { IsString, IsInt, IsEnum, IsNotEmpty, Min, MaxLength } from 'class-validator';
import { SanctionType } from '@prisma/client';

export class CreateSanctionDto {
  @IsNotEmpty({ message: 'NIK is required' })
  @IsString({ message: 'NIK must be a string' })
  @MaxLength(50, { message: 'NIK must not exceed 50 characters' })
  nik!: string;

  @IsNotEmpty({ message: 'Employee name is required' })
  @IsString({ message: 'Employee name must be a string' })
  @MaxLength(200, { message: 'Employee name must not exceed 200 characters' })
  employeeName!: string;

  @IsNotEmpty({ message: 'Violation year is required' })
  @IsInt({ message: 'Violation year must be an integer' })
  @Min(2000, { message: 'Violation year must be at least 2000' })
  violationYear!: number;

  @IsNotEmpty({ message: 'Sanction type is required' })
  @IsEnum(SanctionType, { message: 'Sanction type must be one of: NONE, SP1, SP2, SP3' })
  sanctionType!: SanctionType;

  @IsNotEmpty({ message: 'Warning letter number is required' })
  @IsString({ message: 'Warning letter number must be a string' })
  @MaxLength(100, { message: 'Warning letter number must not exceed 100 characters' })
  warningLetterNumber!: string;

  @IsNotEmpty({ message: 'Violation description is required' })
  @IsString({ message: 'Violation description must be a string' })
  violationDescription!: string;
}
