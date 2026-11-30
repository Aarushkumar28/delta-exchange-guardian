import React, { useState } from 'react';
import { AppRoute, InfoSheetPayload, Strategy } from '../types/guardian';
import { formatInr, formatUsd } from '../data/initialState';
import { SegmentedNav } from './SegmentedNav';

interface RiskDashboardViewProps {
  strategies: Strategy[];
  riskScore: number;
  var95Inr: number;
  protectionEnabled: boolean;
  onToggleProtection: () => void;
  onNavigate: (route: AppRoute) => void;
  onShowInfo: (payload: InfoSheetPayload) => void;
  onOpenApprovalSheet: () => void;
  auditCount: number;
  autoDeRiskOn: boolean;
  deRiskApplied: boolean;
}

export const RiskDashboardView: React.FC<RiskDashboardViewProps> = ({
  strategies,
  riskScore,
  var95Inr,
  protectionEnabled,
  onToggleProtection,
  onNavigate,
  onShowInfo,
  onOpenApprovalSheet,
  auditCount,
  autoDeRiskOn,
  deRiskApplied,
}) => {
  const [stressTestActive, setStressTestActive] = useState(false);
  const [isTesting, setIsTesting] = useState(false);

  const totalCapital = strategies.reduce((sum, s) => sum + s.allocationInr, 0);
  const displayedScore = stressTestActive ? Math.min(94, riskScore + 16) : riskScore;
  const displayedVar = stressTestActive ? Math.round(var95Inr * 1.52) : var95Inr;

  const arcLength = 251.32;
  const dashOffset = arcLength * (1 - displayedScore / 100);
  const needleAngle = -90 + (displayedScore / 100) * 180;

  const statusBadge =
    displayedScore >= 80
      ? { label: 'Critical Stress', tone: 'bg-error-container/50 text-error' }
      : displayedScore >= 60
        ? { label: 'Elevated Exposure', tone: 'bg-primary-container/20 text-primary-fixed' }
        : { label: 'Healthy Buffer', tone: 'bg-secondary-container/25 text-secondary' };

  const handleStressTest = () => {
    if (stressTestActive) {
      setStressTestActive(false);
      return;
    }
    setIsTesting(true);
    setTimeout(() => {
      setIsTesting(false);
      setStressTestActive(true);
    }, 450);
  };

  return (
    <div className="flex flex-col w-full pb-8 select-none">
      {/* Profile & Protection Status Bar */}
      <div className="pt-1 pb-2.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center text-primary-container font-semibold text-[16px] shrink-0">
            A
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1">
              <span className="text-[13px] font-semibold text-on-surface truncate">
                Portfolio Risk: Aman
              </span>
              <span className="material-symbols-outlined text-outline text-[16px]">
                verified_user
              </span>
            </div>
            <p className="text-[10px] text-outline">Derivatives Master Guard</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleProtection}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            protectionEnabled
              ? 'bg-secondary-container/15 text-secondary-fixed hover:bg-secondary-container/25'
              : 'bg-error-container/30 text-error hover:bg-error-container/45'
          }`}
        >
          <span className="relative flex h-2 w-2">
            {protectionEnabled && (
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75" />
            )}
            <span
              className={`relative inline-flex rounded-full h-2 w-2 ${
                protectionEnabled ? 'bg-secondary' : 'bg-error'
              }`}
            />
          </span>
          <span className="text-[11px] font-semibold tracking-wider uppercase">
            {protectionEnabled ? 'Protection ON' : 'Protection PAUSED'}
          </span>
        </button>
      </div>

      {/* Segmented Navigation Bar */}
      <SegmentedNav
        activeTab="overview"
        onSelectTab={onNavigate}
        onOpenInterceptSheet={onOpenApprovalSheet}
      />

      {/* Responsive Desktop 2-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Left Column: Main Hero Card (Gauge) + Overlap Warning + Quick Actions */}
        <div className="lg:col-span-6 flex flex-col gap-3">
          {/* Main Hero Card: Portfolio Risk Score Gauge */}
          <div className="bg-surface-container rounded-xl p-3.5 relative overflow-hidden shadow-md">
            <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-48 h-32 bg-primary-container/10 blur-2xl rounded-full pointer-events-none" />
            <div className="flex items-center justify-between mb-1 relative z-10">
              <div className="flex items-center gap-1">
                <span className="text-[15px] font-semibold text-on-surface">Portfolio Risk</span>
                <button
                  type="button"
                  onClick={() =>
                    onShowInfo({
                      title: 'Portfolio Risk Score',
                      subtitle: 'Tail-Risk & Cross-Strategy Telemetry',
                      body: 'Measures joint portfolio tail risk, delta-vega exposures, cross-strategy correlation overlap, and margin stress on a 0–100 scale.',
                      highlightLabel: 'Current Score',
                      highlightValue: `${displayedScore} / 100`,
                      icon: 'speed',
                    })
                  }
                  className="text-[15px] font-semibold text-on-surface border-b border-dashed border-outline-variant hover:border-primary transition-colors cursor-pointer"
                >
                  Score
                </button>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] bg-primary-container/20 text-primary-fixed uppercase tracking-wider font-semibold">
                {deRiskApplied ? 'De-Risked 50%' : 'High Leverage'}
              </span>
            </div>

            {/* Semicircle SVG Gauge */}
            <div className="flex flex-col items-center justify-center py-2 relative">
              <svg className="w-56 h-32 overflow-visible" viewBox="0 0 200 115">
                <defs>
                  <linearGradient id="gaugeGradient" x1="0%" x2="100%" y1="0%" y2="0%">
                    <stop offset="0%" stopColor="#01a870" />
                    <stop offset="50%" stopColor="#ffb693" />
                    <stop offset="78%" stopColor="#ff6b00" />
                    <stop offset="100%" stopColor="#ff6764" />
                  </linearGradient>
                  <filter height="200%" id="needleGlow" width="200%" x="-50%" y="-50%">
                    <feDropShadow
                      dx="0"
                      dy="2"
                      floodColor="#ff6b00"
                      floodOpacity="0.5"
                      stdDeviation="2"
                    />
                  </filter>
                </defs>

                <path
                  d="M 20 100 A 80 80 0 0 1 180 100"
                  fill="none"
                  stroke="#292a2e"
                  strokeLinecap="round"
                  strokeWidth="14"
                />
                <path
                  d="M 20 100 A 80 80 0 0 1 180 100"
                  fill="none"
                  stroke="url(#gaugeGradient)"
                  strokeDasharray={arcLength}
                  strokeDashoffset={dashOffset}
                  strokeLinecap="round"
                  strokeWidth="14"
                  className="transition-all duration-500 ease-out"
                />
                <circle cx="100" cy="100" fill="#343439" r="7" />
                <circle cx="100" cy="100" fill="#ffb693" r="3.5" />
                <g
                  filter="url(#needleGlow)"
                  transform={`rotate(${needleAngle} 100 100)`}
                  className="transition-transform duration-500 ease-out"
                >
                  <polygon fill="#ffb693" points="97.5,100 102.5,100 100,26" />
                </g>
                <text fill="#a98a7d" fontSize="9" textAnchor="middle" x="18" y="114">
                  0
                </text>
                <text fill="#a98a7d" fontSize="9" textAnchor="middle" x="100" y="20">
                  50
                </text>
                <text fill="#a98a7d" fontSize="9" textAnchor="middle" x="182" y="114">
                  100
                </text>
              </svg>

              {/* Current Score Numerical Callout */}
              <div className="text-center -mt-6">
                <div className="flex items-baseline justify-center gap-1 tabular-nums">
                  <span className="text-[28px] leading-[34px] font-bold text-primary tracking-tight">
                    {displayedScore}
                  </span>
                  <span className="text-[13px] font-semibold text-outline">/100</span>
                </div>
                <span
                  className={`inline-block mt-0.5 px-2.5 py-0.5 rounded-full text-[13px] font-semibold ${statusBadge.tone}`}
                >
                  {statusBadge.label}
                </span>
              </div>
            </div>

            {/* Financial Metrics Row */}
            <div className="grid grid-cols-2 gap-2 pt-3 mt-2 border-t border-surface-container-highest/60">
              <div className="flex flex-col">
                <span className="text-[10px] text-outline uppercase tracking-wider font-medium">
                  Allocated Capital
                </span>
                <span className="font-mono tabular-nums text-[18px] leading-[22px] text-on-surface font-semibold mt-0.5">
                  {formatInr(totalCapital)}
                </span>
                <span className="font-mono tabular-nums text-[11px] text-outline">
                  ≈ {formatUsd(totalCapital)} USD
                </span>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() =>
                      onShowInfo({
                        title: 'Est. 95% Loss (VaR)',
                        subtitle: '1-Hour Stressed Portfolio Value-at-Risk',
                        body: 'Estimated tail drawdown at the 95% confidence interval under correlated implied volatility expansion across BTC and ETH derivatives.',
                        highlightLabel: stressTestActive ? 'Black Swan VaR' : 'Baseline VaR',
                        highlightValue: `${formatInr(displayedVar)} (${formatUsd(displayedVar)})`,
                        icon: 'trending_down',
                      })
                    }
                    className="text-[10px] text-outline uppercase tracking-wider font-medium border-b border-dashed border-outline-variant hover:text-on-surface cursor-pointer text-left"
                  >
                    Est. 95% Loss (VaR)
                  </button>
                </div>
                <span className="font-mono tabular-nums text-[18px] leading-[22px] text-tertiary-container font-semibold mt-0.5">
                  {formatInr(displayedVar)}
                </span>
                <span className="font-mono tabular-nums text-[11px] text-outline">
                  ≈ {formatUsd(displayedVar)} USD
                </span>
              </div>
            </div>

            {/* Stress Test Action Button */}
            <div className="flex flex-col gap-2 mt-3">
              <button
                type="button"
                onClick={handleStressTest}
                className="w-full py-2.5 px-3 rounded-lg bg-gradient-to-r from-primary-container to-surface-tint active:scale-[0.98] transition-transform flex items-center justify-center gap-2 shadow-sm text-on-primary text-[15px] font-bold cursor-pointer"
              >
                <span
                  className={`material-symbols-outlined text-[18px] ${isTesting ? 'animate-spin' : ''}`}
                >
                  {isTesting ? 'progress_activity' : 'bolt'}
                </span>
                <span>
                  {isTesting
                    ? 'Simulating -35% Spot & +80% IV Shock...'
                    : stressTestActive
                      ? 'Reset Black Swan Stress Test'
                      : 'Run Black Swan Stress Test'}
                </span>
              </button>

              {stressTestActive && (
                <div className="flex items-center justify-between bg-error-container/25 px-3 py-2 rounded-lg text-[12px]">
                  <span className="text-tertiary">
                    Shock breach detected: Combined VaR exceeds ₹10,000 limit.
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate('intervene')}
                    className="text-primary font-semibold whitespace-nowrap ml-2 hover:underline cursor-pointer"
                  >
                    Intervene →
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Overlap Warning Card */}
          <div className="bg-error-container/20 rounded-xl p-3 flex gap-2.5 items-start relative overflow-hidden">
            <div className="w-1.5 h-full absolute left-0 top-0 bg-tertiary-container" />
            <span className="material-symbols-outlined text-tertiary text-[22px] shrink-0 mt-0.5 ml-1">
              warning
            </span>
            <div className="flex flex-col gap-1 min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[13px] text-tertiary font-bold tracking-tight">
                  Correlation Overlap Detected
                </span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-error-container/40 text-tertiary-fixed font-mono font-semibold tabular-nums">
                  {deRiskApplied ? '48%' : '92%'}
                </span>
              </div>
              <p className="text-[12px] text-on-surface-variant leading-relaxed">
                Strategy A and Strategy B behave like the same bet. Both hold short vega and will
                suffer severe drawdown if implied volatility spikes.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('detect')}
                className="flex items-center gap-1 text-[13px] text-primary hover:text-primary-fixed mt-1 font-semibold self-start cursor-pointer"
              >
                <span>View correlated positions</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </button>
            </div>
          </div>

          {/* Quick Action Link Tiles */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onNavigate('audit')}
              className="bg-surface-container p-2.5 rounded-lg flex items-center justify-between hover:bg-surface-container-high transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className="material-symbols-outlined text-outline text-[18px] shrink-0">
                  history
                </span>
                <div className="text-left min-w-0">
                  <span className="text-[13px] font-semibold text-on-surface block leading-tight truncate">
                    Audit Log
                  </span>
                  <span className="text-[10px] text-primary tabular-nums">
                    {auditCount} trigger events
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-outline text-[16px] shrink-0">
                chevron_right
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('settings')}
              className="bg-surface-container p-2.5 rounded-lg flex items-center justify-between hover:bg-surface-container-high transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className="material-symbols-outlined text-outline text-[18px] shrink-0">
                  tune
                </span>
                <div className="text-left min-w-0">
                  <span className="text-[13px] font-semibold text-on-surface block leading-tight truncate">
                    Guardian Limits
                  </span>
                  <span className="text-[10px] text-outline">
                    Auto de-risk {autoDeRiskOn ? 'ON' : 'OFF'}
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-outline text-[16px] shrink-0">
                chevron_right
              </span>
            </button>
          </div>
        </div>

        {/* Right Column: Connected Strategies */}
        <div className="lg:col-span-6 flex flex-col gap-3">
          <div className="flex items-center justify-between px-0.5">
            <div className="flex items-center gap-1.5">
              <span className="text-[15px] text-on-surface font-semibold">
                Connected Strategies
              </span>
              <span className="px-1.5 py-0.2 rounded-full bg-surface-container-high text-outline font-mono tabular-nums text-[11px]">
                {strategies.length}
              </span>
            </div>
            <span className="text-[12px] text-outline">
              Total:{' '}
              <strong className="text-on-surface font-mono tabular-nums text-[11px] font-semibold">
                {formatInr(totalCapital)}
              </strong>
            </span>
          </div>

          <div className="flex flex-col gap-2.5">
            {strategies.map((strat, index) => (
              <div
                key={strat.id}
                className="bg-surface-container rounded-xl p-3 flex flex-col gap-2.5 hover:bg-surface-container-high transition-colors"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-col min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[13px] text-on-surface font-semibold truncate">
                        {strat.name}
                      </span>
                      {strat.paused && (
                        <span className="px-1.5 py-0.2 rounded bg-error-container/50 text-error text-[9px] uppercase font-bold">
                          Paused
                        </span>
                      )}
                    </div>
                    <span className="text-[12px] text-outline mt-0.5">{strat.subtitle}</span>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded bg-surface-container-highest text-[10px] uppercase tracking-wide font-medium whitespace-nowrap shrink-0 ${
                      strat.sourceTone === 'primary' ? 'text-primary-fixed' : 'text-secondary-fixed'
                    }`}
                  >
                    {strat.sourceLabel}
                  </span>
                </div>

                <div className="flex items-center justify-between bg-surface-container-low p-2.5 rounded-lg">
                  <div>
                    <span className="text-[10px] text-outline block">Allocation</span>
                    <span className="font-mono tabular-nums text-[13px] text-on-surface font-medium">
                      {formatInr(strat.allocationInr)}
                    </span>
                    <span className="font-mono tabular-nums text-[11px] text-outline ml-1">
                      ({formatUsd(strat.allocationInr)})
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-outline block">Realized P&amp;L</span>
                    <div className="flex items-center justify-end gap-1 text-secondary">
                      <span className="material-symbols-outlined text-[14px]">trending_up</span>
                      <span className="font-mono tabular-nums text-[13px] font-semibold">
                        +{formatInr(strat.realizedPnlInr)} (+{strat.realizedPnlPct.toFixed(1)}%)
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <div className="flex justify-between text-[10px]">
                    <span className="text-outline">Risk Budget Utilization</span>
                    <span
                      className={`font-semibold font-mono tabular-nums ${
                        index === 0 ? 'text-primary' : 'text-primary-fixed'
                      }`}
                    >
                      {strat.riskBudgetPct}%
                    </span>
                  </div>
                  <div className="w-full bg-surface-container-highest h-1.5 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        index === 0
                          ? 'bg-primary-container'
                          : strat.sourceTone === 'secondary'
                            ? 'bg-surface-tint'
                            : 'bg-secondary-container'
                      }`}
                      style={{ width: `${Math.min(100, strat.riskBudgetPct)}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Live Intercept Preview Banner */}
          <button
            type="button"
            onClick={onOpenApprovalSheet}
            className="w-full bg-surface-container-low hover:bg-surface-container rounded-xl p-3 flex items-center justify-between transition-colors cursor-pointer border border-surface-variant/30"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-primary-container/15 flex items-center justify-center text-primary-container">
                <span className="material-symbols-outlined text-[18px]">crisis_alert</span>
              </div>
              <div className="text-left">
                <span className="text-[13px] font-semibold text-on-surface block">
                  Preview Real-Time Tail-Risk Intercept
                </span>
                <span className="text-[11px] text-outline">
                  Inspect the Guardian mobile approval prompt over BTCUSD 200x
                </span>
              </div>
            </div>
            <span className="material-symbols-outlined text-primary text-[18px]">
              open_in_new
            </span>
          </button>
        </div>
      </div>

      {/* Disclaimer Footer */}
      <div className="mt-6 text-center">
        <p className="text-[10px] text-outline-variant leading-relaxed">
          All figures are illustrative demo values, not Delta performance data. Conversion Rate: 1
          USD = ₹85. Risk calculations use real-time implied volatility matrices.
        </p>
      </div>
    </div>
  );
};
