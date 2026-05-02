import { httpClient } from './httpClient';

export interface Course {
  id: number;
  title: string;
  author: string;
  category: string;
  description: string;
  isPublished: boolean;
  updatedAt: string;
}

export const coursesApi = {
  getCourses: (page = 1, search = '', category = 'All') => {
    const query = new URLSearchParams({ page: String(page), search, category });
    return httpClient<{ courses: Course[]; totalPages: number }>(`/courses?${query.toString()}`);
  },
  createCourse: (data: Omit<Course, 'id' | 'updatedAt' | 'createdAt'>) => 
    httpClient<Course>('/courses', { method: 'POST', body: JSON.stringify(data) }),
  updateCourse: (id: number, data: Partial<Course>) => 
    httpClient<Course>(`/courses/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteCourse: (id: number) => 
    httpClient(`/courses/${id}`, { method: 'DELETE' }),
};