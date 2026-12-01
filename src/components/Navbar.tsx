import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { DEDICATED_SERVICES } from '../data/servicesData';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionLink = (sectionId: string) => {
    setMobileOpen(false);
    if (location.pathname === '/') {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    navigate(`/#${sectionId}`);
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <header className="sticky top-0 w-full z-50 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="text-xl font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-900"
        >
          Buzy<span className="text-orange-600">India</span>
        </Link>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600" aria-label="Main navigation">
          <button
            type="button"
            onClick={() => handleSectionLink('services')}
            className="hover:text-slate-900 hover:underline underline-offset-4 decoration-slate-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            All Services
          </button>
          <Link
            to="/gst-registration-bangalore"
            className={`hover:text-slate-900 hover:underline underline-offset-4 decoration-slate-300 transition-colors whitespace-nowrap shrink-0 ${
              location.pathname === '/gst-registration-bangalore' ? 'text-blue-900 font-semibold underline decoration-orange-600' : ''
            }`}
          >
            GST Registration
          </Link>
          <Link
            to="/gst-return-filing-bangalore"
            className={`hover:text-slate-900 hover:underline underline-offset-4 decoration-slate-300 transition-colors whitespace-nowrap shrink-0 ${
              location.pathname === '/gst-return-filing-bangalore' ? 'text-blue-900 font-semibold underline decoration-orange-600' : ''
            }`}
          >
            GST Filing
          </Link>
          <Link
            to="/trade-license-bangalore"
            className={`hover:text-slate-900 hover:underline underline-offset-4 decoration-slate-300 transition-colors whitespace-nowrap shrink-0 ${
              location.pathname === '/trade-license-bangalore' ? 'text-blue-900 font-semibold underline decoration-orange-600' : ''
            }`}
          >
            Trade License
          </Link>
          <button
            type="button"
            onClick={() => handleSectionLink('contact')}
            className="hover:text-slate-900 hover:underline underline-offset-4 decoration-slate-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Contact
          </button>
        </nav>

        {/* Zone 3: 1 primary CTA + mobile drawer toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSectionLink('contact')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-blue-900 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900"
          >
            Book Consultation
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white max-h-[80vh] overflow-y-auto">
          <div className="px-4 py-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                className="text-sm font-semibold text-slate-900"
              >
                Home Overview
              </Link>
              <button
                type="button"
                onClick={() => handleSectionLink('contact')}
                className="px-4 py-2 text-xs font-semibold text-white bg-blue-900 rounded-lg"
              >
                Book Consultation
              </button>
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-500 mb-2">Bengaluru Service Pages</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {DEDICATED_SERVICES.map((service) => (
                  <Link
                    key={service.slug}
                    to={service.slug}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm border transition-colors ${
                      location.pathname === service.slug
                        ? 'bg-blue-50 border-blue-200 text-blue-900 font-semibold'
                        : 'border-slate-100 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span>{service.shortTitle}</span>
                    <span className="font-mono text-xs text-orange-600 font-semibold">{service.priceBadge}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
