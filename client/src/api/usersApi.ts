import { httpClient } from './httpClient';
import type { User, PaginatedResponse } from '../types/user.types';

export const usersApi = {
  getUsers: (page = 1, search = '', sortBy = 'createdAt', order = 'desc') => 
    httpClient<PaginatedResponse<User>>(`/users?page=${page}&search=${search}&sortBy=${sortBy}&order=${order}`),
  
  createUser: (data: Omit<User, 'id' | 'createdAt'>) => 
    httpClient<User>('/users', { method: 'POST', body: JSON.stringify(data) }),
  
  deleteUser: (id: number) => 
    httpClient<void>(`/users/${id}`, { method: 'DELETE' }),

  updateUser: (id: number, data: Omit<User, 'id' | 'createdAt'>) => 
    httpClient<User>(`/users/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
};