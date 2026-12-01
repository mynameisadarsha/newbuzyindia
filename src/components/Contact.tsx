import { useEffect, useState, FormEvent } from 'react';
import { Phone, Mail, MapPin, Clock, CheckCircle2, MessageCircle } from 'lucide-react';
import { BUSINESS_CONTACT } from '../data/seoRoutes';

interface ContactProps {
  defaultService?: string;
}

const SERVICE_OPTIONS = [
  'New GST Registration (₹1,499/-)',
  'Monthly GST Return Filing (₹300/month)',
  'Passport Services (New / Renewal / Tatkaal)',
  'EPF / PF Withdrawal & UAN Fix',
  'MSME / Udyam Registration',
  'FSSAI Food License (Basic / State)',
  'BBMP Trade License (New / Renewal)',
  'Shop & Establishment License (Form C)',
  'Income Tax (ITR) / PAN / Loans / Insurance',
];

export default function Contact({ defaultService = '' }: ContactProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [locality, setLocality] = useState('');
  const [service, setService] = useState(defaultService || SERVICE_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (defaultService) {
      setService(defaultService);
    }
  }, [defaultService]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/\D/g, '');
    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const whatsappUrl = `https://wa.me/91${BUSINESS_CONTACT.phone}?text=${encodeURIComponent(
    `Hello BuzyIndia, I need assistance with ${service}.${locality ? ` Location: ${locality}, Bengaluru.` : ''}`
  )}`;

  return (
    <section id="contact" className="py-20 lg:py-24 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Contact Details */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold text-blue-900 uppercase tracking-wider mb-2">
              Direct Bengaluru Consultation
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4" style={{ textWrap: 'balance' }}>
              Speak With Our Whitefield Compliance Desk
            </h2>
            <p className="text-slate-600 text-base leading-relaxed mb-8">
              Share your requirement below or message us directly on WhatsApp for a free document checklist and fixed fee breakdown.
            </p>

            <div className="space-y-5 border-t border-slate-200 pt-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-blue-900 shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Bengaluru Office</h3>
                  <p className="text-sm text-slate-600 mt-0.5">{BUSINESS_CONTACT.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-blue-900 shrink-0">
                  <Phone size={18} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Phone &amp; WhatsApp</h3>
                  <a
                    href={`tel:${BUSINESS_CONTACT.phone}`}
                    className="font-mono text-sm font-semibold text-blue-900 hover:underline mt-0.5 inline-block"
                  >
                    {BUSINESS_CONTACT.phoneFormatted}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-blue-900 shrink-0">
                  <Mail size={18} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Email</h3>
                  <a
                    href={`mailto:${BUSINESS_CONTACT.email}`}
                    className="text-sm text-slate-600 hover:text-blue-900 mt-0.5 inline-block"
                  >
                    {BUSINESS_CONTACT.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-blue-900 shrink-0">
                  <Clock size={18} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Working Hours</h3>
                  <p className="text-sm text-slate-600 mt-0.5">{BUSINESS_CONTACT.hours}</p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-lg transition-colors"
              >
                <MessageCircle size={18} className="text-emerald-700" />
                Chat on WhatsApp ({BUSINESS_CONTACT.phoneFormatted})
              </a>
            </div>
          </div>

          {/* Validated Lead Capture Form */}
          <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-10">
            {submitted ? (
              <div className="py-8 text-center">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 size={24} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Inquiry Received</h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto mb-6">
                  Thank you, <span className="font-semibold text-slate-900">{name}</span>. Our Bengaluru advisor will contact you on{' '}
                  <span className="font-mono font-semibold text-slate-900">{phone}</span> regarding{' '}
                  <span className="font-semibold text-slate-900">{service}</span>.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-900 text-white text-sm font-semibold rounded-lg hover:bg-blue-800 transition-colors"
                  >
                    <MessageCircle size={16} />
                    Send Documents on WhatsApp Now
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setPhone('');
                      setLocality('');
                      setMessage('');
                    }}
                    className="px-5 py-2.5 text-sm font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-100 cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="border-b border-slate-200 pb-4 mb-2">
                  <h3 className="text-xl font-bold text-slate-900">Request a Call Back &amp; Document Checklist</h3>
                  <p className="text-xs text-slate-500 mt-1">Same-day response during business hours (Mon–Sat).</p>
                </div>

                {error && (
                  <div role="alert" className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs font-medium text-red-700">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:border-blue-900 focus:ring-1 focus:ring-blue-900"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Mobile / WhatsApp Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:border-blue-900 focus:ring-1 focus:ring-blue-900"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-service" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Service Required
                    </label>
                    <select
                      id="contact-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:border-blue-900 focus:ring-1 focus:ring-blue-900"
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="contact-locality" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Bengaluru Locality (Optional)
                    </label>
                    <input
                      id="contact-locality"
                      type="text"
                      value={locality}
                      onChange={(e) => setLocality(e.target.value)}
                      placeholder="e.g. Whitefield, HSR Layout, Indiranagar"
                      className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:border-blue-900 focus:ring-1 focus:ring-blue-900"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Requirement Details (Optional)
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Business type (Proprietorship / Pvt Ltd / Cafe / Shop) or questions..."
                    className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:border-blue-900 focus:ring-1 focus:ring-blue-900"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 bg-blue-900 hover:bg-blue-800 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  Request Callback &amp; Checklist
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
