/**
 * ============================================================================
 * ABOUT.JSX — company story (rebuilt in Phase 6)
 * ============================================================================
 * Deliberately contains NO invented facts: no founder names, qualifications,
 * team size, founding year, customer numbers or achievements.
 * Founder cards render only when siteData.FOUNDERS_CONFIRMED is true.
 * The original page is in the dated backup folder.
 * ============================================================================
 */
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Layers, Wrench, HeartHandshake } from 'lucide-react';
import Seo from '../seo/Seo';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import StatusBadge from '../components/ui/StatusBadge';
import Reveal from '../components/ui/Reveal';
import { products } from '../data/products';
import { founders, FOUNDERS_CONFIRMED } from '../data/siteData';

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'About us', path: '/about' },
];

const pillars = [
  {
    icon: Compass,
    label: 'Vision',
    title: 'Useful software for every growing Indian business',
    body: 'Small and medium businesses deserve software that is focused, affordable to adopt and made for how they actually work — not a cut-down version of a tool designed for someone else.',
  },
  {
    icon: Layers,
    label: 'Product ambition',
    title: 'A family of independent products',
    body: 'We are building a portfolio of business applications — CRM, billing, inventory, support and projects. Each one stands on its own, so a business can start with exactly what it needs.',
  },
  {
    icon: Wrench,
    label: 'Engineering mindset',
    title: 'Simple, maintainable, built to last',
    body: 'We choose proven technology, design the data carefully before writing screens, release in small steps, and write code that another developer could pick up and understand.',
  },
  {
    icon: HeartHandshake,
    label: 'Commitment',
    title: 'Responsible for what we build',
    body: 'We tell customers clearly what is ready and what is planned, agree scope in writing, and stay available after launch. The people who build the software are the people you talk to.',
  },
];

const practices = [
  { title: 'Understand before building', body: 'We spend time on how the business works before deciding what the software should do.' },
  { title: 'Small releases', body: 'Working software early and often, so feedback arrives while it is still cheap to act on.' },
  { title: 'Proven technology', body: 'Widely used, well-supported tools rather than whatever is newest.' },
  { title: 'Honest status', body: 'Products and features are labelled as available, in development or planned — never blurred.' },
];

