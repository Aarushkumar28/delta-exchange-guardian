import { AuditLogEntry, GuardianSettings, Strategy } from '../types/guardian';

export const USD_INR_RATE = 85;

export const formatInr = (amount: number): string =>
  '₹' + Math.round(amount).toLocaleString('en-IN');

export const formatUsd = (inrAmount: number): string =>
  '$' + (inrAmount / USD_INR_RATE).toFixed(2);

export const INITIAL_STRATEGIES: Strategy[] = [
  {
    id: 'strat-a',
    name: 'Strategy A - BTC Options Seller',
    subtitle: 'Short Strangles & Iron Condors',
    sourceLabel: 'Marketplace',
    sourceTone: 'primary',
    allocationInr: 30000,
    realizedPnlInr: 3420,
    realizedPnlPct: 11.4,
    riskBudgetPct: 74,
    maxBudgetInr: 23000,
    stressedBudgetInr: 27140,
    drawdownInr: -4200,
  },
  {
    id: 'strat-b',
    name: 'Strategy B - ETH Options Seller',
    subtitle: 'Delta Neutral Gamma Scalp',
    sourceLabel: 'Trading Bot (Webhook)',
    sourceTone: 'secondary',
    allocationInr: 20000,
    realizedPnlInr: 1180,
    realizedPnlPct: 5.9,
    riskBudgetPct: 68,
    maxBudgetInr: 15000,
    stressedBudgetInr: 15600,
    drawdownInr: -2100,
  },
];

export const INITIAL_AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: 'log-1',
    status: 'executed',
    timestamp: 'Today, 14:32:05 UTC',
    target: 'Strategy A & Strategy B',
    headline: 'Reduced Strategy A & B exposure by 50%',
    reason: 'User approved via mobile prompt following BTC 1h implied volatility surge (+36%).',
    metricBefore: '₹14,200',
    metricAfter: '₹6,800',
  },
  {
    id: 'log-2',
    status: 'executed',
    timestamp: 'Yesterday, 09:15:22 UTC',
    target: 'Strategy B (Trading Bot)',
    headline: 'Paused new entries - Pre-authorised',
    reason: 'Correlation overlap index reached 0.81 against Strategy A.',
    ruleTag: 'Automated rule #CORR-80',
  },
  {
    id: 'log-3',
    status: 'pending',
    timestamp: '28 Nov 2026, 18:40:11 UTC',
    target: 'Portfolio Level',
    headline: 'Rebalanced Risk Budget',
    reason: 'Scheduled weekly delta-neutral review.',
  },
  {
    id: 'log-4',
    status: 'dismissed',
    timestamp: '25 Nov 2026, 11:20:00 UTC',
    target: 'Strategy A (Marketplace)',
    headline: 'Delta Hedge Recommendation',
    reason: 'Dismissed by user Aman.',
  },
];

export const DEFAULT_SETTINGS: GuardianSettings = {
  strategyAMaxBudget: 20000,
  strategyBMaxBudget: 15000,
  maxCombinedLossLimit: 10000,
  autoReduceSize: true,
  pauseNewEntries: true,
  suggestHedge: true,
  alwaysAskBeforeClosing: false,
};

export interface CorrelationCellDetail {
  pair: string;
  coefficient: string;
  label: string;
  summary: string;
  tone: 'neutral' | 'clash' | 'diversified';
}

export const CORRELATION_DETAILS: Record<string, CorrelationCellDetail> = {
  'A-A': {
    pair: 'Strat A × Strat A',
    coefficient: '1.00',
    label: 'Self-Identity',
    summary: 'BTC Daily Options Seller baseline variance across 90-day short-tenor expiries.',
    tone: 'neutral',
  },
  'A-B': {
    pair: 'Strat A × Strat B',
    coefficient: '+0.84',
    label: 'High Overlap Clash',
    summary:
      'Both strategies are short volatility (short vega). When BTC implied volatility spikes, ETH options spreads widen simultaneously.',
    tone: 'clash',
  },
  'A-C': {
    pair: 'Strat A × Strat C',
    coefficient: '+0.12',
    label: 'Low Correlation',
    summary:
      'External Trend Futures trades directional breakouts and has minimal co-drawdown with BTC short strangles.',
    tone: 'diversified',
  },
  'B-B': {
    pair: 'Strat B × Strat B',
    coefficient: '1.00',
    label: 'Self-Identity',
    summary: 'ETH Weekend Options Seller baseline variance across gamma-scalp intervals.',
    tone: 'neutral',
  },
  'B-C': {
    pair: 'Strat B × Strat C',
    coefficient: '+0.08',
    label: 'Near-Orthogonal',
    summary:
      'ETH weekend premium harvesting operates independently from directional trend-following momentum.',
    tone: 'diversified',
  },
  'C-C': {
    pair: 'Strat C × Strat C',
    coefficient: '1.00',
    label: 'Self-Identity',
    summary: 'External Trend momentum baseline return series.',
    tone: 'neutral',
  },
};
