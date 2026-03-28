import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { Employee } from '../../auth/types';
import { fetchEmployees } from '../../auth/api/employeesApi';
import type { WorkEntry } from '../../timesheet/types';
import { initialWorkEntries } from '../../timesheet/data/workEntries';

interface AppContextType {
  currentUser: Employee | null;
  setCurrentUser: (user: Employee | null) => void;
  entries: WorkEntry[];
  setEntries: React.Dispatch<React.SetStateAction<WorkEntry[]>>;
  employees: Employee[];
  refetchEmployees: () => Promise<void>;
  employeesLoading: boolean;
  employeesError: string | null;
  isAdminMode: boolean;
  setIsAdminMode: (value: boolean) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<Employee | null>(null);
  const [entries, setEntries] = useState<WorkEntry[]>(initialWorkEntries);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [employeesLoading, setEmployeesLoading] = useState(true);
  const [employeesError, setEmployeesError] = useState<string | null>(null);
  const [isAdminMode, setIsAdminMode] = useState(false);

  const refetchEmployees = async () => {
    setEmployeesLoading(true);
    setEmployeesError(null);
    try {
      const data = await fetchEmployees();
      setEmployees(data);
    } catch (err) {
      setEmployeesError(err instanceof Error ? err.message : 'Błąd pobierania');
    } finally {
      setEmployeesLoading(false);
    }
  };

  useEffect(() => {
    refetchEmployees();
  }, []);

  return (
    <AppContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        entries,
        setEntries,
        employees,
        refetchEmployees,
        employeesLoading,
        employeesError,
        isAdminMode,
        setIsAdminMode,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
