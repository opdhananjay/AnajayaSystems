import { Link } from 'react-router-dom';
import { ArrowRight, Boxes, Code2, MessageSquare, Mail, Phone, MessageCircle } from 'lucide-react';
import { companyInfo } from '../../data/siteData';

const paths = [
  {
    icon: Boxes,
    title: 'Product enquiry',
    body: 'Ask about a product, request a demo or register interest in one that is coming soon.',
    to: '/contact?type=product',
  },
  {
    icon: Code2,
    title: 'Custom software project',
    body: 'Tell us what you want to build or which process you want to replace with software.',
    to: '/contact?type=custom',
  },
  {
    icon: MessageSquare,
    title: 'General enquiry',
    body: 'Partnerships, integrations, or anything else you would like to discuss.',
    to: '/contact?type=general',
  },
];

const ContactCTA = () => (
  <section className="section bg-ink-950 text-white" aria-labelledby="cta-title">
    <div className="container-site">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <p className="eyebrow text-marigold-300 before:bg-marigold-300">Get in touch</p>
          <h2 id="cta-title" className="h-section mt-5 text-white">
            Tell us what your business needs to fix.
          </h2>
          <p className="lead mt-5 text-ink-400">
            A short description is enough to start. One of the founders will read it and reply
            personally.
          </p>

          <ul className="mt-9 space-y-3 text-[0.9375rem]">
            <li>
              <a href={`mailto:${companyInfo.email}`} className="inline-flex items-center gap-3 text-white/90 hover:text-white">
                <Mail className="h-4 w-4" aria-hidden="true" /> {companyInfo.email}
              </a>
            </li>
            <li>
              <a href={`tel:${companyInfo.phoneIntl}`} className="inline-flex items-center gap-3 text-white/90 hover:text-white">
                <Phone className="h-4 w-4" aria-hidden="true" /> {companyInfo.phoneDisplay}
              </a>
            </li>
          </ul>

          {companyInfo.whatsapp && (
            <a
              href={`https://wa.me/${companyInfo.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp mt-7"
            >
              <MessageCircle aria-hidden="true" /> Message us on WhatsApp
            </a>
          )}
        </div>

        <ul className="grid gap-4">
          {paths.map((p) => {
            const Icon = p.icon;
            return (
              <li key={p.title}>
                <Link
                  to={p.to}
                  className="group flex items-start gap-5 rounded-[var(--radius-card)] border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-white/25 hover:bg-white/[0.06]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="flex-1">
                    <span className="block font-semibold text-white">{p.title}</span>
                    <span className="mt-1 block text-[0.9375rem] text-ink-400">{p.body}</span>
                  </span>
                  <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-white/40 transition-transform group-hover:translate-x-0.5 group-hover:text-white" aria-hidden="true" />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  </section>
);

export default ContactCTA;
