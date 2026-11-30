import React from 'react';
import { InfoSheetPayload, ToastPayload } from '../types/guardian';

interface InfoSheetModalProps {
  payload: InfoSheetPayload | null;
  onClose: () => void;
}

export const InfoSheetModal: React.FC<InfoSheetModalProps> = ({ payload, onClose }) => {
  if (!payload) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-end sm:items-center justify-center px-3 pb-safe sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[440px] bg-surface-container-high rounded-t-2xl sm:rounded-2xl p-5 shadow-2xl flex flex-col gap-3 border border-surface-variant/40"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-12 h-1 bg-surface-variant rounded-full mx-auto mb-1 sm:hidden" />
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-primary-container/15 flex items-center justify-center text-primary shrink-0">
              <span className="material-symbols-outlined text-[20px]">
                {payload.icon || 'info'}
              </span>
            </div>
            <div>
              <h2 className="text-[15px] leading-5 font-semibold text-on-surface">
                {payload.title}
              </h2>
              {payload.subtitle && (
                <p className="text-[11px] text-outline mt-0.5">{payload.subtitle}</p>
              )}
            </div>
          </div>
          <button
            type="button"
            aria-label="Close modal"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-on-surface cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        <p className="text-[12px] leading-relaxed text-on-surface-variant">{payload.body}</p>

        {payload.highlightLabel && payload.highlightValue && (
          <div className="bg-surface-container-lowest p-3 rounded-lg flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-wider text-on-surface-variant font-medium">
              {payload.highlightLabel}
            </span>
            <span className="font-mono tabular-nums text-[13px] text-primary font-bold">
              {payload.highlightValue}
            </span>
          </div>
        )}

        <button
          type="button"
          onClick={onClose}
          className="w-full h-10 mt-1 bg-primary-container hover:brightness-110 text-on-primary-fixed text-[13px] font-bold rounded-lg transition-all active:scale-[0.98] cursor-pointer"
        >
          Acknowledge
        </button>
      </div>
    </div>
  );
};

interface KillSwitchModalProps {
  open: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export const KillSwitchModal: React.FC<KillSwitchModalProps> = ({
  open,
  onCancel,
  onConfirm,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-background/85 backdrop-blur-sm flex items-end sm:items-center justify-center px-3 pb-safe sm:p-4"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-[440px] bg-surface-container-high rounded-t-2xl sm:rounded-2xl p-5 shadow-2xl flex flex-col gap-3 border border-error-container/60"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-12 h-1 bg-surface-variant rounded-full mx-auto mb-1 sm:hidden" />
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-error-container/50 flex items-center justify-center text-error shrink-0">
              <span className="material-symbols-outlined text-[22px]">gavel</span>
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-wider font-bold text-tertiary block">
                Level 3 Emergency Protocol
              </span>
              <h2 className="text-[16px] font-bold text-on-surface">
                Trigger Master Kill Switch?
              </h2>
            </div>
          </div>
          <button
            type="button"
            aria-label="Cancel"
            onClick={onCancel}
            className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-on-surface cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        <p className="text-[12px] leading-relaxed text-on-surface-variant">
          This will immediately cancel all resting algorithmic orders, revoke active webhook entry
          triggers, and pause Strategy A &amp; Strategy B across your portfolio.
        </p>

        <div className="bg-surface-container-lowest p-3 rounded-lg space-y-1.5 font-mono text-[11px] tabular-nums">
          <div className="flex justify-between text-on-surface-variant">
            <span>Affected Strategies</span>
            <span className="text-on-surface font-semibold">All Active Bots</span>
          </div>
          <div className="flex justify-between text-on-surface-variant">
            <span>Order Action</span>
            <span className="text-error font-semibold">Cancel Open &amp; Pause Entries</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2 pt-1">
          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 h-11 bg-error-container hover:bg-tertiary-container text-on-error-container hover:text-on-tertiary font-bold text-[13px] rounded-lg flex items-center justify-center gap-1.5 transition-all active:scale-[0.98] cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">bolt</span>
            <span>Confirm Kill Switch</span>
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="sm:w-32 h-11 bg-surface-container hover:bg-surface-variant text-on-surface text-[13px] font-semibold rounded-lg transition-colors cursor-pointer"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

interface ToastBannerProps {
  toast: ToastPayload | null;
  onDismiss: () => void;
}

export const ToastBanner: React.FC<ToastBannerProps> = ({ toast, onDismiss }) => {
  if (!toast) return null;

  const iconName =
    toast.tone === 'danger' ? 'gpp_maybe' : toast.tone === 'warning' ? 'schedule' : 'verified';
  const iconColor =
    toast.tone === 'danger'
      ? 'text-error'
      : toast.tone === 'warning'
        ? 'text-primary-container'
        : 'text-secondary';

  return (
    <div className="fixed bottom-5 left-3 right-3 sm:left-auto sm:right-6 sm:w-[380px] z-50">
      <div className="bg-surface-bright rounded-xl p-3.5 shadow-2xl border border-surface-variant/70 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className={`material-symbols-outlined text-[22px] shrink-0 ${iconColor}`}>
            {iconName}
          </span>
          <div className="min-w-0">
            <h4 className="text-[13px] font-bold text-on-surface truncate">{toast.title}</h4>
            <p className="text-[12px] text-on-surface-variant leading-snug">{toast.description}</p>
          </div>
        </div>
        <button
          type="button"
          aria-label="Dismiss notification"
          onClick={onDismiss}
          className="text-on-surface-variant hover:text-on-surface p-1 shrink-0 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">close</span>
        </button>
      </div>
    </div>
  );
};
