import React, { useState } from 'react';
import { AppRoute, ExecutionMode, InfoSheetPayload } from '../types/guardian';
import { SegmentedNav } from './SegmentedNav';

interface AdaptiveInterventionViewProps {
  onNavigate: (route: AppRoute) => void;
  onShowInfo: (payload: InfoSheetPayload) => void;
  executionMode: ExecutionMode;
  onChangeExecutionMode: (mode: ExecutionMode) => void;
  deRiskApplied: boolean;
  onApproveReduction: () => void;
  onOpenApprovalSheet: () => void;
  onDismissAdvisory: () => void;
  onTriggerKillSwitch: () => void;
}

export const AdaptiveInterventionView: React.FC<AdaptiveInterventionViewProps> = ({
  onNavigate,
  onShowInfo,
  executionMode,
  onChangeExecutionMode,
  deRiskApplied,
  onApproveReduction,
  onOpenApprovalSheet,
  onDismissAdvisory,
  onTriggerKillSwitch,
}) => {
  const [whyOpen, setWhyOpen] = useState(false);
  const [executing, setExecuting] = useState(false);

  const handlePrimaryAction = () => {
    if (deRiskApplied) return;
    if (executionMode === 'approval') {
      onOpenApprovalSheet();
      return;
    }
    setExecuting(true);
    setTimeout(() => {
      setExecuting(false);
      onApproveReduction();
    }, 600);
  };

  return (
    <div className="flex flex-col w-full pb-8">
      <SegmentedNav activeTab="intervene" onSelectTab={onNavigate} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start mt-1">
        {/* Left Column: Volatility Spike Event + Strategy Risk Utilization */}
        <div className="lg:col-span-6 flex flex-col gap-3">
          {/* Timeline Event Card */}
          <div className="bg-surface-container rounded-xl p-3.5 shadow-md relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-tertiary-container" />
            <div className="flex items-center justify-between mt-0.5 mb-2">
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-error-container/40">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-tertiary-container opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-tertiary-container" />
                </span>
                <span className="text-[10px] uppercase tracking-wider text-error font-bold">
                  Live Market Event
                </span>
              </div>
              <span className="font-mono text-[11px] text-on-surface-variant tabular-nums">
                T+21d · 14:02 UTC
              </span>
            </div>

            <div className="flex items-start justify-between gap-2 mb-2.5">
              <div>
                <h2 className="text-[15px] leading-5 text-on-surface font-bold tracking-tight">
                  3 Weeks Later: BTC Volatility Spike
                </h2>
                <p className="text-[12px] text-on-surface-variant mt-0.5">
                  Implied volatility surge across short-tenor strikes
                </p>
              </div>
              <div className="text-right shrink-0 font-mono tabular-nums">
                <span className="text-[18px] leading-[22px] text-error font-bold block">78.4%</span>
                <span className="text-[10px] text-error/80">+36.4% IV</span>
              </div>
            </div>

            {/* Mini Volatility Sparkline Chart */}
            <div className="bg-surface-container-lowest rounded-lg p-2.5 relative">
              <div className="flex justify-between items-center text-[10px] text-on-surface-variant mb-1">
                <span>D-7 Baseline (42%)</span>
                <span className="text-error font-medium">Critical Danger Threshold (65%)</span>
              </div>

              <svg className="w-full h-16 overflow-visible" fill="none" viewBox="0 0 320 64">
                <defs>
                  <linearGradient id="sparkline-grad" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#ff6764" />
                    <stop offset="100%" stopColor="#ff6764" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <rect fill="rgba(232, 80, 79, 0.12)" height="26" rx="2" width="320" x="0" y="0" />
                <line
                  stroke="#93000a"
                  strokeDasharray="3 3"
                  strokeWidth="1"
                  x1="0"
                  x2="320"
                  y1="26"
                  y2="26"
                />
                <path
                  d="M 0 54 Q 35 52, 60 50 T 120 48 T 170 46 Q 200 42, 220 30 T 260 12 L 320 6"
                  fill="none"
                  stroke="#ff6764"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                />
                <path
                  d="M 0 54 Q 35 52, 60 50 T 120 48 T 170 46 Q 200 42, 220 30 T 260 12 L 320 6 L 320 64 L 0 64 Z"
                  fill="url(#sparkline-grad)"
                  opacity="0.35"
                />
                <circle className="animate-pulse" cx="320" cy="6" fill="#ffb4ab" r="3.5" />
                <circle cx="320" cy="6" opacity="0.6" r="7" stroke="#ff6764" strokeWidth="1.5" />
              </svg>

              <div className="flex justify-between items-center pt-1 font-mono text-[11px] text-on-surface-variant tabular-nums">
                <span>42.0% IV</span>
                <span className="text-tertiary">Spike: +86.6% in 4h</span>
                <span className="text-error font-semibold">78.4% Peak</span>
              </div>
            </div>
          </div>

          {/* Risk Budget Section */}
          <div className="bg-surface-container rounded-xl p-3.5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <button
                type="button"
                onClick={() =>
                  onShowInfo({
                    title: 'Current Strategy Risk Utilization',
                    subtitle: 'Budget Breaches Under Stressed IV',
                    body: 'Compares each strategy’s real-time stressed loss against the hard INR budget ceiling configured in Terminal Settings.',
                    highlightLabel: 'Portfolio Status',
                    highlightValue: deRiskApplied ? 'Normalized (< 65%)' : '2 Breached',
                    icon: 'help_outline',
                  })
                }
                className="inline-flex items-center gap-1 text-left group cursor-pointer"
              >
                <span className="text-[13px] text-on-surface font-semibold border-b border-dashed border-outline-variant pb-0.5">
                  Current Strategy Risk Utilization
                </span>
                <span className="material-symbols-outlined text-[16px] text-on-surface-variant">
                  help_outline
                </span>
              </button>
              <span
                className={`px-1.5 py-0.5 rounded text-[10px] font-semibold uppercase ${
                  deRiskApplied
                    ? 'bg-secondary-container/25 text-secondary'
                    : 'bg-error-container text-on-error-container'
                }`}
              >
                {deRiskApplied ? 'Normalized' : '2 Breached'}
              </span>
            </div>

            {/* Strategy A */}
            <div className="bg-surface-container-low rounded-lg p-3 mb-2.5">
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-1.5">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      deRiskApplied ? 'bg-secondary' : 'bg-tertiary-container'
                    }`}
                  />
                  <span className="text-[13px] text-on-surface font-medium">
                    Strategy A (BTC Options)
                  </span>
                </div>
                <span
                  className={`px-2 py-0.5 rounded font-mono tabular-nums text-[11px] font-bold ${
                    deRiskApplied
                      ? 'bg-secondary-container/25 text-secondary'
                      : 'bg-error-container/60 text-error'
                  }`}
                >
                  {deRiskApplied ? '59% of Budget' : '118% of Budget'}
                </span>
              </div>
              <div className="w-full h-2 bg-surface-container-highest rounded-full overflow-hidden relative mb-2">
                <div className="absolute left-[84.7%] top-0 bottom-0 w-0.5 bg-on-surface/40 z-10" />
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    deRiskApplied ? 'bg-secondary-container' : 'bg-tertiary-container'
                  }`}
                  style={{ width: deRiskApplied ? '59%' : '100%' }}
                />
              </div>
              <div className="flex items-center justify-between text-[11px] font-mono tabular-nums">
                <span className="text-on-surface-variant">
                  Drawdown:{' '}
                  <strong className={deRiskApplied ? 'text-secondary' : 'text-error'}>
                    {deRiskApplied ? '-₹2,100' : '-₹4,200'}
                  </strong>
                </span>
                <span className="text-on-surface-variant text-[10px]">
                  Budget: ₹23,000 / Stressed: {deRiskApplied ? '₹13,570' : '₹27,140'}
                </span>
              </div>
            </div>

            {/* Strategy B */}
            <div className="bg-surface-container-low rounded-lg p-3">
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-1.5">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      deRiskApplied ? 'bg-secondary' : 'bg-primary-container'
                    }`}
                  />
                  <span className="text-[13px] text-on-surface font-medium">
                    Strategy B (ETH Options)
                  </span>
                </div>
                <span
                  className={`px-2 py-0.5 rounded font-mono tabular-nums text-[11px] font-bold ${
                    deRiskApplied
                      ? 'bg-secondary-container/25 text-secondary'
                      : 'bg-primary-container/20 text-primary-fixed-dim'
                  }`}
                >
                  {deRiskApplied ? '52% of Budget' : '104% of Budget'}
                </span>
              </div>
              <div className="w-full h-2 bg-surface-container-highest rounded-full overflow-hidden relative mb-2">
                <div className="absolute left-[96%] top-0 bottom-0 w-0.5 bg-on-surface/40 z-10" />
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    deRiskApplied ? 'bg-secondary-container' : 'bg-primary-container'
                  }`}
                  style={{ width: deRiskApplied ? '52%' : '100%' }}
                />
              </div>
              <div className="flex items-center justify-between text-[11px] font-mono tabular-nums">
                <span className="text-on-surface-variant">
                  Drawdown:{' '}
                  <strong className={deRiskApplied ? 'text-secondary' : 'text-primary-fixed-dim'}>
                    {deRiskApplied ? '-₹1,050' : '-₹2,100'}
                  </strong>
                </span>
                <span className="text-on-surface-variant text-[10px]">
                  Budget: ₹15,000 / Stressed: {deRiskApplied ? '₹7,800' : '₹15,600'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Guardian Advisory + Execution Mode + Action Buttons */}
        <div className="lg:col-span-6 flex flex-col gap-3">
          {/* Guardian Recommendation Card */}
          <div className="bg-surface-container rounded-xl p-3.5 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary-container" />
            <div className="pl-2">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="material-symbols-outlined material-symbols-filled text-primary-container text-[20px]">
                  shield
                </span>
                <span className="text-[13px] uppercase tracking-wide text-primary font-bold">
                  Guardian Advisory
                </span>
                <span
                  className={`ml-auto inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold ${
                    deRiskApplied
                      ? 'bg-secondary-container/25 text-secondary'
                      : 'bg-primary-container/20 text-primary'
                  }`}
                >
                  {deRiskApplied ? 'Resolved' : 'Urgent'}
                </span>
              </div>

              <h3 className="text-[13px] text-on-surface font-semibold leading-snug mb-2.5">
                {deRiskApplied
                  ? '50% de-risking executed. Portfolio tail exposure is back within your safe volatility buffer.'
                  : 'Combined stressed exposure is surging. Recommend: reduce Strategy A and B by 50% immediately.'}
              </h3>

              {/* Interactive Collapsible "Why?" Drawer */}
              <div className="bg-surface-container-low rounded-lg p-2.5">
                <button
                  type="button"
                  onClick={() => setWhyOpen((prev) => !prev)}
                  className="w-full flex items-center justify-between text-left text-primary text-[12px] font-semibold hover:underline cursor-pointer"
                >
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">lightbulb</span>
                    <span>Why this intervention?</span>
                  </span>
                  <span
                    className={`material-symbols-outlined text-[18px] transition-transform duration-200 ${
                      whyOpen ? 'rotate-180' : ''
                    }`}
                  >
                    expand_more
                  </span>
                </button>
                {whyOpen && (
                  <div className="mt-2 pt-2 border-t border-surface-variant/40">
                    <p className="text-[12px] text-on-surface-variant leading-relaxed mb-2">
                      Selling premium into a volatility expansion causes exponential loss
                      acceleration (gamma risk). Trimming 50% restores your portfolio tail risk
                      comfortably under target buffer thresholds.
                    </p>
                    <div className="flex items-center justify-between text-[10px] text-secondary bg-surface-container px-2 py-1.5 rounded">
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-[14px]">trending_down</span>
                        <span>Post-cut tail risk:</span>
                      </span>
                      <span className="font-mono font-bold">61% (Normalized Safe)</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Execution Mode Segmented Control */}
          <div className="bg-surface-container rounded-xl p-3.5 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[12px] text-on-surface-variant uppercase tracking-wider font-semibold">
                Execution Mode
              </span>
              <span className="text-[10px] text-on-surface-variant">Tap to switch</span>
            </div>

            <div className="grid grid-cols-1 gap-2">
              <button
                type="button"
                onClick={() => onChangeExecutionMode('approval')}
                className={`w-full p-2.5 rounded-lg text-left transition-all relative flex items-start gap-2.5 cursor-pointer ${
                  executionMode === 'approval'
                    ? 'bg-surface-container-high border-2 border-primary-container'
                    : 'bg-surface-container-low hover:bg-surface-container-high border-2 border-transparent'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                    executionMode === 'approval'
                      ? 'bg-primary-container text-on-primary'
                      : 'bg-surface-variant text-transparent'
                  }`}
                >
                  <span className="material-symbols-outlined text-[14px] font-bold">check</span>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] text-on-surface font-semibold flex items-center gap-1">
                    <span>Needs your approval</span>
                    <span className="material-symbols-outlined text-[14px] text-on-surface-variant">
                      lock
                    </span>
                  </div>
                  <p className="text-[12px] text-on-surface-variant mt-0.5">
                    Guardian asks first via interactive prompt before sending execution orders.
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onChangeExecutionMode('preauthorised')}
                className={`w-full p-2.5 rounded-lg text-left transition-all relative flex items-start gap-2.5 cursor-pointer ${
                  executionMode === 'preauthorised'
                    ? 'bg-surface-container-high border-2 border-primary-container'
                    : 'bg-surface-container-low hover:bg-surface-container-high border-2 border-transparent'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                    executionMode === 'preauthorised'
                      ? 'bg-primary-container text-on-primary'
                      : 'bg-surface-variant text-transparent'
                  }`}
                >
                  <span className="material-symbols-outlined text-[14px] font-bold">check</span>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] text-on-surface font-medium flex items-center gap-1">
                    <span>Pre-authorised</span>
                    <span className="material-symbols-outlined text-[14px] text-primary">bolt</span>
                  </div>
                  <p className="text-[12px] text-on-surface-variant mt-0.5">
                    Guardian executes automatic delta hedging instantly upon budget breaches.
                  </p>
                </div>
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={handlePrimaryAction}
              disabled={deRiskApplied || executing}
              className={`w-full h-12 font-bold text-[15px] rounded-lg flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer ${
                deRiskApplied
                  ? 'bg-secondary-container text-on-secondary-container cursor-default'
                  : 'bg-primary-container hover:brightness-110 active:scale-[0.99] text-on-primary'
              }`}
            >
              {executing ? (
                <>
                  <span className="material-symbols-outlined text-[20px] animate-spin">
                    refresh
                  </span>
                  <span>Executing Trims...</span>
                </>
              ) : deRiskApplied ? (
                <>
                  <span className="material-symbols-outlined text-[20px]">check</span>
                  <span>Exposure Trimmed 50%</span>
                </>
              ) : (
                <>
                  <span>Approve &amp; Reduce 50%</span>
                  <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onDismissAdvisory}
              className="w-full h-10 bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface text-[13px] font-semibold rounded-lg flex items-center justify-center transition-colors cursor-pointer"
            >
              Dismiss for 15 Minutes
            </button>

            <button
              type="button"
              onClick={onTriggerKillSwitch}
              className="w-full h-11 mt-1 bg-error-container/25 hover:bg-error-container/40 active:scale-[0.99] text-error text-[13px] font-bold rounded-lg flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">bolt</span>
              <span>Kill Switch: Pause All Strategies</span>
            </button>
          </div>

          {/* Regulatory & Contextual Footer Note */}
          <div className="p-3 bg-surface-container-lowest rounded-lg mt-1">
            <p className="text-[10px] text-on-surface-variant/80 text-center leading-normal">
              All figures are illustrative demo values, not Delta performance data. Conversion Rate:
              1 USD = ₹85. Stressed VaR simulated at 99.5% confidence limit.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
