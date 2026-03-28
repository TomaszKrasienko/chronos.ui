import { API_URL } from '../../shared';
import type { Employee } from '../../auth/types';

export interface CreateEmployeeDto {
  firstName: string;
  lastName: string;
  email: string;
  supervisorId: string | null;
}

export async function createEmployee(data: CreateEmployeeDto): Promise<void> {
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
}

export async function deleteEmployee(employeeId: string): Promise<void> {
  const response = await fetch(`${API_URL}/employees/${employeeId}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error('Failed to delete employee');
  }
}

export async function updateSupervisor(employeeId: string, supervisorId: string): Promise<void> {
  const response = await fetch(`${API_URL}/employees/${employeeId}/supervisors/${supervisorId}`, {
    method: 'PATCH',
  });
  if (!response.ok) {
    throw new Error('Failed to update supervisor');
  }
}
