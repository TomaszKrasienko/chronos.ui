export type ContractType = 'employment' | 'b2b' | 'mandate';

export interface Contract {
  id: string;
  userId: string;
  type: ContractType;
  startDate: string;
  endDate?: string;
  hourlyRate?: number;
  monthlySalary?: number;
  position: string;
}
