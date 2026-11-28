import Reveal from '../../components/ui/Reveal';

const steps = [
  {
    title: 'Understand the requirement',
    body: 'How your business works, who will use the software and what result you need from it.',
  },
  {
    title: 'Discuss the current problem',
    body: 'How the work is done today — spreadsheets, registers, existing tools — and where it breaks down.',
  },
  {
    title: 'Define scope and approach',
    body: 'What gets built first, what can wait, and the technical approach that suits your budget and timeline.',
  },
  {
    title: 'Share the proposed solution',
    body: 'A written proposal with scope, milestones and responsibilities — before any development starts.',
  },
  {
    title: 'Develop and test',
    body: 'We build in stages and show you working software along the way, so corrections happen early.',
  },
  {
    title: 'Deploy and support',
    body: 'We set the application up, help your team start using it and stay available for fixes and improvements.',
  },
];

const Approach = () => (
  <section className="section" aria-labelledby="approach-title">
    <div className="container-site">
      <div className="max-w-3xl">
        <p className="eyebrow">Our approach</p>
        <h2 id="approach-title" className="h-section mt-5">
          We start with the problem, not the technology.
        </h2>
        <p className="lead mt-5">
          Every custom project follows the same six steps. You always know what stage the work is
          in and what we need from you next.
        </p>
      </div>

      <ol className="mt-14 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
        {steps.map((s, i) => (
          <Reveal as="li" key={s.title} delay={(i % 3) * 70} className="relative border-t-2 border-ink-900 pb-10 pt-6">
            <span className="font-mono text-sm font-medium text-marigold-700">
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3 className="mt-3 text-lg font-semibold tracking-[-0.01em] text-ink-950">{s.title}</h3>
            <p className="mt-2 text-[0.9375rem] text-ink-600">{s.body}</p>
          </Reveal>
        ))}
      </ol>
    </div>
  </section>
);

export default Approach;
