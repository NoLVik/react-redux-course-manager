import { z } from 'zod';

export const userSchema = z.object({
  firstName: z.string().min(2, "Ім'я занадто коротке"),
  lastName: z.string().min(2, "Прізвище занадто коротке"),
  email: z.string().email("Некоректний email"),
  department: z.string().optional(),
});

export const querySchema = z.object({
  page: z.string().optional().default("1"),
  limit: z.string().optional().default("10"),
  search: z.string().optional(),
  sortBy: z.string().optional().default("createdAt"),
  order: z.enum(["asc", "desc"]).optional().default("desc"),
});