import { PrismaClient, Sanction, SanctionStatus } from '@prisma/client';
import { CreateSanctionDto } from '../dtos/create-sanction.dto';
import { NotFoundError, ConflictError } from '../utils/errors';

export class SanctionService {
  constructor(private prisma: PrismaClient) {}

  /**
   * Create a new sanction record
   */
  async createSanction(data: CreateSanctionDto): Promise<Sanction> {
    // Check if warning letter number already exists
    const existingSanction = await this.prisma.sanction.findUnique({
      where: { warningLetterNumber: data.warningLetterNumber },
    });

    if (existingSanction) {
      throw new ConflictError(
        `Warning letter number '${data.warningLetterNumber}' already exists`
      );
    }

    const sanction = await this.prisma.sanction.create({
      data: {
        nik: data.nik,
        employeeName: data.employeeName,
        violationYear: data.violationYear,
        sanctionType: data.sanctionType,
        warningLetterNumber: data.warningLetterNumber,
        violationDescription: data.violationDescription,
      },
    });

    return sanction;
  }

  /**
   * Get all sanctions
   */
  async getAllSanctions(): Promise<Sanction[]> {
    const sanctions = await this.prisma.sanction.findMany({
      orderBy: { createdAt: 'desc' },
    });

    return sanctions;
  }

  /**
   * Get a single sanction by ID
   */
  async getSanctionById(id: string): Promise<Sanction> {
    const sanction = await this.prisma.sanction.findUnique({
      where: { id },
    });

    if (!sanction) {
      throw new NotFoundError(`Sanction with ID '${id}' not found`);
    }

    return sanction;
  }

  /**
   * Update sanction status (approve/reject)
   */
  async updateSanctionStatus(
    id: string,
    status: SanctionStatus
  ): Promise<Sanction> {
    // Check if sanction exists
    const existingSanction = await this.prisma.sanction.findUnique({
      where: { id },
    });

    if (!existingSanction) {
      throw new NotFoundError(`Sanction with ID '${id}' not found`);
    }

    const updatedSanction = await this.prisma.sanction.update({
      where: { id },
      data: { status },
    });

    return updatedSanction;
  }

  /**
   * Delete a sanction (optional - for testing purposes)
   */
  async deleteSanction(id: string): Promise<void> {
    const existingSanction = await this.prisma.sanction.findUnique({
      where: { id },
    });

    if (!existingSanction) {
      throw new NotFoundError(`Sanction with ID '${id}' not found`);
    }

    await this.prisma.sanction.delete({
      where: { id },
    });
  }
}
