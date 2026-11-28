/**
 * Illustrative Anjaya CRM pipeline screen, drawn in HTML/CSS.
 * Not a screenshot: names and leads are sample data. Replace with a real
 * screenshot from crm.anjayasystems.com once the founders approve one.
 */
import { Search, Bell, CalendarClock, Phone, MapPin } from 'lucide-react';

const columns = [
  {
    title: 'New',
    count: 3,
    cards: [
      { name: 'Priya Nair', detail: '2 BHK · Thane West', meta: 'Website form', tone: 'new' },
      { name: 'Imran Shaikh', detail: 'Shop · Vashi', meta: 'Referral', tone: 'new' },
    ],
  },
  {
    title: 'Contacted',
    count: 2,
    cards: [
      { name: 'Rohan Kulkarni', detail: 'Office · Andheri East', meta: 'Call back tomorrow, 11:00', tone: 'due', icon: Phone },
      { name: 'Sneha Iyer', detail: '1 BHK · Mulund', meta: 'Sent brochure', tone: 'plain' },
    ],
  },
  {
    title: 'Site visit',
    count: 1,
    hideOnMobile: true,
    cards: [
      { name: 'Fernandes family', detail: '3 BHK · Powai', meta: 'Visit Sat, 10:30', tone: 'visit', icon: MapPin },
    ],
  },
];

const toneDot = {
  new: 'bg-primary-500',
  due: 'bg-marigold-500',
  visit: 'bg-emerald-600',
  plain: 'bg-ink-400',
};

const CrmPipelineMockup = () => (
  <figure className="relative">
    <div className="ui-frame" aria-hidden="true">
      <div className="ui-frame-bar">
        <div className="ui-frame-dots"><span /><span /><span /></div>
        <div className="mx-auto rounded-md border border-line bg-white px-3 py-1 font-mono text-[0.6875rem] text-ink-500">
          Anjaya CRM — Pipeline
        </div>
        <div className="w-[39px]" />
      </div>

      <div className="flex">
        {/* Sidebar */}
        <div className="hidden w-36 shrink-0 border-r border-line bg-paper/60 p-3 sm:block lg:hidden">
          {['Dashboard', 'Leads', 'Pipeline', 'Follow-ups', 'Meetings', 'Reports'].map((item) => (
            <div
              key={item}
              className={`mb-1 rounded-md px-2.5 py-1.5 text-[0.75rem] ${
                item === 'Pipeline' ? 'bg-white font-semibold text-ink-950 shadow-xs' : 'text-ink-500'
              }`}
            >
              {item}
            </div>
          ))}
        </div>

        {/* Board */}
        <div className="min-w-0 flex-1 p-3 sm:p-4">
          <div className="mb-3 flex items-center gap-2">
            <div className="flex flex-1 items-center gap-2 rounded-md border border-line bg-white px-2.5 py-1.5 text-[0.75rem] text-ink-400">
              <Search className="h-3.5 w-3.5" /> Search leads
            </div>
            <div className="flex h-7 w-7 items-center justify-center rounded-md border border-line bg-white text-ink-500">
              <Bell className="h-3.5 w-3.5" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 md:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title} className={`rounded-lg bg-paper-2/70 p-2 ${col.hideOnMobile ? 'hidden md:block' : ''}`}>
                <div className="mb-2 flex items-center justify-between px-1">
                  <span className="text-[0.6875rem] font-semibold uppercase tracking-wide text-ink-600">{col.title}</span>
                  <span className="font-mono text-[0.625rem] text-ink-400">{col.count}</span>
                </div>
                <div className="space-y-2">
                  {col.cards.map((c) => {
                    const MetaIcon = c.icon;
                    return (
                      <div key={c.name} className="rounded-md border border-line bg-white p-2.5 shadow-xs">
                        <div className="flex items-center gap-1.5">
                          <span className={`h-1.5 w-1.5 rounded-full ${toneDot[c.tone]}`} />
                          <span className="truncate text-[0.75rem] font-semibold text-ink-950">{c.name}</span>
                        </div>
                        <div className="mt-1 truncate text-[0.6875rem] text-ink-500">{c.detail}</div>
                        <div
                          className={`mt-2 flex items-center gap-1 truncate text-[0.625rem] font-medium ${
                            c.tone === 'due' ? 'text-marigold-700' : 'text-ink-400'
                          }`}
                        >
                          {MetaIcon && <MetaIcon className="h-3 w-3 shrink-0" />}
                          {c.meta}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>

    {/* Follow-up reminder card */}
    <div
      aria-hidden="true"
      className="absolute -bottom-7 right-4 hidden w-56 rounded-xl border border-line bg-white p-3.5 shadow-lg sm:block xl:-right-6"
    >
      <div className="flex items-center gap-2.5">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-marigold-50 text-marigold-700">
          <CalendarClock className="h-4 w-4" />
        </span>
        <div>
          <div className="text-[0.75rem] font-semibold text-ink-950">3 follow-ups due today</div>
          <div className="text-[0.6875rem] text-ink-500">Next: Rohan K. at 11:00</div>
        </div>
      </div>
    </div>

    <figcaption className="mt-4 text-center text-xs text-ink-500 sm:mt-5 sm:max-w-[55%] sm:text-left">
      Illustrative preview of Anjaya CRM with sample data. Screens may change before release.
    </figcaption>
  </figure>
);

export default CrmPipelineMockup;
