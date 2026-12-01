import { Link } from 'react-router-dom';
import { ArrowRight, PhoneCall } from 'lucide-react';
import { MEDIA } from '../assets/media';
import { BUSINESS_CONTACT } from '../data/seoRoutes';

export default function Hero() {
  return (
    <section className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Proposition & Primary Action */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-slate-500 mb-5">
              <span className="text-blue-900 font-semibold">Whitefield, Bengaluru</span>
              <span aria-hidden="true">·</span>
              <span>Business Registration, GST &amp; Licensing</span>
              <span aria-hidden="true">·</span>
              <span>Karnataka Portal Specialists</span>
            </div>

            <h1
              className="font-extrabold tracking-tight text-slate-900 leading-[1.08] mb-6"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.65rem)', textWrap: 'balance' }}
            >
              GST, Business Licensing &amp; Tax Compliance in{' '}
              <span className="text-blue-900">Bengaluru</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mb-8">
              Start and stay compliant across Karnataka with transparent fixed pricing: New GST
              Registration at <strong className="text-slate-900 font-semibold">₹1,499/-</strong> and
              Monthly GST Return Filing at <strong className="text-slate-900 font-semibold">₹300/-</strong>.
              Dedicated desks for BBMP Trade, FSSAI, Shop Act, MSME Udyam, PF Withdrawal, and Passports.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-8">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm sm:text-base font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                Start Your Filing Today
                <ArrowRight size={18} />
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm sm:text-base font-semibold text-slate-800 bg-white border border-slate-300 hover:border-slate-400 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                Explore All 8 Services
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-600 pt-6 border-t border-slate-100">
              <span>10,000+ Filings Completed</span>
              <span aria-hidden="true" className="text-slate-300">/</span>
              <span>Direct CA &amp; Legal Review</span>
              <span aria-hidden="true" className="text-slate-300">/</span>
              <a
                href={`tel:${BUSINESS_CONTACT.phone}`}
                className="inline-flex items-center gap-1.5 font-semibold text-blue-900 hover:underline"
              >
                <PhoneCall size={14} />
                {BUSINESS_CONTACT.phoneFormatted}
              </a>
            </div>
          </div>

          {/* Right Column: Editorial Architectural Visual */}
          <div className="lg:col-span-5">
            <div className="relative h-64 sm:h-80 lg:h-full min-h-[320px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
              <img
                src={MEDIA.heroConsultancy}
                alt="BuzyIndia tax and business compliance consultancy office in Whitefield, Bengaluru"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column KPI & Pricing Strip below Hero split */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-slate-200 rounded-xl bg-slate-50 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
          <Link
            to="/gst-registration-bangalore"
            className="p-6 hover:bg-white transition-colors group"
          >
            <p className="text-xs font-medium text-slate-500 mb-1">New GST Registration</p>
            <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums group-hover:text-blue-900">
              ₹1,499/-
            </p>
            <p className="text-xs text-slate-600 mt-1.5">3–5 working days · GSTIN REG-06</p>
          </Link>

          <Link
            to="/gst-return-filing-bangalore"
            className="p-6 hover:bg-white transition-colors group"
          >
            <p className="text-xs font-medium text-slate-500 mb-1">Monthly GST Returns</p>
            <p className="font-mono text-2xl font-semibold text-orange-600 tabular-nums">
              ₹300/mo
            </p>
            <p className="text-xs text-slate-600 mt-1.5">GSTR-1 &amp; GSTR-3B timely filing</p>
          </Link>

          <Link
            to="/trade-license-bangalore"
            className="p-6 hover:bg-white transition-colors group"
          >
            <p className="text-xs font-medium text-slate-500 mb-1">Bengaluru Licenses</p>
            <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums group-hover:text-blue-900">
              BBMP · FSSAI
            </p>
            <p className="text-xs text-slate-600 mt-1.5">Trade, Shop Act &amp; MSME Udyam</p>
          </Link>

          <a
            href={`tel:${BUSINESS_CONTACT.phone}`}
            className="p-6 hover:bg-white transition-colors group"
          >
            <p className="text-xs font-medium text-slate-500 mb-1">Whitefield Direct Desk</p>
            <p className="font-mono text-xl font-semibold text-blue-900 tabular-nums">
              +91 99641 93385
            </p>
            <p className="text-xs text-slate-600 mt-1.5">Mon–Sat · 9:00 AM to 7:00 PM</p>
          </a>
        </div>
      </div>
    </section>
  );
}
