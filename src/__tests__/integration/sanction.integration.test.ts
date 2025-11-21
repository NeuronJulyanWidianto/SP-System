import request from 'supertest';
import express, { Express } from 'express';
import { PrismaClient, SanctionType } from '@prisma/client';
import 'express-async-errors';
import { SanctionService } from '../../services/sanction.service';
import { SanctionController } from '../../controllers/sanction.controller';
import { createSanctionRoutes } from '../../routes/sanction.routes';
import { errorHandler } from '../../middleware/error.middleware';

describe('Sanction Registration Endpoint - Integration Tests', () => {
  let app: Express;
  let prisma: PrismaClient;
  let sanctionService: SanctionService;
  let sanctionController: SanctionController;

  beforeAll(async () => {
    // Initialize Prisma client
    prisma = new PrismaClient();

    // Initialize services and controllers
    sanctionService = new SanctionService(prisma);
    sanctionController = new SanctionController(sanctionService);

    // Setup Express app
    app = express();
    app.use(express.json());
    app.use('/api/sanctions', createSanctionRoutes(sanctionController));
    app.use(errorHandler);

    // Connect to test database
    await prisma.$connect();
  });

  afterAll(async () => {
    // Cleanup: Delete all test data
    await prisma.sanction.deleteMany({});
    await prisma.$disconnect();
  });

  beforeEach(async () => {
    // Clear all sanctions before each test
    await prisma.sanction.deleteMany({});
  });

  describe('POST /api/sanctions', () => {
    it('should create a new sanction with valid data', async () => {
      const validData = {
        nik: '12345',
        employeeName: 'John Doe',
        violationYear: 2024,
        sanctionType: SanctionType.SP1,
        warningLetterNumber: 'WL-2024-001',
        violationDescription: 'Repeated late attendance without valid reason',
      };

      const response = await request(app)
        .post('/api/sanctions')
        .send(validData)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe('Sanction created successfully');
      expect(response.body.data).toMatchObject({
        nik: validData.nik,
        employeeName: validData.employeeName,
        violationYear: validData.violationYear,
        sanctionType: validData.sanctionType,
        warningLetterNumber: validData.warningLetterNumber,
        violationDescription: validData.violationDescription,
        status: 'PENDING',
      });
      expect(response.body.data.id).toBeDefined();
      expect(response.body.data.createdAt).toBeDefined();
      expect(response.body.data.updatedAt).toBeDefined();
    });

    it('should return 422 when NIK is missing', async () => {
      const invalidData = {
        employeeName: 'John Doe',
        violationYear: 2024,
        sanctionType: SanctionType.SP1,
        warningLetterNumber: 'WL-2024-002',
        violationDescription: 'Late attendance',
      };

      const response = await request(app)
        .post('/api/sanctions')
        .send(invalidData)
        .expect(422);

      expect(response.body.success).toBe(false);
      expect(response.body.error.message).toContain('NIK is required');
    });

    it('should return 422 when employee name is missing', async () => {
      const invalidData = {
        nik: '12345',
        violationYear: 2024,
        sanctionType: SanctionType.SP1,
        warningLetterNumber: 'WL-2024-003',
        violationDescription: 'Late attendance',
      };

      const response = await request(app)
        .post('/api/sanctions')
        .send(invalidData)
        .expect(422);

      expect(response.body.success).toBe(false);
      expect(response.body.error.message).toContain('Employee name is required');
    });

    it('should return 422 when violation year is not an integer', async () => {
      const invalidData = {
        nik: '12345',
        employeeName: 'John Doe',
        violationYear: 'invalid',
        sanctionType: SanctionType.SP1,
        warningLetterNumber: 'WL-2024-004',
        violationDescription: 'Late attendance',
      };

      const response = await request(app)
        .post('/api/sanctions')
        .send(invalidData)
        .expect(422);

      expect(response.body.success).toBe(false);
      expect(response.body.error.message).toContain('Violation year must be an integer');
    });

    it('should return 422 when sanction type is invalid', async () => {
      const invalidData = {
        nik: '12345',
        employeeName: 'John Doe',
        violationYear: 2024,
        sanctionType: 'INVALID_TYPE',
        warningLetterNumber: 'WL-2024-005',
        violationDescription: 'Late attendance',
      };

      const response = await request(app)
        .post('/api/sanctions')
        .send(invalidData)
        .expect(422);

      expect(response.body.success).toBe(false);
      expect(response.body.error.message).toContain('Sanction type must be one of');
    });

    it('should return 422 when warning letter number is missing', async () => {
      const invalidData = {
        nik: '12345',
        employeeName: 'John Doe',
        violationYear: 2024,
        sanctionType: SanctionType.SP1,
        violationDescription: 'Late attendance',
      };

      const response = await request(app)
        .post('/api/sanctions')
        .send(invalidData)
        .expect(422);

      expect(response.body.success).toBe(false);
      expect(response.body.error.message).toContain('Warning letter number is required');
    });

    it('should return 422 when violation description is missing', async () => {
      const invalidData = {
        nik: '12345',
        employeeName: 'John Doe',
        violationYear: 2024,
        sanctionType: SanctionType.SP1,
        warningLetterNumber: 'WL-2024-006',
      };

      const response = await request(app)
        .post('/api/sanctions')
        .send(invalidData)
        .expect(422);

      expect(response.body.success).toBe(false);
      expect(response.body.error.message).toContain('Violation description is required');
    });

    it('should return 409 when warning letter number already exists', async () => {
      const validData = {
        nik: '12345',
        employeeName: 'John Doe',
        violationYear: 2024,
        sanctionType: SanctionType.SP1,
        warningLetterNumber: 'WL-2024-007',
        violationDescription: 'Late attendance',
      };

      // Create first sanction
      await request(app).post('/api/sanctions').send(validData).expect(201);

      // Try to create duplicate
      const response = await request(app)
        .post('/api/sanctions')
        .send(validData)
        .expect(409);

      expect(response.body.success).toBe(false);
      expect(response.body.error.message).toContain('already exists');
    });

    it('should create sanctions with different sanction types', async () => {
      const sanctionTypes = [
        SanctionType.NONE,
        SanctionType.SP1,
        SanctionType.SP2,
        SanctionType.SP3,
      ];

      for (let i = 0; i < sanctionTypes.length; i++) {
        const data = {
          nik: `1234${i}`,
          employeeName: `Employee ${i}`,
          violationYear: 2024,
          sanctionType: sanctionTypes[i],
          warningLetterNumber: `WL-2024-${100 + i}`,
          violationDescription: `Violation type ${i}`,
        };

        const response = await request(app)
          .post('/api/sanctions')
          .send(data)
          .expect(201);

        expect(response.body.data.sanctionType).toBe(sanctionTypes[i]);
      }
    });

    it('should validate violation year minimum value', async () => {
      const invalidData = {
        nik: '12345',
        employeeName: 'John Doe',
        violationYear: 1999,
        sanctionType: SanctionType.SP1,
        warningLetterNumber: 'WL-2024-008',
        violationDescription: 'Late attendance',
      };

      const response = await request(app)
        .post('/api/sanctions')
        .send(invalidData)
        .expect(422);

      expect(response.body.success).toBe(false);
      expect(response.body.error.message).toContain('Violation year must be at least 2000');
    });
  });
});
