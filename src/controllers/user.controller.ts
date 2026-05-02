import { Request, Response, NextFunction } from 'express';
import { UserService } from '../services/user.service.js';
import { userSchema, querySchema } from '../validations/user.validation.js';

export class UserController {
  static async getUsers(req: Request, res: Response, next: NextFunction) {
    try {
      const { page, limit, search, sortBy, order } = querySchema.parse(req.query);
      const data = await UserService.getUsers(Number(page), Number(limit), search, sortBy, order as 'asc' | 'desc');
      res.json(data);
    } catch (error) {
      next(error);
    }
  }

  static async createUser(req: Request, res: Response, next: NextFunction) {
    try {
      const validatedData = userSchema.parse(req.body);
      const user = await UserService.createUser(validatedData);
      res.status(201).json(user);
    } catch (error) {
      next(error);
    }
  }
  static async deleteUser(req: Request, res: Response, next: NextFunction) {
    try {
      const id = Number(req.params.id);
      await UserService.deleteUser(id);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
  static async updateUser(req: Request, res: Response, next: NextFunction) {
    try {
      const id = Number(req.params.id);
      const validatedData = userSchema.parse(req.body);
      const user = await UserService.updateUser(id, validatedData);
      res.json(user);
    } catch (error) {
      next(error);
    }
  }
}