export type TimesheetStatus = 'pending' | 'approved' | 'rejected';

export interface WorkEntry {
  id: string;
  userId: string;
  projectId: string;
  hours: number;
  comment?: string;
  date: string;
  status: TimesheetStatus;
  rejectionReason?: string;
}

export interface Project {
  id: string;
  name: string;
}
