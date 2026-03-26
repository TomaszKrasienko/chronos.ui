import type { WorkEntry } from '../types';

export const initialWorkEntries: WorkEntry[] = [
  { id: '1', userId: '1', projectId: '1', hours: 8, comment: 'Rozwój funkcjonalności', date: '2026-03-02', status: 'approved' },
  { id: '2', userId: '1', projectId: '2', hours: 4, comment: 'Code review', date: '2026-03-03', status: 'pending' },
  { id: '3', userId: '1', projectId: '1', hours: 6, date: '2026-03-04', status: 'pending' },
  { id: '4', userId: '1', projectId: '3', hours: 8, comment: 'Spotkanie projektowe', date: '2026-03-05', status: 'rejected', rejectionReason: 'Brak szczegółów' },
  { id: '5', userId: '2', projectId: '2', hours: 8, comment: 'Testy jednostkowe', date: '2026-03-02', status: 'pending' },
  { id: '6', userId: '2', projectId: '4', hours: 4, comment: 'Szkolenie', date: '2026-03-03', status: 'pending' },
  { id: '7', userId: '4', projectId: '1', hours: 6, comment: 'Analiza wymagań', date: '2026-03-04', status: 'pending' },
  { id: '8', userId: '4', projectId: '3', hours: 8, comment: 'Dokumentacja', date: '2026-03-05', status: 'pending' },
];
