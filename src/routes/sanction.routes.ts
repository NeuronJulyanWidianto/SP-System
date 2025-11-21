import { Router } from 'express';
import { SanctionController } from '../controllers/sanction.controller';
import { validateDto } from '../middleware/validation.middleware';
import { CreateSanctionDto } from '../dtos/create-sanction.dto';
import { UpdateSanctionStatusDto } from '../dtos/update-sanction-status.dto';

export function createSanctionRoutes(
  sanctionController: SanctionController
): Router {
  const router = Router();

  // POST /api/sanctions - Create new sanction
  router.post(
    '/',
    validateDto(CreateSanctionDto),
    sanctionController.createSanction
  );

  // GET /api/sanctions - Get all sanctions
  router.get('/', sanctionController.getAllSanctions);

  // GET /api/sanctions/:id - Get single sanction
  router.get('/:id', sanctionController.getSanctionById);

  // PATCH /api/sanctions/:id/status - Update sanction status
  router.patch(
    '/:id/status',
    validateDto(UpdateSanctionStatusDto),
    sanctionController.updateSanctionStatus
  );

  return router;
}
