import { Sanction } from '@prisma/client';

export interface SanctionResponse {
  id: string;
  nik: string;
  employeeName: string;
  violationYear: number;
  sanctionType: string;
  warningLetterNumber: string;
  violationDescription: string;
  status: string;
  createdAt: Date;
  updatedAt: Date;
}

export class SanctionResponseDto {
  static fromEntity(sanction: Sanction): SanctionResponse {
    return {
      id: sanction.id,
      nik: sanction.nik,
      employeeName: sanction.employeeName,
      violationYear: sanction.violationYear,
      sanctionType: sanction.sanctionType,
      warningLetterNumber: sanction.warningLetterNumber,
      violationDescription: sanction.violationDescription,
      status: sanction.status,
      createdAt: sanction.createdAt,
      updatedAt: sanction.updatedAt,
    };
  }

  static fromEntities(sanctions: Sanction[]): SanctionResponse[] {
    return sanctions.map((sanction) => this.fromEntity(sanction));
  }
}
