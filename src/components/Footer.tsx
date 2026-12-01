import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';
import { BUSINESS_CONTACT } from '../data/seoRoutes';
import { DEDICATED_SERVICES } from '../data/servicesData';

export default function Footer() {
  const taxAndCitizen = DEDICATED_SERVICES.slice(0, 4);
  const businessLicenses = DEDICATED_SERVICES.slice(4, 8);

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          {/* Brand */}
          <div>
            <Link to="/" className="text-2xl font-extrabold tracking-tight text-white inline-block mb-4">
              Buzy<span className="text-orange-500">India</span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed mb-6">
              Bengaluru business registration, monthly GST filing, BBMP licensing, and citizen documentation consultancy based in Whitefield.
            </p>
            <div className="text-xs text-slate-400 space-y-1">
              <p>New GST Registration: <span className="font-mono text-white font-semibold">₹1,499/-</span></p>
              <p>Monthly GST Returns: <span className="font-mono text-orange-400 font-semibold">₹300/month</span></p>
            </div>
          </div>

          {/* Tax & Personal Services */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4">GST &amp; Citizen Services</h4>
            <ul className="space-y-2.5 text-sm">
              {taxAndCitizen.map((s) => (
                <li key={s.slug}>
                  <Link to={s.slug} className="text-slate-400 hover:text-white transition-colors">
                    {s.shortTitle} in Bangalore
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Licenses */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4">Bengaluru Business Licenses</h4>
            <ul className="space-y-2.5 text-sm">
              {businessLicenses.map((s) => (
                <li key={s.slug}>
                  <Link to={s.slug} className="text-slate-400 hover:text-white transition-colors">
                    {s.shortTitle} in Bangalore
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4">Whitefield Desk</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="text-orange-500 mt-0.5 shrink-0" />
                <span>{BUSINESS_CONTACT.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={16} className="text-orange-500 shrink-0" />
                <a href={`tel:${BUSINESS_CONTACT.phone}`} className="hover:text-white transition-colors font-mono">
                  {BUSINESS_CONTACT.phoneFormatted}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={16} className="text-orange-500 shrink-0" />
                <a href={`mailto:${BUSINESS_CONTACT.email}`} className="hover:text-white transition-colors">
                  {BUSINESS_CONTACT.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {BUSINESS_CONTACT.name}. All rights reserved.</p>
          <p>{BUSINESS_CONTACT.website} · Serving Bengaluru &amp; Karnataka</p>
        </div>
      </div>
    </footer>
  );
}
