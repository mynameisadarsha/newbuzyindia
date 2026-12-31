import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import { PUBLICATION_INFO } from '../data/seoRoutes';

const LAST_UPDATED = '31 December 2026';

export default function PrivacyPolicyPage() {
  return (
    <>
      <SeoHead path="/privacy-policy" />

      <article className="bg-[#faf9f6] border-b border-[#e5e2dc] py-12 lg:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-[#6f6b64] mb-5">
            <Link to="/" className="hover:text-[#141413]">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#1e3a8a]">Privacy Policy</span>
          </div>

          <h1
            className="font-serif font-bold tracking-tight text-[#141413] mb-3"
            style={{ fontSize: 'clamp(2rem, 3.4vw, 2.85rem)', textWrap: 'balance' }}
          >
            Privacy Policy
          </h1>
          <p className="font-mono text-xs text-[#6f6b64] pb-8 border-b border-[#e5e2dc] mb-8">
            Effective Date: {LAST_UPDATED} · {PUBLICATION_INFO.name} ({PUBLICATION_INFO.website})
          </p>

          <div className="space-y-8 text-[15px] leading-[1.8] text-[#1f1f1d]">
            <section>
              <h2 className="font-serif text-xl font-bold text-[#141413] mb-2.5">
                1. Information We Collect
              </h2>
              <p>
                {PUBLICATION_INFO.name} operates as an independent daily news and editorial blog publication. When you browse articles without signing in, we do not ask for your name, phone number, or home address. We only collect information in the following situations:
              </p>
              <ul className="list-disc pl-6 mt-3 space-y-2 text-[#333330]">
                <li>
                  <strong>Morning Briefing Newsletter:</strong> If you subscribe through our newsletter bar, we collect your email address solely to deliver editorial updates and briefings.
                </li>
                <li>
                  <strong>Optional Google Sign-In:</strong> If you choose to sign in with Google to save articles to your reading list (or to access authorized editorial publishing tools), Google shares basic profile details such as your name, email address, and account identifier.
                </li>
                <li>
                  <strong>Saved Reading List:</strong> Bookmarked articles you save while signed in are stored in your private account list in Google Firebase Firestore.
                </li>
                <li>
                  <strong>Basic Usage &amp; Analytics Data:</strong> Standard technical information—such as pages viewed, approximate region, browser type, device type, and referring website—is collected through analytics tools to understand readership and improve our coverage.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl font-bold text-[#141413] mb-2.5">
                2. Cookies &amp; Third-Party Services
              </h2>
              <p>
                We use trusted third-party services that may place cookies or collect technical data in accordance with their own privacy policies:
              </p>
              <ul className="list-disc pl-6 mt-3 space-y-2 text-[#333330]">
                <li>
                  <strong>Google Analytics (GA4):</strong> Helps us measure website traffic, page views, and popular topics in aggregate.
                </li>
                <li>
                  <strong>Google Reader Revenue Manager / Subscribe with Google:</strong> Used to support reader access and open-access prompts across our news articles.
                </li>
                <li>
                  <strong>Google Firebase:</strong> Provides secure cloud database storage and optional Google authentication.
                </li>
                <li>
                  <strong>Vercel Hosting:</strong> Serves our website pages and may process standard server logs (such as IP address and request timestamps) for security and reliability.
                </li>
              </ul>
              <p className="mt-3">
                You can control or disable cookies at any time through your browser settings.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-bold text-[#141413] mb-2.5">
                3. How We Use Information
              </h2>
              <p>We use collected information strictly to:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2 text-[#333330]">
                <li>Deliver news coverage, blog essays, and requested newsletter briefings.</li>
                <li>Save and display your personal bookmarked reading list when signed in.</li>
                <li>Measure readership trends and maintain site performance and security.</li>
                <li>Respond to reader inquiries, corrections requests, or editorial messages.</li>
              </ul>
              <p className="mt-3">
                We do <strong>not</strong> sell, rent, or trade your personal email address or reading list to third-party data brokers.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-bold text-[#141413] mb-2.5">
                4. Data Retention &amp; Your Choices
              </h2>
              <p>
                You can remove articles from your saved reading list at any time while signed in. If you would like your newsletter email address or account-related records deleted, please contact us at{' '}
                <a
                  href={`mailto:${PUBLICATION_INFO.email}`}
                  className="text-[#1e3a8a] font-medium hover:underline underline-offset-4"
                >
                  {PUBLICATION_INFO.email}
                </a>{' '}
                and we will process your request promptly.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-bold text-[#141413] mb-2.5">
                5. External Links &amp; Children’s Privacy
              </h2>
              <p>
                Our articles may link to external websites for reference or further reading. We are not responsible for the privacy practices or content of third-party websites. {PUBLICATION_INFO.name} is intended for a general adult audience and does not knowingly collect personal information from children under 13 years of age.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-bold text-[#141413] mb-2.5">
                6. Updates &amp; Contact
              </h2>
              <p>
                We may update this Privacy Policy periodically as our publication and services evolve. Any revisions will be posted on this page with an updated effective date. For questions about this policy, email us at{' '}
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
