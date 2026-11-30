import React, { useState } from 'react';

interface ApprovalBottomSheetProps {
  open: boolean;
  onClose: () => void;
  onApprove: () => void;
  onDecline: () => void;
}

export const ApprovalBottomSheet: React.FC<ApprovalBottomSheetProps> = ({
  open,
  onClose,
  onApprove,
  onDecline,
}) => {
  const [approving, setApproving] = useState(false);

  if (!open) return null;

  const handleApproveClick = () => {
    setApproving(true);
    setTimeout(() => {
      setApproving(false);
      onApprove();
    }, 550);
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-end items-center">
      {/* Dimmed Underlying BTCUSD Trading Floor Context (from Stitch design) */}
      <div
        className="fixed inset-0 bg-surface-container-lowest/90 backdrop-blur-sm flex justify-center pt-16 px-3 overflow-hidden"
        onClick={onClose}
      >
        <div className="w-full max-w-xl opacity-30 filter blur-[0.8px] pointer-events-none space-y-3 select-none">
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-outline text-[18px]">star</span>
              <span className="text-[18px] font-semibold text-on-surface">BTCUSD</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded-lg bg-surface-container-highest text-primary-fixed font-mono">
                200x
              </span>
              <span className="material-symbols-outlined text-outline text-[16px]">
                arrow_drop_down
              </span>
            </div>
            <div className="text-right font-mono tabular-nums">
              <div className="text-[13px] text-secondary font-medium">$59,076.0</div>
              <div className="text-[10px] text-error">-1.38%</div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 bg-surface-container-low p-2.5 rounded-xl font-mono tabular-nums">
            <div>
              <div className="text-[10px] text-outline">24h Vol</div>
              <div className="text-[11px] text-on-surface">$1,104.6M</div>
            </div>
            <div>
              <div className="text-[10px] text-outline">Open Interest</div>
              <div className="text-[11px] text-on-surface">$47.8M</div>
            </div>
            <div>
              <div className="text-[10px] text-outline">Funding Rate</div>
              <div className="text-[11px] text-secondary">0.0015%</div>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-2 h-40">
            <div className="col-span-5 bg-surface-container-low rounded-xl p-2 flex flex-col justify-between font-mono tabular-nums">
              <div className="space-y-1 text-[11px] text-error">
                <div className="flex justify-between">
                  <span>59069.5</span>
                  <span>15.85</span>
                </div>
                <div className="flex justify-between">
                  <span>59069.0</span>
                  <span>3.24</span>
                </div>
                <div className="flex justify-between">
                  <span>59068.5</span>
                  <span>2.65</span>
                </div>
              </div>
              <div className="text-[13px] text-secondary text-center font-semibold">59076.0</div>
              <div className="space-y-1 text-[11px] text-secondary">
                <div className="flex justify-between">
                  <span>59066.5</span>
                  <span>3.92</span>
                </div>
                <div className="flex justify-between">
                  <span>59066.0</span>
                  <span>4.79</span>
                </div>
                <div className="flex justify-between">
                  <span>59065.5</span>
                  <span>5.86</span>
                </div>
              </div>
            </div>
            <div className="col-span-7 bg-surface-container rounded-xl p-2.5 flex flex-col justify-between">
              <div className="h-6 bg-surface-container-highest rounded-lg w-full" />
              <div className="h-8 bg-surface-container-low rounded-lg w-full" />
              <div className="h-10 bg-secondary-container rounded-lg w-full" />
            </div>
          </div>
        </div>
      </div>

      {/* Guardian Interactive Bottom Sheet */}
      <div
        className="relative z-10 w-full max-w-lg flex flex-col max-h-[88dvh] bg-surface-container-low rounded-t-[20px] shadow-2xl overflow-hidden pb-safe border-t border-surface-variant/40"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-full flex items-center justify-center pt-3 pb-1">
          <div className="w-10 h-1 bg-surface-variant rounded-full" />
        </div>

        <div className="px-4 pt-2 pb-5 overflow-y-auto space-y-3">
          {/* Sheet Header */}
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-primary-container/15 flex items-center justify-center text-primary-container shrink-0">
                <span className="material-symbols-outlined material-symbols-filled text-[22px]">
                  shield_with_heart
                </span>
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="text-[15px] font-semibold text-on-surface">
                    Guardian Wants to Reduce Risk
                  </h2>
                  <span className="text-[10px] px-2 py-0.5 rounded-lg bg-surface-container-highest text-primary-fixed-dim uppercase tracking-wider font-semibold">
                    Auto-Protect
                  </span>
                </div>
                <p className="text-[12px] text-outline">Real-time Tail-Risk Intercept</p>
              </div>
            </div>
            <button
              type="button"
              aria-label="Dismiss sheet"
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
          </div>

          {/* Strategy Spike Diagnosis Note */}
          <div className="p-3 bg-surface-container rounded-xl flex items-start gap-2.5">
            <span className="material-symbols-outlined text-primary text-[20px] mt-0.5 shrink-0">
              crisis_alert
            </span>
            <div className="space-y-1.5">
              <p className="text-[12px] text-on-surface leading-snug">
                <strong className="font-semibold text-primary-fixed">Strategy A &amp; B</strong> have
                exceeded their aggregate tail-risk threshold due to rapid BTC implied volatility
                expansion. Guardian proposes an immediate{' '}
                <strong className="text-on-surface font-semibold">50% position de-risking</strong>.
              </p>
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-lg bg-surface-container-high text-primary-fixed-dim">
                <span className="w-1.5 h-1.5 rounded-full bg-primary-container animate-pulse" />
                <span className="text-[10px] font-semibold uppercase tracking-wide">
                  Reduce Only Intent
                </span>
              </div>
            </div>
          </div>

          {/* Before / After Comparative Diagnostic Table */}
          <div className="bg-surface-container rounded-xl overflow-hidden p-3 space-y-2">
            <div className="flex items-center justify-between pb-1">
              <span className="text-[10px] uppercase tracking-wider text-outline font-semibold">
                Metric Parameters
              </span>
              <div className="flex items-center gap-6 pr-1 text-[10px] uppercase tracking-wider">
                <span className="text-outline">Current</span>
                <span className="text-secondary font-semibold">Proposed</span>
              </div>
            </div>

            {/* Metric 1 */}
            <div className="p-2.5 rounded-lg bg-surface-container-low flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[16px] text-outline">
                  pie_chart
                </span>
                <span className="text-[13px] font-semibold text-on-surface">Position Size</span>
              </div>
              <div className="flex items-center gap-2 font-mono tabular-nums text-[11px]">
                <span className="text-on-surface-variant line-through opacity-70">100% (₹50k)</span>
                <span className="material-symbols-outlined text-[14px] text-outline">
                  arrow_forward
                </span>
                <span className="text-secondary font-semibold">50% (₹25k / $294)</span>
              </div>
            </div>

            {/* Metric 2 */}
            <div className="p-2.5 rounded-lg bg-surface-container-low flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[16px] text-error">
                  trending_down
                </span>
                <div>
                  <span className="text-[13px] font-semibold text-on-surface">95% Tail Risk</span>
                  <span className="text-[10px] block text-outline">Value-at-Risk</span>
                </div>
              </div>
              <div className="flex items-center gap-2 font-mono tabular-nums text-[11px]">
                <span className="text-error bg-error-container/20 px-1.5 py-0.5 rounded">
                  ₹14,200 ($167)
                </span>
                <span className="material-symbols-outlined text-[14px] text-outline">
                  arrow_forward
                </span>
                <span className="text-secondary bg-secondary-container/20 px-1.5 py-0.5 rounded font-semibold">
                  ₹6,800 ($80)
                </span>
              </div>
            </div>

            {/* Metric 3 */}
            <div className="p-2.5 rounded-lg bg-surface-container-low flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[16px] text-outline">speed</span>
                <span className="text-[13px] font-semibold text-on-surface">Risk Score</span>
              </div>
              <div className="flex items-center gap-2 font-mono tabular-nums text-[11px]">
                <span className="text-error font-medium">86/100 (Severe)</span>
                <span className="material-symbols-outlined text-[14px] text-outline">
                  arrow_forward
                </span>
                <span className="text-secondary font-semibold">41/100 (Healthy)</span>
              </div>
            </div>
          </div>

          {/* Trust & Immutability Badge */}
          <div className="flex items-center gap-2 px-1 py-1 text-outline">
            <span className="material-symbols-outlined text-[16px] shrink-0">verified_user</span>
            <p className="text-[12px] leading-tight">
              Every Guardian parameter adjustment is verified, logged, and signed into your
              immutable Audit Log.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2 pt-1">
            <button
              type="button"
              onClick={handleApproveClick}
              disabled={approving}
              className="w-full h-12 bg-primary-container hover:brightness-110 active:scale-[0.99] text-on-primary-fixed text-[13px] rounded-lg flex items-center justify-center gap-2 shadow-lg shadow-primary-container/20 transition-all font-bold uppercase tracking-wider cursor-pointer"
            >
              {approving ? (
                <>
                  <span className="material-symbols-outlined animate-spin text-[18px]">
                    progress_activity
                  </span>
                  <span>Approving...</span>
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-[20px]">bolt</span>
                  <span>Approve De-Risking</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onDecline}
              className="w-full h-11 bg-surface-container-high hover:bg-surface-variant active:scale-[0.99] text-on-surface text-[13px] font-semibold rounded-lg flex items-center justify-center transition-all cursor-pointer"
            >
              <span>Not Now</span>
            </button>
          </div>

          <div className="pt-1 pb-1 text-center">
            <span className="text-[10px] text-outline font-mono">
              Conversion Rate: 1 USD = ₹85.00
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
