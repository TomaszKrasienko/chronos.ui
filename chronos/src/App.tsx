import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './features/shared';
import { UserSelect } from './features/auth';
import { WorkSummary } from './features/timesheet';
import { TimesheetApprovals } from './features/approvals';
import { ContractsView } from './features/contracts';

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<UserSelect />} />
          <Route path="/summary" element={<WorkSummary />} />
          <Route path="/approvals" element={<TimesheetApprovals />} />
          <Route path="/contracts" element={<ContractsView />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
