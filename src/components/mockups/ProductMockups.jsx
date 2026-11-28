/**
 * Illustrative product screens drawn in HTML/CSS (not screenshots).
 * All names and figures are sample data. Each is wrapped in <MockFrame>,
 * which adds an honest caption. Replace with real screenshots once a
 * product is released and the founders approve the images.
 */
import { Search, Plus, AlertTriangle, Clock, CheckCircle2, Circle, Download } from 'lucide-react';
import CrmPipelineMockup from './CrmPipelineMockup';

export const MockFrame = ({ title, productName, children }) => (
  <figure>
    <div className="ui-frame" aria-hidden="true">
      <div className="ui-frame-bar">
        <div className="ui-frame-dots"><span /><span /><span /></div>
        <div className="mx-auto rounded-md border border-line bg-white px-3 py-1 font-mono text-[0.6875rem] text-ink-500">
          {title}
        </div>
        <div className="w-[39px]" />
      </div>
      <div className="p-3 sm:p-5">{children}</div>
    </div>
    <figcaption className="mt-4 text-center text-xs text-ink-500 sm:text-left">
      Illustrative preview of {productName} with sample data. The released product may look different.
    </figcaption>
  </figure>
);

const Toolbar = ({ placeholder, action }) => (
  <div className="mb-4 flex items-center gap-2">
    <div className="flex flex-1 items-center gap-2 rounded-md border border-line bg-white px-2.5 py-1.5 text-[0.75rem] text-ink-400">
      <Search className="h-3.5 w-3.5" /> {placeholder}
    </div>
    <div className="flex items-center gap-1 rounded-md bg-ink-900 px-2.5 py-1.5 text-[0.6875rem] font-semibold text-white">
      <Plus className="h-3 w-3" /> {action}
    </div>
  </div>
);

/* ---------------------------------------------------------------- Billing */
const BillingMockup = () => (
  <MockFrame title="Anjaya Billing — Invoice" productName="Anjaya Billing">
    <div className="grid gap-4 md:grid-cols-[1.4fr_1fr]">
      <div className="rounded-lg border border-line bg-white p-4">
        <div className="flex items-start justify-between">
          <div>
            <div className="text-[0.6875rem] font-semibold uppercase tracking-wide text-ink-500">Tax invoice</div>
            <div className="mt-0.5 font-mono text-[0.75rem] text-ink-950">INV-2026-0142</div>
          </div>
          <span className="rounded bg-marigold-50 px-1.5 py-0.5 text-[0.625rem] font-semibold text-marigold-700">Part paid</span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3 text-[0.6875rem]">
          <div>
            <div className="text-ink-400">Billed to</div>
            <div className="font-semibold text-ink-900">Shree Ganesh Traders</div>
            <div className="text-ink-500">GSTIN 27AAXXX0000X1Z5</div>
          </div>
          <div className="text-right">
            <div className="text-ink-400">Due date</div>
            <div className="font-semibold text-ink-900">15 Dec 2026</div>
          </div>
        </div>
        <div className="mt-3 border-t border-line pt-2 text-[0.6875rem]">
          {[
            ['Website maintenance — Nov', '12,000.00'],
            ['Hosting renewal', '4,500.00'],
          ].map(([item, amt]) => (
            <div key={item} className="flex justify-between py-1 text-ink-700">
              <span className="truncate pr-2">{item}</span><span className="font-mono">{amt}</span>
            </div>
          ))}
          <div className="flex justify-between py-1 text-ink-500"><span>CGST 9% + SGST 9%</span><span className="font-mono">2,970.00</span></div>
          <div className="mt-1 flex justify-between border-t border-line pt-2 font-semibold text-ink-950">
            <span>Total</span><span className="font-mono">₹19,470.00</span>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-1 text-[0.625rem] font-medium text-primary-600">
          <Download className="h-3 w-3" /> Download PDF
        </div>
      </div>

      <div className="hidden rounded-lg bg-paper-2/70 p-3 md:block">
        <div className="mb-2 text-[0.6875rem] font-semibold uppercase tracking-wide text-ink-600">Outstanding</div>
        {[
          ['Shree Ganesh Traders', '9,470', 'Due in 17 days', 'text-ink-500'],
          ['Patil & Associates', '24,000', 'Overdue 6 days', 'text-marigold-700'],
          ['Coastal Interiors', '8,850', 'Due in 3 days', 'text-ink-500'],
        ].map(([name, amt, due, tone]) => (
          <div key={name} className="mb-2 rounded-md border border-line bg-white p-2.5">
            <div className="flex justify-between text-[0.6875rem]">
              <span className="truncate font-semibold text-ink-950">{name}</span>
              <span className="font-mono text-ink-900">₹{amt}</span>
            </div>
            <div className={`mt-1 text-[0.625rem] font-medium ${tone}`}>{due}</div>
          </div>
        ))}
      </div>
    </div>
  </MockFrame>
);

