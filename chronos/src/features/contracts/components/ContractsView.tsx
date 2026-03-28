import { useState, useEffect, Fragment } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp, Layout, Button } from '../../shared';
import { getFullName } from '../../auth/types';
import { fetchContracts, updateAllocatedHours, assignEmployee, removeEmployeeFromContract, createContract, closeContract, updateAssignmentPeriod } from '../api/contractsApi';
import { AssignEmployeeModal } from './AssignEmployeeModal';
import { AddContractModal } from './AddContractModal';
import { CloseContractModal } from './CloseContractModal';
import type { Contract } from '../types';

interface Notification {
  message: string;
  type: 'success' | 'error';
}

export function ContractsView() {
  const navigate = useNavigate();
  const { isAdminMode, employees } = useApp();
  const [contracts, setContracts] = useState<Contract[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [notification, setNotification] = useState<Notification | null>(null);
  const [assignModalContractId, setAssignModalContractId] = useState<string | null>(null);
  const [showAddContractModal, setShowAddContractModal] = useState(false);
  const [closeModalContract, setCloseModalContract] = useState<Contract | null>(null);

  useEffect(() => {
    fetchContracts()
      .then(setContracts)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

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

  const getEmployeeName = (employeeId: string) => {
    const employee = employees.find((e) => e.id === employeeId);
    return employee ? getFullName(employee) : 'Nieznany';
  };

  const handleRowClick = (contractId: string) => {
    setExpandedId(expandedId === contractId ? null : contractId);
  };

  const handleHoursBlur = async (
    contractId: string,
    contractEmployeeId: string,
    newValue: string,
    originalValue: number
  ) => {
    const hours = parseInt(newValue, 10);
    if (isNaN(hours) || hours === originalValue) return;

    try {
      await updateAllocatedHours(contractId, contractEmployeeId, hours);
      setContracts((prev) =>
        prev.map((c) =>
          c.id === contractId
            ? {
                ...c,
                employees: c.employees.map((e) =>
                  e.id === contractEmployeeId ? { ...e, allocatedHours: hours } : e
                ),
              }
            : c
        )
      );
      setNotification({ message: 'Zapisano godziny', type: 'success' });
    } catch {
      setNotification({ message: 'Blad zapisu', type: 'error' });
    }
  };

  const handleToDateBlur = async (
    contractId: string,
    contractEmployeeId: string,
    fromDate: string,
    newToDate: string,
    originalToDate: string
  ) => {
    if (!newToDate || newToDate === originalToDate) return;

    try {
      await updateAssignmentPeriod(contractId, contractEmployeeId, fromDate, newToDate);
      setContracts((prev) =>
        prev.map((c) =>
          c.id === contractId
            ? {
                ...c,
                employees: c.employees.map((e) =>
                  e.id === contractEmployeeId
                    ? { ...e, assignmentPeriod: { ...e.assignmentPeriod, to: newToDate } }
                    : e
                ),
              }
            : c
        )
      );
      setNotification({ message: 'Zapisano date', type: 'success' });
    } catch {
      setNotification({ message: 'Blad zapisu', type: 'error' });
    }
  };

  const handleAssignEmployee = async (data: {
    employeeId: string;
    from: string;
    to: string | null;
    allocatedHours: number;
  }) => {
    if (!assignModalContractId) return;

    try {
      await assignEmployee(assignModalContractId, data);
      const updated = await fetchContracts();
      setContracts(updated);
      setNotification({ message: 'Dodano pracownika', type: 'success' });
    } catch {
      setNotification({ message: 'Blad dodawania', type: 'error' });
    } finally {
      setAssignModalContractId(null);
    }
  };

  const handleRemoveEmployee = async (contractId: string, contractEmployeeId: string) => {
    try {
      await removeEmployeeFromContract(contractId, contractEmployeeId);
      setContracts((prev) =>
        prev.map((c) =>
          c.id === contractId
            ? { ...c, employees: c.employees.filter((e) => e.id !== contractEmployeeId) }
            : c
        )
      );
      setNotification({ message: 'Usunieto pracownika', type: 'success' });
    } catch {
      setNotification({ message: 'Blad usuwania', type: 'error' });
    }
  };

  const handleAddContract = async (data: { companyName: string; assignmentDate: string }) => {
    try {
      await createContract(data);
      const updated = await fetchContracts();
      setContracts(updated);
      setNotification({ message: 'Dodano kontrakt', type: 'success' });
    } catch {
      setNotification({ message: 'Blad dodawania', type: 'error' });
    } finally {
      setShowAddContractModal(false);
    }
  };

  const handleCloseContract = async (closingDate: string) => {
    if (!closeModalContract) return;

    try {
      await closeContract(closeModalContract.id, closingDate);
      setContracts((prev) =>
        prev.map((c) =>
          c.id === closeModalContract.id
            ? { ...c, contractPeriod: { ...c.contractPeriod, closingDate } }
            : c
        )
      );
      setNotification({ message: 'Zamknieto kontrakt', type: 'success' });
    } catch {
      setNotification({ message: 'Blad zamykania', type: 'error' });
    } finally {
      setCloseModalContract(null);
    }
  };

  return (
    <Layout>
      {notification && (
        <div
          className={`fixed top-4 right-4 px-4 py-3 rounded-lg shadow-lg z-50 ${
            notification.type === 'success'
              ? 'bg-green-600 text-white'
              : 'bg-red-600 text-white'
          }`}
        >
          {notification.message}
        </div>
      )}
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-100">
              Kontrakty
            </h2>
            <p className="text-steel mt-1">
              Przeglad kontraktow firmowych
            </p>
          </div>
          <Button onClick={() => setShowAddContractModal(true)}>Dodaj kontrakt</Button>
        </div>

        {loading ? (
          <div className="bg-dark-800 rounded-lg p-8 text-center">
            <p className="text-steel">Ladowanie...</p>
          </div>
        ) : (
          <div className="bg-dark-800 rounded-lg shadow-xl overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-primary">
                  <th className="px-6 py-4 text-left text-dark-900 font-medium">
                    Firma
                  </th>
                  <th className="px-6 py-4 text-left text-dark-900 font-medium">
                    Data przypisania
                  </th>
                  <th className="px-6 py-4 text-left text-dark-900 font-medium">
                    Data zamkniecia
                  </th>
                  <th className="px-6 py-4 text-left text-dark-900 font-medium">
                    Pracownicy
                  </th>
                  <th className="px-6 py-4 text-center text-dark-900 font-medium w-20">
                    Akcje
                  </th>
                </tr>
              </thead>
              <tbody>
                {contracts.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-8 text-center text-steel">
                      Brak kontraktow.
                    </td>
                  </tr>
                ) : (
                  contracts.map((contract, index) => (
                    <Fragment key={contract.id}>
                      <tr
                        onClick={() => handleRowClick(contract.id)}
                        className={`border-t border-dark-700 cursor-pointer ${
                          index % 2 === 0 ? 'bg-dark-800' : 'bg-dark-500/50'
                        } hover:bg-dark-700 transition-colors`}
                      >
                        <td className="px-6 py-4 text-gray-200 font-medium">
                          {contract.companyName}
                        </td>
                        <td className="px-6 py-4 text-steel">
                          {contract.contractPeriod.assignmentDate}
                        </td>
                        <td className="px-6 py-4 text-steel">
                          {contract.contractPeriod.closingDate || 'Bezterminowo'}
                        </td>
                        <td className="px-6 py-4 text-primary font-medium">
                          {contract.employees.length}
                        </td>
                        <td className="px-6 py-4 text-center">
                          <div className="flex justify-center gap-1">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setAssignModalContractId(contract.id);
                              }}
                              className="p-2 text-steel hover:text-primary hover:bg-dark-600 rounded transition-colors"
                              title="Dodaj pracownika"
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
                                  d="M12 4v16m8-8H4"
                                />
                              </svg>
                            </button>
                            {!contract.contractPeriod.closingDate && (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setCloseModalContract(contract);
                                }}
                                className="p-2 text-steel hover:text-yellow-500 hover:bg-dark-600 rounded transition-colors"
                                title="Zamknij kontrakt"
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
                                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                                  />
                                </svg>
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                      {expandedId === contract.id && contract.employees.length > 0 && (
                        <tr key={`${contract.id}-expanded`}>
                          <td colSpan={5} className="px-6 py-4 bg-dark-700">
                            <table className="w-full">
                              <thead>
                                <tr className="border-b border-dark-600">
                                  <th className="px-4 py-2 text-left text-steel text-sm font-medium">
                                    Pracownik
                                  </th>
                                  <th className="px-4 py-2 text-left text-steel text-sm font-medium">
                                    Od
                                  </th>
                                  <th className="px-4 py-2 text-left text-steel text-sm font-medium">
                                    Do
                                  </th>
                                  <th className="px-4 py-2 text-left text-steel text-sm font-medium">
                                    Godziny
                                  </th>
                                  <th className="px-4 py-2 text-center text-steel text-sm font-medium w-16">
                                  </th>
                                </tr>
                              </thead>
                              <tbody>
                                {contract.employees.map((emp) => (
                                  <tr key={emp.id} className="border-t border-dark-600">
                                    <td className="px-4 py-2 text-gray-200">
                                      {getEmployeeName(emp.employeeId)}
                                    </td>
                                    <td className="px-4 py-2 text-steel">
                                      {emp.assignmentPeriod.from}
                                    </td>
                                    <td className="px-4 py-2">
                                      <input
                                        type="date"
                                        defaultValue={emp.assignmentPeriod.to && !emp.assignmentPeriod.to.startsWith('0001') ? emp.assignmentPeriod.to : ''}
                                        min={emp.assignmentPeriod.from}
                                        onBlur={(e) =>
                                          handleToDateBlur(
                                            contract.id,
                                            emp.id,
                                            emp.assignmentPeriod.from,
                                            e.target.value,
                                            emp.assignmentPeriod.to || ''
                                          )
                                        }
                                        onClick={(e) => e.stopPropagation()}
                                        className="w-36 px-2 py-1 bg-dark-600 border border-dark-500 rounded text-steel focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                                      />
                                    </td>
                                    <td className="px-4 py-2">
                                      <input
                                        type="number"
                                        defaultValue={emp.allocatedHours}
                                        onBlur={(e) =>
                                          handleHoursBlur(
                                            contract.id,
                                            emp.id,
                                            e.target.value,
                                            emp.allocatedHours
                                          )
                                        }
                                        onClick={(e) => e.stopPropagation()}
                                        className="w-20 px-2 py-1 bg-dark-600 border border-dark-500 rounded text-primary text-center focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                                      />
                                    </td>
                                    <td className="px-4 py-2 text-center">
                                      <button
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          handleRemoveEmployee(contract.id, emp.id);
                                        }}
                                        className="p-1 text-steel hover:text-red-500 hover:bg-dark-600 rounded transition-colors"
                                        title="Usun z kontraktu"
                                      >
                                        <svg
                                          xmlns="http://www.w3.org/2000/svg"
                                          className="h-4 w-4"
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
                                ))}
                              </tbody>
                            </table>
                          </td>
                        </tr>
                      )}
                    </Fragment>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {assignModalContractId && (
        <AssignEmployeeModal
          employees={employees}
          onClose={() => setAssignModalContractId(null)}
          onSubmit={handleAssignEmployee}
        />
      )}

      {showAddContractModal && (
        <AddContractModal
          onClose={() => setShowAddContractModal(false)}
          onSubmit={handleAddContract}
        />
      )}

      {closeModalContract && (
        <CloseContractModal
          companyName={closeModalContract.companyName}
          onClose={() => setCloseModalContract(null)}
          onSubmit={handleCloseContract}
        />
      )}
    </Layout>
  );
}
