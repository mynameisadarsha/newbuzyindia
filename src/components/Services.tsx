import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { ADDITIONAL_SERVICES, DEDICATED_SERVICES } from '../data/servicesData';

type CategoryFilter = 'All' | 'Tax & GST' | 'Business Licenses' | 'Citizen & Employee';

export default function Services() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');

  const filteredServices =
    activeCategory === 'All'
      ? DEDICATED_SERVICES
      : DEDICATED_SERVICES.filter((s) => s.category === activeCategory);

  return (
    <section id="services" className="py-20 lg:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Featured GST Pricing Block */}
        <div className="mb-20">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-blue-900 uppercase tracking-wider mb-2">
              Transparent Bengaluru GST Plans
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3" style={{ textWrap: 'balance' }}>
              Fixed-Fee GST Registration &amp; Monthly Compliance
            </h2>
            <p className="text-slate-600 text-base">
              No hidden surprises or hourly retainer fees. Dedicated filing support for startups, shops, freelancers, and SMEs across Bengaluru.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* GST New Registration ₹1,499 */}
            <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-baseline justify-between gap-4 pb-6 border-b border-slate-100">
                  <div>
                    <p className="text-xs font-medium text-slate-500 mb-1">One-Time Setup · 3–5 Working Days</p>
                    <h3 className="text-2xl font-bold text-slate-900">New GST Registration</h3>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-mono text-3xl font-bold text-blue-900 tabular-nums">₹1,499/-</span>
                  </div>
                </div>

                <ul className="mt-6 space-y-3 text-sm text-slate-700">
                  {[
                    'Complete Form GST REG-01 filing on Karnataka GST portal',
                    'TRN generation, Aadhaar OTP authentication & ARN tracking',
                    'HSN / SAC activity classification & coworking NOC guidance',
                    'Official 15-digit GSTIN & REG-06 certificate delivery',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check size={16} className="text-blue-900 mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                <Link
                  to="/gst-registration-bangalore"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-900 text-white text-sm font-semibold rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap"
                >
                  View GST Registration Details
                  <ArrowRight size={16} />
                </Link>
                <span className="text-xs text-slate-500 font-mono">/gst-registration-bangalore</span>
              </div>
            </div>

            {/* Monthly GST Return Filing ₹300 */}
            <div className="lg:col-span-6 bg-slate-900 text-white border border-slate-800 rounded-2xl p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-baseline justify-between gap-4 pb-6 border-b border-slate-800">
                  <div>
                    <p className="text-xs font-medium text-slate-400 mb-1">Ongoing Compliance · Zero Late Fees</p>
                    <h3 className="text-2xl font-bold text-white">Monthly GST Return Filing</h3>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-mono text-3xl font-bold text-orange-400 tabular-nums">₹300/-</span>
                    <span className="block text-xs text-slate-400">per month</span>
                  </div>
                </div>

                <ul className="mt-6 space-y-3 text-sm text-slate-200">
                  {[
                    'Timely GSTR-1 (11th) & GSTR-3B (20th) monthly portal filing',
                    'Covers Nil Returns & low-volume B2B / B2C invoices',
                    'GSTR-2B Input Tax Credit (ITC) verification & reconciliation',
                    'Proactive WhatsApp reminders & official ARN PDF receipts',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check size={16} className="text-orange-400 mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
                <Link
                  to="/gst-return-filing-bangalore"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-orange-600 text-white text-sm font-semibold rounded-lg hover:bg-orange-700 transition-colors whitespace-nowrap"
                >
                  View Monthly Filing Plans
                  <ArrowRight size={16} />
                </Link>
                <span className="text-xs text-slate-400 font-mono">/gst-return-filing-bangalore</span>
              </div>
            </div>
          </div>
        </div>

        {/* All 8 Dedicated Bengaluru SEO Services */}
        <div id="licenses" className="mb-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold text-blue-900 uppercase tracking-wider mb-2">
                Bengaluru Dedicated Service Pages
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight" style={{ textWrap: 'balance' }}>
                Complete Business &amp; Citizen Compliance Directory
              </h2>
            </div>

            {/* Interactive Filter Tabs */}
            <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg self-start">
              {(['All', 'Tax & GST', 'Business Licenses', 'Citizen & Employee'] as CategoryFilter[]).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    activeCategory === cat
                      ? 'bg-blue-900 text-white'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredServices.map((service, idx) => {
              const IconComponent = service.icon;
              const numLabel = String(idx + 1).padStart(2, '0');
              return (
                <Link
                  key={service.id}
                  to={service.slug}
                  className="group bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-blue-900/40 transition-colors flex flex-col justify-between"
                >
                  <div>
                    {service.image ? (
                      <div className="h-44 overflow-hidden bg-slate-100 border-b border-slate-100">
                        <img
                          src={service.image}
                          alt={`${service.shortTitle} services in Bangalore`}
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    ) : (
                      <div className="h-44 bg-slate-100/80 border-b border-slate-100 p-6 flex flex-col justify-between">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs font-semibold text-slate-400">{numLabel}</span>
                          <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-blue-900">
                            <IconComponent size={20} />
                          </div>
                        </div>
                        <div>
                          <p className="text-xs font-medium text-slate-500">{service.category}</p>
                          <p className="font-mono text-lg font-semibold text-slate-900 mt-0.5">{service.priceBadge}</p>
                        </div>
                      </div>
                    )}

                    <div className="p-6">
                      <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                        <span>{service.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono text-slate-700 font-medium">{service.turnaround}</span>
                      </div>

                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-900 transition-colors mb-2">
                        {numLabel}. {service.shortTitle}
                      </h3>

                      <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                        {service.heroSummary}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold">
                    <span className="font-mono text-orange-600">{service.priceBadge}</span>
                    <span className="inline-flex items-center gap-1.5 text-blue-900 group-hover:translate-x-0.5 transition-transform">
                      Explore Page
                      <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Additional Financial & Documentation Advisory */}
        <div className="border-t border-slate-200 pt-14">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h3 className="text-xl font-bold text-slate-900">Additional Tax &amp; Financial Advisory</h3>
              <p className="text-sm text-slate-600 mt-1">
                Personal income tax, PAN services, bank loans, and insurance support from our Whitefield desk.
              </p>
            </div>
            <a
              href="#contact"
              className="text-sm font-semibold text-blue-900 hover:underline whitespace-nowrap"
            >
              Request Custom Quote →
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ADDITIONAL_SERVICES.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.id} className="bg-white border border-slate-200 rounded-xl p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center text-blue-900 shrink-0">
                      <Icon size={18} />
                    </div>
                    <h4 className="font-bold text-slate-900 text-sm">{item.title}</h4>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
