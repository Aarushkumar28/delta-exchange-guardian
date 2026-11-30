import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AppRoute,
  AuditLogEntry,
  CandidateId,
  ExecutionMode,
  GuardianSettings,
  InfoSheetPayload,
  Strategy,
  ToastPayload,
} from './types/guardian';
import {
  DEFAULT_SETTINGS,
  INITIAL_AUDIT_LOGS,
  INITIAL_STRATEGIES,
} from './data/initialState';
import { AppHeader } from './components/AppHeader';
import { AlgoHubView } from './components/AlgoHubView';
import { RiskDashboardView } from './components/RiskDashboardView';
import { CollisionIntelligenceView } from './components/CollisionIntelligenceView';
import { RiskPreviewView } from './components/RiskPreviewView';
import { AdaptiveInterventionView } from './components/AdaptiveInterventionView';
import { ApprovalBottomSheet } from './components/ApprovalBottomSheet';
import { AuditLogView } from './components/AuditLogView';
import { SettingsLimitsView } from './components/SettingsLimitsView';
import { InfoSheetModal, KillSwitchModal, ToastBanner } from './components/Modals';

export default function App() {
  const [routeStack, setRouteStack] = useState<AppRoute[]>(['hub']);
  const currentRoute = routeStack[routeStack.length - 1];

  const [strategies, setStrategies] = useState<Strategy[]>(INITIAL_STRATEGIES);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(INITIAL_AUDIT_LOGS);
  const [settings, setSettings] = useState<GuardianSettings>(DEFAULT_SETTINGS);
  const [protectionEnabled, setProtectionEnabled] = useState(true);
  const [executionMode, setExecutionMode] = useState<ExecutionMode>('approval');
  const [riskScore, setRiskScore] = useState(72);
  const [var95Inr, setVar95Inr] = useState(9400);
  const [deRiskApplied, setDeRiskApplied] = useState(false);
  const [subscribedCandidates, setSubscribedCandidates] = useState<CandidateId[]>([]);

  const [approvalSheetOpen, setApprovalSheetOpen] = useState(false);
  const [pendingApprovalLogId, setPendingApprovalLogId] = useState<string | null>(null);
  const [killSwitchModalOpen, setKillSwitchModalOpen] = useState(false);
  const [infoSheet, setInfoSheet] = useState<InfoSheetPayload | null>(null);
  const [toast, setToast] = useState<ToastPayload | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback(
    (title: string, description: string, tone: ToastPayload['tone'] = 'success') => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
      setToast({ id: Date.now(), title, description, tone });
      toastTimerRef.current = window.setTimeout(() => {
        setToast(null);
      }, 4200);
    },
    []
  );

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const navigate = useCallback((nextRoute: AppRoute) => {
    setRouteStack((prev) => {
      if (prev[prev.length - 1] === nextRoute) return prev;
      return [...prev, nextRoute];
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleBack = useCallback(() => {
    setRouteStack((prev) => {
      if (prev.length > 1) {
        return prev.slice(0, -1);
      }
      if (prev[0] !== 'hub') {
        return ['hub'];
      }
      return prev;
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const formatUtcNow = () => {
    const now = new Date();
    const hh = String(now.getUTCHours()).padStart(2, '0');
    const mm = String(now.getUTCMinutes()).padStart(2, '0');
    const ss = String(now.getUTCSeconds()).padStart(2, '0');
    return `Today, ${hh}:${mm}:${ss} UTC`;
  };

  const applyDeRiskReduction = useCallback(
    (sourceLabel = 'User approved via Guardian prompt') => {
      setStrategies((prev) =>
        prev.map((s) =>
          s.id === 'strat-a' || s.id === 'strat-b'
            ? {
                ...s,
                allocationInr: Math.round(s.allocationInr * 0.5),
                riskBudgetPct: Math.max(32, Math.round(s.riskBudgetPct * 0.52)),
                stressedBudgetInr: Math.round(s.stressedBudgetInr * 0.5),
              }
            : s
        )
      );
      setRiskScore(41);
      setVar95Inr(6800);
      setDeRiskApplied(true);

      const newLog: AuditLogEntry = {
        id: `log-${Date.now()}`,
        status: 'executed',
        timestamp: formatUtcNow(),
        target: 'Strategy A & Strategy B',
        headline: 'De-risking executed: 50% reduce-only fill',
        reason: `${sourceLabel}. Traded 0.85 BTC-P and 12.4 ETH-P to restore volatility buffer.`,
        metricBefore: '₹14,200',
        metricAfter: '₹6,800',
      };
      setAuditLogs((prev) => [newLog, ...prev]);
      showToast('Orders Filled', 'Traded 0.85 BTC-P and 12.4 ETH-P. Risk restored to 41/100.');
    },
    [showToast]
  );

  const handleSubscribeStrategy = (candidate: CandidateId) => {
    if (subscribedCandidates.includes(candidate)) return;

    const newStrategy: Strategy =
      candidate === 'D'
        ? {
            id: 'strat-d',
            name: 'Strategy D - Trend BTC Futures',
            subtitle: 'Directional Momentum & Hedging',
            sourceLabel: 'Marketplace',
            sourceTone: 'secondary',
            allocationInr: 15000,
            realizedPnlInr: 0,
            realizedPnlPct: 0.0,
            riskBudgetPct: 38,
            maxBudgetInr: 15000,
            stressedBudgetInr: 5700,
            drawdownInr: 0,
          }
        : {
            id: 'strat-c',
            name: 'Strategy C - BTC Options Seller',
            subtitle: 'Short Weekly Strangles',
            sourceLabel: 'Marketplace',
            sourceTone: 'primary',
            allocationInr: 15000,
            realizedPnlInr: 0,
            realizedPnlPct: 0.0,
            riskBudgetPct: 86,
            maxBudgetInr: 15000,
            stressedBudgetInr: 19200,
            drawdownInr: 0,
          };

    setStrategies((prev) => [...prev, newStrategy]);
    setSubscribedCandidates((prev) => [...prev, candidate]);

    if (candidate === 'D') {
      setVar95Inr(9960);
      setRiskScore((prev) => Math.max(41, prev - 4));
    } else {
      setVar95Inr(12970);
      setRiskScore((prev) => Math.min(92, prev + 12));
    }

    setAuditLogs((prev) => [
      {
        id: `log-${Date.now()}`,
        status: 'executed',
        timestamp: formatUtcNow(),
        target: `Strategy ${candidate} (${candidate === 'D' ? 'Trend BTC' : 'BTC Options'})`,
        headline: `Subscribed to Strategy ${candidate} (+₹15,000)`,
        reason:
          candidate === 'D'
            ? 'Added divergent momentum strategy after passing 99.5% VaR stress preview (+6% tail delta).'
            : 'Added overlapping options strategy with +38% tail risk warning acknowledged.',
        ruleTag: candidate === 'D' ? 'Pre-Trade Risk Pass' : 'Overlap Advisory Logged',
      },
      ...prev,
    ]);

    showToast(
      `Subscribed to Strategy ${candidate}`,
      candidate === 'D'
        ? 'Portfolio diversification buffer updated on Dashboard.'
        : 'Overlap risk alert updated on Dashboard.',
      candidate === 'D' ? 'success' : 'warning'
    );
    navigate('overview');
  };

  const handleConfirmKillSwitch = () => {
    setKillSwitchModalOpen(false);
    setProtectionEnabled(false);
    setStrategies((prev) => prev.map((s) => ({ ...s, paused: true })));
    setAuditLogs((prev) => [
      {
        id: `log-${Date.now()}`,
        status: 'executed',
        timestamp: formatUtcNow(),
        target: 'All Active Strategies',
        headline: 'Master Kill Switch Activated',
        reason:
          'Emergency Level 3 protocol triggered. Open algorithmic orders cancelled and new bot entries frozen.',
        ruleTag: 'Emergency Kill Switch',
      },
      ...prev,
    ]);
    showToast(
      'KILL SWITCH ACTIVATED',
      'All bot execution paused. 0 open active orders.',
      'danger'
    );
  };

  const handleApprovePendingLog = (logId: string) => {
    setPendingApprovalLogId(logId);
    setApprovalSheetOpen(true);
  };

  const handleIgnorePendingLog = (logId: string) => {
    setAuditLogs((prev) =>
      prev.map((item) =>
        item.id === logId
          ? {
              ...item,
              status: 'dismissed',
              reason: 'Dismissed by user Aman from Audit Log.',
            }
          : item
      )
    );
    showToast('Event Dismissed', 'Pending rebalance moved to Dismissed log.', 'warning');
  };

  const handleExportCsv = () => {
    const header = ['ID', 'Status', 'Timestamp', 'Target', 'Headline', 'Reason'];
    const rows = auditLogs.map((entry) => [
      entry.id,
      entry.status,
      entry.timestamp,
      entry.target,
      entry.headline,
      entry.reason,
    ]);
    const csvContent = [header, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'guardian-audit-log.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showToast('Audit Export Initiated (CSV)', 'Downloaded guardian-audit-log.csv.');
  };

  const handleUpdateSettings = (patch: Partial<GuardianSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      if (typeof patch.alwaysAskBeforeClosing === 'boolean') {
        setExecutionMode(patch.alwaysAskBeforeClosing ? 'approval' : 'preauthorised');
      }
      return next;
    });
  };

  const handleChangeExecutionMode = (mode: ExecutionMode) => {
    setExecutionMode(mode);
    setSettings((prev) => ({
      ...prev,
      alwaysAskBeforeClosing: mode === 'approval',
    }));
  };

  const handleOpenHeaderInfo = () => {
    const infoMap: Record<AppRoute, InfoSheetPayload> = {
      hub: {
        title: 'Algo Hub & Guardian',
        subtitle: 'Delta Derivatives Algorithmic Workspace',
        body: 'Manage Marketplace subscriptions, TradingView webhooks, API keys, and launch Guardian for cross-strategy correlation detection and adaptive tail-risk control.',
        icon: 'shield_with_heart',
      },
      overview: {
        title: 'Guardian Risk Dashboard',
        subtitle: 'Real-Time Portfolio Intelligence',
        body: 'Tracks joint tail exposure across all connected bots, displays 95% stressed Value-at-Risk, and alerts you when distinct strategies secretly share the same volatility bet.',
        icon: 'speed',
      },
      detect: {
        title: 'Collision Intelligence',
        subtitle: 'Hidden Systemic Correlation',
        body: 'Exposes hidden short-vega overlap across seemingly unrelated coin markets (BTC vs ETH) and models P&L co-drawdown across Calm and Stress regimes.',
        icon: 'hub',
      },
      preview: {
        title: 'Pre-Trade Risk Preview',
        subtitle: 'Marginal VaR Impact Simulator',
        body: 'Simulates adding candidate strategies to your live book before subscribing, comparing marginal 99.5% stressed loss and diversification benefit.',
        icon: 'insights',
      },
      intervene: {
        title: 'Adaptive Intervention',
        subtitle: 'Volatility Spike Protection',
        body: 'Automatically monitors risk budget breaches during IV spikes and lets you approve 50% reduce-only de-risking or switch to pre-authorised execution.',
        icon: 'crisis_alert',
      },
      audit: {
        title: 'Immutable Audit Log',
        subtitle: 'Compliance & Execution Trail',
        body: 'Every automated rule trigger, user approval, dismissal, and kill-switch event is timestamped and exportable to CSV.',
        icon: 'history',
      },
      settings: {
        title: 'Guardian Terminal Settings',
        subtitle: 'Deterministic Risk Ceilings',
        body: 'Set hard INR loss limits, strategy budget caps, and autonomous guardrails that enforce your boundaries deterministically.',
        icon: 'tune',
      },
    };
    setInfoSheet(infoMap[currentRoute]);
  };

  const pendingCount = auditLogs.filter((l) => l.status === 'pending').length;

  return (
    <div className="bg-surface text-on-surface flex flex-col min-h-screen font-sans">
      <AppHeader
        route={currentRoute}
        onBack={handleBack}
        onNavigate={navigate}
        onOpenInfo={handleOpenHeaderInfo}
        onOpenProfile={() =>
          setInfoSheet({
            title: 'Aman · Derivatives Master Guard',
            subtitle: 'Institutional Margin Account',
            body: 'Portfolio margin enabled across BTC & ETH perpetuals and options. Conversion baseline fixed at 1 USD = ₹85.',
            highlightLabel: 'Connected Strategies',
            highlightValue: `${strategies.length} Active`,
            icon: 'verified_user',
          })
        }
        pendingCount={pendingCount}
      />

      <main className="flex flex-col relative w-full pt-14 pb-safe bg-surface flex-1">
        <div className="w-full max-w-6xl mx-auto px-3 sm:px-6 pt-2 flex-1">
          {currentRoute === 'hub' && (
            <AlgoHubView
              onEnterGuardian={() => navigate('overview')}
              onNavigate={navigate}
              onShowInfo={setInfoSheet}
              strategiesCount={strategies.length}
              riskScore={riskScore}
            />
          )}

          {currentRoute === 'overview' && (
            <RiskDashboardView
              strategies={strategies}
              riskScore={riskScore}
              var95Inr={var95Inr}
              protectionEnabled={protectionEnabled}
              onToggleProtection={() => {
                setProtectionEnabled((prev) => {
                  const next = !prev;
                  if (next) {
                    setStrategies((s) => s.map((item) => ({ ...item, paused: false })));
                  }
                  showToast(
                    next ? 'Guardian Protection Enabled' : 'Guardian Protection Paused',
                    next
                      ? 'Real-time volatility and correlation guards resumed.'
                      : 'Automated interventions are temporarily paused.',
                    next ? 'success' : 'warning'
                  );
                  return next;
                });
              }}
              onNavigate={navigate}
              onShowInfo={setInfoSheet}
              onOpenApprovalSheet={() => {
                setPendingApprovalLogId(null);
                setApprovalSheetOpen(true);
              }}
              auditCount={auditLogs.length}
              autoDeRiskOn={settings.autoReduceSize}
              deRiskApplied={deRiskApplied}
            />
          )}

          {currentRoute === 'detect' && (
            <CollisionIntelligenceView
              onNavigate={navigate}
              onShowInfo={setInfoSheet}
              deRiskApplied={deRiskApplied}
            />
          )}

          {currentRoute === 'preview' && (
            <RiskPreviewView
              onNavigate={navigate}
              onShowInfo={setInfoSheet}
              onSubscribeStrategy={handleSubscribeStrategy}
              subscribedCandidates={subscribedCandidates}
            />
          )}

          {currentRoute === 'intervene' && (
            <AdaptiveInterventionView
              onNavigate={navigate}
              onShowInfo={setInfoSheet}
              executionMode={executionMode}
              onChangeExecutionMode={handleChangeExecutionMode}
              deRiskApplied={deRiskApplied}
              onApproveReduction={() => applyDeRiskReduction('Pre-authorised rule executed')}
              onOpenApprovalSheet={() => {
                setPendingApprovalLogId(null);
                setApprovalSheetOpen(true);
              }}
              onDismissAdvisory={() => {
                setAuditLogs((prev) => [
                  {
                    id: `log-${Date.now()}`,
                    status: 'dismissed',
                    timestamp: formatUtcNow(),
                    target: 'Strategy A & Strategy B',
                    headline: 'Volatility Intervention Snoozed (15m)',
                    reason: 'Dismissed by user Aman; alert will reactivate above 82% IV.',
                  },
                  ...prev,
                ]);
                showToast(
                  'Advisory Snoozed',
                  'Alert will reactivate if volatility surpasses 82% IV.',
                  'warning'
                );
              }}
              onTriggerKillSwitch={() => setKillSwitchModalOpen(true)}
            />
          )}

          {currentRoute === 'audit' && (
            <AuditLogView
              logs={auditLogs}
              onApprovePending={handleApprovePendingLog}
              onIgnorePending={handleIgnorePendingLog}
              onExportCsv={handleExportCsv}
            />
          )}

          {currentRoute === 'settings' && (
            <SettingsLimitsView
              settings={settings}
              onUpdateSettings={handleUpdateSettings}
              onResetDefaults={() => {
                setSettings(DEFAULT_SETTINGS);
                setExecutionMode('approval');
                showToast('Defaults Restored', 'Risk budgets and rules reset to baseline.');
              }}
              onTriggerKillSwitch={() => setKillSwitchModalOpen(true)}
              onShowInfo={setInfoSheet}
            />
          )}
        </div>
      </main>

      <ApprovalBottomSheet
        open={approvalSheetOpen}
        onClose={() => {
          setApprovalSheetOpen(false);
          setPendingApprovalLogId(null);
        }}
        onApprove={() => {
          setApprovalSheetOpen(false);
          if (pendingApprovalLogId) {
            setAuditLogs((prev) =>
              prev.map((item) =>
                item.id === pendingApprovalLogId
                  ? {
                      ...item,
                      status: 'executed',
                      reason: 'Approved via Guardian interactive bottom sheet.',
                      metricBefore: '₹14,200',
                      metricAfter: '₹6,800',
                    }
                  : item
              )
            );
            setPendingApprovalLogId(null);
            showToast(
              'De-risking Approved',
              'Pending rebalance executed and signed to Audit Log.'
            );
          } else {
            applyDeRiskReduction('User approved via BTCUSD Tail-Risk Intercept');
          }
        }}
        onDecline={() => {
          setApprovalSheetOpen(false);
          setPendingApprovalLogId(null);
          showToast(
            'De-risking Postponed',
            'Risk alert preserved on Intervene & Audit Log.',
            'warning'
          );
        }}
      />

      <KillSwitchModal
        open={killSwitchModalOpen}
        onCancel={() => setKillSwitchModalOpen(false)}
        onConfirm={handleConfirmKillSwitch}
      />

      <InfoSheetModal payload={infoSheet} onClose={() => setInfoSheet(null)} />

      <ToastBanner toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
