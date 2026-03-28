export interface ContractPeriod {
  assignmentDate: string;
  closingDate: string | null;
}

export interface AssignmentPeriod {
  from: string;
  to: string;
}

export interface ContractEmployee {
  id: string;
  employeeId: string;
  assignmentPeriod: AssignmentPeriod;
  allocatedHours: number;
}

export interface Contract {
  id: string;
  companyName: string;
  contractPeriod: ContractPeriod;
  employees: ContractEmployee[];
}
