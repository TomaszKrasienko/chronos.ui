import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp, Button, Layout } from '../../shared';
import { getFullName } from '../../auth/types';
import { projects } from '../../timesheet/data/projects';
import { RejectionModal } from './RejectionModal';

export function TimesheetApprovals() {
  const navigate = useNavigate();
  const { currentUser, entries, setEntries, employees } = useApp();
  const [rejectionEntry, setRejectionEntry] = useState<string | null>(null);
  const [showCommentFor, setShowCommentFor] = useState<string | null>(null);

  const isManager = (employeeId: string) =>
    employees.some((e) => e.supervisorId === employeeId);

  if (!currentUser) {
    navigate('/');
    return null;
  }

  if (!isManager(currentUser.id)) {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto pt-16 text-center">
          <p className="text-steel mb-4">Brak uprawnień do tej sekcji.</p>
          <Button onClick={() => navigate('/summary')}>
            Wróć do moich godzin
          </Button>
        </div>
      </Layout>
    );
  }

  const managedUserIds = employees
    .filter((e) => e.supervisorId === currentUser.id)
    .map((e) => e.id);

  const pendingEntries = entries.filter(
    (e) => e.status === 'pending' && managedUserIds.includes(e.userId)
  );

  const getProjectName = (projectId: string) => {
    return projects.find((p) => p.id === projectId)?.name || 'Nieznany projekt';
  };

  const getUserName = (userId: string) => {
    const employee = employees.find((e) => e.id === userId);
    return employee ? getFullName(employee) : 'Nieznany użytkownik';
  };

  const handleApprove = (entryId: string) => {
    setEntries((prev) =>
      prev.map((e) =>
        e.id === entryId ? { ...e, status: 'approved' as const } : e
      )
    );
  };

  const handleReject = (entryId: string, reason: string) => {
    setEntries((prev) =>
      prev.map((e) =>
        e.id === entryId
          ? { ...e, status: 'rejected' as const, rejectionReason: reason }
          : e
      )
    );
    setRejectionEntry(null);
  };

  const entryToReject = entries.find((e) => e.id === rejectionEntry);

  return (
    <Layout>
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-100">
            Akceptacja timesheetów
          </h2>
          <p className="text-steel mt-1">
            Timesheety oczekujące na Twoją akceptację
          </p>
        </div>

        {pendingEntries.length === 0 ? (
          <div className="bg-dark-800 rounded-lg p-8 text-center">
            <p className="text-steel">
              Brak timesheetów do akceptacji.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {pendingEntries.map((entry) => (
              <div
                key={entry.id}
                className="bg-dark-800 rounded-lg p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <p className="text-steel text-sm">Pracownik</p>
                    <p className="text-gray-100 font-medium">
                      {getUserName(entry.userId)}
                    </p>
                  </div>
                  <div>
                    <p className="text-steel text-sm">Projekt</p>
                    <p className="text-gray-100">{getProjectName(entry.projectId)}</p>
                  </div>
                  <div>
                    <p className="text-steel text-sm">Godziny</p>
                    <p className="text-primary font-bold">{entry.hours}h</p>
                  </div>
                  <div>
                    <p className="text-steel text-sm">Data</p>
                    <p className="text-gray-100">{entry.date}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="relative w-10 h-10">
                    {entry.comment && (
                      <>
                        <button
                          onClick={() => setShowCommentFor(showCommentFor === entry.id ? null : entry.id)}
                          className="w-10 h-10 flex items-center justify-center bg-dark-700 hover:bg-dark-600 text-steel hover:text-white rounded transition-colors"
                          title="Pokaż komentarz"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.5}
                            stroke="currentColor"
                            className="w-5 h-5"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z"
                            />
                          </svg>
                        </button>

                        {showCommentFor === entry.id && (
                          <>
                            <div
                              className="fixed inset-0 z-10"
                              onClick={() => setShowCommentFor(null)}
                            />
                            <div className="absolute right-0 top-12 z-20 w-72 bg-dark-700 rounded shadow-xl p-4">
                              <p className="text-steel text-xs mb-1">Komentarz:</p>
                              <p className="text-gray-100">{entry.comment}</p>
                            </div>
                          </>
                        )}
                      </>
                    )}
                  </div>

                  <button
                    onClick={() => handleApprove(entry.id)}
                    className="px-4 py-2 border border-green-500 text-green-500 hover:bg-green-500 hover:text-white rounded font-medium transition-colors"
                  >
                    Akceptuj
                  </button>
                  <button
                    onClick={() => setRejectionEntry(entry.id)}
                    className="px-4 py-2 border border-red-500 text-red-500 hover:bg-red-500 hover:text-white rounded font-medium transition-colors"
                  >
                    Odrzuć
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {rejectionEntry && entryToReject && (
        <RejectionModal
          employeeName={getUserName(entryToReject.userId)}
          onClose={() => setRejectionEntry(null)}
          onReject={(reason) => handleReject(rejectionEntry, reason)}
        />
      )}
    </Layout>
  );
}
