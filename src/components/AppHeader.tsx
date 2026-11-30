import React from 'react';
import { AppRoute } from '../types/guardian';

interface AppHeaderProps {
  route: AppRoute;
  onBack: () => void;
  onNavigate: (route: AppRoute) => void;
  onOpenInfo: () => void;
  onOpenProfile: () => void;
  pendingCount: number;
}

const ROUTE_TITLES: Record<AppRoute, string> = {
  hub: 'Algo Hub',
  overview: 'Risk Management',
  detect: 'Risk Management',
  preview: 'Risk Management',
  intervene: 'Risk Management',
  audit: 'Risk Management',
  settings: 'Terminal Settings',
};

export const AppHeader: React.FC<AppHeaderProps> = ({
  route,
  onBack,
  onNavigate,
  onOpenInfo,
  onOpenProfile,
  pendingCount,
}) => {
  const title = ROUTE_TITLES[route];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-surface/85 backdrop-blur-xl pt-safe shadow-[0_1px_8px_rgba(0,0,0,0.28)] border-b border-surface-container-highest/50">
      <div className="max-w-6xl mx-auto h-14 px-3 sm:px-6 flex items-center justify-between relative gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Go Back"
            onClick={onBack}
            className="w-11 h-11 -ml-2 flex items-center justify-center rounded-lg text-on-surface hover:text-primary hover:bg-surface-container-low transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">arrow_back</span>
          </button>

          {/* Desktop Quick Breadcrumb / Nav */}
          <nav
            aria-label="Desktop workspace navigation"
            className="hidden lg:flex items-center gap-5 text-[13px] font-medium text-outline"
          >
            <button
              type="button"
              onClick={() => onNavigate('hub')}
              className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                route === 'hub' ? 'text-primary-fixed font-semibold' : 'hover:text-on-surface'
              }`}
            >
              Algo Hub
            </button>
            <button
              type="button"
              onClick={() => onNavigate('overview')}
              className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                ['overview', 'detect', 'preview', 'intervene'].includes(route)
                  ? 'text-primary-fixed font-semibold'
                  : 'hover:text-on-surface'
              }`}
            >
              Guardian
            </button>
            <button
              type="button"
              onClick={() => onNavigate('audit')}
              className={`whitespace-nowrap shrink-0 transition-colors flex items-center gap-1.5 cursor-pointer ${
                route === 'audit' ? 'text-primary-fixed font-semibold' : 'hover:text-on-surface'
              }`}
            >
              <span>Audit Log</span>
              {pendingCount > 0 && (
                <span className="px-1.5 py-0.2 rounded bg-primary-container/25 text-primary-fixed text-[10px] font-mono tabular-nums font-semibold">
                  {pendingCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('settings')}
              className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                route === 'settings' ? 'text-primary-fixed font-semibold' : 'hover:text-on-surface'
              }`}
            >
              Limits
            </button>
          </nav>
        </div>

        <div className="lg:hidden absolute left-1/2 -translate-x-1/2 flex items-center justify-center pointer-events-none">
          <h1 className="text-[15px] leading-5 font-semibold tracking-wider uppercase text-on-surface text-center whitespace-nowrap">
            {title}
          </h1>
        </div>

        <div className="hidden lg:flex items-center justify-center pointer-events-none">
          <h1 className="text-[15px] leading-5 font-semibold tracking-wider uppercase text-on-surface text-center whitespace-nowrap">
            {title}
          </h1>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Information"
            onClick={onOpenInfo}
            className="w-11 h-11 flex items-center justify-center rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">info</span>
          </button>
          <button
            type="button"
            aria-label="Settings"
            onClick={() => onNavigate('settings')}
            className={`w-11 h-11 flex items-center justify-center rounded-lg transition-colors cursor-pointer ${
              route === 'settings'
                ? 'text-primary bg-surface-container-high'
                : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low'
            }`}
          >
            <span className="material-symbols-outlined text-[20px]">settings</span>
          </button>
          <button
            type="button"
            aria-label="Account profile"
            onClick={onOpenProfile}
            className="w-8 h-8 rounded-full bg-primary flex items-center justify-center ml-1 hover:brightness-110 transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-on-primary text-[18px]">person</span>
          </button>
        </div>
      </div>
    </header>
  );
};
