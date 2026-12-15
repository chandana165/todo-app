import axios from 'axios';
import type { Todo, CreateTodo } from '../types/todo';

const API_URL = 'http://localhost:3000/todos';

export const getTodos = async (): Promise<Todo[]> => {
  const response = await axios.get<Todo[]>(API_URL);
  return response.data;
};

export const createTodo = async (data: CreateTodo): Promise<Todo> => {
  const response = await axios.post<Todo>(API_URL, data);
  return response.data;
};

export const updateTodo = async (
  id: number,
  data: Partial<CreateTodo>,
): Promise<Todo> => {
  const response = await axios.patch<Todo>(`${API_URL}/${id}`, data);
  return response.data;
};

export const deleteTodo = async (id: number): Promise<void> => {
  await axios.delete(`${API_URL}/${id}`);
};