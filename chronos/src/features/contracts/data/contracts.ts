import type { Contract } from '../types';

export const contracts: Contract[] = [
  { id: '1', userId: '1', type: 'employment', startDate: '2024-01-15', position: 'Frontend Developer', monthlySalary: 12000 },
  { id: '2', userId: '2', type: 'b2b', startDate: '2023-06-01', position: 'QA Engineer', hourlyRate: 120 },
  { id: '3', userId: '3', type: 'employment', startDate: '2022-03-01', position: 'Team Lead', monthlySalary: 18000 },
  { id: '4', userId: '4', type: 'mandate', startDate: '2025-01-01', endDate: '2026-12-31', position: 'Business Analyst', hourlyRate: 95 },
];
