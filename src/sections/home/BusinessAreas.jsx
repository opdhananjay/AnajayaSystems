import { Link } from 'react-router-dom';
import { ArrowRight, Blocks, Code2, Workflow } from 'lucide-react';
import Reveal from '../../components/ui/Reveal';

const areas = [
  {
    icon: Blocks,
    label: '01',
    title: 'SaaS products',
    body: 'Ready-to-use applications for everyday business work — sales, invoicing, stock, support and projects. Each product runs on its own, so you only use what you need.',
    link: { to: '/products', text: 'View the products' },
  },
  {
    icon: Code2,
    label: '02',
    title: 'Custom software development',
    body: 'Web applications built around your exact process, for when a standard tool would force your team to change how it works.',
    link: { to: '/custom-software-development', text: 'How custom projects work' },
  },
  {
    icon: Workflow,
    label: '03',
    title: 'Technology solutions',
    body: 'APIs, third-party integrations, workflow automation, dashboards and internal systems that connect the software you already use.',
    link: { to: '/custom-software-development#capabilities', text: 'See what we build' },
  },
];

const BusinessAreas = () => (
  <section className="section border-y border-line bg-white" aria-labelledby="areas-title">
    <div className="container-site">
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:gap-16">
        <div>
          <p className="eyebrow">What we do</p>
          <h2 id="areas-title" className="h-section mt-5">
            One company, three ways to help your business run better.
          </h2>
        </div>
        <p className="lead lg:pb-1">
          Some businesses need a ready product. Others need software made for them. Most need
          their tools to work together. We do all three, and the same people answer your
          questions in each case.
        </p>
      </div>

      <div className="mt-14 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line md:grid-cols-3">
        {areas.map((a, i) => {
          const Icon = a.icon;
          return (
            <Reveal key={a.title} delay={i * 80} className="flex flex-col bg-white p-7 sm:p-8">
              <div className="flex items-center justify-between">
                <span className="icon-tile"><Icon aria-hidden="true" /></span>
                <span className="font-mono text-xs text-ink-500" aria-hidden="true">{a.label}</span>
              </div>
              <h3 className="h-card mt-6">{a.title}</h3>
              <p className="mt-3 flex-1 text-[0.9375rem] text-ink-600">{a.body}</p>
              <Link to={a.link.to} className="link-arrow mt-6 text-[0.9375rem]">
                {a.link.text} <ArrowRight aria-hidden="true" />
              </Link>
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);

export default BusinessAreas;
