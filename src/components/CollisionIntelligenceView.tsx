import React, { useState } from 'react';
import { AppRoute, InfoSheetPayload, RegimeMode } from '../types/guardian';
import { CORRELATION_DETAILS } from '../data/initialState';
import { SegmentedNav } from './SegmentedNav';

interface CollisionIntelligenceViewProps {
  onNavigate: (route: AppRoute) => void;
  onShowInfo: (payload: InfoSheetPayload) => void;
  deRiskApplied: boolean;
}

export const CollisionIntelligenceView: React.FC<CollisionIntelligenceViewProps> = ({
  onNavigate,
  onShowInfo,
  deRiskApplied,
}) => {
  const [regime, setRegime] = useState<RegimeMode>('stress');
  const [selectedPairKey, setSelectedPairKey] = useState<string>('A-B');

  const selectedDetail = CORRELATION_DETAILS[selectedPairKey] || CORRELATION_DETAILS['A-B'];
  const overlapIndex = deRiskApplied ? '0.46' : '0.81';

  return (
    <div className="flex flex-col w-full pb-8">
      {/* Segmented Flow Tabs */}
      <SegmentedNav activeTab="detect" onSelectTab={onNavigate} />

      {/* Header Prompt Area */}
      <div className="pt-1 pb-3 flex flex-col gap-1">
        <div className="flex items-center gap-1 text-primary text-[10px] uppercase tracking-wider font-semibold">
          <span className="material-symbols-outlined text-[14px]">psychology</span>
          <span>Guardian Strategy Risk Engine</span>
        </div>
        <h2 className="text-[18px] leading-6 text-on-surface font-bold tracking-tight">
          Which strategies are really the same bet?
        </h2>
        <p className="text-[12px] text-on-surface-variant leading-relaxed">
          Identifying hidden systemic correlation across independent algorithmic executions.
        </p>
      </div>

      {/* Overlap Score Alert Banner */}
      <div className="mb-3">
        <div className="bg-surface-container rounded-xl p-3.5 shadow-md relative overflow-hidden">
          <div className="absolute -right-10 -top-10 w-28 h-28 bg-error/15 rounded-full blur-2xl pointer-events-none" />
          <div className="flex items-start justify-between gap-2 mb-2.5 relative z-10">
            <div>
              <span className="text-[10px] text-on-surface-variant uppercase tracking-wider font-semibold">
                Systemic Overlap Index
              </span>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-[28px] leading-[34px] font-bold text-on-surface font-mono tabular-nums">
                  {overlapIndex}
                </span>
                <span
                  className={`text-[12px] px-2 py-0.5 rounded-lg flex items-center gap-1 font-semibold ${
                    deRiskApplied
                      ? 'bg-secondary-container/25 text-secondary'
                      : 'bg-error/20 text-tertiary-fixed'
                  }`}
                >
                  <span className="material-symbols-outlined text-[13px]">
                    {deRiskApplied ? 'verified' : 'warning'}
                  </span>
                  <span>{deRiskApplied ? 'Moderated' : 'High Risk'}</span>
                </span>
              </div>
            </div>
            <div className="w-10 h-10 rounded-xl bg-error-container/40 flex items-center justify-center text-error">
              <span className="material-symbols-outlined text-[22px]">hub</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 relative z-10">
            <span className="bg-surface-container-highest px-2 py-1 rounded-md text-on-surface text-[10px] font-medium flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              Short Volatility
            </span>
            <span className="bg-surface-container-highest px-2 py-1 rounded-md text-on-surface text-[10px] font-medium flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-error" />
              Premium Seller
            </span>
            <span className="bg-surface-container-highest px-2 py-1 rounded-md text-tertiary text-[10px] font-medium flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-tertiary" />
              Tail Risk Exposed
            </span>
          </div>
        </div>
      </div>

      {/* Responsive Desktop 2-Column Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Heatmap Matrix Section */}
        <div className="lg:col-span-6 bg-surface-container rounded-xl p-3.5 shadow-sm">
          <div className="flex items-center justify-between mb-2.5">
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-primary text-[18px]">grid_4x4</span>
              <h3 className="text-[13px] text-on-surface font-semibold">
                Cross-Strategy Correlation Matrix
              </h3>
            </div>
            <button
              type="button"
              onClick={() =>
                onShowInfo({
                  title: 'Cross-Strategy Correlation Matrix',
                  subtitle: '90-Day Tail-Weighted Pearson Coefficients',
                  body: 'Pairwise return correlation computed across stress-regime 1h windows. Click any cell in the matrix to inspect why two strategies share exposure.',
                  highlightLabel: 'Detected Clash',
                  highlightValue: 'Strat A × Strat B (+0.84)',
                  icon: 'grid_4x4',
                })
              }
              className="text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
              title="Pairwise Pearson coefficients across 90-day returns"
            >
              <span className="material-symbols-outlined text-[16px]">info</span>
            </button>
          </div>

          <div className="w-full bg-surface-container-low rounded-lg p-2.5">
            {/* Matrix Column Headers */}
            <div className="grid grid-cols-4 gap-1.5 pb-2">
              <div className="text-[10px] text-on-surface-variant/70 self-end font-medium">ALGO</div>
              <div className="text-center text-[10px] text-on-surface font-medium truncate">
                Strat A
              </div>
              <div className="text-center text-[10px] text-on-surface font-medium truncate">
                Strat B
              </div>
              <div className="text-center text-[10px] text-on-surface font-medium truncate">
                Strat C
              </div>
            </div>

            {/* Row 1: Strategy A */}
            <div className="grid grid-cols-4 gap-1.5 py-1 items-center">
              <div className="font-mono text-[11px] text-on-surface font-semibold truncate flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-primary-container shrink-0" />
                <span>A (BTC)</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPairKey('A-A')}
                className={`h-9 rounded bg-surface-container-highest flex flex-col items-center justify-center cursor-pointer transition-all ${
                  selectedPairKey === 'A-A' ? 'ring-1 ring-primary' : ''
                }`}
              >
                <span className="font-mono tabular-nums text-[11px] font-bold text-on-surface/80">
                  1.00
                </span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedPairKey('A-B')}
                className={`h-9 rounded bg-error-container/80 flex flex-col items-center justify-center shadow-sm cursor-pointer transition-all ${
                  selectedPairKey === 'A-B' ? 'ring-2 ring-tertiary' : ''
                }`}
              >
                <span className="font-mono tabular-nums text-[11px] font-bold text-on-error-container">
                  +0.84
                </span>
                <span className="text-[9px] leading-tight text-on-error-container/80">Clash</span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedPairKey('A-C')}
                className={`h-9 rounded bg-secondary-container/20 flex flex-col items-center justify-center cursor-pointer transition-all ${
                  selectedPairKey === 'A-C' ? 'ring-1 ring-secondary' : ''
                }`}
              >
                <span className="font-mono tabular-nums text-[11px] font-semibold text-secondary">
                  +0.12
                </span>
              </button>
            </div>

            {/* Row 2: Strategy B */}
            <div className="grid grid-cols-4 gap-1.5 py-1 items-center">
              <div className="font-mono text-[11px] text-on-surface font-semibold truncate flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-tertiary shrink-0" />
                <span>B (ETH)</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPairKey('A-B')}
                className={`h-9 rounded bg-error-container/80 flex flex-col items-center justify-center shadow-sm cursor-pointer transition-all ${
                  selectedPairKey === 'A-B' ? 'ring-2 ring-tertiary' : ''
                }`}
              >
                <span className="font-mono tabular-nums text-[11px] font-bold text-on-error-container">
                  +0.84
                </span>
                <span className="text-[9px] leading-tight text-on-error-container/80">Clash</span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedPairKey('B-B')}
                className={`h-9 rounded bg-surface-container-highest flex flex-col items-center justify-center cursor-pointer transition-all ${
                  selectedPairKey === 'B-B' ? 'ring-1 ring-primary' : ''
                }`}
              >
                <span className="font-mono tabular-nums text-[11px] font-bold text-on-surface/80">
                  1.00
                </span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedPairKey('B-C')}
                className={`h-9 rounded bg-secondary-container/20 flex flex-col items-center justify-center cursor-pointer transition-all ${
                  selectedPairKey === 'B-C' ? 'ring-1 ring-secondary' : ''
                }`}
              >
                <span className="font-mono tabular-nums text-[11px] font-semibold text-secondary">
                  +0.08
                </span>
              </button>
            </div>

            {/* Row 3: Strategy C */}
            <div className="grid grid-cols-4 gap-1.5 py-1 items-center">
              <div className="font-mono text-[11px] text-on-surface font-semibold truncate flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-secondary shrink-0" />
                <span>C (Trend)</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPairKey('A-C')}
                className={`h-9 rounded bg-secondary-container/20 flex flex-col items-center justify-center cursor-pointer transition-all ${
                  selectedPairKey === 'A-C' ? 'ring-1 ring-secondary' : ''
                }`}
              >
                <span className="font-mono tabular-nums text-[11px] font-semibold text-secondary">
                  +0.12
                </span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedPairKey('B-C')}
                className={`h-9 rounded bg-secondary-container/20 flex flex-col items-center justify-center cursor-pointer transition-all ${
                  selectedPairKey === 'B-C' ? 'ring-1 ring-secondary' : ''
                }`}
              >
                <span className="font-mono tabular-nums text-[11px] font-semibold text-secondary">
                  +0.08
                </span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedPairKey('C-C')}
                className={`h-9 rounded bg-surface-container-highest flex flex-col items-center justify-center cursor-pointer transition-all ${
                  selectedPairKey === 'C-C' ? 'ring-1 ring-primary' : ''
                }`}
              >
                <span className="font-mono tabular-nums text-[11px] font-bold text-on-surface/80">
                  1.00
                </span>
              </button>
            </div>

            {/* Selected Pair Detail Readout */}
            <div className="mt-2.5 p-2.5 rounded-lg bg-surface-container text-[11px] space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-on-surface">{selectedDetail.pair}</span>
                <span
                  className={`font-mono tabular-nums font-bold ${
                    selectedDetail.tone === 'clash'
                      ? 'text-error'
                      : selectedDetail.tone === 'diversified'
                        ? 'text-secondary'
                        : 'text-outline'
                  }`}
                >
                  {selectedDetail.coefficient} · {selectedDetail.label}
                </span>
              </div>
              <p className="text-on-surface-variant leading-relaxed">{selectedDetail.summary}</p>
            </div>

            {/* Legend Scale */}
            <div className="mt-3 pt-2 flex items-center justify-between text-on-surface-variant text-[10px]">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-secondary" />
                <span>-1.0 (Diversified)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-error" />
                <span>+1.0 (Identical Risk)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Regime Correlation Chart + Guardian Analysis */}
        <div className="lg:col-span-6 flex flex-col gap-3">
          {/* Regime Correlation & Drawdown Chart */}
          <div className="bg-surface-container rounded-xl p-3.5 shadow-sm">
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <h3 className="text-[13px] text-on-surface font-semibold">
                P&amp;L Trajectory Under Regimes
              </h3>
              <div className="bg-surface-container-lowest p-0.5 rounded-lg flex items-center shrink-0">
                <button
                  type="button"
                  onClick={() => setRegime('calm')}
                  className={`px-2.5 py-1 rounded text-[10px] font-medium transition-all cursor-pointer ${
                    regime === 'calm'
                      ? 'bg-surface-container-high text-primary font-bold shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  Calm Market
                </button>
                <button
                  type="button"
                  onClick={() => setRegime('stress')}
                  className={`px-2.5 py-1 rounded text-[10px] font-medium transition-all cursor-pointer ${
                    regime === 'stress'
                      ? 'bg-surface-container-high text-primary font-bold shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  Stress Market
                </button>
              </div>
            </div>

            <div className="w-full bg-surface-container-low rounded-lg p-2.5 relative">
              <div className="flex items-center justify-between mb-1.5 font-mono text-[11px]">
                {regime === 'stress' ? (
                  <span className="text-tertiary flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-error animate-pulse" />
                    <span>Extreme Volatility Shock Event (-18.4% PnL Co-drawdown)</span>
                  </span>
                ) : (
                  <span className="text-secondary flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                    <span>Steady Theta Accumulation (+2.1% PnL)</span>
                  </span>
                )}
                <span className="text-[10px] text-on-surface-variant shrink-0 ml-2">48h Window</span>
              </div>

              <svg className="w-full h-36 overflow-visible" viewBox="0 0 320 120">
                <line
                  className="text-surface-variant"
                  opacity="0.3"
                  stroke="currentColor"
                  strokeDasharray="3 3"
                  x1="0"
                  x2="320"
                  y1="20"
                  y2="20"
                />
                <line
                  className="text-surface-variant"
                  opacity="0.3"
                  stroke="currentColor"
                  strokeDasharray="3 3"
                  x1="0"
                  x2="320"
                  y1="60"
                  y2="60"
                />
                <line
                  className="text-surface-variant"
                  opacity="0.3"
                  stroke="currentColor"
                  strokeDasharray="3 3"
                  x1="0"
                  x2="320"
                  y1="100"
                  y2="100"
                />

                {/* Strategy A Curve */}
                <path
                  d={
                    regime === 'calm'
                      ? 'M 0,70 Q 90,65 160,50 T 260,35 T 320,25'
                      : 'M 0,35 Q 80,40 140,48 T 210,105 T 320,112'
                  }
                  fill="none"
                  stroke="#ff6b00"
                  strokeLinecap="round"
                  strokeWidth="2.5"
                  className="transition-all duration-500"
                />
                {/* Strategy B Curve */}
                <path
                  d={
                    regime === 'calm'
                      ? 'M 0,65 Q 90,60 160,45 T 260,30 T 320,20'
                      : 'M 0,30 Q 75,36 135,46 T 215,98 T 320,108'
                  }
                  fill="none"
                  stroke="#ffb3ae"
                  strokeDasharray="4 2"
                  strokeLinecap="round"
                  strokeWidth="2"
                  className="transition-all duration-500"
                />
                {/* Strategy C Curve */}
                <path
                  d={
                    regime === 'calm'
                      ? 'M 0,60 Q 80,68 150,65 T 240,60 T 320,55'
                      : 'M 0,80 Q 90,75 160,50 T 260,35 T 320,25'
                  }
                  fill="none"
                  stroke="#59dea0"
                  strokeLinecap="round"
                  strokeWidth="1.8"
                  className="transition-all duration-500"
                />

                <circle
                  cx={regime === 'calm' ? 160 : 210}
                  cy={regime === 'calm' ? 50 : 105}
                  fill="#ff6b00"
                  r="3.5"
                />
                <text
                  className="font-mono text-[9px] font-bold"
                  fill={regime === 'calm' ? '#59dea0' : '#ffb4ab'}
                  x={regime === 'calm' ? 165 : 212}
                  y={regime === 'calm' ? 45 : 90}
                >
                  {regime === 'calm' ? 'Uncorrelated Gain' : 'Synchronous Plunge'}
                </text>
              </svg>

              <div className="flex items-center justify-center gap-4 mt-2 pt-1.5 border-t border-surface-variant/30 text-[10px] text-on-surface">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-0.5 bg-primary-container" />
                  <span>Strat A (BTC)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-0.5 bg-tertiary border-b border-dashed" />
                  <span>Strat B (ETH)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-0.5 bg-secondary" />
                  <span>Strat C (Trend)</span>
                </div>
              </div>
            </div>
          </div>

          {/* AI Guardian Explanation Card */}
          <div className="bg-surface-container rounded-xl p-3.5 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary-container" />
            <div className="pl-2">
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-1.5 text-primary">
                  <span className="material-symbols-outlined material-symbols-filled text-[20px]">
                    security
                  </span>
                  <span className="text-[13px] font-bold text-on-surface">Guardian Analysis</span>
                </div>
                <span className="text-[10px] bg-surface-container-highest px-2 py-0.5 rounded text-on-surface-variant font-medium font-mono tabular-nums">
                  Confidence: 94%
                </span>
              </div>
              <p className="text-[12px] text-on-surface leading-relaxed mb-3">
                Both strategies earn by selling out-of-the-money options premium. When BTC implied
                volatility jumps, crypto market-wide volatility spikes simultaneously. Strategy A
                and Strategy B lose together even though they trade different underlying coins.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('intervene')}
                className="w-full bg-primary-container hover:brightness-110 text-on-primary text-[13px] font-semibold py-2.5 px-3 rounded-lg flex items-center justify-center gap-2 shadow transition-all active:scale-[0.98] cursor-pointer"
              >
                <span>Simulate Stress Intervention</span>
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Disclaimer */}
      <div className="mt-5 text-center">
        <p className="text-[10px] text-on-surface-variant/70 leading-normal">
          All figures are illustrative demo values, not Delta performance data. Conversion Rate: 1
          USD = ₹85
        </p>
      </div>
    </div>
  );
};
