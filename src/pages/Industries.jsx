/**
 * /industries — sectors we focus on. Content: data/industries.js.
 * Describes common situations only; no client names, results or claimed
 * domain expertise until real case studies exist.
 */
import { Link } from 'react-router-dom';
import { ArrowRight, Info } from 'lucide-react';
import Seo from '../seo/Seo';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import StatusBadge from '../components/ui/StatusBadge';
import Reveal from '../components/ui/Reveal';
import { industries } from '../data/industries';
import { getProductBySlug } from '../data/products';

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Industries', path: '/industries' },
];

const IndustrySection = ({ industry }) => {
  const Icon = industry.icon;
  const related = industry.products.map(getProductBySlug).filter(Boolean);

  return (
    <Reveal as="article" id={industry.slug} aria-labelledby={`${industry.slug}-title`} className="card p-6 sm:p-9">
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <div>
          <span className="icon-tile"><Icon aria-hidden="true" /></span>
          <h2 id={`${industry.slug}-title`} className="mt-5 font-display text-[1.625rem] font-semibold leading-tight tracking-[-0.025em] text-ink-950">
            {industry.name}
          </h2>
          <p className="mt-3 text-[0.9375rem] text-ink-600">{industry.intro}</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <h3 className="font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-ink-500">Common situations</h3>
            <ul className="mt-3 space-y-3">
              {industry.problems.map((p) => (
                <li key={p} className="flex gap-2.5 text-[0.9375rem] text-ink-700">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-marigold-500" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-primary-600">How software helps</h3>
            <ul className="mt-3 space-y-3">
              {industry.solutions.map((s) => (
                <li key={s} className="flex gap-2.5 text-[0.9375rem] text-ink-700">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-500" aria-hidden="true" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-6 border-t border-line pt-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <div>
          <h3 className="text-sm font-semibold text-ink-900">Relevant products</h3>
          {related.length ? (
            <ul className="mt-3 space-y-2">
              {related.map((p) => (
                <li key={p.slug}>
                  <Link to={`/products/${p.slug}`} className="group flex flex-wrap items-center gap-2.5">
                    <span className="font-medium text-ink-900 group-hover:text-primary-700 group-hover:underline underline-offset-4">{p.name}</span>
                    <StatusBadge status={p.status} />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-[0.9375rem] text-ink-600">
              Usually best solved with <Link to="/custom-software-development" className="font-medium text-primary-700 underline-offset-4 hover:underline">custom software</Link>.
            </p>
          )}
        </div>
        <div>
          <h3 className="text-sm font-semibold text-ink-900">Custom software ideas</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {industry.customIdeas.map((c) => <li key={c} className="chip">{c}</li>)}
          </ul>
        </div>
      </div>
    </Reveal>
  );
};

const Industries = () => (
  <>
    <Seo
      title="Industries: Real Estate, Services, Trading, Retail"
      description="Business software and custom applications for real estate, professional services, trading, retail, IT services and other growing Indian SMEs."
      pathname="/industries"
      breadcrumbs={crumbs}
    />

    <section className="border-b border-line" aria-labelledby="ind-title">
      <div className="container-site pb-12 pt-8 sm:pt-10 lg:pb-16">
        <Breadcrumbs items={crumbs} />
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16">
          <div>
            <p className="eyebrow">Industries</p>
            <h1 id="ind-title" className="h-display mt-5">Software for the way your industry actually works.</h1>
          </div>
          <p className="lead lg:pb-2">
            Our focus is Indian small and medium businesses. These are the sectors where we see the
            same problems again and again — and where good software makes the clearest difference.
          </p>
        </div>

        <nav aria-label="Jump to industry" className="mt-10 flex gap-2 overflow-x-auto pb-1">
          {industries.map((i) => (
            <a
              key={i.slug}
              href={`#${i.slug}`}
              className="shrink-0 rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-ink-700 hover:border-line-strong hover:text-ink-950"
            >
              {i.name}
            </a>
          ))}
        </nav>
      </div>
    </section>

    <section className="section-tight" aria-label="Industries we focus on">
      <div className="container-site">
        <p className="mb-8 flex max-w-3xl gap-3 text-sm text-ink-600">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-ink-500" aria-hidden="true" />
          These describe common situations in each sector, not specific client projects. Every
          business is different — tell us how yours works.
        </p>
        <div className="space-y-6">
          {industries.map((ind) => <IndustrySection key={ind.slug} industry={ind} />)}
        </div>
      </div>
    </section>

    <section className="section-tight pt-0" aria-labelledby="ind-cta">
      <div className="container-site">
        <div className="flex flex-col gap-6 rounded-[var(--radius-card)] bg-ink-950 p-8 text-white sm:p-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h2 id="ind-cta" className="font-display text-2xl font-semibold tracking-[-0.02em] sm:text-[1.75rem]">
              Don’t see your industry?
            </h2>
            <p className="mt-3 text-ink-400">
              The problems are usually familiar even when the business isn’t. Describe how your work
              runs today and we’ll tell you honestly whether we can help.
            </p>
          </div>
          <Link to="/contact" className="btn btn-light btn-lg shrink-0">
            Tell us about your business <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  </>
);

export default Industries;
