import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import 'express-async-errors';
import 'reflect-metadata';
import { SanctionService } from './services/sanction.service';
import { SanctionController } from './controllers/sanction.controller';
import { createSanctionRoutes } from './routes/sanction.routes';
import { errorHandler, notFoundHandler } from './middleware/error.middleware';
import prisma from './config/database';

export function createApp(): Express {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Health check endpoint
  app.get('/health', (req: Request, res: Response) => {
    res.status(200).json({
      success: true,
      message: 'Server is running',
      timestamp: new Date().toISOString(),
    });
  });

  // Initialize services and controllers
  const sanctionService = new SanctionService(prisma);
  const sanctionController = new SanctionController(sanctionService);

  // Routes
  app.use('/api/sanctions', createSanctionRoutes(sanctionController));

  // Error handling
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
