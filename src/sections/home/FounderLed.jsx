/**
 * Founder-led introduction. Deliberately contains no names, photos,
 * qualifications or years of experience — the founders will supply those.
 */
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { companyInfo } from '../../data/siteData';

const FounderLed = () => (
  <section className="section border-t border-line bg-white" aria-labelledby="founders-title">
    <div className="container-site grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-20">
      <div>
        <p className="eyebrow">Founder-led</p>
        <h2 id="founders-title" className="h-section mt-5">
          Two developers building a software company the careful way.
        </h2>
        <div className="mt-6 space-y-4 text-[1.0625rem] text-ink-700">
          <p>
            Anjaya Systems is run by its two founders, both software developers. We design,
            write and maintain the code ourselves — for our own products and for the businesses
            we work with.
          </p>
          <p>
            Our goal is a portfolio of focused, dependable applications for Indian small and
            medium businesses, plus custom software for companies that need something of their
            own. We would rather tell you clearly what we can deliver than promise everything.
          </p>
        </div>
        <Link to="/about" className="link-arrow mt-8">
          More about Anjaya Systems <ArrowRight aria-hidden="true" />
        </Link>
      </div>

      <blockquote className="relative rounded-[var(--radius-card)] border border-line bg-paper p-8 sm:p-10">
        <span aria-hidden="true" className="font-display text-6xl leading-none text-marigold-500">“</span>
        <p className="mt-2 font-display text-[1.5rem] font-medium leading-snug tracking-[-0.02em] text-ink-950">
          When you contact us, you are speaking with someone who can answer the technical
          question — and who will be responsible for the result.
        </p>
        <footer className="mt-6 text-sm text-ink-500">
          How we work · {companyInfo.name}, {companyInfo.location}
        </footer>
      </blockquote>
    </div>
  </section>
);

export default FounderLed;
