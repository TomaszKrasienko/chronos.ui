import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp, Button, Layout } from '../../shared';
import { getFullName } from '../../auth/types';
import { projects } from '../data/projects';
import { AddHoursModal } from './AddHoursModal';
import type { WorkEntry } from '../types';

export function WorkSummary() {
  const navigate = useNavigate();
  const { currentUser, entries, setEntries } = useApp();
  const [showModal, setShowModal] = useState(false);

  if (!currentUser) {
    navigate('/');
    return null;
  }

  const userEntries = entries.filter((e) => e.userId === currentUser.id);

  const getProjectName = (projectId: string) => {
    return projects.find((p) => p.id === projectId)?.name || 'Nieznany projekt';
  };

  const totalHours = userEntries.reduce((sum, entry) => sum + entry.hours, 0);

  const handleAddEntry = (projectId: string, hours: number, comment: string) => {
    const newEntry: WorkEntry = {
      id: Date.now().toString(),
      userId: currentUser.id,
      projectId,
      hours,
      comment: comment || undefined,
      date: new Date().toISOString().split('T')[0],
      status: 'pending',
    };
    setEntries([...entries, newEntry]);
  };

  const getStatusBadge = (entry: WorkEntry) => {
    const styles = {
      pending: 'border-yellow-500 text-yellow-500',
      approved: 'border-green-500 text-green-500',
      rejected: 'border-red-500 text-red-500',
    };
    const labels = {
      pending: 'Oczekuje',
      approved: 'Zaakceptowany',
      rejected: 'Odrzucony',
    };
    return (
      <span className={`px-2 py-1 rounded border text-xs font-medium ${styles[entry.status]}`}>
        {labels[entry.status]}
      </span>
    );
  };

  return (
    <Layout>
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-100">
              Podsumowanie pracy
            </h2>
            <p className="text-steel mt-1">
              Użytkownik: <span className="text-primary font-medium">{getFullName(currentUser)}</span>
            </p>
          </div>
          <Button onClick={() => setShowModal(true)}>Dodaj godziny</Button>
        </div>

        <div className="bg-dark-800 rounded-lg shadow-xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-primary">
                <th className="px-6 py-4 text-left text-dark-900 font-medium">
                  Projekt
                </th>
                <th className="px-6 py-4 text-left text-dark-900 font-medium">
                  Godziny
                </th>
                <th className="px-6 py-4 text-left text-dark-900 font-medium">
                  Komentarz
                </th>
                <th className="px-6 py-4 text-left text-dark-900 font-medium">
                  Data
                </th>
                <th className="px-6 py-4 text-left text-dark-900 font-medium">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {userEntries.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-steel">
                    Brak wpisów. Kliknij "Dodaj godziny" aby dodać godziny pracy.
                  </td>
                </tr>
              ) : (
                userEntries.map((entry, index) => (
                  <tr
                    key={entry.id}
                    className={`border-t border-dark-700 ${
                      index % 2 === 0 ? 'bg-dark-800' : 'bg-dark-500/50'
                    } hover:bg-dark-700 transition-colors`}
                  >
                    <td className="px-6 py-4 text-gray-200">
                      {getProjectName(entry.projectId)}
                    </td>
                    <td className="px-6 py-4 text-gray-200">{entry.hours}h</td>
                    <td className="px-6 py-4 text-steel">
                      {entry.comment || '-'}
                      {entry.status === 'rejected' && entry.rejectionReason && (
                        <div className="text-red-400 text-sm mt-1">
                          Powód: {entry.rejectionReason}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 text-steel">{entry.date}</td>
                    <td className="px-6 py-4">{getStatusBadge(entry)}</td>
                  </tr>
                ))
              )}
            </tbody>
            {userEntries.length > 0 && (
              <tfoot>
                <tr className="border-t-2 border-primary bg-dark-600">
                  <td className="px-6 py-4 font-bold text-gray-100">Suma</td>
                  <td className="px-6 py-4 font-bold text-primary">
                    {totalHours}h
                  </td>
                  <td colSpan={3}></td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>

        {showModal && (
          <AddHoursModal
            onClose={() => setShowModal(false)}
            onSubmit={handleAddEntry}
          />
        )}
      </div>
    </Layout>
  );
}
