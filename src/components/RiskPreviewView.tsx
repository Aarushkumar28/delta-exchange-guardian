import React, { useState } from 'react';
import { AppRoute, CandidateId, InfoSheetPayload } from '../types/guardian';
import { SegmentedNav } from './SegmentedNav';

interface RiskPreviewViewProps {
  onNavigate: (route: AppRoute) => void;
  onShowInfo: (payload: InfoSheetPayload) => void;
  onSubscribeStrategy: (candidate: CandidateId) => void;
  subscribedCandidates: CandidateId[];
}

export const RiskPreviewView: React.FC<RiskPreviewViewProps> = ({
  onNavigate,
  onShowInfo,
  onSubscribeStrategy,
  subscribedCandidates,
}) => {
  const [selected, setSelected] = useState<CandidateId>('D');
  const [simulating, setSimulating] = useState(false);
  const [allocationShift, setAllocationShift] = useState(false);

  const isSubscribed = subscribedCandidates.includes(selected);

  const triggerSimulate = () => {
    setSimulating(true);
    setTimeout(() => {
      setSimulating(false);
      setAllocationShift((prev) => !prev);
    }, 500);
  };

  return (
    <div className="flex flex-col w-full text-on-surface pb-8">
      <SegmentedNav activeTab="preview" onSelectTab={onNavigate} />

      {/* Header Section & Tool Mission */}
      <div className="pt-1 pb-3">
        <div className="flex items-center justify-between">
          <span className="text-[18px] leading-6 font-semibold text-on-surface tracking-tight">
            Preview Before You Subscribe
          </span>
          <span className="material-symbols-outlined material-symbols-filled text-primary-container text-[20px]">
            insights
          </span>
        </div>
        <p className="text-[12px] text-on-surface-variant mt-0.5 leading-relaxed">
          What does adding a new strategy do to my portfolio tail risk?
        </p>
      </div>

      {/* Responsive Desktop 2-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Left Column: Selector Section */}
        <div className="lg:col-span-5 flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-wider text-on-surface-variant font-semibold">
              Select Candidate Strategy to Test
            </span>
            <span className="font-mono text-[11px] text-primary-container flex items-center gap-0.5">
              <span className="material-symbols-outlined text-[13px]">bolt</span>
              <span>Live Stress Grid</span>
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {/* Strategy C */}
            <button
              type="button"
              onClick={() => setSelected('C')}
              className={`text-left cursor-pointer relative flex flex-col justify-between p-2.5 rounded-xl transition-all shadow-sm ${
                selected === 'C'
                  ? 'bg-surface-container-high ring-1 ring-tertiary-container'
                  : 'bg-surface-container hover:bg-surface-container-high/70'
              }`}
            >
              {selected === 'C' && (
                <div className="absolute -top-1.5 right-2 px-1.5 py-0.5 bg-tertiary-container text-on-tertiary text-[9px] uppercase tracking-wider rounded font-bold shadow-sm">
                  Selected
                </div>
              )}
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[13px] font-bold text-on-surface">Strategy C</span>
                  <span className="px-1.5 py-0.5 rounded bg-tertiary-container/20 text-tertiary text-[10px] font-semibold">
                    Warning
                  </span>
                </div>
                <span className="font-mono text-[11px] text-tertiary font-medium">
                  BTC Options Seller
                </span>
                <p className="text-[11px] text-on-surface-variant leading-tight mt-0.5">
                  Another premium seller
                </p>
              </div>
              <div className="mt-3 pt-2 bg-surface-container-low/70 -mx-2.5 -mb-2.5 p-2 rounded-b-xl flex items-center justify-between">
                <span className="font-mono text-[10px] text-tertiary font-semibold flex items-center gap-0.5">
                  <span className="material-symbols-outlined text-[12px]">warning</span>
                  <span>High Overlap (+82%)</span>
                </span>
                <div
                  className={`w-4 h-4 rounded-full flex items-center justify-center ${
                    selected === 'C'
                      ? 'bg-tertiary-container text-on-tertiary'
                      : 'bg-surface-variant opacity-40 text-on-surface'
                  }`}
                >
                  <span className="material-symbols-outlined text-[12px] font-bold">check</span>
                </div>
              </div>
            </button>

            {/* Strategy D */}
            <button
              type="button"
              onClick={() => setSelected('D')}
              className={`text-left cursor-pointer relative flex flex-col justify-between p-2.5 rounded-xl transition-all shadow-md ${
                selected === 'D'
                  ? 'bg-surface-container-high ring-1 ring-primary-container'
                  : 'bg-surface-container hover:bg-surface-container-high/70'
              }`}
            >
              {selected === 'D' && (
                <div className="absolute -top-1.5 right-2 px-1.5 py-0.5 bg-primary-container text-on-primary text-[9px] uppercase tracking-wider rounded font-bold shadow-sm">
                  Selected
                </div>
              )}
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[13px] font-bold text-on-surface">Strategy D</span>
                  <span className="px-1.5 py-0.5 rounded bg-secondary-container/20 text-secondary-fixed-dim text-[10px] font-semibold">
                    Optimal
                  </span>
                </div>
                <span className="font-mono text-[11px] text-secondary-fixed-dim font-medium">
                  Trend BTC Futures
                </span>
                <p className="text-[11px] text-on-surface-variant leading-tight mt-0.5">
                  Directional momentum &amp; hedging
                </p>
              </div>
              <div className="mt-3 pt-2 bg-surface-container-highest/60 -mx-2.5 -mb-2.5 p-2 rounded-b-xl flex items-center justify-between">
                <span className="font-mono text-[10px] text-secondary font-semibold flex items-center gap-0.5">
                  <span className="material-symbols-outlined text-[12px]">verified</span>
                  <span>Divergent Alpha</span>
                </span>
                <div
                  className={`w-4 h-4 rounded-full flex items-center justify-center ${
                    selected === 'D'
                      ? 'bg-primary-container text-on-primary'
                      : 'bg-surface-variant opacity-40 text-on-surface'
                  }`}
                >
                  <span className="material-symbols-outlined text-[12px] font-bold">check</span>
                </div>
              </div>
            </button>
          </div>

          <button
            type="button"
            onClick={triggerSimulate}
            className="w-full h-10 mt-0.5 rounded-lg bg-surface-container-high hover:bg-surface-variant text-on-surface flex items-center justify-center gap-1.5 text-[13px] font-semibold active:scale-[0.99] transition-all cursor-pointer"
          >
            <span
              className={`material-symbols-outlined text-primary text-[18px] transition-transform duration-500 ${
                simulating ? 'rotate-180' : ''
              }`}
            >
              sync
            </span>
            <span>{simulating ? 'Recalculating Joint VaR...' : 'Simulate Adding Strategy'}</span>
          </button>

          {/* Action CTA Panel (visible here on lg+, below results on mobile) */}
          <div className="hidden lg:flex flex-col gap-2 pt-2">
            <button
              type="button"
              disabled={isSubscribed}
              onClick={() => onSubscribeStrategy(selected)}
              className={`w-full h-11 rounded-lg active:scale-[0.98] transition-all flex items-center justify-center text-[15px] font-bold shadow-md cursor-pointer ${
                isSubscribed
                  ? 'bg-secondary-container text-on-secondary-container cursor-default'
                  : selected === 'D'
                    ? 'bg-primary-container hover:brightness-110 text-on-primary shadow-primary-container/20'
                    : 'bg-error-container hover:bg-tertiary-container text-on-error-container'
              }`}
            >
              <span>
                {isSubscribed
                  ? `Subscribed to Strategy ${selected}`
                  : `Subscribe to Strategy ${selected}`}
              </span>
              <span className="material-symbols-outlined ml-1.5 text-[18px]">
                {isSubscribed ? 'check_circle' : 'arrow_forward'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('overview')}
              className="w-full h-10 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface flex items-center justify-center text-[13px] font-semibold transition-colors cursor-pointer"
            >
              Skip &amp; Return
            </button>
          </div>
        </div>

        {/* Right Column: Simulation Results + Verdict */}
        <div className="lg:col-span-7 flex flex-col gap-3">
          {/* Simulation Results Card */}
          <div className="bg-surface-container p-3.5 rounded-xl shadow-lg flex flex-col gap-3">
            <div className="flex items-center justify-between pb-1">
              <button
                type="button"
                onClick={() =>
                  onShowInfo({
                    title: 'Estimated 95% Stressed Portfolio Loss',
                    subtitle: 'Monte Carlo Copula Tail Stress',
                    body: 'Models joint 1-hour extreme drawdown across your current short-volatility holdings (A + B) when adding ₹15,000 of Strategy C vs Strategy D.',
                    highlightLabel: '99.5% Stressed VaR (1h)',
                    highlightValue: selected === 'D' ? '₹9,960 (+6%)' : '₹12,970 (+38%)',
                    icon: 'insights',
                  })
                }
                className="flex items-center gap-1.5 cursor-pointer text-left"
              >
                <span className="text-[13px] font-semibold text-on-surface underline decoration-dashed decoration-on-surface-variant/60 underline-offset-4">
                  Estimated 95% Stressed Portfolio Loss
                </span>
                <span className="material-symbols-outlined text-on-surface-variant text-[16px]">
                  info
                </span>
              </button>
              <span className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider bg-surface-container-lowest px-1.5 py-0.5 rounded whitespace-nowrap">
                99.5% VaR (1h)
              </span>
            </div>

            <div className="flex flex-col gap-3">
              {/* Bar 1: Baseline */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between text-[12px]">
                  <span className="text-on-surface-variant">Current Portfolio (A + B)</span>
                  <div className="flex items-baseline gap-1 font-mono tabular-nums">
                    <span className="text-[13px] text-on-surface font-semibold">₹9,400</span>
                    <span className="text-[11px] text-on-surface-variant">($110.50)</span>
                  </div>
                </div>
                <div className="w-full h-3 bg-surface-container-lowest rounded overflow-hidden p-0.5 flex items-center">
                  <div
                    className="h-full bg-surface-variant rounded transition-all duration-700 ease-out"
                    style={{ width: '40%' }}
                  />
                </div>
                <span className="text-[10px] text-on-surface-variant/80">
                  Benchmark tail stress threshold
                </span>
              </div>

              {/* Bar 2: With Strategy C */}
              <div
                onClick={() => setSelected('C')}
                className={`flex flex-col gap-1.5 p-2.5 rounded-lg transition-all cursor-pointer ${
                  selected === 'C'
                    ? 'bg-error-container/25 ring-1 ring-tertiary-container/60'
                    : 'bg-surface-container-low hover:bg-surface-container-high/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[12px] text-tertiary font-medium">
                      With Strategy C (+₹15k)
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-tertiary-container/30 text-tertiary text-[10px] font-bold">
                      +38% Risk Spike
                    </span>
                  </div>
                  <div className="flex items-baseline gap-1 font-mono tabular-nums shrink-0">
                    <span className="text-[13px] text-tertiary font-bold">
                      {allocationShift ? '₹13,180' : '₹12,970'}
                    </span>
                    <span className="text-[11px] text-tertiary/80">
                      ({allocationShift ? '$155.06' : '$152.50'})
                    </span>
                  </div>
                </div>
                <div className="w-full h-3 bg-surface-container-lowest rounded overflow-hidden p-0.5 flex items-center">
                  <div
                    className="h-full bg-tertiary-container rounded transition-all duration-700 ease-out relative"
                    style={{ width: allocationShift ? '84%' : '80%' }}
                  >
                    <div className="absolute inset-0 bg-white/10 animate-pulse" />
                  </div>
                </div>
                <div className="flex justify-between items-center text-[10px]">
                  <span className="text-tertiary font-mono">
                    Concentrated short volatility drag
                  </span>
                  <span className="text-tertiary font-semibold">Elevated Ruin Tail</span>
                </div>
              </div>

              {/* Bar 3: With Strategy D */}
              <div
                onClick={() => setSelected('D')}
                className={`flex flex-col gap-1.5 p-2.5 rounded-lg transition-all cursor-pointer ${
                  selected === 'D'
                    ? 'bg-surface-container-high ring-1 ring-secondary/50'
                    : 'bg-surface-container-low hover:bg-surface-container-high/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[12px] text-secondary font-medium">
                      With Strategy D (+₹15k)
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-secondary-container/25 text-secondary text-[10px] font-bold">
                      +6% Moderate Risk
                    </span>
                  </div>
                  <div className="flex items-baseline gap-1 font-mono tabular-nums shrink-0">
                    <span className="text-[13px] text-secondary font-bold">
                      {allocationShift ? '₹9,840' : '₹9,960'}
                    </span>
                    <span className="text-[11px] text-secondary-fixed-dim">
                      ({allocationShift ? '$115.76' : '$117.10'})
                    </span>
                  </div>
                </div>
                <div className="w-full h-3 bg-surface-container-lowest rounded overflow-hidden p-0.5 flex items-center">
                  <div
                    className="h-full bg-secondary-container rounded transition-all duration-700 ease-out"
                    style={{ width: allocationShift ? '41%' : '43%' }}
                  />
                </div>
                <div className="flex justify-between items-center text-[10px]">
                  <span className="text-secondary font-mono">
                    Delta hedge buffers down-leg shock
                  </span>
                  <span className="text-secondary font-semibold">Safe Allocation</span>
                </div>
              </div>
            </div>
          </div>

          {/* Verdict Banner */}
          <div className="bg-surface-container-high rounded-xl p-3.5 shadow-md flex flex-col gap-2.5 relative overflow-hidden">
            <div className="absolute -right-12 -top-12 w-32 h-32 rounded-full bg-secondary/10 blur-2xl pointer-events-none" />
            <div className="flex items-center gap-2.5">
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                  selected === 'D'
                    ? 'bg-secondary-container/30 text-secondary'
                    : 'bg-error-container/40 text-error'
                }`}
              >
                <span className="material-symbols-outlined material-symbols-filled text-[20px]">
                  {selected === 'D' ? 'shield' : 'warning'}
                </span>
              </div>
              <div className="flex flex-col">
                <span
                  className={`text-[13px] font-bold ${
                    selected === 'D' ? 'text-secondary' : 'text-tertiary'
                  }`}
                >
                  {selected === 'D'
                    ? 'Recommended: Strategy D'
                    : 'Overlap Warning: Strategy C'}
                </span>
                <span className="text-[10px] text-on-surface-variant">
                  Tail-Risk Optimization Engine
                </span>
              </div>
            </div>

            <p className="text-[12px] text-on-surface-variant leading-relaxed">
              {selected === 'D'
                ? 'Strategy D adds far less risk than C. Its momentum profile provides natural diversification against your options-selling strategies during market turbulence.'
                : 'Strategy C duplicates your short-volatility exposure in Strategy A (+82% overlap). Adding it increases 95% stressed loss by +38% without adding upside convexity.'}
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              <div className="flex items-center gap-1 bg-surface-container px-2.5 py-1 rounded font-mono text-[11px] tabular-nums">
                <span
                  className={`material-symbols-outlined text-[14px] ${
                    selected === 'D' ? 'text-secondary' : 'text-error'
                  }`}
                >
                  trending_up
                </span>
                <span className="text-on-surface">
                  Diversification:{' '}
                  <b className={selected === 'D' ? 'text-secondary' : 'text-error'}>
                    {selected === 'D' ? '92/100' : '24/100'}
                  </b>
                </span>
              </div>
              <div className="flex items-center gap-1 bg-surface-container px-2.5 py-1 rounded font-mono text-[11px]">
                <span className="material-symbols-outlined text-primary-container text-[14px]">
                  lock_clock
                </span>
                <span className="text-on-surface">
                  Drawdown Buffer:{' '}
                  <b className="text-primary-container">{selected === 'D' ? 'High' : 'Weak'}</b>
                </span>
              </div>
            </div>
          </div>

          {/* Mobile Action CTA Panel */}
          <div className="flex lg:hidden flex-col gap-2">
            <button
              type="button"
              disabled={isSubscribed}
              onClick={() => onSubscribeStrategy(selected)}
              className={`w-full h-11 rounded-lg active:scale-[0.98] transition-all flex items-center justify-center text-[15px] font-bold shadow-md cursor-pointer ${
                isSubscribed
                  ? 'bg-secondary-container text-on-secondary-container cursor-default'
                  : selected === 'D'
                    ? 'bg-primary-container text-on-primary shadow-primary-container/20'
                    : 'bg-error-container text-on-error-container'
              }`}
            >
              <span>
                {isSubscribed
                  ? `Subscribed to Strategy ${selected}`
                  : `Subscribe to Strategy ${selected}`}
              </span>
              <span className="material-symbols-outlined ml-1.5 text-[18px]">
                {isSubscribed ? 'check_circle' : 'arrow_forward'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('overview')}
              className="w-full h-10 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface flex items-center justify-center text-[13px] font-semibold transition-colors cursor-pointer"
            >
              Skip &amp; Return
            </button>
          </div>
        </div>
      </div>

      {/* Legal Footnote */}
      <div className="mt-5 flex items-center justify-between text-on-surface-variant/70 font-mono text-[10px] pb-2">
        <span>Illustrative estimate, not a guarantee.</span>
        <span>Conversion: 1 USD = ₹85.00</span>
      </div>
    </div>
  );
};
