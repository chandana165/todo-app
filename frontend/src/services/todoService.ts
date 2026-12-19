import { authApi } from './authService';
import type { Todo, CreateTodo } from '../types/todo';

export const getTodos = async (): Promise<Todo[]> => {
  const response = await authApi.get<Todo[]>('/todos');
  return response.data;
};

export const createTodo = async (data: CreateTodo): Promise<Todo> => {
  const response = await authApi.post<Todo>('/todos', data);
  return response.data;
};

export const updateTodo = async (
  id: number,
  data: Partial<CreateTodo>,
): Promise<Todo> => {
  const response = await authApi.patch<Todo>(`/todos/${id}`, data);
  return response.data;
};

export const deleteTodo = async (id: number): Promise<void> => {
  await authApi.delete(`/todos/${id}`);
};
