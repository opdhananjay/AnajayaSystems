import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { products, PRODUCT_STATUS } from '../../data/products';
import ProductLink from '../../components/product/ProductLink';
import StatusBadge from '../../components/ui/StatusBadge';
import Reveal from '../../components/ui/Reveal';

const FeaturedProduct = ({ product }) => {
  const Icon = product.icon;
  const planned = product.status !== 'available';
  return (
    <Reveal as="article" className="card flex flex-col p-7 sm:p-9">
      <div className="flex flex-wrap items-center gap-3">
        <span className="icon-tile bg-primary-50 text-primary-700"><Icon aria-hidden="true" /></span>
        <StatusBadge status={product.status} />
        {product.isFirst && <span className="font-mono text-xs text-ink-500">Our first product</span>}
      </div>

      <div className="mt-7 grid gap-8 md:grid-cols-[1.4fr_1fr] lg:gap-14">
        <div>
          <h3 className="font-display text-[1.75rem] font-semibold leading-tight tracking-[-0.025em] text-ink-950">
            {product.name}
          </h3>
          <p className="mt-2 text-lg font-medium text-ink-800">{product.tagline}</p>
          <p className="mt-4 text-[0.9375rem] text-ink-600">{product.summary}</p>
          <p className="mt-6 text-sm font-semibold text-ink-900">Built for</p>
          <ul className="mt-2.5 flex flex-wrap gap-2">
            {product.audience.map((a) => <li key={a} className="chip">{a}</li>)}
          </ul>
        </div>

        <div className="rounded-xl border border-line bg-paper p-5">
          <p className="font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-ink-500">
            {planned ? 'Planned scope' : 'Included'}
          </p>
          <ul className="mt-3.5 grid gap-2.5">
            {product.features.map((f) => (
              <li key={f} className="flex items-center gap-2.5 text-[0.9375rem] text-ink-700">
                <span className="h-1.5 w-1.5 rounded-full bg-primary-500" aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-ink-500">
          <span className="font-semibold text-ink-700">Main use:</span> {product.useCase}
        </p>
        <ProductLink product={product} className="btn btn-primary" />
      </div>
    </Reveal>
  );
};

const ProductCard = ({ product, delay }) => {
  const Icon = product.icon;
  return (
    <Reveal as="article" delay={delay} className="card card-interactive flex flex-col p-6 sm:p-7">
      <div className="flex items-center justify-between gap-3">
        <span className="icon-tile"><Icon aria-hidden="true" /></span>
        <StatusBadge status={product.status} />
      </div>
      <h3 className="h-card mt-6">{product.name}</h3>
      <p className="mt-1.5 font-medium text-ink-800">{product.tagline}</p>
      <p className="mt-3 flex-1 text-[0.9375rem] text-ink-600">{product.summary}</p>
      <p className="mt-5 text-sm text-ink-500">
        <span className="font-semibold text-ink-700">For:</span> {product.audience.slice(0, 3).join(', ')}
      </p>
      <div className="mt-6 border-t border-line pt-5">
        <ProductLink product={product} className="link-arrow text-[0.9375rem]" />
      </div>
    </Reveal>
  );
};

const ProductEcosystem = () => {
  const [featured, ...rest] = products;

  return (
    <section id="products" className="section" aria-labelledby="products-title">
      <div className="container-site">
        <div className="max-w-3xl">
          <p className="eyebrow">Product portfolio</p>
          <h2 id="products-title" className="h-section mt-5">
            Business applications that each stand on their own.
          </h2>
          <p className="lead mt-5">
            Every Anjaya product is a separate application with its own login, users, plans and
            data. Start with the one your business needs today — none of them depends on another.
          </p>
        </div>

        <div className="mt-14">
          <FeaturedProduct product={featured} />
        </div>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {rest.map((p, i) => (
            <ProductCard key={p.slug} product={p} delay={(i % 4) * 70} />
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Link to="/products" className="btn btn-secondary">
            Compare all products <ArrowRight aria-hidden="true" />
          </Link>
        </div>

        <dl className="mt-10 grid gap-4 rounded-[var(--radius-card)] border border-dashed border-line-strong p-5 text-sm sm:grid-cols-2 lg:grid-cols-4">
          {Object.entries(PRODUCT_STATUS).map(([key, s]) => (
            <div key={key}>
              <dt><StatusBadge status={key} /></dt>
              <dd className="mt-2 text-ink-600">{s.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default ProductEcosystem;
