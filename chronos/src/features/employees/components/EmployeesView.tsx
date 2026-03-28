import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp, Layout, Button } from '../../shared';
import { getFullName } from '../../auth/types';
import { createEmployee, deleteEmployee, updateSupervisor } from '../api/employeesApi';
import { AddEmployeeModal } from './AddEmployeeModal';

export function EmployeesView() {
  const navigate = useNavigate();
  const { isAdminMode, employees, refetchEmployees, employeesLoading } = useApp();
  const [showModal, setShowModal] = useState(false);

  if (!isAdminMode) {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto pt-16 text-center">
          <p className="text-steel mb-4">Brak uprawnien. Wlacz tryb administratora.</p>
          <Button onClick={() => navigate('/summary')}>
            Wroc
          </Button>
        </div>
      </Layout>
    );
  }

  const handleAddEmployee = async (data: { firstName: string; lastName: string; email: string; supervisorId: string | null }) => {
    try {
      await createEmployee(data);
      await refetchEmployees();
    } finally {
      setShowModal(false);
    }
  };

  const handleDeleteEmployee = async (employeeId: string) => {
    await deleteEmployee(employeeId);
    await refetchEmployees();
  };

  const handleSupervisorChange = async (employeeId: string, supervisorId: string) => {
    if (!supervisorId) return;
    await updateSupervisor(employeeId, supervisorId);
    await refetchEmployees();
  };

  return (
    <Layout>
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-100">
              Pracownicy
            </h2>
            <p className="text-steel mt-1">
              Zarzadzanie pracownikami
            </p>
          </div>
          <Button onClick={() => setShowModal(true)}>Dodaj pracownika</Button>
        </div>

        {employeesLoading ? (
          <div className="bg-dark-800 rounded-lg p-8 text-center">
            <p className="text-steel">Ladowanie...</p>
          </div>
        ) : (
          <div className="bg-dark-800 rounded-lg shadow-xl overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-primary">
                  <th className="px-6 py-4 text-left text-dark-900 font-medium">
                    Imie i nazwisko
                  </th>
                  <th className="px-6 py-4 text-left text-dark-900 font-medium">
                    Email
                  </th>
                  <th className="px-6 py-4 text-left text-dark-900 font-medium">
                    Przelozony
                  </th>
                  <th className="px-6 py-4 text-center text-dark-900 font-medium w-20">
                    Akcje
                  </th>
                </tr>
              </thead>
              <tbody>
                {employees.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-6 py-8 text-center text-steel">
                      Brak pracownikow.
                    </td>
                  </tr>
                ) : (
                  employees.map((employee, index) => (
                    <tr
                      key={employee.id}
                      className={`border-t border-dark-700 ${
                        index % 2 === 0 ? 'bg-dark-800' : 'bg-dark-500/50'
                      } hover:bg-dark-700 transition-colors`}
                    >
                      <td className="px-6 py-4 text-gray-200 font-medium">
                        {getFullName(employee)}
                      </td>
                      <td className="px-6 py-4 text-gray-200">
                        {employee.email}
                      </td>
                      <td className="px-6 py-4">
                        <select
                          value={employee.supervisorId || ''}
                          onChange={(e) => handleSupervisorChange(employee.id, e.target.value)}
                          className="w-full p-2 bg-dark-700 border border-dark-600 rounded text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        >
                          <option value="">-- Brak --</option>
                          {employees
                            .filter((emp) => emp.id !== employee.id)
                            .map((emp) => (
                              <option key={emp.id} value={emp.id}>
                                {getFullName(emp)}
                              </option>
                            ))}
                        </select>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <button
                          onClick={() => handleDeleteEmployee(employee.id)}
                          className="p-2 text-steel hover:text-red-500 hover:bg-dark-600 rounded transition-colors"
                          title="Usun pracownika"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                            />
                          </svg>
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showModal && (
        <AddEmployeeModal
          employees={employees}
          onClose={() => setShowModal(false)}
          onSubmit={handleAddEmployee}
        />
      )}
    </Layout>
  );
}
