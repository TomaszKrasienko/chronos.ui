import { createContext, useContext, useState, ReactNode } from 'react';
import type { User } from '../../auth/types';
import type { WorkEntry } from '../../timesheet/types';
import { users } from '../../auth/data/users';
import { initialWorkEntries } from '../../timesheet/data/workEntries';

interface AppContextType {
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  entries: WorkEntry[];
  setEntries: React.Dispatch<React.SetStateAction<WorkEntry[]>>;
  allUsers: User[];
  isAdminMode: boolean;
  setIsAdminMode: (value: boolean) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [entries, setEntries] = useState<WorkEntry[]>(initialWorkEntries);
  const [isAdminMode, setIsAdminMode] = useState(false);

  return (
    <AppContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        entries,
        setEntries,
        allUsers: users,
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
