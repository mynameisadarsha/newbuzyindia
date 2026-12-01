import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, ChevronDown, FileCheck2, MapPin, PhoneCall } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import Contact from '../components/Contact';
import { BUSINESS_CONTACT, ROUTE_SEO } from '../data/seoRoutes';
import { DEDICATED_SERVICES, DedicatedServicePage } from '../data/servicesData';

interface ServiceSeoPageProps {
  service: DedicatedServicePage;
}

export default function ServiceSeoPage({ service }: ServiceSeoPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const seoMeta = ROUTE_SEO[service.slug];
  const Icon = service.icon;
  const relatedServices = DEDICATED_SERVICES.filter((s) => s.slug !== service.slug);

  const defaultContactLabel =
    service.slug === '/gst-registration-bangalore'
      ? 'New GST Registration (₹1,499/-)'
      : service.slug === '/gst-return-filing-bangalore'
      ? 'Monthly GST Return Filing (₹300/month)'
      : service.shortTitle;

  return (
    <>
      <SeoHead path={service.slug} faqs={service.faqs} />

      {/* Breadcrumb Bar */}
      <nav aria-label="Breadcrumb" className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 text-xs text-slate-600">
          <Link to="/" className="hover:text-blue-900 font-medium">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-slate-900 font-semibold">{service.shortTitle} in Bangalore</span>
        </div>
      </nav>

      {/* Hero Split */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-slate-500 mb-4">
                <span className="text-blue-900 font-semibold">Bengaluru &amp; Karnataka</span>
                <span aria-hidden="true">·</span>
                <span>{service.category}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-slate-800">{service.turnaround}</span>
              </div>

              <h1
                className="font-extrabold tracking-tight text-slate-900 leading-[1.1] mb-5"
                style={{ fontSize: 'clamp(2rem, 3.8vw, 3.25rem)', textWrap: 'balance' }}
              >
                {seoMeta?.h1 || `${service.shortTitle} in Bangalore`}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-4">
                {service.heroSummary}
              </p>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-8">
                {service.localRelevance}
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm sm:text-base font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors whitespace-nowrap"
                >
                  Apply for {service.shortTitle}
                  <ArrowRight size={18} />
                </a>
                <a
                  href={`tel:${BUSINESS_CONTACT.phone}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-blue-900 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap"
                >
                  <PhoneCall size={17} />
                  Call {BUSINESS_CONTACT.phoneFormatted}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              {service.image ? (
                <div className="h-64 sm:h-80 lg:h-full min-h-[300px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                  <img
                    src={service.image}
                    alt={`${service.shortTitle} consultant in Bangalore`}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ) : (
                <div className="h-full min-h-[300px] rounded-2xl border border-slate-200 bg-slate-900 text-white p-8 flex flex-col justify-between">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-5">
                    <div className="w-11 h-11 rounded-lg bg-slate-800 flex items-center justify-center text-orange-400">
                      <Icon size={22} />
                    </div>
                    <span className="font-mono text-xs text-slate-400">{service.slug}</span>
                  </div>

                  <div className="my-6">
                    <p className="text-xs uppercase tracking-wider text-slate-400 mb-1">
                      Bengaluru Desk Highlights
                    </p>
                    <p className="font-mono text-3xl font-bold text-orange-400 tabular-nums mb-4">
                      {service.priceBadge}
                    </p>
                    <ul className="space-y-2.5 text-sm text-slate-200">
                      {service.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <Check size={16} className="text-orange-400 mt-0.5 shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin size={14} className="text-orange-400" />
                      Whitefield &amp; All BBMP Zones
                    </span>
                    <span className="font-mono text-white">{service.turnaround}</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* 4-Highlight Strip */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-slate-200 rounded-xl bg-slate-50 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
            {service.highlights.map((item, i) => (
              <div key={item} className="p-5">
                <span className="font-mono text-xs font-semibold text-orange-600 block mb-1.5">
                  0{i + 1}
                </span>
                <p className="text-sm font-medium text-slate-800 leading-snug">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages & Pricing */}
      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-blue-900 uppercase tracking-wider mb-2">
              Service Plans &amp; Scope
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {service.shortTitle} Packages in Bengaluru
            </h2>
          </div>

          <div className={`grid grid-cols-1 ${service.packages.length > 1 ? 'md:grid-cols-2' : 'max-w-2xl'} gap-6`}>
            {service.packages.map((pkg) => (
              <div
                key={pkg.name}
                className={`rounded-2xl p-8 border flex flex-col justify-between ${
                  pkg.highlighted
                    ? 'bg-white border-blue-900/30'
                    : 'bg-white border-slate-200'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5 border-b border-slate-100">
                    <div>
                      <p className="text-xs font-medium text-slate-500 mb-1">{pkg.cadence}</p>
                      <h3 className="text-xl font-bold text-slate-900">{pkg.name}</h3>
                    </div>
                    <span className="font-mono text-2xl font-bold text-orange-600 tabular-nums">
                      {pkg.price}
                    </span>
                  </div>

                  <ul className="mt-6 space-y-3 text-sm text-slate-700">
                    {pkg.includes.map((inc) => (
                      <li key={inc} className="flex items-start gap-2.5">
                        <Check size={16} className="text-blue-900 mt-0.5 shrink-0" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-5 border-t border-slate-100">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-blue-900 hover:underline"
                  >
                    Start This Plan <ArrowRight size={15} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Documents Checklist & Karnataka Eligibility */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2.5 mb-3">
                <FileCheck2 size={20} className="text-blue-900" />
                <h2 className="text-2xl font-extrabold text-slate-900">Documents Required</h2>
              </div>
              <p className="text-sm text-slate-600 mb-6">
                Keep digital photos or PDFs ready. Our Whitefield desk verifies every file before portal submission.
              </p>
              <ul className="divide-y divide-slate-200 border-y border-slate-200">
                {service.documentsRequired.map((doc) => (
                  <li key={doc} className="py-3.5 flex items-start gap-3 text-sm text-slate-800">
                    <Check size={16} className="text-orange-600 mt-0.5 shrink-0" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <h2 className="text-2xl font-extrabold text-slate-900 mb-3">
                Bengaluru &amp; Karnataka Eligibility Rules
              </h2>
              <p className="text-sm text-slate-600 mb-6">
                Key statutory guidelines applicable for applicants in Bangalore / Bengaluru:
              </p>
              <div className="space-y-4">
                {service.eligibilityAndRules.map((rule, i) => (
                  <div key={rule} className="bg-slate-50 border border-slate-200 rounded-xl p-5">
                    <span className="font-mono text-xs font-semibold text-blue-900 block mb-1">
                      Rule 0{i + 1}
                    </span>
                    <p className="text-sm text-slate-700 leading-relaxed">{rule}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Step-by-Step Process */}
      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-blue-900 uppercase tracking-wider mb-2">
              Filing Workflow
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              How We Complete Your {service.shortTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.processSteps.map((st) => (
              <div key={st.step} className="bg-white border border-slate-200 rounded-xl p-6">
                <span className="font-mono text-sm font-bold text-orange-600">{st.step}.</span>
                <h3 className="text-base font-bold text-slate-900 mt-2 mb-2">{st.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{st.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-xs font-semibold text-blue-900 uppercase tracking-wider mb-2">
              Frequently Asked Questions
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {service.shortTitle} FAQs for Bengaluru
            </h2>
          </div>

          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {service.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className="py-4">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left py-1 cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="font-bold text-slate-900 text-base">{faq.question}</span>
                    <ChevronDown
                      size={18}
                      className={`text-slate-500 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm text-slate-600 leading-relaxed pr-6">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Cross-Link to Other 7 Bengaluru Services for Strong Internal SEO */}
      <section className="py-14 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <h2 className="text-xl font-extrabold text-slate-900">
              Other Compliance Services in Bangalore
            </h2>
            <Link to="/" className="text-sm font-semibold text-blue-900 hover:underline">
              Back to All Services →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedServices.map((rel) => (
              <Link
                key={rel.slug}
                to={rel.slug}
                className="bg-white border border-slate-200 hover:border-blue-900/40 rounded-xl p-5 transition-colors flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs text-slate-500 mb-1">{rel.category}</p>
                  <h3 className="font-bold text-slate-900 text-sm mb-2">{rel.shortTitle} Bangalore</h3>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs">
                  <span className="font-mono font-semibold text-orange-600">{rel.priceBadge}</span>
                  <span className="font-semibold text-blue-900">View →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Pre-selected Inquiry Form */}
      <Contact defaultService={defaultContactLabel} />
    </>
  );
}
