import { useState } from 'react';
import { Button } from '../../shared';
import { projects } from '../data/projects';

interface AddHoursModalProps {
  onClose: () => void;
  onSubmit: (projectId: string, hours: number, comment: string) => void;
}

export function AddHoursModal({ onClose, onSubmit }: AddHoursModalProps) {
  const [projectId, setProjectId] = useState('');
  const [hours, setHours] = useState('');
  const [comment, setComment] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (projectId && hours) {
      onSubmit(projectId, parseFloat(hours), comment);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-dark-800 p-8 rounded-lg shadow-2xl w-full max-w-md mx-4">
        <h2 className="text-xl font-bold text-gray-100 mb-6">
          Dodaj godziny pracy
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="project" className="block text-steel mb-2">
              Projekt
            </label>
            <select
              id="project"
              value={projectId}
              onChange={(e) => setProjectId(e.target.value)}
              className="w-full p-3 bg-dark-700 border border-dark-600 rounded text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              required
            >
              <option value="">-- Wybierz projekt --</option>
              {projects.map((project) => (
                <option key={project.id} value={project.id}>
                  {project.name}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-4">
            <label htmlFor="hours" className="block text-steel mb-2">
              Liczba godzin
            </label>
            <input
              id="hours"
              type="number"
              min="0.5"
              max="24"
              step="0.5"
              value={hours}
              onChange={(e) => setHours(e.target.value)}
              className="w-full p-3 bg-dark-700 border border-dark-600 rounded text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="np. 8"
              required
            />
          </div>

          <div className="mb-6">
            <label htmlFor="comment" className="block text-steel mb-2">
              Komentarz (opcjonalnie)
            </label>
            <textarea
              id="comment"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full p-3 bg-dark-700 border border-dark-600 rounded text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
              rows={3}
              placeholder="Opis wykonanej pracy..."
            />
          </div>

          <div className="flex gap-4">
            <Button type="submit" disabled={!projectId || !hours}>
              Zatwierdź
            </Button>
            <Button variant="secondary" onClick={onClose}>
              Wróć
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
