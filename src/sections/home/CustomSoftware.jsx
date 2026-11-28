import { Link } from 'react-router-dom';
import {
  AppWindow, Building2, Users, Server, Database, LayoutDashboard,
  Plug, Workflow, Wrench, LifeBuoy, ArrowRight,
} from 'lucide-react';
import Reveal from '../../components/ui/Reveal';

const capabilities = [
  { icon: AppWindow, title: 'Custom web applications', body: 'Browser-based software your team and customers can use on any device.' },
  { icon: Building2, title: 'Business management systems', body: 'One place for the records, approvals and reports your operations depend on.' },
  { icon: Users, title: 'CRM and ERP-style applications', body: 'Customer, sales, stock or operations modules shaped to your workflow.' },
  { icon: Server, title: 'Backend and API development', body: 'Reliable APIs for your apps, partners or mobile clients.' },
  { icon: Database, title: 'Database design', body: 'Data structures that stay fast and correct as the business grows.' },
  { icon: LayoutDashboard, title: 'Internal dashboards', body: 'The numbers you check every day, without exporting to Excel.' },
  { icon: Plug, title: 'Third-party integrations', body: 'Connect payment gateways, messaging, accounting and other tools.' },
  { icon: Workflow, title: 'Workflow automation', body: 'Remove repeated manual steps such as data entry, reminders and reports.' },
  { icon: Wrench, title: 'Enhancing existing software', body: 'Add features to, clean up or modernise an application you already run.' },
  { icon: LifeBuoy, title: 'Maintenance and support', body: 'Fixes, updates and improvements after the application is live.' },
];

const CustomSoftware = () => (
  <section id="custom-software" className="section" aria-labelledby="custom-title">
    <div className="container-site">
      <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
        <div className="max-w-3xl">
          <p className="eyebrow">Custom software development</p>
          <h2 id="custom-title" className="h-section mt-5">
            When a ready product isn’t the right fit, we build one that is.
          </h2>
          <p className="lead mt-5">
            Many businesses run on a mix of spreadsheets, registers, WhatsApp groups and tools
            that don’t talk to each other. We turn that into software designed around the way
            your team already works.
          </p>
        </div>
        <Link to="/custom-software-development" className="link-arrow shrink-0 lg:pb-2">
          Full details on custom projects <ArrowRight aria-hidden="true" />
        </Link>
      </div>

      <ul className="mt-14 grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
        {capabilities.map((c, i) => {
          const Icon = c.icon;
          return (
            <Reveal as="li" key={c.title} delay={(i % 3) * 60} className="flex gap-4 border-t border-line py-6">
              <Icon className="mt-0.5 h-5 w-5 shrink-0 text-primary-600" aria-hidden="true" />
              <div>
                <h3 className="font-semibold text-ink-950">{c.title}</h3>
                <p className="mt-1.5 text-[0.9375rem] text-ink-600">{c.body}</p>
              </div>
            </Reveal>
          );
        })}

        {/* Inline enquiry card fills the last grid slot */}
        <li className="flex sm:col-span-2 lg:col-span-2">
          <div className="mt-2 flex w-full flex-col justify-between gap-6 rounded-[var(--radius-card)] bg-marigold-50 p-7 ring-1 ring-marigold-100 sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-xl font-semibold tracking-[-0.015em] text-ink-950">
                Have a process that has outgrown spreadsheets?
              </p>
              <p className="mt-2 text-[0.9375rem] text-ink-700">
                Describe how the work is done today. We’ll reply with questions and a suggested approach.
              </p>
            </div>
            <Link to="/contact?type=custom" className="btn btn-primary shrink-0">
              Start a project enquiry <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </li>
      </ul>
    </div>
  </section>
);

export default CustomSoftware;
