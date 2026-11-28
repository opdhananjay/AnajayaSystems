/**
 * ============================================================================
 * CUSTOMSOFTWARE.JS — content for /custom-software-development
 * ============================================================================
 * Rules: no delivery-time promises, no prices, no claims of past projects.
 * "Examples" describe the kind of thing we can build, not work we have done.
 * Icons are lucide-react components.
 * ============================================================================
 */
import {
  AppWindow, Building2, Users, Server, Database, LayoutDashboard,
  Plug, Workflow, Wrench, LifeBuoy,
} from 'lucide-react';

export const signals = [
  'Your team types the same information into several sheets or systems.',
  'Approvals happen over WhatsApp and nobody can find them later.',
  'Monthly reports take someone a full day of Excel work.',
  'Your off-the-shelf tool needs workarounds for how you actually operate.',
  'Two systems that should share data don’t, so someone copies it across.',
  'The business depends on a spreadsheet only one person understands.',
];

export const capabilities = [
  {
    icon: AppWindow,
    title: 'Custom web application development',
    body: 'Browser-based applications for your staff, customers or partners that work on desktop and mobile.',
    examples: ['Customer or dealer portals', 'Booking and order systems', 'Field staff apps'],
  },
  {
    icon: Building2,
    title: 'Business management systems',
    body: 'One place for the records, approvals and documents your daily operations depend on.',
    examples: ['Order-to-delivery tracking', 'Approval workflows', 'Document registers'],
  },
  {
    icon: Users,
    title: 'CRM and ERP-style applications',
    body: 'Customer, sales, purchase, stock or operations modules shaped around your process rather than a generic template.',
    examples: ['Sales and lead tracking', 'Purchase and stock modules', 'Branch or franchise operations'],
  },
  {
    icon: Server,
    title: 'Backend API development',
    body: 'Secure, documented APIs that power your web and mobile apps or let partners connect to your system.',
    examples: ['REST APIs for mobile apps', 'Partner data APIs', 'Authentication and roles'],
  },
  {
    icon: Database,
    title: 'Database design',
    body: 'Data models that keep information consistent and stay fast as records grow.',
    examples: ['New database design', 'Cleaning up an existing schema', 'Data migration from Excel'],
  },
  {
    icon: LayoutDashboard,
    title: 'Internal business dashboards',
    body: 'The figures you check every day — sales, collections, stock, workload — without exporting to Excel.',
    examples: ['Owner dashboards', 'Branch comparisons', 'Daily and monthly summaries'],
  },
  {
    icon: Plug,
    title: 'Third-party integrations',
    body: 'Connect your software to the services you already use so data flows without copying.',
    examples: ['Payment gateways', 'Email and SMS services', 'Accounting and other business tools'],
  },
  {
    icon: Workflow,
    title: 'Workflow automation',
    body: 'Remove repeated manual steps such as data entry, reminders, follow-ups and scheduled reports.',
    examples: ['Automatic reminders', 'Scheduled reports', 'Status-based notifications'],
  },
  {
    icon: Wrench,
    title: 'Existing software enhancement',
    body: 'Add features to, fix, or modernise an application you already run — including ones built by someone else.',
    examples: ['New modules and screens', 'Performance fixes', 'Moving off outdated code'],
  },
  {
    icon: LifeBuoy,
    title: 'Application maintenance and support',
    body: 'Ongoing fixes, updates and small improvements after your application is live.',
    examples: ['Bug fixes', 'Security and dependency updates', 'Small feature requests'],
  },
];

export const processSteps = [
  {
    title: 'Understand the business requirement',
    body: 'We learn what your business does, who will use the software and what result you need from it.',
    output: 'A shared, written summary of the goal.',
  },
  {
    title: 'Discuss the current problem',
    body: 'We look at how the work is done today — spreadsheets, registers, existing tools — and where it breaks down.',
    output: 'A list of the problems worth solving first.',
  },
  {
    title: 'Define scope and technical approach',
    body: 'We agree what will be built in the first release, what can wait, and how it will be built and hosted.',
    output: 'Scope, priorities and technical approach.',
  },
  {
    title: 'Prepare the proposed solution',
    body: 'You receive a written proposal with features, milestones, responsibilities and commercial terms before development begins.',
    output: 'A proposal you can review and approve.',
  },
  {
    title: 'Develop and test',
    body: 'We build in stages and show you working software along the way, so you can correct course early instead of at the end.',
    output: 'Working software at each milestone.',
  },
  {
    title: 'Deploy and provide support',
    body: 'We set the application up, help your team start using it and stay available for fixes and improvements.',
    output: 'A live application and an agreed support arrangement.',
  },
];

export const commitments = [
  { title: 'Scope in writing', body: 'Before work starts, you know exactly what is included in the first release.' },
  { title: 'Working software, early', body: 'You see real screens during development, not only at the end.' },
  { title: 'Direct contact', body: 'You talk to the developers building your application.' },
  { title: 'Support after launch', body: 'We stay responsible for what we build after it goes live.' },
];

export const wontDo = [
  'Promise a deadline before we understand the requirement.',
  'Quote a price without knowing the scope.',
  'Take on work we are not confident we can deliver well.',
];

export const faqs = [
  {
    q: 'How much does a custom software project cost?',
    a: 'It depends on what needs to be built. We don’t use a fixed price list. After we understand your requirement, we share a proposal with the scope and the commercial terms, so you can decide with full information.',
  },
  {
    q: 'How long will it take?',
    a: 'That depends on the scope. The proposal breaks the work into milestones with planned dates. We often suggest starting with a smaller first release so your team can use something useful sooner.',
  },
  {
    q: 'Can you work on software we already have?',
    a: 'Yes. We can add features, fix problems or modernise an existing application, including one built by another team. We will first review the code and tell you honestly what we find.',
  },
  {
    q: 'Do you provide support after the application goes live?',
    a: 'Yes. Maintenance and support are part of what we offer. The support arrangement is agreed in the proposal.',
  },
  {
    q: 'Do you work with businesses outside India?',
    a: 'Our focus is Indian small and medium businesses, but we are happy to discuss suitable projects from other countries.',
  },
  {
    q: 'What do you need from us to get started?',
    a: 'A short description of your business and the problem you want to solve. Later, we will need someone from your side who knows the process and can answer questions.',
  },
];

export const afterEnquiry = [
  { title: 'We read your enquiry', body: 'One of the founders reviews it and replies, usually with a few questions.' },
  { title: 'We discuss the requirement', body: 'A call or meeting to understand how your business works today.' },
  { title: 'You receive a proposal', body: 'Scope, approach and terms in writing — no obligation to proceed.' },
];
