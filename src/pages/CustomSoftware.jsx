/**
 * /custom-software-development — the main page for custom project enquiries.
 * Content: data/customSoftware.js. Technologies come from siteData.js (the
 * list the original site already published).
 * The older /services page is kept untouched and still reachable.
 */
import { Link } from 'react-router-dom';
import { ArrowRight, Check, X, Plus, FileText, Mail, Phone } from 'lucide-react';
import Seo from '../seo/Seo';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import Reveal from '../components/ui/Reveal';
import {
  signals, capabilities, processSteps, commitments, wontDo, faqs, afterEnquiry,
} from '../data/customSoftware';
import { technologies, companyInfo } from '../data/siteData';

const PATH = '/custom-software-development';
const ENQUIRY = '/contact?type=custom';
const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Custom software development', path: PATH },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

const briefItems = [
  'What your business does',
  'How the work is done today',
  'Who will use the software',
  'What must be solved first',
  'Any software you already use',
];

/** Hero visual: what a good first enquiry contains. Real guidance, not a fake UI. */
const BriefCard = () => (
  <div className="relative">
    <div className="bg-graph absolute -inset-x-6 -inset-y-8 -z-10 rounded-3xl opacity-70 [mask-image:radial-gradient(closest-side,black,transparent)]" aria-hidden="true" />
    <div className="card overflow-hidden shadow-xl">
      <div className="flex items-center gap-3 border-b border-line bg-paper px-6 py-4">
        <span className="icon-tile bg-white"><FileText aria-hidden="true" /></span>
        <div>
          <p className="font-semibold text-ink-950">A good first enquiry</p>
          <p className="text-sm text-ink-500">A few lines on each is enough</p>
        </div>
      </div>
      <ol className="divide-y divide-line">
        {briefItems.map((item, i) => (
          <li key={item} className="flex items-center gap-4 px-6 py-3.5">
            <span className="font-mono text-xs text-marigold-700">{String(i + 1).padStart(2, '0')}</span>
            <span className="text-[0.9375rem] text-ink-800">{item}</span>
          </li>
        ))}
      </ol>
      <div className="border-t border-line bg-paper px-6 py-4 text-sm text-ink-600">
        Not sure about some of these? Send what you have — working it out is part of our job.
      </div>
    </div>
  </div>
);

