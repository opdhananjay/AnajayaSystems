/**
 * ============================================================================
 * FOOTER.JSX — Site footer
 * ============================================================================
 * Columns: brand statement · products (with live status) · company · contact.
 * No prices, no awards, no client logos.
 * ============================================================================
 */

import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import Logo from '../brand/Logo';
import { companyInfo, socialLinks } from '../../data/siteData';
import { products, PRODUCT_STATUS } from '../../data/products';

const companyLinks = [
  { name: 'All products', to: '/products' },
  { name: 'Custom software development', to: '/custom-software-development' },
  { name: 'Industries', to: '/industries' },
  { name: 'About us', to: '/about' },
  { name: 'Contact', to: '/contact' },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-ink-950 text-ink-400">
      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-20">
        <div className="lg:col-span-4">
          <Link to="/" aria-label="Anjaya Systems — home" className="inline-block rounded-md">
            <Logo tone="light" />
          </Link>
          <p className="mt-5 max-w-xs text-[0.9375rem] leading-relaxed">
            Business software and custom applications for growing Indian businesses.
            Built and supported by the founders.
          </p>
          {socialLinks.length > 0 && (
            <ul className="mt-6 flex gap-4 text-sm">
              {socialLinks.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/80 underline-offset-4 hover:text-white hover:underline"
                  >
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="lg:col-span-3">
          <h2 className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-white/50">
            Products
          </h2>
          <ul className="mt-5 space-y-3">
            {products.map((p) => (
              <li key={p.slug} className="flex items-baseline justify-between gap-3">
                <Link to={`/products/${p.slug}`} className="text-white/85 hover:text-white">
                  {p.name}
                </Link>
                <span className="font-mono text-[0.6875rem] uppercase tracking-wide text-white/55">
                  {PRODUCT_STATUS[p.status].label}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h2 className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-white/50">
            Company
          </h2>
          <ul className="mt-5 space-y-3">
            {companyLinks.map((l) => (
              <li key={l.name}>
                <Link to={l.to} className="text-white/85 hover:text-white">
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-white/50">
            Talk to us
          </h2>
          <ul className="mt-5 space-y-3.5">
            <li>
              <a href={`mailto:${companyInfo.email}`} className="flex items-start gap-3 text-white/85 hover:text-white">
                <Mail className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                {companyInfo.email}
              </a>
            </li>
            <li>
              <a href={`tel:${companyInfo.phoneIntl}`} className="flex items-start gap-3 text-white/85 hover:text-white">
                <Phone className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                {companyInfo.phoneDisplay}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              {companyInfo.location}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-2 py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {companyInfo.name}. All rights reserved.</p>
          <p className="text-white/55">Each Anjaya product is a separate application with its own account and plans.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
