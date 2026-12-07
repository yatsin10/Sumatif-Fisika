import React from 'react';
import { AppRoute } from '../types/exam';

interface TopNavProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  hasActiveSession: boolean;
  onStartOrResume: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  currentRoute,
  onNavigate,
  hasActiveSession,
  onStartOrResume,
}) => {
  const navItems: { id: AppRoute; label: string; disabled?: boolean }[] = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'exam', label: 'Ujian CAT', disabled: !hasActiveSession },
    { id: 'admin', label: 'Admin Guru' },
  ];

  return (
    <header className="bg-[#0F2A56] text-white border-b border-blue-950 sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => onNavigate('dashboard')}
          className="text-lg font-display font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white rounded cursor-pointer"
        >
          Simulasi CATASN
        </button>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium" aria-label="Navigasi utama">
          {navItems.map((item) => {
            const isActive = currentRoute === item.id;
            return (
              <button
                key={item.id}
                type="button"
                disabled={item.disabled}
                onClick={() => onNavigate(item.id)}
                className={`whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors ${
                  isActive
                    ? 'border-white text-white font-semibold'
                    : item.disabled
                      ? 'border-transparent text-blue-300/40 cursor-not-allowed'
                      : 'border-transparent text-blue-100 hover:text-white hover:border-blue-300 cursor-pointer'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onStartOrResume}
            className="px-4 py-2 text-xs sm:text-sm font-semibold bg-white text-[#0F2A56] rounded-md hover:bg-blue-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {hasActiveSession ? 'Lanjutkan Ujian' : 'Mulai Ujian'}
          </button>
        </div>
      </div>

      <div className="md:hidden border-t border-blue-900/70 px-4 py-2 flex items-center gap-4 overflow-x-auto text-xs font-medium">
        {navItems.map((item) => {
          const isActive = currentRoute === item.id;
          return (
            <button
              key={item.id}
              type="button"
              disabled={item.disabled}
              onClick={() => onNavigate(item.id)}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 ${
                isActive
                  ? 'border-white text-white font-semibold'
                  : item.disabled
                    ? 'border-transparent text-blue-300/40'
                    : 'border-transparent text-blue-100'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </header>
  );
};
