import { useState } from 'react';
import { Button } from '../../shared';

interface RejectionModalProps {
  employeeName: string;
  onClose: () => void;
  onReject: (reason: string) => void;
}

export function RejectionModal({ employeeName, onClose, onReject }: RejectionModalProps) {
  const [reason, setReason] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (reason.trim()) {
      onReject(reason);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-dark-800 p-8 rounded-lg shadow-2xl w-full max-w-md mx-4">
        <h2 className="text-xl font-bold text-gray-100 mb-2">
          Odrzuć timesheet
        </h2>
        <p className="text-steel mb-6">
          Pracownik: <span className="text-gray-200">{employeeName}</span>
        </p>

        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label htmlFor="reason" className="block text-steel mb-2">
              Powód odrzucenia
            </label>
            <textarea
              id="reason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full p-3 bg-dark-700 border border-dark-600 rounded text-gray-100 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none"
              rows={4}
              placeholder="Podaj powód odrzucenia..."
              required
            />
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              disabled={!reason.trim()}
              className="px-6 py-3 rounded font-medium transition-colors duration-200 bg-red-600 hover:bg-red-700 text-white disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Odrzuć
            </button>
            <Button variant="secondary" onClick={onClose}>
              Anuluj
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
