import type { ReactNode } from 'react';
import { BurgerMenu } from './BurgerMenu';

interface LayoutProps {
  children: ReactNode;
  showMenu?: boolean;
}

export function Layout({ children, showMenu = true }: LayoutProps) {
  return (
    <div className="min-h-screen bg-dark-900 flex flex-col">
      {/* Header */}
      <header className="bg-dark-800 border-b border-dark-700 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center">
          {showMenu && <div className="w-10" />}
          <h1 className="flex-1 text-center text-xl font-bold text-white tracking-wide">
            CHRONOS
          </h1>
          {showMenu && <div className="w-10" />}
        </div>
      </header>

      {showMenu && <BurgerMenu />}

      {/* Main content */}
      <main className="flex-1 p-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-dark-800 border-t border-dark-700 px-6 py-3">
        <p className="text-center text-steel text-sm">
          Chronos by T.K.
        </p>
      </footer>
    </div>
  );
}
