import { Link } from 'react-router-dom';
import { ALL_CATEGORIES, CATEGORY_META } from '../types/news';
import { PUBLICATION_INFO } from '../data/seoRoutes';

export default function Footer() {
  const firstCol = ALL_CATEGORIES.slice(0, 6);
  const secondCol = ALL_CATEGORIES.slice(6);

  return (
    <footer className="bg-[#faf9f6] border-t border-[#e5e2dc] text-[#52524e]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#e5e2dc]">
          <div>
            <Link to="/" className="font-serif text-2xl font-bold text-[#141413] inline-block mb-3">
              Buzy<span className="text-[#1e3a8a]">India</span>
            </Link>
            <p className="text-sm text-[#52524e] leading-relaxed">
              Independent daily journal covering current affairs, markets, politics, world news, sports, lifestyle, entertainment, food, health, travel, and editorial blogging.
            </p>
          </div>

          <div>
            <h4 className="font-sans text-xs font-semibold uppercase tracking-widest text-[#141413] mb-4">
              News &amp; Living
            </h4>
            <ul className="space-y-2.5 text-sm">
              {firstCol.map((cat) => (
                <li key={cat}>
                  <Link to={`/category/${cat}`} className="hover:text-[#141413] hover:underline underline-offset-4">
                    {CATEGORY_META[cat].label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-sans text-xs font-semibold uppercase tracking-widest text-[#141413] mb-4">
              Culture &amp; Guides
            </h4>
            <ul className="space-y-2.5 text-sm">
              {secondCol.map((cat) => (
                <li key={cat}>
                  <Link to={`/category/${cat}`} className="hover:text-[#141413] hover:underline underline-offset-4">
                    {CATEGORY_META[cat].label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-sans text-xs font-semibold uppercase tracking-widest text-[#141413] mb-4">
              Reader &amp; Editorial
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/india-trends" className="hover:text-[#141413] hover:underline underline-offset-4 font-medium text-[#141413]">
                  India Trends 2026
                </Link>
              </li>
              <li>
                <Link to="/saved" className="hover:text-[#141413] hover:underline underline-offset-4">
                  Saved Reading List
                </Link>
              </li>
              <li>
                <Link to="/studio" className="hover:text-[#141413] hover:underline underline-offset-4">
                  Newsroom Studio
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-[#141413] hover:underline underline-offset-4">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-of-service" className="hover:text-[#141413] hover:underline underline-offset-4">
                  Terms of Service
                </Link>
              </li>
              <li>
                <a href={`mailto:${PUBLICATION_INFO.email}`} className="hover:text-[#141413] hover:underline underline-offset-4">
                  {PUBLICATION_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6f6b64]">
          <p>© {new Date().getFullYear()} {PUBLICATION_INFO.name}. All rights reserved.</p>
          <p>{PUBLICATION_INFO.website} · {PUBLICATION_INFO.edition}</p>
        </div>
      </div>
    </footer>
  );
}
