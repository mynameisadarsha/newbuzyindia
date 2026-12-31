import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import { PUBLICATION_INFO } from '../data/seoRoutes';

const LAST_UPDATED = '31 December 2026';

export default function TermsPage() {
  return (
    <>
      <SeoHead path="/terms-of-service" />

      <article className="bg-[#faf9f6] border-b border-[#e5e2dc] py-12 lg:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-[#6f6b64] mb-5">
            <Link to="/" className="hover:text-[#141413]">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#1e3a8a]">Terms of Service</span>
          </div>

          <h1
            className="font-serif font-bold tracking-tight text-[#141413] mb-3"
            style={{ fontSize: 'clamp(2rem, 3.4vw, 2.85rem)', textWrap: 'balance' }}
          >
            Terms of Service
          </h1>
          <p className="font-mono text-xs text-[#6f6b64] pb-8 border-b border-[#e5e2dc] mb-8">
            Effective Date: {LAST_UPDATED} · {PUBLICATION_INFO.name} ({PUBLICATION_INFO.website})
          </p>

          <div className="space-y-8 text-[15px] leading-[1.8] text-[#1f1f1d]">
            <section>
              <h2 className="font-serif text-xl font-bold text-[#141413] mb-2.5">
                1. Acceptance of Terms
              </h2>
              <p>
                By accessing or reading {PUBLICATION_INFO.name} ({PUBLICATION_INFO.website}), you agree to be bound by these Terms of Service and our{' '}
                <Link to="/privacy-policy" className="text-[#1e3a8a] font-medium hover:underline underline-offset-4">
                  Privacy Policy
                </Link>
                . If you do not agree with these terms, please refrain from using the website.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-bold text-[#141413] mb-2.5">
                2. Editorial Content &amp; Informational Purpose
              </h2>
              <p>
                {PUBLICATION_INFO.name} publishes news reports, market summaries, lifestyle features, travel guides, health reporting, and opinion essays for general informational purposes. Articles on financial, legal, medical, or wellness topics do not constitute personalized financial, legal, or medical advice. Readers should consult qualified professionals before making major decisions based on published content.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-bold text-[#141413] mb-2.5">
                3. Accuracy &amp; Corrections
              </h2>
              <p>
                We strive to report accurately, verify facts prior to publication, and update stories as developments unfold. If you notice a factual error or wish to submit a correction request, please write to{' '}
                <a
                  href={`mailto:${PUBLICATION_INFO.email}`}
                  className="text-[#1e3a8a] font-medium hover:underline underline-offset-4"
                >
                  {PUBLICATION_INFO.email}
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-bold text-[#141413] mb-2.5">
                4. Intellectual Property
              </h2>
              <p>
                All original text, headlines, layout design, branding, and site graphics published on {PUBLICATION_INFO.name} are protected by applicable copyright and intellectual property laws. You may share links to articles and quote brief excerpts with proper credit and a link back to the original page. Reproducing full articles, scraping content systematically, or republishing material commercially without written permission is prohibited.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-bold text-[#141413] mb-2.5">
                5. Acceptable Use &amp; Accounts
              </h2>
              <p>
                When using our website, newsletter form, or optional Google Sign-In features, you agree not to:
              </p>
              <ul className="list-disc pl-6 mt-3 space-y-2 text-[#333330]">
                <li>Attempt unauthorized access to administrative dashboards, APIs, or databases.</li>
                <li>Submit spam, automated form requests, malicious payloads, or false email addresses.</li>
                <li>Disrupt website availability or interfere with other readers’ access.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl font-bold text-[#141413] mb-2.5">
                6. Third-Party Links &amp; Limitation of Liability
              </h2>
              <p>
                {PUBLICATION_INFO.name} is provided on an “as is” and “as available” basis without warranties of any kind. We are not liable for any indirect or consequential damages arising from your use of the website, temporary service interruptions, or reliance on third-party websites linked within articles.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-bold text-[#141413] mb-2.5">
                7. Changes &amp; Governing Law
              </h2>
              <p>
                We may revise these Terms of Service at any time by updating this page. These terms are governed by the laws of India. Questions regarding these terms may be directed to{' '}
                <a
                  href={`mailto:${PUBLICATION_INFO.email}`}
                  className="text-[#1e3a8a] font-medium hover:underline underline-offset-4"
                >
                  {PUBLICATION_INFO.email}
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </article>
    </>
  );
}
