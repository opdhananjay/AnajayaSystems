/**
 * /products/:slug — one template for every product page.
 * Data: data/products.js (summary, status) + data/productDetails.js (copy).
 *
 * CTA rules
 * - Available + appUrl confirmed  → "Open <product>" (external app)
 * - In Development / Early Access → "Request a demo"  (enquiry form)
 * - Coming Soon                   → "Register interest" (enquiry form)
 * Features are labelled "Planned scope" until the product is Available.
 */
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Mail } from 'lucide-react';
import Seo from '../seo/Seo';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import StatusBadge from '../components/ui/StatusBadge';
import Reveal from '../components/ui/Reveal';
import ProductMockup from '../components/mockups/ProductMockups';
import {
  products,
  PRODUCT_STATUS,
  getProductBySlug,
  getProductEnquiryPath,
} from '../data/products';
import { productDetails } from '../data/productDetails';
import { companyInfo } from '../data/siteData';
import NotFound from './NotFound';

const PrimaryCta = ({ product, className = 'btn btn-primary btn-lg' }) => {
  if (product.status === 'available' && product.appUrl) {
    return (
      <a href={product.appUrl} target="_blank" rel="noopener noreferrer" className={className}>
        Open {product.name} <ArrowUpRight aria-hidden="true" />
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  const label = product.status === 'coming-soon' ? 'Register interest' : 'Request a demo';
  return (
    <Link to={getProductEnquiryPath(product)} className={className}>
      {label} <ArrowRight aria-hidden="true" />
    </Link>
  );
};

const ProductDetail = () => {
  const { slug } = useParams();
  const product = getProductBySlug(slug);
  const details = product && productDetails[product.slug];

  if (!product || !details) return <NotFound />;

  const Icon = product.icon;
  const isAvailable = product.status === 'available';
  const status = PRODUCT_STATUS[product.status];
  const others = products.filter((p) => p.slug !== product.slug);
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: product.name, path: `/products/${product.slug}` },
  ];

  return (
    <>
      <Seo
        title={details.seo.title}
        description={details.seo.description}
        pathname={`/products/${product.slug}`}
        breadcrumbs={crumbs}
      />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line" aria-labelledby="product-title">
        <div className="container-site pb-16 pt-8 sm:pt-10 lg:pb-24">
          <Breadcrumbs items={crumbs} />
          <div className="mt-10 grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
            <div className="max-w-xl">
              <div className="flex flex-wrap items-center gap-3">
                <span className="icon-tile bg-white"><Icon aria-hidden="true" /></span>
                <StatusBadge status={product.status} />
              </div>
              <h1 id="product-title" className="h-display mt-6">{product.name}</h1>
              <p className="mt-4 font-display text-[1.375rem] font-medium leading-snug tracking-[-0.015em] text-ink-800 sm:text-2xl">
                {product.tagline}
              </p>
              <p className="lead mt-5">{product.summary}</p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <PrimaryCta product={product} />
                <a href="#features" className="btn btn-secondary btn-lg">See features</a>
              </div>

              <p className="mt-6 border-l-2 border-marigold-500 pl-4 text-sm text-ink-600">
                <span className="font-semibold text-ink-900">{status.label}:</span> {status.description}
              </p>
            </div>

            <div className="relative xl:-mr-10">
              <div className="bg-graph absolute -inset-x-6 -inset-y-8 -z-10 rounded-3xl opacity-70 [mask-image:radial-gradient(closest-side,black,transparent)]" aria-hidden="true" />
              <ProductMockup slug={product.slug} />
            </div>
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="section bg-white" aria-labelledby="problem-title">
        <div className="container-site grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <p className="eyebrow">The problem</p>
            <h2 id="problem-title" className="h-section mt-5">{details.problem.title}</h2>
          </div>
          <ol className="divide-y divide-line border-y border-line">
            {details.problem.points.map((point, i) => (
              <li key={point} className="flex gap-5 py-5">
                <span className="font-mono text-sm font-medium text-marigold-700">{String(i + 1).padStart(2, '0')}</span>
                <p className="text-[1.0625rem] text-ink-700">{point}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Who it's for */}
      <section className="section border-y border-line" aria-labelledby="who-title">
        <div className="container-site">
          <p className="eyebrow">Who it’s for</p>
          <h2 id="who-title" className="h-section mt-5 max-w-3xl">
            {details.whoTitle}
          </h2>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {details.whoFor.map((w, i) => (
              <Reveal as="article" key={w.title} delay={i * 70} className="card p-6 sm:p-7">
                <h3 className="h-card">{w.title}</h3>
                <p className="mt-3 text-[0.9375rem] text-ink-600">{w.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="section bg-white" aria-labelledby="features-title">
        <div className="container-site">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="eyebrow">Key features</p>
              <h2 id="features-title" className="h-section mt-5">
                {isAvailable ? `What ${product.name} does` : `What ${product.name} is being built to do`}
              </h2>
            </div>
            {!isAvailable && (
              <p className="max-w-sm rounded-lg border border-dashed border-line-strong px-4 py-3 text-sm text-ink-600">
                <span className="font-semibold text-ink-900">Planned scope.</span> These features are
                planned and may change before release.
              </p>
            )}
          </div>

          <ul className="mt-12 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
            {details.featureDetails.map((f, i) => (
              <Reveal as="li" key={f.title} delay={(i % 3) * 60} className="border-t border-line py-6">
                <h3 className="flex items-center gap-2.5 font-semibold text-ink-950">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary-500" aria-hidden="true" />
                  {f.title}
                </h3>
                <p className="mt-2 text-[0.9375rem] text-ink-600">{f.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Benefits */}
      <section className="section border-t border-line" aria-labelledby="benefits-title">
        <div className="container-site">
          <p className="eyebrow">Business benefits</p>
          <h2 id="benefits-title" className="h-section mt-5 max-w-3xl">
            {isAvailable ? 'What changes for your business' : 'What it is designed to change'}
          </h2>
          <div className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {details.benefits.map((b) => (
              <div key={b.title} className="bg-white p-6 sm:p-7">
                <h3 className="font-semibold text-ink-950">{b.title}</h3>
                <p className="mt-2 text-[0.9375rem] text-ink-600">{b.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Status + CTA */}
      <section className="section bg-ink-950 text-white" aria-labelledby="status-title">
        <div className="container-site grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16">
          <div>
            <p className="eyebrow text-marigold-300 before:bg-marigold-300">Product status</p>
            <h2 id="status-title" className="h-section mt-5 text-white">
              {isAvailable
                ? `${product.name} is ready to use.`
                : product.status === 'coming-soon'
                  ? `${product.name} is on our roadmap.`
                  : `${product.name} is being built now.`}
            </h2>
            <p className="lead mt-5 text-ink-400">
              {isAvailable
                ? 'Sign in or create an account from the product site. Plans and billing are managed inside the application.'
                : product.status === 'coming-soon'
                  ? 'Register your interest and tell us how your business works today. It helps us decide what to build first, and we will contact you when it is ready.'
                  : 'If you would like to see it early or influence what is built next, ask for a demo and tell us about your business.'}
            </p>
          </div>
          <div className="rounded-[var(--radius-card)] border border-white/10 bg-white/[0.03] p-7">
            <StatusBadge status={product.status} />
            <p className="mt-4 text-[0.9375rem] text-white/80">{status.description}</p>
            <div className="mt-7 flex flex-col gap-3">
              <PrimaryCta product={product} className="btn btn-light btn-lg" />
              <a href={`mailto:${companyInfo.email}?subject=${encodeURIComponent(product.name)}`} className="btn btn-outline-light">
                <Mail aria-hidden="true" /> Email us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Other products */}
      <section className="section-tight" aria-labelledby="others-title">
        <div className="container-site">
          <div className="flex items-end justify-between gap-6">
            <h2 id="others-title" className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink-950">
              Other Anjaya products
            </h2>
            <Link to="/products" className="link-arrow hidden shrink-0 sm:inline-flex">
              All products <ArrowRight aria-hidden="true" />
            </Link>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((p) => {
              const OtherIcon = p.icon;
              return (
                <li key={p.slug}>
                  <Link to={`/products/${p.slug}`} className="card card-interactive flex h-full flex-col p-5">
                    <div className="flex items-center justify-between gap-2">
                      <OtherIcon className="h-5 w-5 text-ink-700" aria-hidden="true" />
                      <StatusBadge status={p.status} />
                    </div>
                    <span className="mt-4 font-semibold text-ink-950">{p.name}</span>
                    <span className="mt-1 text-sm text-ink-600">{p.tagline}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
};

export default ProductDetail;