const About = () => (
  <>
    <Seo
      title="About Us — A Founder-led Software Company"
      description="Anjaya Systems is a founder-led software company run by two developers, building business software and custom applications for Indian SMEs."
      pathname="/about"
      breadcrumbs={crumbs}
    />

    {/* Hero */}
    <section className="border-b border-line" aria-labelledby="about-title">
      <div className="container-site pb-14 pt-8 sm:pt-10 lg:pb-20">
        <Breadcrumbs items={crumbs} />
        <div className="mt-10 max-w-4xl">
          <p className="eyebrow">About Anjaya Systems</p>
          <h1 id="about-title" className="h-display mt-5">
            Developers who build software for businesses that run on real work.
          </h1>
        </div>
      </div>
    </section>

    {/* Story */}
    <section className="section bg-white" aria-labelledby="story-title">
      <div className="container-site grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <p className="eyebrow">Why we started</p>
          <h2 id="story-title" className="h-section mt-5">Practical problems deserve practical software.</h2>
        </div>
        <div className="space-y-5 text-[1.0625rem] text-ink-700">
          <p>
            A great deal of business in India still runs on registers, spreadsheets and WhatsApp
            groups. That works — until the business grows, people change roles, and nobody can find
            the follow-up, the invoice or the stock figure they need.
          </p>
          <p>
            Large software suites can solve these problems, but they are often too heavy, too
            generic or too expensive for a growing business to adopt. We started Anjaya Systems to
            build software that sits in between: focused on one job, quick to start using, and
            shaped by how Indian businesses actually operate.
          </p>
          <p>
            We are an early-stage company and we say so openly. What we offer instead of a large
            team is direct access to the people writing the code, and long-term responsibility for
            what we deliver.
          </p>
        </div>
      </div>
    </section>

    {/* Pillars */}
    <section className="section border-y border-line" aria-labelledby="pillars-title">
      <div className="container-site">
        <p className="eyebrow">What drives us</p>
        <h2 id="pillars-title" className="h-section mt-5 max-w-3xl">Vision, ambition, craft and commitment.</h2>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {pillars.map((p, i) => {
            const Icon = p.icon;
            return (
              <Reveal as="article" key={p.label} delay={(i % 2) * 70} className="card p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="icon-tile"><Icon aria-hidden="true" /></span>
                  <span className="font-mono text-xs uppercase tracking-[0.08em] text-marigold-700">{p.label}</span>
                </div>
                <h3 className="h-card mt-5">{p.title}</h3>
                <p className="mt-3 text-[0.9375rem] text-ink-600">{p.body}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>

    {/* Product portfolio */}
    <section className="section bg-white" aria-labelledby="portfolio-title">
      <div className="container-site grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <p className="eyebrow">Our products</p>
          <h2 id="portfolio-title" className="h-section mt-5">Where the product portfolio stands today.</h2>
          <p className="lead mt-5">
            We publish the real status of every product. As each one is released, it moves to its
            own application with its own accounts and plans.
          </p>
          <Link to="/products" className="link-arrow mt-7">
            Explore the products <ArrowRight aria-hidden="true" />
          </Link>
        </div>
        <ul className="divide-y divide-line border-y border-line">
          {products.map((p) => {
            const Icon = p.icon;
            return (
              <li key={p.slug}>
                <Link to={`/products/${p.slug}`} className="group flex items-center gap-4 py-4">
                  <Icon className="h-5 w-5 shrink-0 text-ink-600" aria-hidden="true" />
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-ink-950 group-hover:text-primary-700">{p.name}</span>
                    <span className="block truncate text-sm text-ink-500">{p.tagline}</span>
                  </span>
                  <StatusBadge status={p.status} />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>

    {/* How we work */}
    <section className="section border-y border-line" aria-labelledby="practices-title">
      <div className="container-site">
        <p className="eyebrow">How we work</p>
        <h2 id="practices-title" className="h-section mt-5 max-w-3xl">The habits behind the software.</h2>
        <div className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {practices.map((p) => (
            <div key={p.title} className="bg-white p-6 sm:p-7">
              <h3 className="font-semibold text-ink-950">{p.title}</h3>
              <p className="mt-2 text-[0.9375rem] text-ink-600">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Founders — only when real details are confirmed */}
    <section className="section bg-white" aria-labelledby="founders-title">
      <div className="container-site">
        <p className="eyebrow">The founders</p>
        <h2 id="founders-title" className="h-section mt-5 max-w-3xl">Two developers, one company.</h2>
        {FOUNDERS_CONFIRMED ? (
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {founders.map((f) => (
              <article key={f.name} className="card p-7">
                <h3 className="h-card">{f.name}</h3>
                <p className="mt-1 text-sm font-medium text-primary-700">{f.role}</p>
                <p className="mt-4 text-[0.9375rem] text-ink-600">{f.bio}</p>
              </article>
            ))}
          </div>
        ) : (
          <p className="lead mt-5 max-w-3xl">
            Anjaya Systems is run by its two co-founders, both software developers, who work
            directly with every customer — from the first conversation to support after launch.
          </p>
        )}
      </div>
    </section>

    {/* CTA */}
    <section className="section bg-ink-950 text-white" aria-labelledby="about-cta">
      <div className="container-site flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <h2 id="about-cta" className="h-section text-white">Want to work with us?</h2>
          <p className="lead mt-4 text-ink-400">
            Whether you need one of our products or software built for your business, the first
            step is a conversation.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link to="/contact" className="btn btn-light btn-lg">
            Get in touch <ArrowRight aria-hidden="true" />
          </Link>
          <Link to="/products" className="btn btn-outline-light btn-lg">See our products</Link>
        </div>
      </div>
    </section>
  </>
);

export default About;
