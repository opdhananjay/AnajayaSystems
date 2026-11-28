/**
 * Industries and typical problems. These describe common situations, not
 * completed client projects — keep it that way until case studies exist.
 */
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Reveal from '../../components/ui/Reveal';
import { industries } from '../../data/industries';

const UseCases = () => (
  <section id="industries" className="section border-y border-line bg-paper-2/60" aria-labelledby="industries-title">
    <div className="container-site">
      <div className="max-w-3xl">
        <p className="eyebrow">Industries and use cases</p>
        <h2 id="industries-title" className="h-section mt-5">
          Built for the everyday problems of growing businesses.
        </h2>
        <p className="lead mt-5">
          These are common situations in the sectors we focus on. If one of them sounds like your
          business, there is likely a product or a custom solution that can help.
        </p>
      </div>

      <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {industries.map((ind, i) => {
          const Icon = ind.icon;
          return (
            <Reveal as="article" key={ind.slug} delay={(i % 3) * 70} className="card flex flex-col p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <Icon className="h-5 w-5 text-ink-700" aria-hidden="true" />
                <h3 className="font-semibold text-ink-950">{ind.name}</h3>
              </div>
              <p className="mt-5 text-[0.9375rem] text-ink-700">
                <span className="font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-ink-500">Today · </span>
                {ind.problem}
              </p>
              <p className="mt-3 flex-1 text-[0.9375rem] text-ink-700">
                <span className="font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-primary-600">With software · </span>
                {ind.fix}
              </p>
              <p className="mt-6 border-t border-line pt-4 text-sm text-ink-500">
                Fits: <span className="font-medium text-ink-800">{ind.fitLabel}</span>
              </p>
            </Reveal>
          );
        })}
      </div>

      <div className="mt-10">
        <Link to="/industries" className="link-arrow">
          Read more about each industry <ArrowRight aria-hidden="true" />
        </Link>
      </div>
    </div>
  </section>
);

export default UseCases;
