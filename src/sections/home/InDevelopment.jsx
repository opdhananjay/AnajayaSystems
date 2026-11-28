/**
 * Preserved section: the existing "Ongoing Projects" showcase (Task Tracker),
 * restyled for the new design. Same data (siteData.ongoingProjects), same
 * #projects anchor, same live demo link and "Learn more" action.
 * The original component is still in OngoingProjects.jsx.
 */
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { ongoingProjects } from '../../data/siteData';
import Reveal from '../../components/ui/Reveal';

const InDevelopment = () => {
  if (!ongoingProjects?.length) return null;

  return (
    <section id="projects" className="section bg-ink-950 text-white" aria-labelledby="projects-title">
      <div className="container-site">
        <div className="max-w-3xl">
          <p className="eyebrow text-marigold-300 before:bg-marigold-300">Active development</p>
          <h2 id="projects-title" className="h-section mt-5 text-white">
            Already running. Try it yourself.
          </h2>
          <p className="lead mt-5 text-ink-400">
            Alongside the product portfolio, these applications are live while we keep developing
            them. Open the live version to see how we build software.
          </p>
        </div>

        <div className="mt-12 space-y-6">
          {ongoingProjects.map((project) => (
            <Reveal
              as="article"
              key={project.id}
              className="grid gap-10 rounded-[var(--radius-card)] border border-white/10 bg-white/[0.03] p-7 sm:p-9 lg:grid-cols-[1fr_1.1fr]"
            >
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-display text-[1.75rem] font-semibold tracking-[-0.025em] text-white">
                    {project.name}
                  </h3>
                  <span className="status border-marigold-300/30 bg-marigold-300/10 text-marigold-300">
                    {project.status}
                  </span>
                </div>
                <p className="mt-4 text-[0.9375rem] text-ink-400">{project.shortDescription}</p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-light"
                  >
                    View live demo <ArrowUpRight aria-hidden="true" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  <Link to="/contact" className="btn btn-outline-light">
                    Learn more
                  </Link>
                </div>
              </div>

              <div className="grid gap-8 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-white/50">Key features</p>
                  <ul className="mt-4 space-y-2.5">
                    {project.keyFeatures.map((f) => (
                      <li key={f.title} className="text-[0.9375rem] text-white/85">
                        {f.title}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-white/50">Why teams use it</p>
                  <ul className="mt-4 space-y-2.5">
                    {project.businessBenefits.slice(0, 6).map((b) => (
                      <li key={b} className="flex gap-2.5 text-[0.9375rem] text-white/85">
                        <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-marigold-300" aria-hidden="true" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InDevelopment;
