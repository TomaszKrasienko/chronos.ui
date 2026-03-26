import { useState } from 'react';
import { Button } from '../../shared';
import { getFullName } from '../../auth/types';
import type { Employee } from '../../auth/types';

interface AddEmployeeModalProps {
  employees: Employee[];
  onClose: () => void;
  onSubmit: (data: { firstName: string; lastName: string; email: string; supervisorId: string | null }) => void;
}

export function AddEmployeeModal({ employees, onClose, onSubmit }: AddEmployeeModalProps) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [supervisorId, setSupervisorId] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim(),
      supervisorId: supervisorId || null,
    });
  };

  const isValid = firstName.trim() && lastName.trim() && email.trim();

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-dark-800 p-6 rounded-lg shadow-2xl w-full max-w-md">
        <h3 className="text-xl font-bold text-gray-100 mb-6">Dodaj pracownika</h3>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="firstName" className="block text-steel mb-2">
              Imie
            </label>
            <input
              id="firstName"
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="w-full p-3 bg-dark-700 border border-dark-600 rounded text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="Jan"
            />
          </div>

          <div>
            <label htmlFor="lastName" className="block text-steel mb-2">
              Nazwisko
            </label>
            <input
              id="lastName"
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="w-full p-3 bg-dark-700 border border-dark-600 rounded text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="Kowalski"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-steel mb-2">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 bg-dark-700 border border-dark-600 rounded text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="jan.kowalski@chronos.com"
            />
          </div>

          <div>
            <label htmlFor="supervisor" className="block text-steel mb-2">
              Przełożony
            </label>
            <select
              id="supervisor"
              value={supervisorId}
              onChange={(e) => setSupervisorId(e.target.value)}
              className="w-full p-3 bg-dark-700 border border-dark-600 rounded text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="">-- Brak --</option>
              {employees.map((emp) => (
                <option key={emp.id} value={emp.id}>
                  {getFullName(emp)}
                </option>
              ))}
            </select>
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="button" variant="secondary" onClick={onClose}>
              Anuluj
            </Button>
            <Button type="submit" disabled={!isValid}>
              Dodaj
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
