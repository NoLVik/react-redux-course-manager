import { prisma } from '../utils/prisma.js';

export class CourseService {

  static async getCourses(page: number, limit: number, search?: string, category?: string, sortBy: string = 'createdAt', order: 'asc' | 'desc' = 'desc') {

    const skip = (page - 1) * limit;

    const where: any = {};

    

    if (search) {

      where.OR = [

        { title: { contains: search, mode: 'insensitive' } },

        { author: { contains: search, mode: 'insensitive' } }

      ];

    }

    

    if (category && category !== 'All') {

      where.category = category;

    }

    const [courses, total] = await Promise.all([

      prisma.course.findMany({ 

        where, 

        skip, 

        take: limit, 

        orderBy: { [sortBy]: order } 

      }),

      prisma.course.count({ where })

    ]);



    return { courses, total, page, totalPages: Math.ceil(total / limit) };

  }

  static async createCourse(data: any) {

    return prisma.course.create({ data });

  }



  static async updateCourse(id: number, data: any) {

    return prisma.course.update({ where: { id }, data });

  }

  static async deleteCourse(id: number) {

    return prisma.course.delete({ where: { id } });

  }

}