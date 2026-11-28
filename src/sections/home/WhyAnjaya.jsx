import { MessagesSquare, RefreshCw, FileText, Smartphone, ShieldCheck } from 'lucide-react';
import Reveal from '../../components/ui/Reveal';

const reasons = [
  {
    icon: MessagesSquare,
    title: 'You talk to the people who write the code',
    body: 'There is no account manager between you and the developers. Questions get technical answers, and requirements are not lost in a hand-off.',
  },
  {
    icon: RefreshCw,
    title: 'We are used to maintaining software, not just delivering it',
    body: 'We run our own products, so fixing, improving and supporting software after launch is part of how we already work.',
  },
  {
    icon: FileText,
    title: 'Scope agreed in writing before work starts',
    body: 'You know what will be built first, what is left for later and how it will be tested — before development begins.',
  },
  {
    icon: Smartphone,
    title: 'Made for how Indian businesses work',
    body: 'GST details on invoices, quick updates over WhatsApp and staff who work mostly on their phones are part of the brief from day one.',
  },
  {
    icon: ShieldCheck,
    title: 'Clear about what is ready and what is planned',
    body: 'Every product shows its real status. If something is on the roadmap, we say so instead of selling it as finished.',
  },
];

const WhyAnjaya = () => (
  <section className="section border-y border-line bg-white" aria-labelledby="why-title">
    <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <p className="eyebrow">Why work with us</p>
        <h2 id="why-title" className="h-section mt-5">
          A small team that stays close to your software.
        </h2>
        <p className="lead mt-5">
          We are an early-stage company and we say so openly. What we offer instead of a large
          headcount is direct access, careful work and long-term responsibility for what we build.
        </p>
      </div>

      <ul className="divide-y divide-line border-y border-line">
        {reasons.map((r, i) => {
          const Icon = r.icon;
          return (
            <Reveal as="li" key={r.title} delay={i * 50} className="grid gap-4 py-7 sm:grid-cols-[auto_1fr] sm:gap-6">
              <span className="icon-tile"><Icon aria-hidden="true" /></span>
              <div>
                <h3 className="text-lg font-semibold tracking-[-0.01em] text-ink-950">{r.title}</h3>
                <p className="mt-2 text-[0.9375rem] text-ink-600">{r.body}</p>
              </div>
            </Reveal>
          );
        })}
      </ul>
    </div>
  </section>
);

export default WhyAnjaya;
