import React from 'react';
import { AppRoute, GuardianTab } from '../types/guardian';

interface SegmentedNavProps {
  activeTab: GuardianTab;
  onSelectTab: (tab: AppRoute) => void;
  onOpenInterceptSheet?: () => void;
}

const TABS: { id: GuardianTab; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'detect', label: 'Detect' },
  { id: 'preview', label: 'Preview' },
  { id: 'intervene', label: 'Intervene' },
];

export const SegmentedNav: React.FC<SegmentedNavProps> = ({
  activeTab,
  onSelectTab,
  onOpenInterceptSheet,
}) => {
  return (
    <div className="w-full mb-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
      <div className="flex-1 flex items-center bg-surface-container-low p-1 rounded-xl gap-1">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              className={`flex-1 py-1.5 px-2 rounded-lg text-[13px] leading-[18px] font-semibold text-center transition-all relative whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-surface-container-high text-primary shadow-sm'
                  : 'text-outline hover:text-on-surface'
              }`}
            >
              <span>{tab.label}</span>
              {isActive && (
                <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-6 h-[2px] bg-primary-container rounded-full" />
              )}
            </button>
          );
        })}
      </div>

      {onOpenInterceptSheet && (
        <button
          type="button"
          onClick={onOpenInterceptSheet}
          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-surface-container hover:bg-surface-container-high text-primary-fixed text-[12px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[16px] text-primary-container">
            shield_with_heart
          </span>
          <span>Live Approval Prompt</span>
        </button>
      )}
    </div>
  );
};
