import { Request, Response, NextFunction } from 'express';
import { SanctionService } from '../services/sanction.service';
import { CreateSanctionDto } from '../dtos/create-sanction.dto';
import { UpdateSanctionStatusDto } from '../dtos/update-sanction-status.dto';
import { SanctionResponseDto } from '../dtos/sanction-response.dto';

export class SanctionController {
  constructor(private sanctionService: SanctionService) {}

  /**
   * POST /api/sanctions
   * Create a new sanction
   */
  createSanction = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const dto: CreateSanctionDto = req.body;
      const sanction = await this.sanctionService.createSanction(dto);
      const response = SanctionResponseDto.fromEntity(sanction);

      res.status(201).json({
        success: true,
        message: 'Sanction created successfully',
        data: response,
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * GET /api/sanctions
   * Get all sanctions
   */
  getAllSanctions = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const sanctions = await this.sanctionService.getAllSanctions();
      const response = SanctionResponseDto.fromEntities(sanctions);

      res.status(200).json({
        success: true,
        message: 'Sanctions retrieved successfully',
        data: response,
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * GET /api/sanctions/:id
   * Get a single sanction by ID
   */
  getSanctionById = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const { id } = req.params;
      const sanction = await this.sanctionService.getSanctionById(id);
      const response = SanctionResponseDto.fromEntity(sanction);

      res.status(200).json({
        success: true,
        message: 'Sanction retrieved successfully',
        data: response,
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * PATCH /api/sanctions/:id/status
   * Update sanction status
   */
  updateSanctionStatus = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const { id } = req.params;
      const dto: UpdateSanctionStatusDto = req.body;
      const sanction = await this.sanctionService.updateSanctionStatus(
        id,
        dto.status
      );
      const response = SanctionResponseDto.fromEntity(sanction);

      res.status(200).json({
        success: true,
        message: 'Sanction status updated successfully',
        data: response,
      });
    } catch (error) {
      next(error);
    }
  };
}
