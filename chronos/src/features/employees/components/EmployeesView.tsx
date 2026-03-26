import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp, Layout, Button } from '../../shared';
import { getFullName } from '../../auth/types';
import { createEmployee } from '../api/employeesApi';
import { AddEmployeeModal } from './AddEmployeeModal';

export function EmployeesView() {
  const navigate = useNavigate();
  const { isAdminMode, employees, employeesLoading } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [localEmployees, setLocalEmployees] = useState(employees);

  // Sync with context employees
  if (employees !== localEmployees && !showModal) {
    setLocalEmployees(employees);
  }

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

  const getSupervisorName = (supervisorId: string | null) => {
    if (!supervisorId) return '-';
    const supervisor = localEmployees.find((e) => e.id === supervisorId);
    return supervisor ? getFullName(supervisor) : 'Nieznany';
  };

  const handleAddEmployee = async (data: { firstName: string; lastName: string; email: string; supervisorId: string | null }) => {
    const newEmployee = await createEmployee(data);
    setLocalEmployees([...localEmployees, newEmployee]);
    setShowModal(false);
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
                </tr>
              </thead>
              <tbody>
                {localEmployees.length === 0 ? (
                  <tr>
                    <td colSpan={3} className="px-6 py-8 text-center text-steel">
                      Brak pracownikow.
                    </td>
                  </tr>
                ) : (
                  localEmployees.map((employee, index) => (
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
                      <td className="px-6 py-4 text-steel">
                        {getSupervisorName(employee.supervisorId)}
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
          employees={localEmployees}
          onClose={() => setShowModal(false)}
          onSubmit={handleAddEmployee}
        />
      )}
    </Layout>
  );
}