/* -------------------------------------------------------------- Inventory */
const stockRows = [
  { sku: 'PV-2040', name: 'PVC pipe 40mm', cat: 'Plumbing', qty: 320, min: 100 },
  { sku: 'EL-1105', name: 'MCB 32A double pole', cat: 'Electrical', qty: 18, min: 40, low: true },
  { sku: 'HW-0870', name: 'SS hinge 4 inch', cat: 'Hardware', qty: 1450, min: 300 },
  { sku: 'EL-2210', name: 'Copper wire 2.5 sq mm', cat: 'Electrical', qty: 6, min: 25, low: true },
  { sku: 'PT-0312', name: 'Wall primer 20L', cat: 'Paints', qty: 64, min: 20 },
];

const InventoryMockup = () => (
  <MockFrame title="Anjaya Inventory — Stock" productName="Anjaya Inventory">
    <Toolbar placeholder="Search items" action="Purchase order" />
    <div className="mb-3 flex items-center gap-2 rounded-md border border-marigold-100 bg-marigold-50 px-3 py-2 text-[0.6875rem] font-medium text-marigold-700">
      <AlertTriangle className="h-3.5 w-3.5 shrink-0" /> 2 items are below minimum stock
    </div>
    <div className="overflow-hidden rounded-lg border border-line bg-white">
      <div className="grid grid-cols-[1fr_auto] gap-2 border-b border-line bg-paper px-3 py-2 text-[0.625rem] font-semibold uppercase tracking-wide text-ink-500 sm:grid-cols-[4.5rem_1fr_5.5rem_4rem]">
        <span className="hidden sm:block">SKU</span><span>Item</span><span className="hidden sm:block">Category</span><span className="text-right">In stock</span>
      </div>
      {stockRows.map((r) => (
        <div key={r.sku} className="grid grid-cols-[1fr_auto] items-center gap-2 border-b border-line px-3 py-2 text-[0.6875rem] last:border-0 sm:grid-cols-[4.5rem_1fr_5.5rem_4rem]">
          <span className="hidden font-mono text-ink-500 sm:block">{r.sku}</span>
          <span className="truncate font-medium text-ink-900">{r.name}</span>
          <span className="hidden text-ink-500 sm:block">{r.cat}</span>
          <span className={`text-right font-mono font-semibold ${r.low ? 'text-marigold-700' : 'text-ink-900'}`}>{r.qty}</span>
        </div>
      ))}
    </div>
  </MockFrame>
);

/* ------------------------------------------------------------------- Desk */
const tickets = [
  { id: '#1048', subject: 'AC not cooling after service', customer: 'R. Menon, Kandivali', pri: 'High', owner: 'Suresh', status: 'Open' },
  { id: '#1047', subject: 'Invoice copy requested', customer: 'Bluewave Logistics', pri: 'Low', owner: 'Anita', status: 'Waiting' },
  { id: '#1045', subject: 'Water purifier leaking', customer: 'S. Joshi, Dadar', pri: 'Medium', owner: 'Suresh', status: 'Open' },
  { id: '#1041', subject: 'Installation visit reschedule', customer: 'K. Reddy, Powai', pri: 'Low', owner: 'Anita', status: 'Resolved' },
];
const priTone = { High: 'bg-red-50 text-red-700', Medium: 'bg-marigold-50 text-marigold-700', Low: 'bg-paper-2 text-ink-600' };

