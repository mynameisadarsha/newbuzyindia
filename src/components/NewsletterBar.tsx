import { useState, type FormEvent } from 'react';
import { subscribeNewsletter } from '../lib/newsService';

export default function NewsletterBar() {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus('idle');
    setFeedback('');
    try {
      await subscribeNewsletter(email);
      setStatus('success');
      setFeedback('Subscribed. You are on the morning briefing list.');
      setEmail('');
    } catch (err) {
      setStatus('error');
      const raw = err instanceof Error ? err.message : 'Unable to subscribe right now.';
      try {
        const parsed = JSON.parse(raw);
        setFeedback(parsed.error || raw);
      } catch {
        setFeedback(raw);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="bg-[#141413] text-[#faf9f6] border-t border-[#292524]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-widest text-[#d6d2c9] mb-2">
              Morning Dispatch
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-white mb-2">
              Essential news and essays in one calm briefing
            </h2>
            <p className="text-sm text-[#c7c3ba] leading-relaxed max-w-xl">
              National headlines, market openings, policy moves, sports, lifestyle, entertainment, food, health, travel, and editorial essays.
            </p>
          </div>

          <div className="lg:col-span-6">
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3" noValidate>
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="flex-1 px-4 py-3 bg-[#1f1f1d] border border-[#3f3d38] rounded-md text-sm text-white placeholder:text-[#8a867e] focus:outline-none focus:border-white"
              />
              <button
                type="submit"
                disabled={submitting}
                className="px-6 py-3 bg-[#1e3a8a] hover:bg-[#2549b0] disabled:opacity-60 text-white text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {submitting ? 'Subscribing...' : 'Subscribe'}
              </button>
            </form>
            {feedback && (
              <p
                role={status === 'error' ? 'alert' : 'status'}
                className={`text-xs mt-2.5 ${
                  status === 'error' ? 'text-red-300' : 'text-emerald-300'
                }`}
              >
                {feedback}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
