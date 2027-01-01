import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { ALL_CATEGORIES, CATEGORY_META } from '../types/news';

const TOP_DESKS = ['current', 'financial', 'politics', 'lifestyle'] as const;

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 w-full z-50 bg-[#faf9f6]/95 backdrop-blur-md border-b border-[#e5e2dc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element broadsheet wordmark */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="font-serif text-2xl font-bold tracking-tight text-[#141413] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1e3a8a]"
        >
          Buzy<span className="text-[#1e3a8a]">India</span>
        </Link>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#52524e]" aria-label="Primary sections">
          {TOP_DESKS.map((cat) => {
            const href = `/category/${cat}`;
            const active = location.pathname === href;
            return (
              <Link
                key={cat}
                to={href}
                className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#141413] hover:underline underline-offset-4 decoration-[#d6d2c9] ${
                  active ? 'text-[#141413] font-semibold underline decoration-[#1e3a8a]' : ''
                }`}
              >
                {CATEGORY_META[cat].shortLabel}
              </Link>
            );
          })}
          <Link
            to="/india-trends"
            className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#141413] hover:underline underline-offset-4 decoration-[#d6d2c9] ${
              location.pathname === '/india-trends' ? 'text-[#141413] font-semibold underline decoration-[#1e3a8a]' : ''
            }`}
          >
            India Trends
          </Link>
        </nav>

        {/* Mobile drawer toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#d6d2c9] text-[#141413] hover:bg-white cursor-pointer shrink-0"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#e5e2dc] bg-[#faf9f6] max-h-[80vh] overflow-y-auto">
          <div className="px-4 py-5 space-y-4">
            <div className="flex items-center justify-between border-b border-[#e5e2dc] pb-3">
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                className="text-sm font-semibold text-[#141413]"
              >
                Front Page
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {ALL_CATEGORIES.map((cat) => (
                <Link
                  key={cat}
                  to={`/category/${cat}`}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3 py-2.5 text-sm rounded-md border transition-colors ${
                    location.pathname === `/category/${cat}`
                      ? 'bg-white border-[#1e3a8a] text-[#1e3a8a] font-semibold'
                      : 'border-[#e5e2dc] text-[#141413] hover:bg-white'
                  }`}
                >
                  {CATEGORY_META[cat].shortLabel}
                </Link>
              ))}
            </div>

            <div className="pt-2 border-t border-[#e5e2dc] space-y-1">
              <Link
                to="/india-trends"
                onClick={() => setMobileOpen(false)}
                className="block py-2 text-sm font-semibold text-[#1e3a8a] hover:text-[#141413]"
              >
                India Trends 2026
              </Link>
              <Link
                to="/saved"
                onClick={() => setMobileOpen(false)}
                className="block py-2 text-sm font-medium text-[#52524e] hover:text-[#141413]"
              >
                Saved Reading List
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