const DeskMockup = () => (
  <MockFrame title="Anjaya Desk — Tickets" productName="Anjaya Desk">
    <Toolbar placeholder="Search tickets" action="New ticket" />
    <div className="mb-3 flex gap-1.5 text-[0.6875rem]">
      {['All open · 12', 'Assigned to me · 4', 'High priority · 2'].map((t, i) => (
        <span key={t} className={`rounded-md px-2 py-1 ${i === 0 ? 'bg-ink-900 text-white' : 'bg-paper-2 text-ink-600'}`}>{t}</span>
      ))}
    </div>
    <div className="space-y-2">
      {tickets.map((t) => (
        <div key={t.id} className="flex items-center gap-3 rounded-lg border border-line bg-white p-3">
          <span className="font-mono text-[0.6875rem] text-ink-400">{t.id}</span>
          <div className="min-w-0 flex-1">
            <div className="truncate text-[0.75rem] font-semibold text-ink-950">{t.subject}</div>
            <div className="truncate text-[0.6875rem] text-ink-500">{t.customer} · {t.owner}</div>
          </div>
          <span className={`hidden rounded px-1.5 py-0.5 text-[0.625rem] font-semibold sm:inline ${priTone[t.pri]}`}>{t.pri}</span>
          <span className="w-14 text-right text-[0.625rem] font-medium text-ink-500">{t.status}</span>
        </div>
      ))}
    </div>
  </MockFrame>
);

/* --------------------------------------------------------------- Projects */
const milestones = [
  { name: 'Requirements signed off', done: 6, total: 6 },
  { name: 'Design and prototype', done: 7, total: 9 },
  { name: 'Development — phase 1', done: 3, total: 14 },
];
const tasks = [
  { title: 'Customer listing screen', who: 'AK', state: 'done' },
  { title: 'GST report export', who: 'NP', state: 'progress', due: 'Due Fri' },
  { title: 'Role permissions', who: 'AK', state: 'progress', due: 'Overdue 1 day', late: true },
  { title: 'Data import from Excel', who: 'NP', state: 'todo', due: 'Next week' },
];

const ProjectsMockup = () => (
  <MockFrame title="Anjaya Projects — Website revamp" productName="Anjaya Projects">
    <div className="grid gap-4 md:grid-cols-[1fr_1.15fr]">
      <div className="rounded-lg bg-paper-2/70 p-3">
        <div className="mb-3 text-[0.6875rem] font-semibold uppercase tracking-wide text-ink-600">Milestones</div>
        {milestones.map((m) => (
          <div key={m.name} className="mb-3 last:mb-0">
            <div className="flex justify-between text-[0.6875rem]">
              <span className="truncate font-medium text-ink-900">{m.name}</span>
              <span className="font-mono text-ink-500">{m.done}/{m.total}</span>
            </div>
            <div className="mt-1.5 h-1.5 rounded-full bg-white">
              <div className="h-1.5 rounded-full bg-primary-500" style={{ width: `${(m.done / m.total) * 100}%` }} />
            </div>
          </div>
        ))}
        <div className="mt-4 flex items-center gap-1.5 border-t border-line pt-3 text-[0.6875rem] text-ink-600">
          <Clock className="h-3.5 w-3.5" /> 46 h logged this week
        </div>
      </div>
      <div className="space-y-2">
        {tasks.map((t) => {
          const Icon = t.state === 'done' ? CheckCircle2 : Circle;
          return (
            <div key={t.title} className="flex items-center gap-2.5 rounded-lg border border-line bg-white p-2.5">
              <Icon className={`h-4 w-4 shrink-0 ${t.state === 'done' ? 'text-emerald-600' : t.state === 'progress' ? 'text-primary-500' : 'text-ink-400'}`} />
              <div className="min-w-0 flex-1">
                <div className={`truncate text-[0.75rem] font-semibold ${t.state === 'done' ? 'text-ink-400 line-through' : 'text-ink-950'}`}>{t.title}</div>
                {t.due && <div className={`text-[0.625rem] font-medium ${t.late ? 'text-marigold-700' : 'text-ink-500'}`}>{t.due}</div>}
              </div>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-paper-2 text-[0.5625rem] font-semibold text-ink-700">{t.who}</span>
            </div>
          );
        })}
      </div>
    </div>
  </MockFrame>
);

const mockups = {
  crm: CrmPipelineMockup,
  billing: BillingMockup,
  inventory: InventoryMockup,
  desk: DeskMockup,
  projects: ProjectsMockup,
};

/** Renders the illustrative screen for a product slug. */
const ProductMockup = ({ slug }) => {
  const Mockup = mockups[slug];
  return Mockup ? <Mockup /> : null;
};

export default ProductMockup;
