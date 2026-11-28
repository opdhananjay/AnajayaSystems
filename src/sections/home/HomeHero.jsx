import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import CrmPipelineMockup from '../../components/mockups/CrmPipelineMockup';

const points = [
  'You speak directly to the developers',
  'Products we build and maintain ourselves',
  'Custom software scoped around your process',
];

const HomeHero = () => (
  <section className="relative overflow-hidden" aria-labelledby="hero-title">
    <div className="container-site grid items-center gap-14 pb-20 pt-10 sm:pt-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14 lg:pb-28 lg:pt-20">
      <div className="max-w-xl">
        <p className="eyebrow">Business software · Custom development</p>

        <h1 id="hero-title" className="h-display mt-6">
          Software that fits how your business{' '}
          <span className="relative whitespace-nowrap">
            actually runs
            <svg
              aria-hidden="true"
              viewBox="0 0 300 12"
              preserveAspectRatio="none"
              className="absolute -bottom-1.5 left-0 h-2.5 w-full text-marigold-500"
            >
              <path d="M2 9c70-6 150-8 296-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </span>
          .
        </h1>

        <p className="lead mt-7">
          Anjaya Systems builds its own business applications — for sales, billing, stock,
          customer support and projects — and develops custom software for companies whose
          work doesn’t fit an off-the-shelf tool.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link to="/contact" className="btn btn-primary btn-lg">
            Discuss your requirement <ArrowRight aria-hidden="true" />
          </Link>
          <Link to="/#products" className="btn btn-secondary btn-lg">
            See our products
          </Link>
        </div>

        <ul className="mt-10 space-y-2.5 border-t border-line pt-7">
          {points.map((p) => (
            <li key={p} className="flex items-center gap-3 text-[0.9375rem] text-ink-700">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ink-900 text-white">
                <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
              </span>
              {p}
            </li>
          ))}
        </ul>
      </div>

      <div className="relative xl:-mr-10">
        <div className="bg-graph absolute -inset-x-6 -inset-y-8 -z-10 rounded-3xl opacity-70 [mask-image:radial-gradient(closest-side,black,transparent)]" aria-hidden="true" />
        <CrmPipelineMockup />
      </div>
    </div>
  </section>
);

export default HomeHero;
