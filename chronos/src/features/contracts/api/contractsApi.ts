import { API_URL } from '../../shared';
import type { Contract } from '../types';

export async function fetchContracts(): Promise<Contract[]> {
  const response = await fetch(`${API_URL}/contracts`);
  if (!response.ok) {
    throw new Error('Failed to fetch contracts');
  }
  return response.json();
}

export async function updateAllocatedHours(
  contractId: string,
  contractEmployeeId: string,
  allocatedHours: number
): Promise<void> {
  const response = await fetch(
    `${API_URL}/contracts/${contractId}/employees/${contractEmployeeId}/allocated-hours`,
    {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ allocatedHours }),
    }
  );
  if (!response.ok) {
    throw new Error('Failed to update allocated hours');
  }
}

export interface AssignEmployeeDto {
  employeeId: string;
  from: string;
  to: string | null;
  allocatedHours: number;
}

export async function assignEmployee(
  contractId: string,
  data: AssignEmployeeDto
): Promise<void> {
  const response = await fetch(`${API_URL}/contracts/${contractId}/employees`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error('Failed to assign employee');
  }
}

export async function removeEmployeeFromContract(
  contractId: string,
  contractEmployeeId: string
): Promise<void> {
  const response = await fetch(
    `${API_URL}/contracts/${contractId}/employees/${contractEmployeeId}`,
    { method: 'DELETE' }
  );
  if (!response.ok) {
    throw new Error('Failed to remove employee from contract');
  }
}

export interface CreateContractDto {
  companyName: string;
  assignmentDate: string;
}

export async function createContract(data: CreateContractDto): Promise<void> {
  const response = await fetch(`${API_URL}/contracts`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error('Failed to create contract');
  }
}

export async function closeContract(contractId: string, closingDate: string): Promise<void> {
  const response = await fetch(`${API_URL}/contracts/${contractId}/close`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ closingDate }),
  });
  if (!response.ok) {
    throw new Error('Failed to close contract');
  }
}

export async function updateAssignmentPeriod(
  contractId: string,
  contractEmployeeId: string,
  from: string,
  to: string
): Promise<void> {
  const response = await fetch(
    `${API_URL}/contracts/${contractId}/employees/${contractEmployeeId}/assignment-period`,
    {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ from, to }),
    }
  );
  if (!response.ok) {
    throw new Error('Failed to update assignment period');
  }
}
