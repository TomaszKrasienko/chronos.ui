import { useNavigate } from 'react-router-dom';
import { useApp, Layout, Button } from '../../shared';
import { getFullName } from '../../auth/types';
import { contracts } from '../data/contracts';
import type { ContractType } from '../types';

export function ContractsView() {
  const navigate = useNavigate();
  const { isAdminMode, employees } = useApp();

  if (!isAdminMode) {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto pt-16 text-center">
          <p className="text-steel mb-4">Brak uprawnień. Włącz tryb administratora.</p>
          <Button onClick={() => navigate('/summary')}>
            Wróć
          </Button>
        </div>
      </Layout>
    );
  }

  const getUserName = (userId: string) => {
    const employee = employees.find((e) => e.id === userId);
    return employee ? getFullName(employee) : 'Nieznany';
  };

  const getContractTypeBadge = (type: ContractType) => {
    const styles = {
      employment: 'border-green-500 text-green-500',
      b2b: 'border-blue-500 text-blue-500',
      mandate: 'border-yellow-500 text-yellow-500',
    };
    const labels = {
      employment: 'Umowa o pracę',
      b2b: 'B2B',
      mandate: 'Umowa zlecenie',
    };
    return (
      <span className={`px-2 py-1 rounded border text-xs font-medium ${styles[type]}`}>
        {labels[type]}
      </span>
    );
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('pl-PL', { style: 'currency', currency: 'PLN' }).format(amount);
  };

  return (
    <Layout>
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-100">
            Kontrakty
          </h2>
          <p className="text-steel mt-1">
            Przegląd umów pracowników
          </p>
        </div>

        <div className="bg-dark-800 rounded-lg shadow-xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-primary">
                <th className="px-6 py-4 text-left text-dark-900 font-medium">
                  Pracownik
                </th>
                <th className="px-6 py-4 text-left text-dark-900 font-medium">
                  Stanowisko
                </th>
                <th className="px-6 py-4 text-left text-dark-900 font-medium">
                  Typ umowy
                </th>
                <th className="px-6 py-4 text-left text-dark-900 font-medium">
                  Od
                </th>
                <th className="px-6 py-4 text-left text-dark-900 font-medium">
                  Do
                </th>
                <th className="px-6 py-4 text-left text-dark-900 font-medium">
                  Stawka
                </th>
              </tr>
            </thead>
            <tbody>
              {contracts.map((contract, index) => (
                <tr
                  key={contract.id}
                  className={`border-t border-dark-700 ${
                    index % 2 === 0 ? 'bg-dark-800' : 'bg-dark-500/50'
                  } hover:bg-dark-700 transition-colors`}
                >
                  <td className="px-6 py-4 text-gray-200 font-medium">
                    {getUserName(contract.userId)}
                  </td>
                  <td className="px-6 py-4 text-gray-200">
                    {contract.position}
                  </td>
                  <td className="px-6 py-4">
                    {getContractTypeBadge(contract.type)}
                  </td>
                  <td className="px-6 py-4 text-steel">
                    {contract.startDate}
                  </td>
                  <td className="px-6 py-4 text-steel">
                    {contract.endDate || 'Bezterminowo'}
                  </td>
                  <td className="px-6 py-4 text-primary font-medium">
                    {contract.monthlySalary
                      ? `${formatCurrency(contract.monthlySalary)}/mies.`
                      : contract.hourlyRate
                        ? `${formatCurrency(contract.hourlyRate)}/godz.`
                        : '-'
                    }
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}
