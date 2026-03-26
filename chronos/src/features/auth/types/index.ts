export interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  supervisorId: string | null;
}

export function getFullName(employee: Employee): string {
  return `${employee.firstName} ${employee.lastName}`;
}
