/**
 * /products — catalogue of all Anjaya products.
 * Content comes from data/products.js. No prices: each product manages its
 * own plans inside its own application.
 */
import { Link } from 'react-router-dom';
import { ArrowRight, Boxes, KeyRound, BadgeCheck } from 'lucide-react';
import Seo from '../seo/Seo';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import StatusBadge from '../components/ui/StatusBadge';
import Reveal from '../components/ui/Reveal';
import ProductLink from '../components/product/ProductLink';
import { products, PRODUCT_STATUS, getProductEnquiryPath } from '../data/products';

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Products', path: '/products' },
];

const principles = [
  {
    icon: Boxes,
    title: 'Independent applications',
    body: 'Each product has its own login, users, data and deployment. Use one without the others.',
  },
  {
    icon: KeyRound,
    title: 'Plans managed inside each product',
    body: 'Subscriptions and pricing are handled by each product’s own account system, not on this site.',
  },
  {
    icon: BadgeCheck,
    title: 'Honest status',
    body: 'Every product shows where it really stands. Planned features are labelled as planned.',
  },
];

const ProductRow = ({ product, index }) => {
  const Icon = product.icon;
  const planned = product.status !== 'available';
  return (
    <Reveal
      as="article"
      id={product.slug}
      delay={index === 0 ? 0 : 60}
      className="card grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.35fr_1fr] lg:gap-12"
    >
      <div className="flex flex-col">
        <div className="flex flex-wrap items-center gap-3">
          <span className="icon-tile"><Icon aria-hidden="true" /></span>
          <StatusBadge status={product.status} />
          {product.isFirst && <span className="font-mono text-xs text-ink-500">Our first product</span>}
        </div>
        <h2 className="mt-6 font-display text-[1.625rem] font-semibold leading-tight tracking-[-0.025em] text-ink-950">
          <Link to={`/products/${product.slug}`} className="hover:text-primary-700">
            {product.name}
          </Link>
        </h2>
        <p className="mt-1.5 text-lg font-medium text-ink-800">{product.tagline}</p>
        <p className="mt-3 text-[0.9375rem] text-ink-600">{product.summary}</p>

        <dl className="mt-6 grid gap-4 text-[0.9375rem] sm:grid-cols-2">
          <div>
            <dt className="text-sm font-semibold text-ink-900">Built for</dt>
            <dd className="mt-1 text-ink-600">{product.audience.join(', ')}</dd>
          </div>
          <div>
            <dt className="text-sm font-semibold text-ink-900">Main use</dt>
            <dd className="mt-1 text-ink-600">{product.useCase}</dd>
          </div>
        </dl>

        <div className="mt-auto flex flex-col gap-3 pt-8 sm:flex-row">
          <ProductLink product={product} className="btn btn-primary" />
          <Link to={getProductEnquiryPath(product)} className="btn btn-secondary">
            {product.status === 'coming-soon' ? 'Register interest' : 'Request a demo'}
          </Link>
        </div>
      </div>

      <div className="rounded-xl border border-line bg-paper p-5 sm:p-6">
        <p className="font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-ink-500">
          {planned ? 'Planned scope' : 'Included'}
        </p>
        <ul className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
          {product.features.map((f) => (
            <li key={f} className="flex items-center gap-2.5 text-[0.9375rem] text-ink-700">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary-500" aria-hidden="true" />
              {f}
            </li>
          ))}
        </ul>
        <p className="mt-5 border-t border-line pt-4 text-sm text-ink-500">
          {PRODUCT_STATUS[product.status].description}
        </p>
      </div>
    </Reveal>
  );
};

const Products = () => (
  <>
    <Seo
      title="Business Software Products for Indian SMEs"
      description="Anjaya products: CRM, GST billing, inventory, support desk and project management. Independent applications for small and medium businesses."
      pathname="/products"
      breadcrumbs={crumbs}
      keywords={['CRM software India', 'GST billing software', 'inventory management software', 'helpdesk software', 'project management software']}
    />

    <section className="border-b border-line" aria-labelledby="products-heading">
      <div className="container-site pb-14 pt-8 sm:pt-10 lg:pb-20">
        <Breadcrumbs items={crumbs} />
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16">
          <div>
            <p className="eyebrow">Products</p>
            <h1 id="products-heading" className="h-display mt-5">
              Business applications, each built to stand on its own.
            </h1>
          </div>
          <p className="lead lg:pb-2">
            Software for the work almost every growing business does: following up on leads,
            raising invoices, managing stock, handling complaints and delivering projects.
            Start with the one you need.
          </p>
        </div>

        <ul className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line md:grid-cols-3">
          {principles.map((p) => {
            const Icon = p.icon;
            return (
              <li key={p.title} className="flex gap-4 bg-white p-6">
                <Icon className="mt-0.5 h-5 w-5 shrink-0 text-primary-600" aria-hidden="true" />
                <div>
                  <h2 className="font-semibold text-ink-950">{p.title}</h2>
                  <p className="mt-1.5 text-[0.9375rem] text-ink-600">{p.body}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>

    <section className="section-tight" aria-label="All products">
      <div className="container-site">
        <nav aria-label="Jump to product" className="mb-8 flex gap-2 overflow-x-auto pb-1">
          {products.map((p) => (
            <a
              key={p.slug}
              href={`#${p.slug}`}
              className="shrink-0 rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-ink-700 hover:border-line-strong hover:text-ink-950"
            >
              {p.shortName}
            </a>
          ))}
        </nav>

        <div className="space-y-6">
          {products.map((p, i) => <ProductRow key={p.slug} product={p} index={i} />)}
        </div>
      </div>
    </section>

    <section className="section-tight pt-0" aria-labelledby="custom-heading">
      <div className="container-site">
        <div className="flex flex-col gap-6 rounded-[var(--radius-card)] bg-ink-950 p-8 text-white sm:p-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h2 id="custom-heading" className="font-display text-2xl font-semibold tracking-[-0.02em] sm:text-[1.75rem]">
              None of these quite fits your process?
            </h2>
            <p className="mt-3 text-ink-400">
              We also build custom software around the way your business works — from a single
              internal tool to a complete business management system.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <Link to="/contact?type=custom" className="btn btn-light">
              Discuss a custom project <ArrowRight aria-hidden="true" />
            </Link>
            <Link to="/custom-software-development" className="btn btn-outline-light">How we work</Link>
          </div>
        </div>
      </div>
    </section>
  </>
);

export default Products;
