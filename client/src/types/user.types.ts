export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  department?: string;
  createdAt: string;
}

export interface PaginatedResponse<T> {
  users: T[];
  total: number;
  page: number;
  totalPages: number;
}