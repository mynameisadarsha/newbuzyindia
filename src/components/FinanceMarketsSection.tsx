import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import {
  BENCHMARK_INDICES,
  MARKETS_AS_OF,
  PRECIOUS_METALS_DATA,
  SECTOR_RETURNS_2026,
  TOP_NIFTY_GAINERS,
  TOP_NIFTY_LOSERS,
} from '../data/marketsData';

type MarketsTab = 'overview' | 'stocks' | 'metals' | 'sectors';

const TABS: { id: MarketsTab; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'stocks', label: 'Gainers & Losers' },
  { id: 'metals', label: 'Gold & Silver' },
  { id: 'sectors', label: 'Sectors' },
];

export default function FinanceMarketsSection() {
  const [activeTab, setActiveTab] = useState<MarketsTab>('overview');

  return (
    <section
      aria-label="Indian Equity Markets and Bullion Returns"
      className="bg-white border-b border-[#e5e2dc] py-10 lg:py-12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header + interactive segmented tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 border-b border-[#141413]">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#14532D] mb-1.5">
              {MARKETS_AS_OF}
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#141413]">
              Nifty 50, Sensex, Stocks &amp; Bullion Snapshot
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Market breakdown views"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#f0ede6] rounded-lg w-fit"
          >
            {TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-[#141413] shadow-sm'
                      : 'text-[#52524e] hover:text-[#141413]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Benchmark Indices Strip (always visible for instant scan) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 py-8 border-b border-[#e5e2dc]">
          {BENCHMARK_INDICES.map((idx) => {
            const isPositive = idx.return2026Pct >= 0;
            return (
              <div key={idx.symbol} className="space-y-1.5">
                <p className="font-mono text-xs text-[#6f6b64]">
                  {idx.name} · {idx.symbol}
                </p>
                <p className="font-serif text-3xl font-bold text-[#141413] tabular-nums">
                  {idx.closeLabel}
                </p>
                <p
                  className={`inline-flex items-center gap-1 font-mono text-xs font-semibold tabular-nums ${
                    isPositive ? 'text-[#14532D]' : 'text-[#991B1B]'
                  }`}
                >
                  {isPositive ? (
                    <ArrowUpRight size={14} aria-hidden="true" />
                  ) : (
                    <ArrowDownRight size={14} aria-hidden="true" />
                  )}
                  <span>
                    {isPositive ? '+' : ''}
                    {idx.return2026Pct.toFixed(2)}% in 2026 {isPositive ? 'Gain' : 'Loss'}
                  </span>
                </p>
                <p className="text-xs text-[#52524e] leading-relaxed pt-1">{idx.note}</p>
              </div>
            );
          })}

          {PRECIOUS_METALS_DATA.map((metal) => (
            <div key={metal.name} className="space-y-1.5">
              <p className="font-mono text-xs text-[#6f6b64]">
                {metal.name} · {metal.unit}
              </p>
              <p className="font-serif text-3xl font-bold text-[#141413] tabular-nums">
                {metal.mcxCloseLabel}
              </p>
              <p className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#991B1B] tabular-nums">
                <ArrowDownRight size={14} aria-hidden="true" />
                <span>{metal.pullback2026Label}</span>
              </p>
              <p className="text-xs text-[#52524e] leading-relaxed pt-1">
                {metal.fromPeakLabel}
              </p>
            </div>
          ))}
        </div>

        {/* Dynamic Tab Panels */}
        {(activeTab === 'overview' || activeTab === 'stocks') && (
          <div className="py-8 grid grid-cols-1 lg:grid-cols-2 gap-10 border-b border-[#e5e2dc]">
            {/* Top Gainers */}
            <div>
              <div className="flex items-baseline justify-between pb-3 mb-4 border-b border-[#141413]">
                <h3 className="font-serif text-xl font-bold text-[#141413]">
                  Major Nifty 50 Gainers (2026)
                </h3>
                <span className="font-mono text-xs text-[#14532D] font-semibold">Positive Return</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#e5e2dc] text-[11px] font-mono uppercase tracking-wider text-[#6f6b64]">
                      <th className="py-2 pr-3 font-medium">Stock</th>
                      <th className="py-2 px-3 font-medium">Sector</th>
                      <th className="py-2 pl-3 font-medium text-right">2026 Return</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e5e2dc] text-sm">
                    {TOP_NIFTY_GAINERS.map((stock) => (
                      <tr key={stock.name} className="align-top">
                        <td className="py-3 pr-3">
                          <p className="font-semibold text-[#141413]">{stock.name}</p>
                          <p className="text-xs text-[#6f6b64] leading-relaxed mt-0.5">{stock.driver}</p>
                        </td>
                        <td className="py-3 px-3 text-xs text-[#52524e] whitespace-nowrap">
                          {stock.sector}
                        </td>
                        <td className="py-3 pl-3 text-right font-mono text-xs font-semibold text-[#14532D] whitespace-nowrap tabular-nums">
                          {stock.returnLabel}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Top Losers */}
            <div>
              <div className="flex items-baseline justify-between pb-3 mb-4 border-b border-[#141413]">
                <h3 className="font-serif text-xl font-bold text-[#141413]">
                  Major Nifty 50 Losers (2026)
                </h3>
                <span className="font-mono text-xs text-[#991B1B] font-semibold">Annual Loss</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#e5e2dc] text-[11px] font-mono uppercase tracking-wider text-[#6f6b64]">
                      <th className="py-2 pr-3 font-medium">Stock</th>
                      <th className="py-2 px-3 font-medium">Sector</th>
                      <th className="py-2 pl-3 font-medium text-right">2026 Return</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e5e2dc] text-sm">
                    {TOP_NIFTY_LOSERS.map((stock) => (
                      <tr key={stock.name} className="align-top">
                        <td className="py-3 pr-3">
                          <p className="font-semibold text-[#141413]">{stock.name}</p>
                          <p className="text-xs text-[#6f6b64] leading-relaxed mt-0.5">{stock.driver}</p>
                        </td>
                        <td className="py-3 px-3 text-xs text-[#52524e] whitespace-nowrap">
                          {stock.sector}
                        </td>
                        <td className="py-3 pl-3 text-right font-mono text-xs font-semibold text-[#991B1B] whitespace-nowrap tabular-nums">
                          {stock.returnLabel}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {(activeTab === 'overview' || activeTab === 'metals') && (
          <div className="py-8 border-b border-[#e5e2dc]">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 mb-6 border-b border-[#141413]">
              <h3 className="font-serif text-xl font-bold text-[#141413]">
                Gold &amp; Silver: Two-Year Cycle (2025 Rally vs. 2026 Correction)
              </h3>
              <span className="font-mono text-xs text-[#6f6b64]">Domestic MCX &amp; global spot trends</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {PRECIOUS_METALS_DATA.map((metal) => (
                <div
                  key={metal.name}
                  className="bg-[#faf9f6] border border-[#e5e2dc] rounded-lg p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-serif text-2xl font-bold text-[#141413]">{metal.name}</h4>
                    <span className="font-mono text-sm font-semibold text-[#141413] tabular-nums">
                      {metal.mcxCloseLabel} <span className="text-xs font-normal text-[#6f6b64]">{metal.unit}</span>
                    </span>
                  </div>
                  <dl className="space-y-2.5 text-sm border-t border-[#e5e2dc] pt-4">
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                      <dt className="text-[#6f6b64] text-xs font-mono uppercase tracking-wide">2025 Bull Run</dt>
                      <dd className="font-mono text-xs font-semibold text-[#14532D] sm:text-right">
                        {metal.return2025Label}
                      </dd>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                      <dt className="text-[#6f6b64] text-xs font-mono uppercase tracking-wide">2026 YTD Pullback</dt>
                      <dd className="font-mono text-xs font-semibold text-[#991B1B] sm:text-right">
                        {metal.pullback2026Label}
                      </dd>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                      <dt className="text-[#6f6b64] text-xs font-mono uppercase tracking-wide">Vs. Peak High</dt>
                      <dd className="font-mono text-xs text-[#141413] sm:text-right">
                        {metal.fromPeakLabel}
                      </dd>
                    </div>
                  </dl>
                  <p className="text-sm text-[#52524e] leading-relaxed border-t border-[#e5e2dc] pt-3">
                    {metal.driverSummary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {(activeTab === 'overview' || activeTab === 'sectors') && (
          <div className="py-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 mb-5 border-b border-[#141413]">
              <h3 className="font-serif text-xl font-bold text-[#141413]">
                Sectoral Index Performance (2026)
              </h3>
              <span className="font-mono text-xs text-[#6f6b64]">Relative leadership &amp; drags</span>
            </div>

            <div className="divide-y divide-[#e5e2dc]">
              {SECTOR_RETURNS_2026.map((sec) => {
                const isPos = sec.return2026Pct >= 0;
                const widthPct = Math.min(100, Math.round((Math.abs(sec.return2026Pct) / 40) * 100));
                return (
                  <div
                    key={sec.sector}
                    className="py-4 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-center"
                  >
                    <div className="md:col-span-3">
                      <p className="font-semibold text-sm text-[#141413]">{sec.sector}</p>
                      <p className="text-xs text-[#6f6b64]">{sec.trend}</p>
                    </div>
                    <div className="md:col-span-4 flex items-center gap-3">
                      <div className="flex-1 h-2 bg-[#f0ede6] rounded-sm overflow-hidden">
                        <div
                          className={`h-full rounded-sm ${isPos ? 'bg-[#14532D]' : 'bg-[#991B1B]'}`}
                          style={{ width: `${widthPct}%` }}
                        />
                      </div>
                      <span
                        className={`font-mono text-xs font-semibold tabular-nums whitespace-nowrap w-24 text-right ${
                          isPos ? 'text-[#14532D]' : 'text-[#991B1B]'
                        }`}
                      >
                        {sec.returnLabel}
                      </span>
                    </div>
                    <p className="md:col-span-5 text-xs text-[#52524e] leading-relaxed">
                      {sec.summary}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Footnote & Cross-Link */}
        <div className="pt-5 border-t border-[#e5e2dc] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#6f6b64]">
          <p>
            Note: Market figures reflect reported 2026 year-end summaries across NSE, BSE, and MCX; for informational editorial purposes only, not investment advice.
          </p>
          <Link
            to="/india-trends"
            className="font-semibold text-[#1e3a8a] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            See India Jobs, AI &amp; Real Estate Report →
          </Link>
        </div>
      </div>
    </section>
  );
}
