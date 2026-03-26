import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { getFullName } from '../../auth/types';

export function BurgerMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [showUserSelect, setShowUserSelect] = useState(false);
  const { currentUser, setCurrentUser, employees, isAdminMode, setIsAdminMode } = useApp();
  const navigate = useNavigate();

  const isManager = (employeeId: string) =>
    employees.some((e) => e.supervisorId === employeeId);

  const handleUserChange = (userId: string) => {
    const employee = employees.find((e) => e.id === userId);
    if (employee) {
      setCurrentUser(employee);
      setShowUserSelect(false);
      setIsOpen(false);
      navigate('/summary');
    }
  };

  const handleNavigate = (path: string) => {
    setIsOpen(false);
    navigate(path);
  };

  const toggleAdminMode = () => {
    setIsAdminMode(!isAdminMode);
  };

  return (
    <>
      {/* Burger Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed top-3 left-4 z-40 p-2 bg-dark-700 hover:bg-dark-600 rounded transition-colors"
        aria-label="Menu"
      >
        <div className="w-5 h-4 flex flex-col justify-between">
          <span className="w-full h-0.5 bg-gray-100"></span>
          <span className="w-full h-0.5 bg-gray-100"></span>
          <span className="w-full h-0.5 bg-gray-100"></span>
        </div>
      </button>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Slide-out Menu */}
      <div
        className={`fixed top-0 left-0 h-full w-72 bg-dark-800 z-50 transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-6">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-xl font-bold text-gray-100">Menu</h2>
            <button
              onClick={() => setIsOpen(false)}
              className="text-steel hover:text-gray-100 text-2xl"
            >
              &times;
            </button>
          </div>

          {/* Current User Info */}
          {currentUser && (
            <div className="mb-6 p-4 bg-dark-700 rounded">
              <p className="text-steel text-sm">Zalogowany jako:</p>
              <p className="text-gray-100 font-medium">{getFullName(currentUser)}</p>
              <div className="flex gap-2 mt-1">
                {isManager(currentUser.id) && (
                  <span className="px-2 py-0.5 bg-primary text-dark-900 text-xs font-medium rounded">
                    Manager
                  </span>
                )}
                {isAdminMode && (
                  <span className="px-2 py-0.5 bg-red-500 text-white text-xs font-medium rounded">
                    Admin
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Navigation */}
          <nav className="space-y-2">
            <button
              onClick={() => handleNavigate('/summary')}
              className="w-full text-left px-4 py-3 text-gray-100 hover:bg-dark-700 rounded transition-colors"
            >
              Moje godziny
            </button>

            {currentUser && isManager(currentUser.id) && (
              <button
                onClick={() => handleNavigate('/approvals')}
                className="w-full text-left px-4 py-3 text-gray-100 hover:bg-dark-700 rounded transition-colors"
              >
                Akceptacja timesheetów
              </button>
            )}

            {isAdminMode && (
              <>
                <button
                  onClick={() => handleNavigate('/employees')}
                  className="w-full text-left px-4 py-3 text-gray-100 hover:bg-dark-700 rounded transition-colors"
                >
                  Pracownicy
                </button>
                <button
                  onClick={() => handleNavigate('/contracts')}
                  className="w-full text-left px-4 py-3 text-gray-100 hover:bg-dark-700 rounded transition-colors"
                >
                  Kontrakty
                </button>
              </>
            )}

            <hr className="border-dark-600 my-4" />

            <button
              onClick={() => setShowUserSelect(!showUserSelect)}
              className="w-full text-left px-4 py-3 text-gray-100 hover:bg-dark-700 rounded transition-colors flex justify-between items-center"
            >
              Zmień użytkownika
              <span className={`transform transition-transform ${showUserSelect ? 'rotate-180' : ''}`}>
                ▼
              </span>
            </button>

            {showUserSelect && (
              <div className="ml-4 space-y-1">
                {employees.map((employee) => (
                  <button
                    key={employee.id}
                    onClick={() => handleUserChange(employee.id)}
                    className={`w-full text-left px-4 py-2 text-sm rounded transition-colors ${
                      currentUser?.id === employee.id
                        ? 'bg-primary text-dark-900 font-medium'
                        : 'text-steel hover:bg-dark-700 hover:text-gray-100'
                    }`}
                  >
                    {getFullName(employee)}
                    {isManager(employee.id) && ' (Manager)'}
                  </button>
                ))}
              </div>
            )}

            <hr className="border-dark-600 my-4" />

            <button
              onClick={toggleAdminMode}
              className={`w-full text-left px-4 py-3 rounded transition-colors flex justify-between items-center ${
                isAdminMode
                  ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30'
                  : 'text-gray-100 hover:bg-dark-700'
              }`}
            >
              Tryb administratora
              <span className={`w-3 h-3 rounded-full ${isAdminMode ? 'bg-red-500' : 'bg-dark-600'}`}></span>
            </button>

            <hr className="border-dark-600 my-4" />

            <button
              onClick={() => {
                setCurrentUser(null);
                setIsAdminMode(false);
                setIsOpen(false);
                navigate('/');
              }}
              className="w-full text-left px-4 py-3 text-red-400 hover:bg-dark-700 rounded transition-colors"
            >
              Wyloguj
            </button>
          </nav>
        </div>
      </div>
    </>
  );
}
