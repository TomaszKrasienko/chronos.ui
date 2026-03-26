import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp, Button, Layout } from '../../shared';
import { getFullName } from '../types';

export function UserSelect() {
  const [selectedUserId, setSelectedUserId] = useState('');
  const { setCurrentUser, employees, employeesLoading, employeesError } = useApp();
  const navigate = useNavigate();

  const handleConfirm = () => {
    const employee = employees.find((e) => e.id === selectedUserId);
    if (employee) {
      setCurrentUser(employee);
      navigate('/summary');
    }
  };

  if (employeesLoading) {
    return (
      <Layout showMenu={false}>
        <div className="flex items-center justify-center min-h-[60vh]">
          <p className="text-steel">Ładowanie...</p>
        </div>
      </Layout>
    );
  }

  if (employeesError) {
    return (
      <Layout showMenu={false}>
        <div className="flex items-center justify-center min-h-[60vh]">
          <p className="text-red-500">Błąd: {employeesError}</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout showMenu={false}>
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="bg-dark-800 p-8 rounded-lg shadow-2xl w-full max-w-md">
          <h2 className="text-2xl font-bold text-gray-100 mb-6 text-center">
            Wybierz użytkownika
          </h2>

          <div className="mb-6">
            <label htmlFor="user-select" className="block text-steel mb-2">
              Użytkownik
            </label>
            <select
              id="user-select"
              value={selectedUserId}
              onChange={(e) => setSelectedUserId(e.target.value)}
              className="w-full p-3 bg-dark-700 border border-dark-600 rounded text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="">-- Wybierz użytkownika --</option>
              {employees.map((employee) => (
                <option key={employee.id} value={employee.id}>
                  {getFullName(employee)}
                </option>
              ))}
            </select>
          </div>

          <Button onClick={handleConfirm} disabled={!selectedUserId}>
            Zatwierdź
          </Button>
        </div>
      </div>
    </Layout>
  );
}
