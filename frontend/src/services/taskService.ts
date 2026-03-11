import api from './api';
import type { Task, TaskFormData, TasksResponse } from '../types';

export const taskService = {
  getTasks: async (page: number = 1, limit: number = 10, search?: string): Promise<TasksResponse> => {
    const response = await api.get<TasksResponse>('/tasks', {
      params: { page, limit, ...(search && { search }) },
    });
    return response.data;
  },

  createTask: async (taskData: TaskFormData): Promise<{ message: string; task: Task }> => {
    const response = await api.post<{ message: string; task: Task }>('/tasks', taskData);
    return response.data;
  },

  updateTask: async (
    id: string,
    taskData: TaskFormData
  ): Promise<{ message: string; task: Task }> => {
    const response = await api.put<{ message: string; task: Task }>(`/tasks/${id}`, taskData);
    return response.data;
  },

  deleteTask: async (id: string): Promise<{ message: string }> => {
    const response = await api.delete<{ message: string }>(`/tasks/${id}`);
    return response.data;
  },
};
