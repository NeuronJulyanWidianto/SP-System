export enum SanctionType {
  NONE = 'NONE',
  SP1 = 'SP1',
  SP2 = 'SP2',
  SP3 = 'SP3',
}

export enum SanctionStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
}

export interface Sanction {
  id: string;
  nik: string;
  employeeName: string;
  violationYear: number;
  sanctionType: SanctionType;
  warningLetterNumber: string;
  violationDescription: string;
  status: SanctionStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CreateSanctionDto {
  nik: string;
  employeeName: string;
  violationYear: number;
  sanctionType: SanctionType;
  warningLetterNumber: string;
  violationDescription: string;
}

export interface UpdateSanctionStatusDto {
  status: SanctionStatus;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface ApiError {
  success: false;
  error: {
    message: string;
  };
}
