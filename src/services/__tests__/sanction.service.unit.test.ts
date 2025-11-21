import { SanctionService } from '../sanction.service';
import { PrismaClient, SanctionType, SanctionStatus } from '@prisma/client';
import { CreateSanctionDto } from '../../dtos/create-sanction.dto';
import { NotFoundError, ConflictError } from '../../utils/errors';

// Mock PrismaClient
jest.mock('@prisma/client', () => {
  return {
    PrismaClient: jest.fn(),
    SanctionType: {
      NONE: 'NONE',
      SP1: 'SP1',
      SP2: 'SP2',
      SP3: 'SP3',
    },
    SanctionStatus: {
      PENDING: 'PENDING',
      APPROVED: 'APPROVED',
      REJECTED: 'REJECTED',
    },
  };
});

describe('SanctionService', () => {
  let sanctionService: SanctionService;
  let mockPrisma: any;

  beforeEach(() => {
    // Create mock Prisma client
    mockPrisma = {
      sanction: {
        create: jest.fn(),
        findMany: jest.fn(),
        findUnique: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
      },
    };

    sanctionService = new SanctionService(mockPrisma as PrismaClient);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('createSanction', () => {
    it('should create a new sanction successfully', async () => {
      const createDto: CreateSanctionDto = {
        nik: '12345',
        employeeName: 'John Doe',
        violationYear: 2024,
        sanctionType: SanctionType.SP1,
        warningLetterNumber: 'WL-2024-001',
        violationDescription: 'Late attendance',
      };

      const expectedSanction = {
        id: 'test-id',
        ...createDto,
        status: SanctionStatus.PENDING,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockPrisma.sanction.findUnique.mockResolvedValue(null);
      mockPrisma.sanction.create.mockResolvedValue(expectedSanction);

      const result = await sanctionService.createSanction(createDto);

      expect(mockPrisma.sanction.findUnique).toHaveBeenCalledWith({
        where: { warningLetterNumber: createDto.warningLetterNumber },
      });
      expect(mockPrisma.sanction.create).toHaveBeenCalledWith({
        data: createDto,
      });
      expect(result).toEqual(expectedSanction);
    });

    it('should throw ConflictError if warning letter number already exists', async () => {
      const createDto: CreateSanctionDto = {
        nik: '12345',
        employeeName: 'John Doe',
        violationYear: 2024,
        sanctionType: SanctionType.SP1,
        warningLetterNumber: 'WL-2024-001',
        violationDescription: 'Late attendance',
      };

      const existingSanction = {
        id: 'existing-id',
        ...createDto,
        status: SanctionStatus.PENDING,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockPrisma.sanction.findUnique.mockResolvedValue(existingSanction);

      await expect(sanctionService.createSanction(createDto)).rejects.toThrow(
        ConflictError
      );
      await expect(sanctionService.createSanction(createDto)).rejects.toThrow(
        "Warning letter number 'WL-2024-001' already exists"
      );
      expect(mockPrisma.sanction.create).not.toHaveBeenCalled();
    });
  });

  describe('getAllSanctions', () => {
    it('should return all sanctions ordered by createdAt desc', async () => {
      const mockSanctions = [
        {
          id: 'id-1',
          nik: '12345',
          employeeName: 'John Doe',
          violationYear: 2024,
          sanctionType: SanctionType.SP1,
          warningLetterNumber: 'WL-2024-001',
          violationDescription: 'Late attendance',
          status: SanctionStatus.PENDING,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 'id-2',
          nik: '67890',
          employeeName: 'Jane Smith',
          violationYear: 2024,
          sanctionType: SanctionType.SP2,
          warningLetterNumber: 'WL-2024-002',
          violationDescription: 'Unprofessional conduct',
          status: SanctionStatus.APPROVED,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ];

      mockPrisma.sanction.findMany.mockResolvedValue(mockSanctions);

      const result = await sanctionService.getAllSanctions();

      expect(mockPrisma.sanction.findMany).toHaveBeenCalledWith({
        orderBy: { createdAt: 'desc' },
      });
      expect(result).toEqual(mockSanctions);
      expect(result).toHaveLength(2);
    });

    it('should return empty array if no sanctions exist', async () => {
      mockPrisma.sanction.findMany.mockResolvedValue([]);

      const result = await sanctionService.getAllSanctions();

      expect(result).toEqual([]);
      expect(result).toHaveLength(0);
    });
  });

  describe('getSanctionById', () => {
    it('should return a sanction by ID', async () => {
      const mockSanction = {
        id: 'test-id',
        nik: '12345',
        employeeName: 'John Doe',
        violationYear: 2024,
        sanctionType: SanctionType.SP1,
        warningLetterNumber: 'WL-2024-001',
        violationDescription: 'Late attendance',
        status: SanctionStatus.PENDING,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockPrisma.sanction.findUnique.mockResolvedValue(mockSanction);

      const result = await sanctionService.getSanctionById('test-id');

      expect(mockPrisma.sanction.findUnique).toHaveBeenCalledWith({
        where: { id: 'test-id' },
      });
      expect(result).toEqual(mockSanction);
    });

    it('should throw NotFoundError if sanction does not exist', async () => {
      mockPrisma.sanction.findUnique.mockResolvedValue(null);

      await expect(
        sanctionService.getSanctionById('non-existent-id')
      ).rejects.toThrow(NotFoundError);
      await expect(
        sanctionService.getSanctionById('non-existent-id')
      ).rejects.toThrow("Sanction with ID 'non-existent-id' not found");
    });
  });

  describe('updateSanctionStatus', () => {
    it('should update sanction status successfully', async () => {
      const mockSanction = {
        id: 'test-id',
        nik: '12345',
        employeeName: 'John Doe',
        violationYear: 2024,
        sanctionType: SanctionType.SP1,
        warningLetterNumber: 'WL-2024-001',
        violationDescription: 'Late attendance',
        status: SanctionStatus.PENDING,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const updatedSanction = {
        ...mockSanction,
        status: SanctionStatus.APPROVED,
      };

      mockPrisma.sanction.findUnique.mockResolvedValue(mockSanction);
      mockPrisma.sanction.update.mockResolvedValue(updatedSanction);

      const result = await sanctionService.updateSanctionStatus(
        'test-id',
        SanctionStatus.APPROVED
      );

      expect(mockPrisma.sanction.findUnique).toHaveBeenCalledWith({
        where: { id: 'test-id' },
      });
      expect(mockPrisma.sanction.update).toHaveBeenCalledWith({
        where: { id: 'test-id' },
        data: { status: SanctionStatus.APPROVED },
      });
      expect(result.status).toBe(SanctionStatus.APPROVED);
    });

    it('should throw NotFoundError if sanction does not exist', async () => {
      mockPrisma.sanction.findUnique.mockResolvedValue(null);

      await expect(
        sanctionService.updateSanctionStatus(
          'non-existent-id',
          SanctionStatus.APPROVED
        )
      ).rejects.toThrow(NotFoundError);
      expect(mockPrisma.sanction.update).not.toHaveBeenCalled();
    });
  });

  describe('deleteSanction', () => {
    it('should delete a sanction successfully', async () => {
      const mockSanction = {
        id: 'test-id',
        nik: '12345',
        employeeName: 'John Doe',
        violationYear: 2024,
        sanctionType: SanctionType.SP1,
        warningLetterNumber: 'WL-2024-001',
        violationDescription: 'Late attendance',
        status: SanctionStatus.PENDING,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockPrisma.sanction.findUnique.mockResolvedValue(mockSanction);
      mockPrisma.sanction.delete.mockResolvedValue(mockSanction);

      await sanctionService.deleteSanction('test-id');

      expect(mockPrisma.sanction.findUnique).toHaveBeenCalledWith({
        where: { id: 'test-id' },
      });
      expect(mockPrisma.sanction.delete).toHaveBeenCalledWith({
        where: { id: 'test-id' },
      });
    });

    it('should throw NotFoundError if sanction does not exist', async () => {
      mockPrisma.sanction.findUnique.mockResolvedValue(null);

      await expect(
        sanctionService.deleteSanction('non-existent-id')
      ).rejects.toThrow(NotFoundError);
      expect(mockPrisma.sanction.delete).not.toHaveBeenCalled();
    });
  });
});
