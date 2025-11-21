import { Request, Response, NextFunction } from 'express';
import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { ValidationError } from '../utils/errors';

/**
 * Middleware to validate request body against DTO class
 */
export function validateDto(dtoClass: any) {
  return async (req: Request, res: Response, next: NextFunction) => {
    const dtoInstance = plainToInstance(dtoClass, req.body);
    const errors = await validate(dtoInstance, {
      whitelist: true,
      forbidNonWhitelisted: true,
    });

    if (errors.length > 0) {
      const messages = errors
        .map((error) => {
          if (error.constraints) {
            return Object.values(error.constraints);
          }
          return [];
        })
        .flat();

      throw new ValidationError(messages.join(', '));
    }

    req.body = dtoInstance;
    next();
  };
}
