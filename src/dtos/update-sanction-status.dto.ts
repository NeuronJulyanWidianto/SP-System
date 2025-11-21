import { IsEnum, IsNotEmpty } from 'class-validator';
import { SanctionStatus } from '@prisma/client';

export class UpdateSanctionStatusDto {
  @IsNotEmpty({ message: 'Status is required' })
  @IsEnum(SanctionStatus, { message: 'Status must be one of: PENDING, APPROVED, REJECTED' })
  status!: SanctionStatus;
}
