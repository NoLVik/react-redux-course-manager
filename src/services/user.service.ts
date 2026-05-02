import { PrismaClient } from '@prisma/client';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';

const connectionString = process.env.DATABASE_URL;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({ adapter });

export class UserService {
  static async getUsers(page: number, limit: number, search?: string, sortBy: string = 'createdAt', order: 'asc' | 'desc' = 'desc') {
    const skip = (page - 1) * limit;
    const where = search 
      ? { 
          OR: [
            { firstName: { contains: search, mode: 'insensitive' as const } }, 
            { email: { contains: search, mode: 'insensitive' as const } },
            { department: { contains: search, mode: 'insensitive' as const } } 
          ] 
        } 
      : {};

    const [users, total] = await Promise.all([
      prisma.user.findMany({ 
        where, 
        skip, 
        take: limit, 
        orderBy: { [sortBy]: order } 
      }),
      prisma.user.count({ where })
    ]);

    return { users, total, page, totalPages: Math.ceil(total / limit) };
  }

  static async createUser(data: any) {
    return prisma.user.create({ data });
  }
  static async deleteUser(id: number) {
    return prisma.user.delete({
      where: { id }
    });
  }
  static async updateUser(id: number, data: any) {
    return prisma.user.update({
      where: { id },
      data
    });
  }
}