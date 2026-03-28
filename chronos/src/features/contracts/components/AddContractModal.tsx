import { useState } from 'react';
import { Button } from '../../shared';

interface AddContractModalProps {
  onClose: () => void;
  onSubmit: (data: { companyName: string; assignmentDate: string }) => void;
}

export function AddContractModal({ onClose, onSubmit }: AddContractModalProps) {
  const [companyName, setCompanyName] = useState('');
  const [assignmentDate, setAssignmentDate] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName.trim() || !assignmentDate) return;

    onSubmit({
      companyName: companyName.trim(),
      assignmentDate,
    });
  };

  const isValid = companyName.trim() && assignmentDate;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-dark-800 p-6 rounded-lg shadow-2xl w-full max-w-md">
        <h3 className="text-xl font-bold text-gray-100 mb-6">Dodaj kontrakt</h3>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="companyName" className="block text-steel mb-2">
              Nazwa firmy <span className="text-red-500">*</span>
            </label>
            <input
              id="companyName"
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="w-full p-3 bg-dark-700 border border-dark-600 rounded text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="np. Acme Corporation"
            />
          </div>

          <div>
            <label htmlFor="assignmentDate" className="block text-steel mb-2">
              Data przypisania <span className="text-red-500">*</span>
            </label>
            <input
              id="assignmentDate"
              type="date"
              value={assignmentDate}
              onChange={(e) => setAssignmentDate(e.target.value)}
              className="w-full p-3 bg-dark-700 border border-dark-600 rounded text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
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
