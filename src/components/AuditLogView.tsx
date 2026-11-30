import React, { useState } from 'react';
import { AuditLogEntry, AuditStatus } from '../types/guardian';

interface AuditLogViewProps {
  logs: AuditLogEntry[];
  onApprovePending: (logId: string) => void;
  onIgnorePending: (logId: string) => void;
  onExportCsv: () => void;
}

type FilterOption = 'all' | AuditStatus;

export const AuditLogView: React.FC<AuditLogViewProps> = ({
  logs,
  onApprovePending,
  onIgnorePending,
  onExportCsv,
}) => {
  const [filter, setFilter] = useState<FilterOption>('all');

  const filteredLogs = logs.filter((entry) => filter === 'all' || entry.status === filter);

  const counts = {
    all: logs.length,
    executed: logs.filter((l) => l.status === 'executed').length,
    pending: logs.filter((l) => l.status === 'pending').length,
    dismissed: logs.filter((l) => l.status === 'dismissed').length,
  };

  return (
    <div className="flex flex-col w-full pb-8">
      {/* Header Supplemental Action Row */}
      <div className="pt-1 pb-2 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span className="inline-flex w-2 h-2 rounded-full bg-secondary animate-pulse" />
          <span className="font-mono text-[11px] uppercase text-secondary font-medium">
            Real-Time Sentinel Active
          </span>
        </div>
        <button
          type="button"
          aria-label="Export Guardian Logs"
          onClick={onExportCsv}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-surface-container hover:bg-surface-variant transition-colors text-on-surface-variant cursor-pointer"
        >
          <span className="material-symbols-outlined text-[16px] text-primary">download</span>
          <span className="text-[10px] font-semibold uppercase tracking-wider text-on-surface">
            Export CSV
          </span>
        </button>
      </div>

      {/* Subheader Narrative Description */}
      <div className="mb-3">
        <p className="text-[12px] text-on-surface-variant/80 leading-relaxed">
          Complete chronological history of portfolio risk triggers, automations, and approvals.
        </p>
      </div>

      {/* Horizontal Filter Chips Row */}
      <div className="mb-4 flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
        <button
          type="button"
          onClick={() => setFilter('all')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-semibold transition-all whitespace-nowrap cursor-pointer ${
            filter === 'all'
              ? 'bg-primary-container text-on-primary shadow-sm'
              : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
          }`}
        >
          <span className="material-symbols-outlined text-[14px]">tune</span>
          <span className="tabular-nums">All ({counts.all})</span>
        </button>

        <button
          type="button"
          onClick={() => setFilter('executed')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-semibold transition-all whitespace-nowrap cursor-pointer ${
            filter === 'executed'
              ? 'bg-primary-container text-on-primary shadow-sm'
              : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
          <span className="tabular-nums">Executed ({counts.executed})</span>
        </button>

        <button
          type="button"
          onClick={() => setFilter('pending')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-semibold transition-all whitespace-nowrap cursor-pointer ${
            filter === 'pending'
              ? 'bg-primary-container text-on-primary shadow-sm'
              : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#FFD234]" />
          <span className="tabular-nums">Pending ({counts.pending})</span>
        </button>

        <button
          type="button"
          onClick={() => setFilter('dismissed')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-semibold transition-all whitespace-nowrap cursor-pointer ${
            filter === 'dismissed'
              ? 'bg-primary-container text-on-primary shadow-sm'
              : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-surface-variant" />
          <span className="tabular-nums">Dismissed ({counts.dismissed})</span>
        </button>
      </div>

      {/* System Health Mini Matrix Card */}
      <div className="mb-3">
        <div className="p-3 rounded-xl bg-surface-container-low flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-[20px]">shield</span>
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-wider text-on-surface-variant/70 block">
                Autonomous Guard
              </span>
              <span className="text-[13px] font-semibold text-on-surface">
                3 Invariants Monitored
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1 text-secondary bg-secondary/10 px-2.5 py-1 rounded-lg">
            <span className="font-mono text-[11px] font-semibold tabular-nums">0 FAILURES</span>
          </div>
        </div>
      </div>

      {/* Chronological Timeline Cards Stack */}
      {filteredLogs.length === 0 ? (
        <div className="py-10 text-center flex flex-col items-center justify-center gap-2 bg-surface-container-low rounded-xl">
          <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant">
            <span className="material-symbols-outlined text-[24px]">filter_list_off</span>
          </div>
          <span className="text-[13px] font-semibold text-on-surface">No events found</span>
          <p className="text-[12px] text-on-surface-variant/70">
            There are no risk logs matching the selected filter criteria.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 mb-5">
          {filteredLogs.map((entry) => {
            const accentClass =
              entry.status === 'executed'
                ? 'bg-secondary'
                : entry.status === 'pending'
                  ? 'bg-[#FFD234]'
                  : 'bg-surface-variant';

            return (
              <div
                key={entry.id}
                className={`relative p-3.5 rounded-xl bg-surface-container hover:bg-surface-container-high transition-colors overflow-hidden flex flex-col gap-2 ${
                  entry.status === 'dismissed' ? 'opacity-80' : ''
                }`}
              >
                <div className={`absolute left-0 top-0 bottom-0 w-1 ${accentClass}`} />

                {/* Header Row */}
                <div className="flex items-center justify-between pl-1.5 gap-2">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="material-symbols-outlined text-[14px] text-on-surface-variant shrink-0">
                      schedule
                    </span>
                    <span className="font-mono text-[11px] text-on-surface-variant tabular-nums truncate">
                      {entry.timestamp}
                    </span>
                  </div>

                  {entry.status === 'executed' && (
                    <span className="px-2 py-0.5 rounded-lg bg-secondary/15 text-secondary text-[10px] uppercase tracking-wider font-semibold flex items-center gap-1 shrink-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                      <span>Executed</span>
                    </span>
                  )}
                  {entry.status === 'pending' && (
                    <span className="px-2 py-0.5 rounded-lg bg-[#FFD234]/15 text-[#FFD234] text-[10px] uppercase tracking-wider font-semibold flex items-center gap-1 shrink-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FFD234] animate-pulse" />
                      <span>Awaiting Approval</span>
                    </span>
                  )}
                  {entry.status === 'dismissed' && (
                    <span className="px-2 py-0.5 rounded-lg bg-surface-variant/50 text-on-surface-variant text-[10px] uppercase tracking-wider font-semibold flex items-center gap-1 shrink-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-on-surface-variant/60" />
                      <span>Dismissed</span>
                    </span>
                  )}
                </div>

                {/* Target */}
                <div className="pl-1.5 flex items-center gap-1.5 flex-wrap">
                  <span
                    className={`text-[10px] uppercase font-bold tracking-wider ${
                      entry.status === 'dismissed' ? 'text-on-surface-variant' : 'text-primary'
                    }`}
                  >
                    TARGET:
                  </span>
                  <span className="text-[10px] bg-surface-container-highest px-2 py-0.5 rounded-lg text-on-surface">
                    {entry.target}
                  </span>
                </div>

                {/* Headline */}
                <div className="pl-1.5">
                  <h2
                    className={`text-[15px] leading-5 tracking-tight ${
                      entry.status === 'dismissed'
                        ? 'text-on-surface-variant font-medium'
                        : 'text-on-surface font-semibold'
                    }`}
                  >
                    {entry.headline}
                  </h2>
                </div>

                {/* Reason */}
                <div className="pl-1.5">
                  <p className="text-[12px] text-on-surface-variant/90 leading-snug">
                    {entry.reason}
                  </p>
                </div>

                {/* Metric Impact Banner */}
                {entry.metricBefore && entry.metricAfter && (
                  <div className="mt-1 pl-1.5">
                    <div className="p-2 rounded-lg bg-surface-container-lowest flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-[16px] text-secondary">
                          trending_down
                        </span>
                        <span className="text-[12px] text-on-surface-variant">Stressed loss:</span>
                      </div>
                      <div className="flex items-center gap-1.5 font-mono text-[11px] tabular-nums">
                        <span className="text-on-surface-variant/60 line-through">
                          {entry.metricBefore}
                        </span>
                        <span className="material-symbols-outlined text-[12px] text-on-surface-variant">
                          arrow_forward
                        </span>
                        <span className="font-semibold text-secondary">{entry.metricAfter}</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Rule Tag */}
                {entry.ruleTag && (
                  <div className="pl-1.5 mt-0.5 flex items-center gap-1">
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-on-surface-variant/70 bg-surface-container-low px-2 py-0.5 rounded-lg">
                      <span className="material-symbols-outlined text-[13px] text-primary">
                        smart_toy
                      </span>
                      <span>{entry.ruleTag}</span>
                    </span>
                  </div>
                )}

                {/* Pending Actions */}
                {entry.status === 'pending' && (
                  <div className="mt-1 pl-1.5 flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => onApprovePending(entry.id)}
                      className="flex-1 py-2 rounded-lg bg-primary-container text-on-primary text-[12px] font-semibold text-center hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer"
                    >
                      Review &amp; Approve
                    </button>
                    <button
                      type="button"
                      onClick={() => onIgnorePending(entry.id)}
                      className="px-3 py-2 rounded-lg bg-surface-container-high text-on-surface-variant text-[12px] font-medium hover:text-on-surface transition-colors cursor-pointer"
                    >
                      Ignore
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Institutional Compliance Footer Card */}
      <div className="p-3 rounded-xl bg-surface-container-low flex flex-col gap-1.5">
        <div className="flex items-center gap-1.5 text-on-surface-variant">
          <span className="material-symbols-outlined text-[16px] text-primary">verified_user</span>
          <span className="text-[10px] uppercase tracking-wider font-semibold">
            Institutional Compliance Stamp
          </span>
        </div>
        <p className="text-[12px] text-on-surface-variant/70 leading-normal">
          All figures are illustrative demo values, not Delta performance data. Conversion Rate: 1
          USD = ₹85
        </p>
      </div>
    </div>
  );
};
