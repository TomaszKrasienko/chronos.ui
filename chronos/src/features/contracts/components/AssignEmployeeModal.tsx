import { useState, useMemo } from 'react';
import { Button } from '../../shared';
import { getFullName } from '../../auth/types';
import type { Employee } from '../../auth/types';

interface AssignEmployeeModalProps {
  employees: Employee[];
  onClose: () => void;
  onSubmit: (data: { employeeId: string; from: string; to: string | null; allocatedHours: number }) => void;
}

type Step = 'select' | 'details';

export function AssignEmployeeModal({ employees, onClose, onSubmit }: AssignEmployeeModalProps) {
  const [step, setStep] = useState<Step>('select');
  const [search, setSearch] = useState('');
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<string | null>(null);
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [allocatedHours, setAllocatedHours] = useState('');

  const filteredEmployees = useMemo(() => {
    if (!search.trim()) return employees;
    const query = search.toLowerCase();
    return employees.filter((emp) =>
      getFullName(emp).toLowerCase().includes(query) ||
      emp.email.toLowerCase().includes(query)
    );
  }, [employees, search]);

  const selectedEmployee = employees.find((e) => e.id === selectedEmployeeId);

  const handleConfirmSelection = () => {
    if (selectedEmployeeId) {
      setStep('details');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEmployeeId || !from || !allocatedHours) return;

    const hours = parseInt(allocatedHours, 10);
    if (isNaN(hours) || hours <= 0) return;

    onSubmit({
      employeeId: selectedEmployeeId,
      from,
      to: to || null,
      allocatedHours: hours,
    });
  };

  const isDetailsValid = from && allocatedHours && parseInt(allocatedHours, 10) > 0;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-dark-800 p-6 rounded-lg shadow-2xl w-full max-w-md">
        {step === 'select' ? (
          <>
            <h3 className="text-xl font-bold text-gray-100 mb-4">Wybierz pracownika</h3>

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Szukaj..."
              className="w-full p-3 mb-4 bg-dark-700 border border-dark-600 rounded text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />

            <div className="max-h-64 overflow-y-auto mb-4 border border-dark-600 rounded">
              {filteredEmployees.length === 0 ? (
                <p className="p-4 text-steel text-center">Brak wynikow</p>
              ) : (
                filteredEmployees.map((emp) => (
                  <div
                    key={emp.id}
                    onClick={() => setSelectedEmployeeId(emp.id)}
                    className={`p-3 cursor-pointer border-b border-dark-600 last:border-b-0 transition-colors ${
                      selectedEmployeeId === emp.id
                        ? 'bg-primary/20 text-primary'
                        : 'hover:bg-dark-700 text-gray-200'
                    }`}
                  >
                    <div className="font-medium">{getFullName(emp)}</div>
                    <div className="text-sm text-steel">{emp.email}</div>
                  </div>
                ))
              )}
            </div>

            <div className="flex gap-3">
              <Button variant="secondary" onClick={onClose}>
                Anuluj
              </Button>
              <Button onClick={handleConfirmSelection} disabled={!selectedEmployeeId}>
                Zatwierdz
              </Button>
            </div>
          </>
        ) : (
          <>
            <h3 className="text-xl font-bold text-gray-100 mb-2">Szczegoly przypisania</h3>
            <p className="text-steel mb-4">
              Pracownik: <span className="text-primary">{selectedEmployee && getFullName(selectedEmployee)}</span>
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="from" className="block text-steel mb-2">
                  Data startu <span className="text-red-500">*</span>
                </label>
                <input
                  id="from"
                  type="date"
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  className="w-full p-3 bg-dark-700 border border-dark-600 rounded text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label htmlFor="to" className="block text-steel mb-2">
                  Data zakonczenia
                </label>
                <input
                  id="to"
                  type="date"
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  min={from}
                  className="w-full p-3 bg-dark-700 border border-dark-600 rounded text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>

              <div>
                <label htmlFor="hours" className="block text-steel mb-2">
                  Godziny <span className="text-red-500">*</span>
                </label>
                <input
                  id="hours"
                  type="number"
                  min="1"
                  value={allocatedHours}
                  onChange={(e) => setAllocatedHours(e.target.value)}
                  placeholder="np. 160"
                  className="w-full p-3 bg-dark-700 border border-dark-600 rounded text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  required
                />
              </div>

              <div className="flex gap-3 pt-4">
                <Button type="button" variant="secondary" onClick={() => setStep('select')}>
                  Wstecz
                </Button>
                <Button type="submit" disabled={!isDetailsValid}>
                  Dodaj
                </Button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
