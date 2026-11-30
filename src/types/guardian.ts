export type AppRoute =
  | 'hub'
  | 'overview'
  | 'detect'
  | 'preview'
  | 'intervene'
  | 'audit'
  | 'settings';

export type GuardianTab = 'overview' | 'detect' | 'preview' | 'intervene';

export type AuditStatus = 'executed' | 'pending' | 'dismissed';

export type ExecutionMode = 'approval' | 'preauthorised';

export type RegimeMode = 'calm' | 'stress';

export type CandidateId = 'C' | 'D';

export interface Strategy {
  id: string;
  name: string;
  subtitle: string;
  sourceLabel: string;
  sourceTone: 'primary' | 'secondary';
  allocationInr: number;
  realizedPnlInr: number;
  realizedPnlPct: number;
  riskBudgetPct: number;
  stressedBudgetInr: number;
  maxBudgetInr: number;
  drawdownInr: number;
  paused?: boolean;
}

export interface AuditLogEntry {
  id: string;
  status: AuditStatus;
  timestamp: string;
  target: string;
  headline: string;
  reason: string;
  ruleTag?: string;
  metricBefore?: string;
  metricAfter?: string;
}

export interface GuardianSettings {
  strategyAMaxBudget: number;
  strategyBMaxBudget: number;
  maxCombinedLossLimit: number;
  autoReduceSize: boolean;
  pauseNewEntries: boolean;
  suggestHedge: boolean;
  alwaysAskBeforeClosing: boolean;
}

export interface InfoSheetPayload {
  title: string;
  subtitle?: string;
  body: string;
  highlightLabel?: string;
  highlightValue?: string;
  icon?: string;
}

export interface ToastPayload {
  id: number;
  title: string;
  description: string;
  tone?: 'success' | 'warning' | 'danger';
}
