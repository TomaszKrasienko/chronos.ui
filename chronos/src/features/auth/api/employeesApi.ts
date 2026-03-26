import { API_URL } from '../../shared';
import type { Employee } from '../types';

export async function fetchEmployees(): Promise<Employee[]> {
  const response = await fetch(`${API_URL}/employees`);
  if (!response.ok) {
    throw new Error('Failed to fetch employees');
  }
  return response.json();
}
