import { Request, Response, NextFunction } from 'express';
import { CourseService } from '../services/course.service.js';

export class CourseController {
  static async getCourses(req: Request, res: Response, next: NextFunction) {
    try {
      const page = Number(req.query.page) || 1;
      const limit = Number(req.query.limit) || 10;
      const search = req.query.search as string;
      const category = req.query.category as string;
      const sortBy = (req.query.sortBy as string) || 'createdAt';
      const order = (req.query.order as 'asc' | 'desc') || 'desc';

      const data = await CourseService.getCourses(page, limit, search, category, sortBy, order);
      res.json(data);
    } catch (error) {
      next(error);
    }
  }

  static async createCourse(req: Request, res: Response, next: NextFunction) {
    try {
      const course = await CourseService.createCourse(req.body);
      res.status(201).json(course);
    } catch (error) {
      next(error);
    }
  }

  static async updateCourse(req: Request, res: Response, next: NextFunction) {
    try {
      const course = await CourseService.updateCourse(Number(req.params.id), req.body);
      res.json(course);
    } catch (error) {
      next(error);
    }
  }

  static async deleteCourse(req: Request, res: Response, next: NextFunction) {
    try {
      await CourseService.deleteCourse(Number(req.params.id));
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
}