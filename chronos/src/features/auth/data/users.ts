import type { User } from '../types';

export const users: User[] = [
  { id: '1', name: 'Jan Kowalski', isManager: false, managerId: '3' },
  { id: '2', name: 'Anna Nowak', isManager: false, managerId: '3' },
  { id: '3', name: 'Piotr Wiśniewski', isManager: true },
  { id: '4', name: 'Maria Zielińska', isManager: false, managerId: '3' },
];
