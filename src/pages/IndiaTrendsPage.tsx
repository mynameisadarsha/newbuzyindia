import { useState } from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import NewsletterBar from '../components/NewsletterBar';
import {
  ECOMMERCE_PLATFORMS,
  FOOD_DELIVERY_METRICS,
  FOOD_TRENDS_COMPARISON,
  JOB_CITY_DATA,
  JOB_MARKET_HEADLINES,
  MOST_SEARCHED_FILMS,
  MOST_SEARCHED_PEOPLE,
  REAL_ESTATE_CITIES,
  REAL_ESTATE_NATIONAL_STATS,
  TOP_MONUMENTS,
  TOP_SEARCHES_OVERALL,
  TOP_TOURISM_STATES,
} from '../data/indiaTrendsData';

const CHAPTERS = [
  { id: 'searches', label: '01. Searches & Stars' },
  { id: 'shopping-food', label: '02. E-Commerce & Food' },
  { id: 'tourism', label: '03. Tourism & Heritage' },
  { id: 'jobs-ai', label: '04. Jobs & AI Impact' },
  { id: 'real-estate', label: '05. Real Estate' },
];

export default function IndiaTrendsPage() {
  const [selectedPlatform, setSelectedPlatform] = useState(ECOMMERCE_PLATFORMS[0].id);
  const [selectedCity, setSelectedCity] = useState(JOB_CITY_DATA[0].id);

  const activePlatform =
    ECOMMERCE_PLATFORMS.find((p) => p.id === selectedPlatform) || ECOMMERCE_PLATFORMS[0];
  const activeJobCity = JOB_CITY_DATA.find((c) => c.id === selectedCity) || JOB_CITY_DATA[0];

  return (
    <>
      <SeoHead path="/india-trends" />

      {/* Editorial Almanac Masthead */}
      <section className="bg-white border-b border-[#e5e2dc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="flex items-center gap-2 text-xs text-[#6f6b64] mb-4">
            <Link to="/" className="hover:text-[#141413]">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#1e3a8a]">Annual Data Almanac</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">2026–2027 Edition</span>
          </div>

          <h1
            className="font-serif font-bold tracking-tight text-[#141413] mb-4 max-w-4xl"
            style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)', lineHeight: 1.08, textWrap: 'balance' }}
          >
            India in Numbers: Searches, Consumption, Tourism, AI Jobs &amp; Real Estate
          </h1>
          <p className="text-base sm:text-lg text-[#52524e] max-w-3xl leading-relaxed">
            A single broadsheet ledger compiling what India searched, ordered, bought, visited, built, and hired across 2026 heading into 2027 — grounded in published annual reports from Google, Swiggy, Zomato, ASI, real-estate consultancies, and GCC hiring trackers.
          </p>

          {/* In-flow chapter jump rail */}
          <nav
            aria-label="Report chapters"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-8 pt-5 border-t border-[#e5e2dc] text-xs font-semibold"
          >
            {CHAPTERS.map((ch) => (
              <a
                key={ch.id}
                href={`#${ch.id}`}
                className="text-[#52524e] hover:text-[#1e3a8a] hover:underline underline-offset-4 whitespace-nowrap"
              >
                {ch.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Chapter 01: Google Searches, Celebrities, Cricketers & Films */}
      <section id="searches" className="bg-[#faf9f6] border-b border-[#e5e2dc] py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="pb-4 mb-10 border-b border-[#141413] flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#1e3a8a] mb-1">
                01. Google Year in Search India
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#141413]">
                Most Searched News, Cricketers, Celebrities &amp; Films
              </h2>
            </div>
            <span className="font-mono text-xs text-[#6f6b64]">Annual India Rankings</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Overall Top News & Queries */}
            <div className="space-y-4">
              <div className="pb-2 border-b border-[#e5e2dc]">
                <h3 className="font-serif text-xl font-bold text-[#141413]">
                  Top Overall Queries &amp; News
                </h3>
                <p className="text-xs text-[#6f6b64] mt-1">
                  Financial tracking led culture, followed by cricket and AI assistants.
                </p>
              </div>
              <ol className="divide-y divide-[#e5e2dc]">
                {TOP_SEARCHES_OVERALL.map((item) => (
                  <li key={item.rank} className="py-3 flex gap-3 items-baseline">
                    <span className="font-mono text-xs font-semibold text-[#1e3a8a] w-6 shrink-0 tabular-nums">
                      {String(item.rank).padStart(2, '0')}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#141413]">{item.title}</p>
                      <p className="text-xs text-[#6f6b64] leading-relaxed mt-0.5">{item.subtitle}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Celebrities & Cricketers */}
            <div className="space-y-4">
              <div className="pb-2 border-b border-[#e5e2dc]">
                <h3 className="font-serif text-xl font-bold text-[#141413]">
                  Most Searched Celebrities &amp; Cricketers
                </h3>
                <p className="text-xs text-[#6f6b64] mt-1">
                  Historic sweep: cricketers claimed 100% of India’s top-10 people spots.
                </p>
              </div>
              <ol className="divide-y divide-[#e5e2dc]">
                {MOST_SEARCHED_PEOPLE.map((item) => (
                  <li key={item.rank} className="py-3.5 flex gap-3 items-baseline">
                    <span className="font-mono text-xs font-semibold text-[#14532D] w-6 shrink-0 tabular-nums">
                      {String(item.rank).padStart(2, '0')}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#141413]">{item.title}</p>
                      <p className="text-xs text-[#6f6b64] leading-relaxed mt-0.5">{item.subtitle}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="text-xs text-[#52524e] leading-relaxed pt-2 border-t border-[#e5e2dc]">
                Vaibhav Sooryavanshi also stood out as the lone Indian athlete inside Google’s global top 10 most-searched sportspersons.
              </p>
            </div>

            {/* Most Searched Films */}
            <div className="space-y-4">
              <div className="pb-2 border-b border-[#e5e2dc]">
                <h3 className="font-serif text-xl font-bold text-[#141413]">
                  Most Searched Films
                </h3>
                <p className="text-xs text-[#6f6b64] mt-1">
                  Action sequels, pan-India epics, and mythological releases dominated buzz.
                </p>
              </div>
              <ol className="divide-y divide-[#e5e2dc]">
                {MOST_SEARCHED_FILMS.map((item) => (
                  <li key={item.rank} className="py-3 flex gap-3 items-baseline">
                    <span className="font-mono text-xs font-semibold text-[#881337] w-6 shrink-0 tabular-nums">
                      {String(item.rank).padStart(2, '0')}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#141413]">{item.title}</p>
                      <p className="text-xs text-[#6f6b64] leading-relaxed mt-0.5">{item.subtitle}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 02: E-Commerce & Zomato / Swiggy Food Delivery */}
      <section id="shopping-food" className="bg-white border-b border-[#e5e2dc] py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* E-Commerce */}
          <div>
            <div className="pb-4 mb-8 border-b border-[#141413] flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#1e3a8a] mb-1">
                  02. How India Shopped &amp; Ordered
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#141413]">
                  Most Purchased E-Commerce Items by Platform
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Select e-commerce platform"
                className="flex flex-wrap items-center gap-1 p-1 bg-[#f0ede6] rounded-lg w-fit"
              >
                {ECOMMERCE_PLATFORMS.map((platform) => {
                  const active = platform.id === selectedPlatform;
                  return (
                    <button
                      key={platform.id}
                      role="tab"
                      type="button"
                      aria-selected={active}
                      onClick={() => setSelectedPlatform(platform.id)}
                      className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-white text-[#141413] shadow-sm'
                          : 'text-[#52524e] hover:text-[#141413]'
                      }`}
                    >
                      {platform.name.replace(' (Quick Commerce)', '')}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-[#faf9f6] border border-[#e5e2dc] rounded-lg p-6 lg:p-8">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-5 mb-6 border-b border-[#e5e2dc]">
                <h3 className="font-serif text-2xl font-bold text-[#141413]">
                  {activePlatform.name}
                </h3>
                <p className="text-sm text-[#52524e]">{activePlatform.focus}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {activePlatform.categories.map((cat) => (
                  <div key={cat.name} className="space-y-2 border-t border-[#d6d2c9] pt-4">
                    <p className="text-sm font-semibold text-[#141413]">{cat.name}</p>
                    <p className="text-xs text-[#52524e] leading-relaxed">{cat.topItems}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Zomato & Swiggy */}
          <div>
            <div className="pb-4 mb-8 border-b border-[#141413] flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-serif text-2xl font-bold text-[#141413]">
                Most Ordered on Zomato &amp; Swiggy
              </h3>
              <span className="font-mono text-xs text-[#6f6b64]">Annual Food Delivery Trends</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pb-8 mb-8 border-b border-[#e5e2dc]">
              {FOOD_DELIVERY_METRICS.map((metric) => (
                <div key={metric.label} className="space-y-1.5">
                  <p className="font-mono text-xs text-[#6f6b64]">{metric.label}</p>
                  <p className="font-serif text-3xl font-bold text-[#141413] tabular-nums">
                    {metric.value}
                  </p>
                  <p className="text-xs text-[#52524e] leading-relaxed">{metric.detail}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-6">
              {FOOD_TRENDS_COMPARISON.map((row) => (
                <div key={row.category} className="border-t border-[#e5e2dc] pt-4">
                  <p className="text-sm font-semibold text-[#141413] mb-1.5">{row.category}</p>
                  <p className="text-xs text-[#52524e] leading-relaxed">{row.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 03: Tourism, Major Cities & Historical Monuments */}
      <section id="tourism" className="bg-[#faf9f6] border-b border-[#e5e2dc] py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="pb-4 mb-8 border-b border-[#141413] flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#1d4ed8] mb-1">
                03. Travel &amp; Heritage Footfall
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#141413]">
                Most Visited Cities &amp; Historical Monuments in India
              </h2>
            </div>
            <span className="font-mono text-xs text-[#6f6b64]">Ministry of Tourism &amp; ASI Rankings</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 bg-white border border-[#e5e2dc] rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#e5e2dc] bg-[#f5f3ee] text-[11px] font-mono uppercase tracking-wider text-[#6f6b64]">
                      <th className="py-3 pl-5 pr-2 font-medium">#</th>
                      <th className="py-3 px-3 font-medium">Monument &amp; City</th>
                      <th className="py-3 px-3 font-medium">Domestic Visits / Rank</th>
                      <th className="py-3 pl-3 pr-5 font-medium">Foreign Visitor Note</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e5e2dc] text-sm">
                    {TOP_MONUMENTS.map((m) => (
                      <tr key={m.name} className="align-top">
                        <td className="py-4 pl-5 pr-2 font-mono text-xs font-semibold text-[#1d4ed8] tabular-nums">
                          {String(m.rank).padStart(2, '0')}
                        </td>
                        <td className="py-4 px-3">
                          <p className="font-semibold text-[#141413]">{m.name}</p>
                          <p className="text-xs text-[#6f6b64] mt-0.5">{m.cityState}</p>
                          <div className="mt-2 h-1.5 w-36 max-w-full bg-[#f0ede6] rounded-sm overflow-hidden">
                            <div
                              className="h-full bg-[#1e3a8a] rounded-sm"
                              style={{ width: `${m.barPct}%` }}
                            />
                          </div>
                        </td>
                        <td className="py-4 px-3 text-xs text-[#141413] font-medium">
                          {m.domesticNote}
                        </td>
                        <td className="py-4 pl-3 pr-5 text-xs text-[#52524e]">
                          {m.foreignNote}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <aside className="lg:col-span-4 space-y-6">
              {TOP_TOURISM_STATES.map((item) => (
                <div key={item.label} className="border-t border-[#141413] pt-4">
                  <p className="font-mono text-xs text-[#6f6b64] mb-1">{item.label}</p>
                  <p className="font-serif text-xl font-bold text-[#141413] mb-1.5">{item.value}</p>
                  <p className="text-xs text-[#52524e] leading-relaxed">{item.note}</p>
                </div>
              ))}
            </aside>
          </div>
        </div>
      </section>

      {/* Chapter 04: Job Market Changes, AI Impact & Big City Hubs */}
      <section id="jobs-ai" className="bg-white border-b border-[#e5e2dc] py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="pb-4 mb-8 border-b border-[#141413] flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#14532D] mb-1">
                04. Workforce &amp; Technology Shift
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#141413]">
                What Changed Most in India’s Job Market &amp; How AI Hit Hiring
              </h2>
            </div>
            <span className="font-mono text-xs text-[#6f6b64]">2026 White-Collar &amp; GCC Review</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pb-10 mb-10 border-b border-[#e5e2dc]">
            {JOB_MARKET_HEADLINES.map((stat) => (
              <div key={stat.label} className="space-y-1.5">
                <p className="font-mono text-xs text-[#6f6b64]">{stat.label}</p>
                <p className="font-serif text-3xl font-bold text-[#141413] tabular-nums">
                  {stat.value}
                </p>
                <p className="text-xs text-[#52524e] leading-relaxed">{stat.note}</p>
              </div>
            ))}
          </div>

          {/* Interactive Narrative Split + City Hub Selector */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-5">
              <h3 className="font-serif text-2xl font-bold text-[#141413]">
                The “Hollowed-Out” Middle &amp; Fresher Squeeze
              </h3>
              <p className="text-sm text-[#52524e] leading-relaxed">
                Automation and generative AI absorbed routine coding, testing, and documentation tasks — putting pressure on entry-level hiring and mid-career generalists (roughly 4–7 years of experience).
              </p>
              <p className="text-sm text-[#52524e] leading-relaxed">
                At the same time, companies competed fiercely for senior professionals (8–16 years) capable of deploying AI agents, governing enterprise data, hardening cybersecurity, and running global product teams inside India’s 2,100+ Global Capability Centres.
              </p>
              <p className="text-xs text-[#6f6b64] pt-3 border-t border-[#e5e2dc]">
                Bottom line: Jobs continued growing, but the hiring bar shifted decisively from general software volume toward specialized AI execution.
              </p>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div
                role="tablist"
                aria-label="Major Indian job market cities"
                className="flex flex-wrap items-center gap-1 p-1 bg-[#f0ede6] rounded-lg w-fit"
              >
                {JOB_CITY_DATA.map((hub) => {
                  const active = hub.id === selectedCity;
                  return (
                    <button
                      key={hub.id}
                      role="tab"
                      type="button"
                      aria-selected={active}
                      onClick={() => setSelectedCity(hub.id)}
                      className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-white text-[#141413] shadow-sm'
                          : 'text-[#52524e] hover:text-[#141413]'
                      }`}
                    >
                      {hub.city}
                    </button>
                  );
                })}
              </div>

              <div className="bg-[#faf9f6] border border-[#e5e2dc] rounded-lg p-6 lg:p-8 space-y-4">
                <div className="space-y-1">
                  <p className="font-mono text-xs text-[#14532D] font-semibold">
                    {activeJobCity.focus}
                  </p>
                  <h4 className="font-serif text-2xl font-bold text-[#141413]">
                    {activeJobCity.city}
                  </h4>
                  <p className="text-sm font-medium text-[#141413] pt-1">
                    {activeJobCity.headline}
                  </p>
                </div>
                <ul className="space-y-2.5 pt-4 border-t border-[#e5e2dc] text-sm text-[#52524e] list-disc pl-5">
                  {activeJobCity.highlights.map((bullet) => (
                    <li key={bullet} className="leading-relaxed">
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 05: Real Estate Data (Office & Housing) */}
      <section id="real-estate" className="bg-[#faf9f6] py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="pb-4 mb-8 border-b border-[#141413] flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#7c2d12] mb-1">
                05. Urban Property &amp; Leasing
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#141413]">
                India Real Estate 2026: Record Office Leasing &amp; Housing Consolidation
              </h2>
            </div>
            <span className="font-mono text-xs text-[#6f6b64]">Top-City Commercial &amp; Residential</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pb-10 mb-10 border-b border-[#e5e2dc]">
            {REAL_ESTATE_NATIONAL_STATS.map((stat) => (
              <div key={stat.label} className="space-y-1.5">
                <p className="font-mono text-xs text-[#6f6b64]">{stat.label}</p>
                <p className="font-serif text-3xl font-bold text-[#141413] tabular-nums">
                  {stat.value}
                </p>
                <p className="text-xs text-[#52524e] leading-relaxed">{stat.note}</p>
              </div>
            ))}
          </div>

          <div className="bg-white border border-[#e5e2dc] rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#e5e2dc] bg-[#f5f3ee] text-[11px] font-mono uppercase tracking-wider text-[#6f6b64]">
                    <th className="py-3.5 pl-5 pr-3 font-medium">Metro Market</th>
                    <th className="py-3.5 px-3 font-medium">2026 Office Leasing</th>
                    <th className="py-3.5 px-3 font-medium">Office Trend</th>
                    <th className="py-3.5 px-3 font-medium">Housing Trend</th>
                    <th className="py-3.5 pl-3 pr-5 font-medium">Primary Driver</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e5e2dc] text-sm">
                  {REAL_ESTATE_CITIES.map((row) => (
                    <tr key={row.city} className="align-top">
                      <td className="py-4 pl-5 pr-3 font-semibold text-[#141413] whitespace-nowrap">
                        {row.city}
                      </td>
                      <td className="py-4 px-3 font-mono text-xs font-semibold text-[#141413] tabular-nums whitespace-nowrap">
                        {row.officeLeasing}
                      </td>
                      <td className="py-4 px-3 text-xs text-[#52524e]">{row.officeShareOrTrend}</td>
                      <td className="py-4 px-3 text-xs text-[#14532D] font-medium">
                        {row.residentialTrend}
                      </td>
                      <td className="py-4 pl-3 pr-5 text-xs text-[#52524e] leading-relaxed">
                        {row.keyDriver}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#6f6b64]">
            <p>
              Sources compiled from published annual summaries: Google Year in Search India, Swiggy &amp; Zomato annual wraps, Ministry of Tourism / ASI, industry GCC &amp; hiring reports, and JLL / ANAROCK / Knight Frank real-estate trackers.
            </p>
            <Link
              to="/category/financial"
              className="font-semibold text-[#1e3a8a] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              View Nifty, Sensex, Gold &amp; Silver →
            </Link>
          </div>
        </div>
      </section>

      <NewsletterBar />
    </>
  );
}
