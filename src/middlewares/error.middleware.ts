import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { Prisma } from '@prisma/client';

export function errorHandler(err: any, req: Request, res: Response, next: NextFunction) {
  if (err instanceof ZodError) {
    return res.status(400).json({ type: 'Validation_Error', errors: err.issues });
  }

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === 'P2002') {
      return res.status(400).json({ type: 'Conflict_Error', message: 'Користувач з таким email вже існує' });
    }
    if (err.code === 'P2025') {
      return res.status(404).json({ type: 'Not_Found', message: 'Запис не знайдено (можливо, його вже видалено)' });
    }
  }

  console.error(err);
  res.status(500).json({ type: 'Server_Error', message: 'Внутрішня помилка сервера' });
}