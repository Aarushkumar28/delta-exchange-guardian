import React, { useState } from 'react';
import { GuardianSettings, InfoSheetPayload } from '../types/guardian';
import { formatInr, USD_INR_RATE } from '../data/initialState';

interface SettingsLimitsViewProps {
  settings: GuardianSettings;
  onUpdateSettings: (patch: Partial<GuardianSettings>) => void;
  onResetDefaults: () => void;
  onTriggerKillSwitch: () => void;
  onShowInfo: (payload: InfoSheetPayload) => void;
}

export const SettingsLimitsView: React.FC<SettingsLimitsViewProps> = ({
  settings,
  onUpdateSettings,
  onResetDefaults,
  onTriggerKillSwitch,
  onShowInfo,
}) => {
  const [lossInput, setLossInput] = useState(
    settings.maxCombinedLossLimit.toLocaleString('en-IN')
  );

  const enabledRulesCount = [
    settings.autoReduceSize,
    settings.pauseNewEntries,
    settings.suggestHedge,
    settings.alwaysAskBeforeClosing,
  ].filter(Boolean).length;

  const usdApprox = Math.round(settings.maxCombinedLossLimit / USD_INR_RATE);

  const handleLossInputChange = (raw: string) => {
    setLossInput(raw);
    const parsed = Number(raw.replace(/[^0-9]/g, ''));
    if (!Number.isNaN(parsed) && parsed > 0) {
      onUpdateSettings({ maxCombinedLossLimit: parsed });
    }
  };

  const handleReset = () => {
    onResetDefaults();
    setLossInput('10,000');
  };

  const rules: {
    key: keyof Pick<
      GuardianSettings,
      'autoReduceSize' | 'pauseNewEntries' | 'suggestHedge' | 'alwaysAskBeforeClosing'
    >;
    title: string;
    desc: string;
    activeColor: string;
  }[] = [
    {
      key: 'autoReduceSize',
      title: 'Auto-reduce size within limits',
      desc: 'Allows Guardian to trim positions when volatility breaches limit.',
      activeColor: 'bg-secondary-container',
    },
    {
      key: 'pauseNewEntries',
      title: 'Pause new entries',
      desc: 'Prevents bots from opening new trades during elevated correlation.',
      activeColor: 'bg-primary-container',
    },
    {
      key: 'suggestHedge',
      title: 'Suggest hedge only when justified',
      desc: 'Recommends delta/gamma hedges during extreme tail events.',
      activeColor: 'bg-secondary-container',
    },
    {
      key: 'alwaysAskBeforeClosing',
      title: 'Always ask before closing',
      desc: 'Requires 2-factor user confirmation before executing market stops.',
      activeColor: 'bg-secondary-container',
    },
  ];

  return (
    <div className="flex flex-col w-full pb-8">
      {/* Subtitle & Quick Status Micro-banner */}
      <div className="pt-1 pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
            <span className="text-[10px] text-secondary tracking-widest uppercase font-semibold">
              Guardian Engine Active
            </span>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="text-[12px] font-semibold text-primary hover:text-primary-fixed transition-colors active:scale-95 duration-150 cursor-pointer"
          >
            Reset
          </button>
        </div>
        <p className="text-[12px] text-on-surface-variant mt-1 leading-relaxed">
          Set custom boundaries and autonomous permissions for your algorithmic portfolio.
        </p>
      </div>

      {/* Main Settings Content Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-start">
        {/* Section 1: Risk Budget Allocations */}
        <div className="lg:col-span-6 bg-surface-container rounded-xl p-3.5 shadow-md flex flex-col gap-3.5">
          <div className="flex items-center justify-between pb-1.5 border-b border-surface-variant/40">
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined material-symbols-filled text-[18px] text-primary">
                tune
              </span>
              <span className="text-[13px] font-semibold text-on-surface uppercase tracking-wide">
                Risk Budget Allocations
              </span>
            </div>
            <span className="text-[10px] bg-surface-container-high px-1.5 py-0.5 rounded text-on-surface-variant font-mono">
              INR (₹)
            </span>
          </div>

          {/* Slider 1: Strategy A */}
          <div className="flex flex-col gap-1">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-primary-container" />
                <span className="text-[12px] text-on-surface font-medium">
                  Strategy A Max Budget
                </span>
              </div>
              <div className="flex items-baseline gap-1 font-mono tabular-nums">
                <span className="text-[13px] text-primary font-bold">
                  {formatInr(settings.strategyAMaxBudget)}
                </span>
                <span className="text-[11px] text-on-surface-variant">/ ₹30,000</span>
              </div>
            </div>
            <div className="relative w-full py-1">
              <input
                type="range"
                min={0}
                max={30000}
                step={1000}
                value={settings.strategyAMaxBudget}
                onChange={(e) => onUpdateSettings({ strategyAMaxBudget: Number(e.target.value) })}
                className="w-full h-1.5 bg-surface-container-highest rounded-lg appearance-none cursor-pointer accent-primary-container"
              />
            </div>
            <div className="flex justify-between text-[10px] text-on-surface-variant/70 px-0.5 font-mono tabular-nums">
              <span>₹0</span>
              <span>₹15,000</span>
              <span>₹30,000</span>
            </div>
          </div>

          {/* Slider 2: Strategy B */}
          <div className="flex flex-col gap-1 pt-1">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                <span className="text-[12px] text-on-surface font-medium">
                  Strategy B Max Budget
                </span>
              </div>
              <div className="flex items-baseline gap-1 font-mono tabular-nums">
                <span className="text-[13px] text-primary font-bold">
                  {formatInr(settings.strategyBMaxBudget)}
                </span>
                <span className="text-[11px] text-on-surface-variant">/ ₹20,000</span>
              </div>
            </div>
            <div className="relative w-full py-1">
              <input
                type="range"
                min={0}
                max={20000}
                step={500}
                value={settings.strategyBMaxBudget}
                onChange={(e) => onUpdateSettings({ strategyBMaxBudget: Number(e.target.value) })}
                className="w-full h-1.5 bg-surface-container-highest rounded-lg appearance-none cursor-pointer accent-primary-container"
              />
            </div>
            <div className="flex justify-between text-[10px] text-on-surface-variant/70 px-0.5 font-mono tabular-nums">
              <span>₹0</span>
              <span>₹10,000</span>
              <span>₹20,000</span>
            </div>
          </div>

          {/* Combined Loss Limit Field */}
          <div className="flex flex-col gap-1.5 pt-2">
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() =>
                  onShowInfo({
                    title: 'Max Combined Loss Limit',
                    subtitle: '24-Hour Portfolio Drawdown Ceiling',
                    body: 'The absolute maximum portfolio drawdown permitted across all parallel algo strategies within a single 24-hour UTC cycle. Once cumulative mark-to-market loss reaches this amount, active trade bots are immediately paused.',
                    highlightLabel: 'Current Threshold',
                    highlightValue: `${formatInr(settings.maxCombinedLossLimit)} (~$${(
                      settings.maxCombinedLossLimit / USD_INR_RATE
                    ).toFixed(2)})`,
                    icon: 'info',
                  })
                }
                className="group flex items-center gap-1 text-left focus:outline-none cursor-pointer"
              >
                <span className="text-[12px] text-on-surface border-b border-dashed border-outline-variant group-hover:border-primary transition-colors">
                  Max Combined Portfolio Loss Limit
                </span>
                <span className="material-symbols-outlined text-[14px] text-on-surface-variant group-hover:text-primary transition-colors">
                  help_outline
                </span>
              </button>
              <span className="font-mono text-[11px] text-on-surface-variant tabular-nums">
                ≈ ${usdApprox} USD
              </span>
            </div>
            <div className="relative flex items-center bg-surface-container-low rounded-xl px-3 py-2.5 shadow-inner">
              <span className="font-mono text-[13px] text-on-surface-variant mr-1">₹</span>
              <input
                type="text"
                aria-label="Max Combined Portfolio Loss Limit"
                value={lossInput}
                onChange={(e) => handleLossInputChange(e.target.value)}
                className="w-full bg-transparent font-mono tabular-nums text-[13px] text-on-surface focus:outline-none tracking-wide"
              />
              <div className="flex items-center gap-1 pl-2 shrink-0">
                <span className="text-[10px] uppercase font-semibold text-tertiary whitespace-nowrap">
                  Stop Trigger
                </span>
                <span className="material-symbols-outlined text-[16px] text-tertiary">warning</span>
              </div>
            </div>
          </div>

          {/* Principle Philosophy Card */}
          <div className="rounded-xl bg-surface-container-low p-3 shadow-inner flex items-start gap-2.5 mt-1">
            <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
              <span className="material-symbols-outlined text-[18px] text-primary">
                verified_user
              </span>
            </div>
            <div className="flex flex-col">
              <p className="text-[13px] text-on-surface font-medium leading-snug">
                &ldquo;AI explains the risk. Fixed rules enforce your limits.&rdquo;
              </p>
              <p className="text-[12px] text-on-surface-variant mt-1 leading-relaxed">
                Deterministic execution ensures your hard ceiling safeguards are never
                hallucinated, modified, or bypassed by strategy models.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Autonomous Permissions + Emergency Protocol */}
        <div className="lg:col-span-6 flex flex-col gap-3.5">
          {/* Section 2: Autonomous Permissions & Rules */}
          <div className="bg-surface-container rounded-xl p-3.5 shadow-md flex flex-col gap-3">
            <div className="flex items-center justify-between pb-1.5 border-b border-surface-variant/40">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined material-symbols-filled text-[18px] text-secondary">
                  security
                </span>
                <span className="text-[13px] font-semibold text-on-surface uppercase tracking-wide">
                  Autonomous Permissions &amp; Rules
                </span>
              </div>
              <span className="text-[10px] text-secondary bg-surface-container-high px-2 py-0.5 rounded font-mono tabular-nums">
                {enabledRulesCount} ON / {4 - enabledRulesCount} OFF
              </span>
            </div>

            {rules.map((rule, idx) => {
              const checked = settings[rule.key];
              return (
                <React.Fragment key={rule.key}>
                  {idx > 0 && <div className="w-full h-px bg-surface-variant/30" />}
                  <div className="flex items-start justify-between gap-3 pt-0.5">
                    <div className="flex-1 pr-1">
                      <p className="text-[13px] font-semibold text-on-surface">{rule.title}</p>
                      <p className="text-[12px] text-on-surface-variant mt-0.5">{rule.desc}</p>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={checked}
                      aria-label={rule.title}
                      onClick={() => onUpdateSettings({ [rule.key]: !checked })}
                      className={`relative shrink-0 w-11 h-6 rounded-full transition-colors duration-200 ease-in-out p-0.5 focus:outline-none cursor-pointer ${
                        checked ? rule.activeColor : 'bg-surface-container-highest'
                      }`}
                    >
                      <span
                        className={`block w-5 h-5 rounded-full shadow-md transform transition-transform duration-200 ease-in-out ${
                          checked
                            ? 'translate-x-5 bg-surface-container-lowest'
                            : 'translate-x-0 bg-on-surface-variant'
                        }`}
                      />
                    </button>
                  </div>
                </React.Fragment>
              );
            })}
          </div>

          {/* Section 3: Emergency Protocol */}
          <div className="bg-surface-container rounded-xl p-3.5 shadow-md">
            <div className="flex items-center justify-between pb-1.5 border-b border-surface-variant/40 mb-2.5">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined material-symbols-filled text-[18px] text-tertiary">
                  emergency_home
                </span>
                <span className="text-[13px] font-semibold text-on-surface uppercase tracking-wide">
                  Emergency Protocol
                </span>
              </div>
              <span className="text-[10px] text-tertiary font-bold tracking-wider">
                LEVEL 3 RISK
              </span>
            </div>

            <button
              type="button"
              onClick={onTriggerKillSwitch}
              className="w-full text-left flex items-center justify-between p-2.5 rounded-xl bg-surface-container-low hover:bg-surface-bright active:scale-[0.99] transition-all cursor-pointer shadow-sm group"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-lg bg-error-container/40 flex items-center justify-center text-error group-hover:bg-error-container transition-colors shrink-0">
                  <span className="material-symbols-outlined text-[22px]">gavel</span>
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[13px] text-on-surface font-semibold">
                      Master Kill Switch
                    </span>
                    <span className="bg-error-container text-on-error-container text-[10px] px-1.5 py-0.2 rounded font-bold uppercase tracking-wider">
                      Emergency
                    </span>
                  </div>
                  <span className="text-[12px] text-on-surface-variant">
                    Instantly freeze all bot orders and flatten open positions
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-[20px] text-on-surface-variant group-hover:text-primary transition-transform group-hover:translate-x-0.5 shrink-0">
                chevron_right
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Institutional Footer Note */}
      <div className="flex flex-col items-center justify-center text-center pt-5 pb-2">
        <p className="text-[10px] text-on-surface-variant leading-relaxed">
          All figures are illustrative demo values, not Delta performance data.
        </p>
        <div className="flex items-center gap-1 mt-1 text-[10px] text-on-surface-variant/80 font-mono">
          <span className="material-symbols-outlined text-[12px]">currency_exchange</span>
          <span className="border-b border-dashed border-outline-variant">
            Conversion Rate: 1 USD = ₹85
          </span>
        </div>
      </div>
    </div>
  );
};