const CustomSoftware = () => {
  const techGroups = technologies.reduce((acc, t) => {
    (acc[t.category] ??= []).push(t.name);
    return acc;
  }, {});

  return (
    <>
      <Seo
        title="Custom Software Development for Growing Businesses"
        description="Custom web applications, business management systems, CRM and ERP-style software, APIs, integrations and workflow automation for Indian SMEs."
        pathname={PATH}
        breadcrumbs={crumbs}
        schema={[faqSchema]}
        keywords={['custom software development India', 'business management system', 'workflow automation', 'API development', 'custom CRM development']}
      />

      {/* Hero */}
      <section className="border-b border-line" aria-labelledby="cs-title">
        <div className="container-site pb-16 pt-8 sm:pt-10 lg:pb-24">
          <Breadcrumbs items={crumbs} />
          <div className="mt-10 grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div className="max-w-2xl">
              <p className="eyebrow">Custom software development</p>
              <h1 id="cs-title" className="h-display mt-6">
                Software built around the way your business already works.
              </h1>
              <p className="lead mt-6">
                When a ready-made tool would force your team to change how it works, we build the
                application instead — from a single internal tool to a complete business
                management system. You work directly with the developers from first conversation
                to support after launch.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link to={ENQUIRY} className="btn btn-primary btn-lg">
                  Start a project enquiry <ArrowRight aria-hidden="true" />
                </Link>
                <a href="#process" className="btn btn-secondary btn-lg">See how we work</a>
              </div>
            </div>
            <BriefCard />
          </div>
        </div>
      </section>

      {/* Signals */}
      <section className="section bg-white" aria-labelledby="signals-title">
        <div className="container-site grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <p className="eyebrow">Is this for you?</p>
            <h2 id="signals-title" className="h-section mt-5">Signs your business has outgrown its current tools.</h2>
            <p className="lead mt-5">
              If several of these sound familiar, custom software — or one of our products — will
              likely save your team real effort.
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {signals.map((s, i) => (
              <Reveal as="li" key={s} delay={(i % 2) * 60} className="flex gap-3 rounded-xl border border-line bg-paper p-5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-marigold-600" strokeWidth={3} aria-hidden="true" />
                <span className="text-[0.9375rem] text-ink-800">{s}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Capabilities */}
      <section id="capabilities" className="section border-y border-line" aria-labelledby="cap-title">
        <div className="container-site">
          <div className="max-w-3xl">
            <p className="eyebrow">What we build</p>
            <h2 id="cap-title" className="h-section mt-5">Ten kinds of work we take on.</h2>
            <p className="lead mt-5">
              Most projects combine several of these. The examples show the kind of thing each one
              covers — tell us what your version looks like.
            </p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {capabilities.map((c, i) => {
              const Icon = c.icon;
              return (
                <Reveal as="article" key={c.title} delay={(i % 2) * 60} className="card flex gap-5 p-6 sm:p-7">
                  <span className="icon-tile shrink-0"><Icon aria-hidden="true" /></span>
                  <div>
                    <h3 className="h-card text-[1.125rem]">{c.title}</h3>
                    <p className="mt-2 text-[0.9375rem] text-ink-600">{c.body}</p>
                    <p className="mt-4 font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-ink-500">For example</p>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {c.examples.map((e) => <li key={e} className="chip">{e}</li>)}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="section bg-white" aria-labelledby="process-title">
        <div className="container-site">
          <div className="max-w-3xl">
            <p className="eyebrow">How we work</p>
            <h2 id="process-title" className="h-section mt-5">Six steps, from first conversation to live software.</h2>
            <p className="lead mt-5">
              Every step ends with something concrete, so you always know where the project stands
              and what we need from you next.
            </p>
          </div>
          <ol className="mt-14 space-y-0 border-t border-line">
            {processSteps.map((s, i) => (
              <Reveal
                as="li"
                key={s.title}
                className="grid gap-3 border-b border-line py-7 md:grid-cols-[4rem_1fr_minmax(0,18rem)] md:gap-8"
              >
                <span className="font-display text-3xl font-semibold text-marigold-600">{i + 1}</span>
                <div>
                  <h3 className="text-lg font-semibold tracking-[-0.01em] text-ink-950">{s.title}</h3>
                  <p className="mt-2 text-[0.9375rem] text-ink-600">{s.body}</p>
                </div>
                <p className="self-start rounded-lg bg-paper px-4 py-3 text-sm text-ink-700">
                  <span className="block font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-ink-500">You get</span>
                  {s.output}
                </p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Commitments */}
      <section className="section border-y border-line" aria-labelledby="commit-title">
        <div className="container-site grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div>
            <p className="eyebrow">What you can expect</p>
            <h2 id="commit-title" className="h-section mt-5">Clear commitments, not big promises.</h2>
            <div className="mt-10 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2">
              {commitments.map((c) => (
                <div key={c.title} className="bg-white p-6">
                  <h3 className="font-semibold text-ink-950">{c.title}</h3>
                  <p className="mt-2 text-[0.9375rem] text-ink-600">{c.body}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="self-end rounded-[var(--radius-card)] bg-ink-950 p-7 text-white sm:p-8">
            <h3 className="font-display text-xl font-semibold tracking-[-0.015em]">What we won’t do</h3>
            <ul className="mt-5 space-y-4">
              {wontDo.map((w) => (
                <li key={w} className="flex gap-3 text-[0.9375rem] text-white/85">
                  <X className="mt-1 h-4 w-4 shrink-0 text-marigold-300" aria-hidden="true" />
                  {w}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Technology */}
      <section className="section-tight bg-white" aria-labelledby="tech-title">
        <div className="container-site grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="eyebrow">Technology</p>
            <h2 id="tech-title" className="h-section mt-5 text-[clamp(1.5rem,1.2rem+1.2vw,2.125rem)]">
              Proven, widely used tools.
            </h2>
            <p className="mt-4 text-[0.9375rem] text-ink-600">
              We choose established technologies with large communities, so your application is
              easier to maintain and hire for in the future.
            </p>
          </div>
          <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {Object.entries(techGroups).map(([category, names]) => (
              <div key={category} className="border-t border-line pt-4">
                <dt className="font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-ink-500">{category}</dt>
                <dd className="mt-1.5 font-medium text-ink-900">{names.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* FAQ */}
      <section className="section border-t border-line" aria-labelledby="faq-title">
        <div className="container-site grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="eyebrow">Questions</p>
            <h2 id="faq-title" className="h-section mt-5">Common questions about custom projects.</h2>
          </div>
          <div className="divide-y divide-line border-y border-line">
            {faqs.map((f) => (
              <details key={f.q} className="group py-1">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-left font-semibold text-ink-950 [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Plus className="h-5 w-5 shrink-0 text-ink-500 transition-transform group-open:rotate-45" aria-hidden="true" />
                </summary>
                <p className="pb-5 pr-10 text-[0.9375rem] text-ink-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry CTA */}
      <section className="section bg-ink-950 text-white" aria-labelledby="cs-cta-title">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <p className="eyebrow text-marigold-300 before:bg-marigold-300">Start a project</p>
            <h2 id="cs-cta-title" className="h-section mt-5 text-white">
              Tell us what you want to build — or what you want to stop doing by hand.
            </h2>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link to={ENQUIRY} className="btn btn-light btn-lg">
                Start a project enquiry <ArrowRight aria-hidden="true" />
              </Link>
            </div>
            <ul className="mt-8 space-y-3 text-[0.9375rem]">
              <li>
                <a href={`mailto:${companyInfo.email}?subject=${encodeURIComponent('Custom software project')}`} className="inline-flex items-center gap-3 text-white/90 hover:text-white">
                  <Mail className="h-4 w-4" aria-hidden="true" /> {companyInfo.email}
                </a>
              </li>
              <li>
                <a href={`tel:${companyInfo.phoneIntl}`} className="inline-flex items-center gap-3 text-white/90 hover:text-white">
                  <Phone className="h-4 w-4" aria-hidden="true" /> {companyInfo.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-white/50">What happens next</p>
            <ol className="mt-5 space-y-4">
              {afterEnquiry.map((s, i) => (
                <li key={s.title} className="flex gap-5 rounded-[var(--radius-card)] border border-white/10 bg-white/[0.03] p-5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 font-mono text-sm text-marigold-300">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold text-white">{s.title}</h3>
                    <p className="mt-1 text-[0.9375rem] text-ink-400">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  );
};

export default CustomSoftware;
