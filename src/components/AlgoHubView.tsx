import React from 'react';
import { AppRoute, InfoSheetPayload } from '../types/guardian';

interface AlgoHubViewProps {
  onEnterGuardian: () => void;
  onNavigate: (route: AppRoute) => void;
  onShowInfo: (payload: InfoSheetPayload) => void;
  strategiesCount: number;
  riskScore: number;
}

export const AlgoHubView: React.FC<AlgoHubViewProps> = ({
  onEnterGuardian,
  onNavigate,
  onShowInfo,
  strategiesCount,
  riskScore,
}) => {
  const openFeatureSheet = (
    title: string,
    subtitle: string,
    body: string,
    icon: string,
    highlightLabel?: string,
    highlightValue?: string
  ) => {
    onShowInfo({ title, subtitle, body, icon, highlightLabel, highlightValue });
  };

  return (
    <div className="flex flex-col w-full pb-8 space-y-4">
      {/* Status Banner / Micro Delight */}
      <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-surface-container-low text-on-surface-variant">
        <div className="flex items-center space-x-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary" />
          </span>
          <span className="font-mono text-[11px] leading-[14px] font-medium tracking-wide text-on-surface tabular-nums">
            CO-LOCATION ACTIVE
          </span>
        </div>
        <span className="text-[10px] leading-3 font-medium tracking-[0.03em] text-primary-fixed-dim bg-surface-container px-2 py-0.5 rounded font-mono tabular-nums">
          LATENCY: 4.2ms
        </span>
      </div>

      {/* Responsive Desktop Grid: 2 Columns on lg+, single stack on mobile */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Left Column: Primary Algo Features Stack */}
        <div className="lg:col-span-7 flex flex-col bg-surface-container rounded-xl overflow-hidden shadow-sm">
          {/* Row 1: Algo Marketplace */}
          <button
            type="button"
            onClick={() => onNavigate('preview')}
            className="w-full text-left group flex items-center justify-between p-3 transition-colors hover:bg-surface-bright/40 active:bg-surface-bright/70 cursor-pointer"
          >
            <div className="flex items-center space-x-3 min-w-0 pr-2">
              <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center shrink-0 text-primary-container shadow-inner">
                <span className="material-symbols-outlined text-[24px]">smart_toy</span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[15px] leading-5 font-semibold text-on-surface truncate group-hover:text-primary transition-colors">
                  Algo Marketplace
                </span>
                <span className="text-[12px] leading-4 text-outline truncate">
                  Subscribe to Automated Strategies
                </span>
              </div>
            </div>
            <span className="material-symbols-outlined text-outline text-[20px] shrink-0 group-hover:translate-x-0.5 transition-transform">
              chevron_right
            </span>
          </button>

          <div className="h-[1px] w-full bg-surface-container-highest" />

          {/* Row 2: Trading Bot */}
          <button
            type="button"
            onClick={() =>
              openFeatureSheet(
                'Trading Bot Webhooks',
                'TradingView Signal Relay · Strategy B Connected',
                'Receive automated TradingView pine-script alerts via authenticated TLS webhooks and route limit or reduce-only orders directly to Delta Exchange.',
                'candlestick_chart',
                'Active Webhook Endpoint',
                'Strategy B - ETH Options'
              )
            }
            className="w-full text-left group flex items-center justify-between p-3 transition-colors hover:bg-surface-bright/40 active:bg-surface-bright/70 cursor-pointer"
          >
            <div className="flex items-center space-x-3 min-w-0 pr-2">
              <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center shrink-0 text-secondary shadow-inner">
                <span className="material-symbols-outlined text-[24px]">candlestick_chart</span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[15px] leading-5 font-semibold text-on-surface truncate group-hover:text-primary transition-colors">
                  Trading Bot
                </span>
                <span className="text-[12px] leading-4 text-outline line-clamp-1">
                  Connect your Trading View strategies to Delta using webhooks
                </span>
              </div>
            </div>
            <span className="material-symbols-outlined text-outline text-[20px] shrink-0 group-hover:translate-x-0.5 transition-transform">
              chevron_right
            </span>
          </button>

          <div className="h-[1px] w-full bg-surface-container-highest" />

          {/* Row 3: Guardian (Featured First-Class Item) */}
          <button
            type="button"
            onClick={onEnterGuardian}
            className="w-full text-left relative group flex items-center justify-between p-3 bg-gradient-to-r from-primary-container/15 via-surface-container-high/60 to-surface-container transition-all hover:from-primary-container/25 active:scale-[0.99] cursor-pointer"
          >
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary-container rounded-r" />
            <div className="flex items-center space-x-3 min-w-0 pr-2">
              <div className="relative w-10 h-10 rounded-lg bg-primary-container/20 flex items-center justify-center shrink-0 text-primary-fixed shadow-sm">
                <span className="material-symbols-outlined material-symbols-filled text-[24px]">
                  shield_with_heart
                </span>
                <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-container opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary-container" />
                </span>
              </div>
              <div className="flex flex-col min-w-0">
                <div className="flex items-center space-x-2">
                  <span className="text-[15px] leading-5 font-semibold text-primary-fixed truncate">
                    Guardian
                  </span>
                  <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-primary-container text-on-primary tracking-wider uppercase">
                    NEW
                  </span>
                </div>
                <span className="text-[12px] leading-4 text-on-surface-variant truncate">
                  Portfolio risk intelligence across all your strategies
                </span>
              </div>
            </div>
            <div className="flex items-center space-x-2 shrink-0">
              <span className="hidden sm:inline-block font-mono tabular-nums text-[11px] text-primary bg-surface-container-lowest/80 px-2 py-0.5 rounded">
                Score {riskScore}/100 · {strategiesCount} Active
              </span>
              <span className="material-symbols-outlined text-primary-container text-[20px] group-hover:translate-x-0.5 transition-transform">
                arrow_forward
              </span>
            </div>
          </button>

          <div className="h-[1px] w-full bg-surface-container-highest" />

          {/* Row 4: APIs */}
          <button
            type="button"
            onClick={() =>
              openFeatureSheet(
                'Delta Exchange API Keys',
                'HMAC-SHA256 Scoped Credentials',
                'Manage read-only risk telemetry keys and trade-scoped execution keys with IP allowlisting and instant Guardian kill-switch revocation.',
                'terminal',
                'Active Scoped Keys',
                '2 Keys (Read + Trade)'
              )
            }
            className="w-full text-left group flex items-center justify-between p-3 transition-colors hover:bg-surface-bright/40 active:bg-surface-bright/70 cursor-pointer"
          >
            <div className="flex items-center space-x-3 min-w-0 pr-2">
              <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center shrink-0 text-primary shadow-inner">
                <span className="material-symbols-outlined text-[24px]">terminal</span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[15px] leading-5 font-semibold text-on-surface truncate group-hover:text-primary transition-colors">
                  APIs
                </span>
                <span className="text-[12px] leading-4 text-outline truncate">
                  Create and manage your Delta Exchange API keys
                </span>
              </div>
            </div>
            <span className="material-symbols-outlined text-outline text-[20px] shrink-0 group-hover:translate-x-0.5 transition-transform">
              chevron_right
            </span>
          </button>

          <div className="h-[1px] w-full bg-surface-container-highest" />

          {/* Row 5: Trade Data */}
          <button
            type="button"
            onClick={() =>
              openFeatureSheet(
                'Historical Trade Data',
                'Tick-by-Tick Futures & Options Archive',
                'Export L2 order-book snapshots, implied volatility surfaces, and historical funding schedules across BTC and ETH perpetuals and options.',
                'query_stats',
                'Available Depth',
                '2021 – 2026 Tick Archive'
              )
            }
            className="w-full text-left group flex items-center justify-between p-3 transition-colors hover:bg-surface-bright/40 active:bg-surface-bright/70 cursor-pointer"
          >
            <div className="flex items-center space-x-3 min-w-0 pr-2">
              <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center shrink-0 text-secondary-fixed-dim shadow-inner">
                <span className="material-symbols-outlined text-[24px]">query_stats</span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[15px] leading-5 font-semibold text-on-surface truncate group-hover:text-primary transition-colors">
                  Trade Data
                </span>
                <span className="text-[12px] leading-4 text-outline line-clamp-1">
                  Download tick-by-tick historical data for futures and options
                </span>
              </div>
            </div>
            <span className="material-symbols-outlined text-outline text-[20px] shrink-0 group-hover:translate-x-0.5 transition-transform">
              chevron_right
            </span>
          </button>
        </div>

        {/* Right Column: Information Section */}
        <div className="lg:col-span-5 flex flex-col space-y-3">
          <div className="pt-1 px-1">
            <span className="text-[12px] leading-4 font-semibold text-outline uppercase tracking-wider">
              Information
            </span>
          </div>

          <div className="flex flex-col bg-surface-container rounded-xl overflow-hidden shadow-sm">
            <button
              type="button"
              onClick={() =>
                openFeatureSheet(
                  'Delta Exchange API Docs',
                  'REST v2 & WebSocket Streams',
                  'Full schema documentation for order placement, portfolio margin Greeks, and real-time mark-price streams.',
                  'description',
                  'Base Endpoint',
                  'api.delta.exchange/v2'
                )
              }
              className="w-full text-left group flex items-center justify-between p-3 transition-colors hover:bg-surface-bright/40 active:bg-surface-bright/70 cursor-pointer"
            >
              <div className="flex items-center space-x-3 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-surface-container-high flex items-center justify-center shrink-0 text-outline">
                  <span className="material-symbols-outlined text-[20px]">description</span>
                </div>
                <span className="text-[14px] leading-5 font-medium text-on-surface group-hover:text-primary transition-colors">
                  API Docs
                </span>
              </div>
              <span className="material-symbols-outlined text-outline text-[18px] group-hover:text-on-surface group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                north_east
              </span>
            </button>

            <div className="h-[1px] w-full bg-surface-container-highest" />

            <button
              type="button"
              onClick={() =>
                openFeatureSheet(
                  'CCXT Integration',
                  'Unified Exchange Library Support',
                  'Connect Python, TypeScript, or Go bots using the official CCXT delta adapter with built-in testnet and portfolio margin support.',
                  'currency_bitcoin',
                  'Adapter ID',
                  'ccxt.delta()'
                )
              }
              className="w-full text-left group flex items-center justify-between p-3 transition-colors hover:bg-surface-bright/40 active:bg-surface-bright/70 cursor-pointer"
            >
              <div className="flex items-center space-x-3 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-surface-container-high flex items-center justify-center shrink-0 text-primary">
                  <span className="material-symbols-outlined text-[20px]">currency_bitcoin</span>
                </div>
                <span className="text-[14px] leading-5 font-medium text-on-surface group-hover:text-primary transition-colors">
                  CCXT Integration
                </span>
              </div>
              <span className="material-symbols-outlined text-outline text-[18px] group-hover:text-on-surface group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                north_east
              </span>
            </button>

            <div className="h-[1px] w-full bg-surface-container-highest" />

            <button
              type="button"
              onClick={() =>
                openFeatureSheet(
                  'Delta Rest Client',
                  'Official Python & Node SDKs',
                  'Typed REST & WebSocket clients with automatic signature generation, rate-limit backoff, and Guardian pre-trade risk hooks.',
                  'code',
                  'Package',
                  'delta-rest-client'
                )
              }
              className="w-full text-left group flex items-center justify-between p-3 transition-colors hover:bg-surface-bright/40 active:bg-surface-bright/70 cursor-pointer"
            >
              <div className="flex items-center space-x-3 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-surface-container-high flex items-center justify-center shrink-0 text-secondary-fixed">
                  <span className="material-symbols-outlined text-[20px]">code</span>
                </div>
                <span className="text-[14px] leading-5 font-medium text-on-surface group-hover:text-primary transition-colors">
                  Delta Rest Client
                </span>
              </div>
              <span className="material-symbols-outlined text-outline text-[18px] group-hover:text-on-surface group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                north_east
              </span>
            </button>

            <div className="h-[1px] w-full bg-surface-container-highest" />

            <button
              type="button"
              onClick={() =>
                openFeatureSheet(
                  'Algo Community',
                  'Quantitative Strategy Builders',
                  'Join 14,000+ systematic options and perpetual traders sharing volatility models, backtest methodology, and Guardian risk rules.',
                  'groups',
                  'Active Channels',
                  'Options · Volatility · Webhooks'
                )
              }
              className="w-full text-left group flex items-center justify-between p-3 transition-colors hover:bg-surface-bright/40 active:bg-surface-bright/70 cursor-pointer"
            >
              <div className="flex items-center space-x-3 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-surface-container-high flex items-center justify-center shrink-0 text-on-surface-variant">
                  <span className="material-symbols-outlined text-[20px]">groups</span>
                </div>
                <span className="text-[14px] leading-5 font-medium text-on-surface group-hover:text-primary transition-colors">
                  Algo Community
                </span>
              </div>
              <span className="material-symbols-outlined text-outline text-[18px] group-hover:text-on-surface group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                north_east
              </span>
            </button>
          </div>

          {/* Footer Meta Note */}
          <div className="pt-3 flex flex-col items-center justify-center space-y-1 text-center">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-surface-container-high/50 text-outline">
              <span className="material-symbols-outlined text-[14px]">currency_exchange</span>
              <span className="font-mono text-[11px] tabular-nums">Conversion Rate: 1 USD = ₹85</span>
            </div>
            <span className="text-[10px] text-outline/60 font-mono">
              Execution engine v4.18.2 • Direct Mempool Feed
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
