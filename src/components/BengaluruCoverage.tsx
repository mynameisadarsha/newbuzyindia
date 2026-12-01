import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { MEDIA } from '../assets/media';
import { BENGALURU_AREAS } from '../data/servicesData';

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Share Documents Digitally',
    desc: 'Send PAN, Aadhaar, and address documents over WhatsApp or email—or walk into our Whitefield office.',
  },
  {
    step: '02',
    title: 'CA & Legal Pre-Screening',
    desc: 'We verify Khata/PID numbers, rent agreement NOCs, NIC/HSN codes, and KYC spelling before filing.',
  },
  {
    step: '03',
    title: 'Portal Filing & ARN Tracking',
    desc: 'Applications are filed accurately on GST, FoSCoS, BBMP, e-Karmika, Udyam, EPFO, or Passport Seva portals.',
  },
  {
    step: '04',
    title: 'Certificate & Monthly Filing',
    desc: 'Receive your official registration certificates and stay compliant with ₹300/month GST return reminders.',
  },
];

export default function BengaluruCoverage() {
  const [selectedZone, setSelectedZone] = useState(0);
  const currentZone = BENGALURU_AREAS[selectedZone];

  return (
    <section id="about" className="py-20 lg:py-24 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Process + Team Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch mb-20">
          <div className="lg:col-span-5">
            <div className="h-72 sm:h-80 lg:h-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
              <img
                src={MEDIA.aboutTeam}
                alt="BuzyIndia tax consultant reviewing registration documents with a Bengaluru business founder"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs font-semibold text-blue-900 uppercase tracking-wider mb-2">
              How We Work in Bengaluru
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4" style={{ textWrap: 'balance' }}>
              Four-Step Digital Compliance Without Queue Delays
            </h2>
            <p className="text-slate-600 text-base leading-relaxed mb-8">
              Navigating Karnataka municipal, labour, food safety, and central tax portals does not require repeated agent visits. Our Whitefield desk handles verification, drafting, and portal follow-ups cleanly.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {PROCESS_STEPS.map((item) => (
                <div key={item.step} className="border-t border-slate-200 pt-4">
                  <span className="font-mono text-xs font-semibold text-orange-600">{item.step}.</span>
                  <h3 className="text-base font-bold text-slate-900 mt-1 mb-1.5">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bengaluru Zone Coverage Selector */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-slate-200">
            <div>
              <p className="text-xs font-semibold text-blue-900 uppercase tracking-wider mb-2">
                Service Coverage Across Bangalore / Bengaluru
              </p>
              <h3 className="text-2xl font-bold text-slate-900">
                Serving Businesses &amp; Residents Across Every BBMP Zone
              </h3>
            </div>

            <div className="flex flex-wrap gap-1.5 p-1 bg-white border border-slate-200 rounded-lg self-start">
              {BENGALURU_AREAS.map((zone, idx) => (
                <button
                  key={zone.zone}
                  type="button"
                  onClick={() => setSelectedZone(idx)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    selectedZone === idx
                      ? 'bg-blue-900 text-white'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  {zone.zone}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 mb-4">
                <MapPin size={16} className="text-orange-600" />
                <span>{currentZone.zone} Localities Covered</span>
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-slate-700">
                {currentZone.areas.map((area, i) => (
                  <span key={area} className="inline-flex items-center gap-4">
                    <span className="font-medium text-slate-900">{area}</span>
                    {i < currentZone.areas.length - 1 && (
                      <span aria-hidden="true" className="text-slate-300">·</span>
                    )}
                  </span>
                ))}
              </div>
              <p className="text-sm text-slate-600 mt-4">{currentZone.note}</p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
              <Link
                to="/trade-license-bangalore"
                className="text-sm font-semibold text-blue-900 hover:underline"
              >
                Check BBMP Trade License Rules →
              </Link>
              <Link
                to="/shop-license-bangalore"
                className="text-sm font-semibold text-blue-900 hover:underline"
              >
                Apply Karnataka Shop &amp; Establishment →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
