import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import {
  BENCHMARK_INDICES,
  GST_DEC_2026_COMPONENTS,
  GST_DECEMBER_2026,
  GST_MONTHLY_2026,
  GST_STATE_WISE_DEC_2026,
  MARKETS_AS_OF,
  PRECIOUS_METALS_DATA,
  SECTOR_RETURNS_2026,
  TOP_NIFTY_GAINERS,
  TOP_NIFTY_LOSERS,
} from '../data/marketsData';

type MarketsTab = 'overview' | 'gst' | 'stocks' | 'metals' | 'sectors';
type GstPeriod = 'fy27' | 'cy26';
type StateSortKey = 'amount' | 'growth';

const TABS: { id: MarketsTab; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'gst', label: 'GST Collections' },
  { id: 'stocks', label: 'Gainers & Losers' },
  { id: 'metals', label: 'Gold & Silver' },
  { id: 'sectors', label: 'Sectors' },
];

function formatInrCrore(value: number): string {
  return `₹${value.toLocaleString('en-IN')} Cr`;
}

export default function FinanceMarketsSection() {
  const [activeTab, setActiveTab] = useState<MarketsTab>('overview');
  const [gstPeriod, setGstPeriod] = useState<GstPeriod>('cy26');
  const [stateSort, setStateSort] = useState<StateSortKey>('amount');

  const visibleGstMonths =
    gstPeriod === 'fy27'
      ? GST_MONTHLY_2026.filter((m) => m.fiscalYear === 'FY 2026–27')
      : GST_MONTHLY_2026;
  const maxGstCrore = Math.max(...GST_MONTHLY_2026.map((m) => m.grossCrore));
  const visibleGstSum = visibleGstMonths.reduce((acc, row) => acc + row.grossCrore, 0);

  const sortedStates = [...GST_STATE_WISE_DEC_2026].sort((a, b) =>
    stateSort === 'amount' ? b.dec2026Crore - a.dec2026Crore : b.yoyPct - a.yoyPct
  );
  const maxStateCrore = Math.max(...GST_STATE_WISE_DEC_2026.map((s) => s.dec2026Crore));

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

        {(activeTab === 'overview' || activeTab === 'gst') && (
          <div className="py-8 border-b border-[#e5e2dc] space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-3 border-b border-[#141413]">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#14532D] mb-1">
                  {GST_DECEMBER_2026.releaseDate}
                </p>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#141413]">
                  GST Tax Collection — December 2026 &amp; Month-Wise Ledger
                </h3>
              </div>

              <div
                role="tablist"
                aria-label="GST period selector"
                className="flex items-center gap-1 p-1 bg-[#f0ede6] rounded-lg w-fit"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={gstPeriod === 'fy27'}
                  onClick={() => setGstPeriod('fy27')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    gstPeriod === 'fy27'
                      ? 'bg-white text-[#141413] shadow-sm'
                      : 'text-[#52524e] hover:text-[#141413]'
                  }`}
                >
                  FY 2026–27 (Apr–Dec)
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={gstPeriod === 'cy26'}
                  onClick={() => setGstPeriod('cy26')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    gstPeriod === 'cy26'
                      ? 'bg-white text-[#141413] shadow-sm'
                      : 'text-[#52524e] hover:text-[#141413]'
                  }`}
                >
                  Full Year 2026 (Jan–Dec)
                </button>
              </div>
            </div>

            {/* December 2026 Key Figures */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 bg-[#faf9f6] border border-[#e5e2dc] rounded-lg p-6">
              <div className="space-y-1">
                <p className="font-mono text-xs text-[#6f6b64]">Gross GST · Dec 2026</p>
                <p className="font-serif text-3xl font-bold text-[#141413] tabular-nums">
                  {GST_DECEMBER_2026.grossTotal}
                </p>
                <p className="font-mono text-xs font-semibold text-[#14532D] tabular-nums">
                  {GST_DECEMBER_2026.grossYoY} · vs {GST_DECEMBER_2026.grossPrevYear}
                </p>
                <p className="text-xs text-[#52524e] pt-1">
                  Domestic: {GST_DECEMBER_2026.domesticGross} ({GST_DECEMBER_2026.domesticYoY}) · Imports: {GST_DECEMBER_2026.importGross} ({GST_DECEMBER_2026.importYoY})
                </p>
              </div>

              <div className="space-y-1">
                <p className="font-mono text-xs text-[#6f6b64]">Net GST (After Refunds)</p>
                <p className="font-serif text-3xl font-bold text-[#141413] tabular-nums">
                  {GST_DECEMBER_2026.netTotal}
                </p>
                <p className="font-mono text-xs font-semibold text-[#14532D] tabular-nums">
                  {GST_DECEMBER_2026.netYoY}
                </p>
                <p className="text-xs text-[#52524e] pt-1">
                  Compared with {GST_DECEMBER_2026.netPrevYear}.
                </p>
              </div>

              <div className="space-y-1">
                <p className="font-mono text-xs text-[#6f6b64]">Total Refunds · Dec 2026</p>
                <p className="font-serif text-3xl font-bold text-[#141413] tabular-nums">
                  {GST_DECEMBER_2026.totalRefunds}
                </p>
                <p className="font-mono text-xs font-semibold text-[#1e3a8a] tabular-nums">
                  {GST_DECEMBER_2026.refundsYoY}
                </p>
                <p className="text-xs text-[#52524e] pt-1">
                  Domestic: {GST_DECEMBER_2026.domesticRefunds} · Export: {GST_DECEMBER_2026.exportRefunds}
                </p>
              </div>

              <div className="space-y-1">
                <p className="font-mono text-xs text-[#6f6b64]">
                  Cumulative ({gstPeriod === 'fy27' ? 'Apr–Dec 2026' : 'Jan–Dec 2026'})
                </p>
                <p className="font-serif text-3xl font-bold text-[#141413] tabular-nums">
                  {gstPeriod === 'fy27' ? GST_DECEMBER_2026.fyCumulativeGross : formatInrCrore(visibleGstSum)}
                </p>
                <p className="font-mono text-xs font-semibold text-[#14532D] tabular-nums">
                  {gstPeriod === 'fy27'
                    ? GST_DECEMBER_2026.fyCumulativeYoY
                    : 'Sum of 12 monthly gross collections'}
                </p>
                <p className="text-xs text-[#52524e] pt-1">{GST_DECEMBER_2026.milestoneNote}.</p>
              </div>
            </div>

            {/* Month-Wise Table with Proportional Bars */}
            <div className="overflow-x-auto border border-[#e5e2dc] rounded-lg">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#e5e2dc] bg-[#f5f3ee] text-[11px] font-mono uppercase tracking-wider text-[#6f6b64]">
                    <th className="py-3 pl-4 pr-3 font-medium">Month</th>
                    <th className="py-3 px-3 font-medium">Fiscal Year</th>
                    <th className="py-3 px-3 font-medium text-right">Gross Collection</th>
                    <th className="py-3 px-3 font-medium w-48 hidden sm:table-cell">Relative Scale</th>
                    <th className="py-3 px-3 font-medium text-right">YoY Growth</th>
                    <th className="py-3 pl-3 pr-4 font-medium">Highlight</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e5e2dc] text-sm">
                  {visibleGstMonths.map((row) => {
                    const isLatest = row.month === 'December 2026';
                    const isPos = row.yoyPct >= 0;
                    const widthPct = Math.round((row.grossCrore / maxGstCrore) * 100);
                    return (
                      <tr key={row.month} className={isLatest ? 'bg-[#f4f7f5]' : 'bg-white'}>
                        <td className="py-3 pl-4 pr-3 whitespace-nowrap">
                          <span className={`text-sm ${isLatest ? 'font-bold text-[#141413]' : 'font-medium text-[#141413]'}`}>
                            {row.month}
                          </span>
                        </td>
                        <td className="py-3 px-3 font-mono text-xs text-[#6f6b64] whitespace-nowrap">
                          {row.fiscalYear}
                        </td>
                        <td className="py-3 px-3 text-right font-mono text-xs font-semibold text-[#141413] tabular-nums whitespace-nowrap">
                          {formatInrCrore(row.grossCrore)}
                        </td>
                        <td className="py-3 px-3 hidden sm:table-cell">
                          <div className="h-2 w-full bg-[#f0ede6] rounded-sm overflow-hidden">
                            <div
                              className={`h-full rounded-sm ${isLatest ? 'bg-[#14532D]' : 'bg-[#1e3a8a]'}`}
                              style={{ width: `${widthPct}%` }}
                            />
                          </div>
                        </td>
                        <td
                          className={`py-3 px-3 text-right font-mono text-xs font-semibold tabular-nums whitespace-nowrap ${
                            isPos ? 'text-[#14532D]' : 'text-[#991B1B]'
                          }`}
                        >
                          {isPos ? '+' : ''}
                          {row.yoyPct.toFixed(1)}%
                        </td>
                        <td className="py-3 pl-3 pr-4 text-xs text-[#52524e] whitespace-nowrap">
                          {row.note || '—'}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Component Split: CGST / SGST / IGST */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-4 px-5 bg-[#faf9f6] border border-[#e5e2dc] rounded-lg">
              {GST_DEC_2026_COMPONENTS.map((comp) => (
                <div key={comp.label} className="space-y-1">
                  <div className="flex items-baseline justify-between gap-2 text-xs">
                    <span className="font-mono uppercase tracking-wider text-[#6f6b64]">
                      {comp.label}
                    </span>
                    <span className="font-mono text-[#6f6b64] tabular-nums">{comp.sharePct}%</span>
                  </div>
                  <p className="font-serif text-xl font-bold text-[#141413] tabular-nums">
                    {comp.value}
                  </p>
                  <div className="h-1.5 w-full bg-[#eae6de] rounded-sm overflow-hidden">
                    <div
                      className="h-full bg-[#1e3a8a] rounded-sm"
                      style={{ width: `${comp.sharePct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* State-Wise Domestic GST Breakdown (December 2026) */}
            <div className="pt-4 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-3 border-b border-[#141413]">
                <div>
                  <h4 className="font-serif text-xl font-bold text-[#141413]">
                    State-Wise Domestic GST Collections (December 2026)
                  </h4>
                  <p className="text-xs text-[#6f6b64] mt-0.5">
                    Pre-settlement domestic revenue registered by state (excludes IGST on imports). Andhra Pradesh also grew +18% YoY.
                  </p>
                </div>

                <div
                  role="tablist"
                  aria-label="Sort state GST table"
                  className="flex items-center gap-1 p-1 bg-[#f0ede6] rounded-lg w-fit shrink-0"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={stateSort === 'amount'}
                    onClick={() => setStateSort('amount')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      stateSort === 'amount'
                        ? 'bg-white text-[#141413] shadow-sm'
                        : 'text-[#52524e] hover:text-[#141413]'
                    }`}
                  >
                    By Collection
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={stateSort === 'growth'}
                    onClick={() => setStateSort('growth')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      stateSort === 'growth'
                        ? 'bg-white text-[#141413] shadow-sm'
                        : 'text-[#52524e] hover:text-[#141413]'
                    }`}
                  >
                    By YoY Growth
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto border border-[#e5e2dc] rounded-lg">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#e5e2dc] bg-[#f5f3ee] text-[11px] font-mono uppercase tracking-wider text-[#6f6b64]">
                      <th className="py-3 pl-4 pr-2 font-medium w-10">#</th>
                      <th className="py-3 px-3 font-medium">State / UT</th>
                      <th className="py-3 px-3 font-medium text-right">Dec 2026</th>
                      <th className="py-3 px-3 font-medium w-44 hidden sm:table-cell">Relative Share</th>
                      <th className="py-3 px-3 font-medium text-right hidden md:table-cell">Dec 2025</th>
                      <th className="py-3 px-3 font-medium text-right">YoY Growth</th>
                      <th className="py-3 pl-3 pr-4 font-medium">Note</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e5e2dc] text-sm">
                    {sortedStates.map((row, idx) => {
                      const barPct = Math.round((row.dec2026Crore / maxStateCrore) * 100);
                      return (
                        <tr key={row.state} className="bg-white">
                          <td className="py-3 pl-4 pr-2 font-mono text-xs text-[#6f6b64] tabular-nums">
                            {String(idx + 1).padStart(2, '0')}
                          </td>
                          <td className="py-3 px-3 font-semibold text-[#141413] whitespace-nowrap">
                            {row.state}
                          </td>
                          <td className="py-3 px-3 text-right font-mono text-xs font-semibold text-[#141413] tabular-nums whitespace-nowrap">
                            {formatInrCrore(row.dec2026Crore)}
                          </td>
                          <td className="py-3 px-3 hidden sm:table-cell">
                            <div className="h-2 w-full bg-[#f0ede6] rounded-sm overflow-hidden">
                              <div
                                className="h-full bg-[#14532D] rounded-sm"
                                style={{ width: `${barPct}%` }}
                              />
                            </div>
                          </td>
                          <td className="py-3 px-3 text-right font-mono text-xs text-[#6f6b64] tabular-nums whitespace-nowrap hidden md:table-cell">
                            {row.dec2025Crore ? formatInrCrore(row.dec2025Crore) : '—'}
                          </td>
                          <td className="py-3 px-3 text-right font-mono text-xs font-semibold text-[#14532D] tabular-nums whitespace-nowrap">
                            +{row.yoyPct}%
                          </td>
                          <td className="py-3 pl-3 pr-4 text-xs text-[#52524e] whitespace-nowrap">
                            {row.highlight || '—'}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Footnote & Cross-Link */}
        <div className="pt-5 border-t border-[#e5e2dc] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#6f6b64]">
          <p>
            Note: Market and GST figures reflect reported provisional summaries across NSE, BSE, MCX, and Ministry of Finance / GSTN; for informational editorial purposes only.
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
