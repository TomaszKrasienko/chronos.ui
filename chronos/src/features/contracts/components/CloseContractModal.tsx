import { useState } from 'react';
import { Button } from '../../shared';

interface CloseContractModalProps {
  companyName: string;
  onClose: () => void;
  onSubmit: (closingDate: string) => void;
}

export function CloseContractModal({ companyName, onClose, onSubmit }: CloseContractModalProps) {
  const [closingDate, setClosingDate] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!closingDate) return;
    onSubmit(closingDate);
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-dark-800 p-6 rounded-lg shadow-2xl w-full max-w-md">
        <h3 className="text-xl font-bold text-gray-100 mb-2">Zamknij kontrakt</h3>
        <p className="text-steel mb-6">
          Kontrakt: <span className="text-primary">{companyName}</span>
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="closingDate" className="block text-steel mb-2">
              Data zamkniecia <span className="text-red-500">*</span>
            </label>
            <input
              id="closingDate"
              type="date"
              value={closingDate}
              onChange={(e) => setClosingDate(e.target.value)}
              className="w-full p-3 bg-dark-700 border border-dark-600 rounded text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              required
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="button" variant="secondary" onClick={onClose}>
              Anuluj
            </Button>
            <Button type="submit" disabled={!closingDate}>
              Zamknij
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
