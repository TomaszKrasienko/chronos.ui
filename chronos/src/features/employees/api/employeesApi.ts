import { API_URL } from '../../shared';
import type { Employee } from '../../auth/types';

export interface CreateEmployeeDto {
  firstName: string;
  lastName: string;
  email: string;
  supervisorId: string | null;
}

export async function createEmployee(data: CreateEmployeeDto): Promise<Employee> {
  const response = await fetch(`${API_URL}/employees`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error('Failed to create employee');
  }
  return response.json();
}
