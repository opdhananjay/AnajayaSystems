/**
 * ============================================================================
 * INDUSTRIES.JS — sectors we focus on (homepage section + /industries)
 * ============================================================================
 * These describe COMMON SITUATIONS in each sector, not completed client
 * projects or claimed domain expertise. Do not add client names, results or
 * "we have helped X companies" here until real case studies exist.
 * `products` holds product slugs from products.js.
 * ============================================================================
 */
import { Building, Briefcase, Truck, Store, Cpu, TrendingUp } from 'lucide-react';

export const industries = [
  {
    slug: 'real-estate',
    icon: Building,
    name: 'Real estate',
    problem: 'Enquiries come from portals, calls and walk-ins, and follow-ups depend on someone remembering.',
    fix: 'Lead capture, follow-up reminders and site-visit scheduling.',
    fitLabel: 'CRM',
    intro: 'Agencies, brokers and developers handle a steady flow of buyer and tenant enquiries, where timing of the follow-up often decides the deal.',
    problems: [
      'Enquiries arrive from property portals, calls, walk-ins and WhatsApp, and are noted in different places.',
      'Follow-ups and site visits are scheduled from memory or personal phones.',
      'Owners cannot easily see which leads each team member is handling.',
    ],
    solutions: [
      'One list of every enquiry with its source and requirement.',
      'Follow-up and site-visit reminders for each salesperson.',
      'A pipeline view from enquiry to closing for the owner.',
    ],
    products: ['crm'],
    customIdeas: ['Inventory of units and availability', 'Broker or channel-partner portal', 'Booking and payment-schedule tracking'],
  },
  {
    slug: 'professional-services',
    icon: Briefcase,
    name: 'Professional services & consulting',
    problem: 'Proposals, invoices and client work are tracked in separate files and inboxes.',
    fix: 'Quotation-to-invoice flow, project tracking and timesheets.',
    fitLabel: 'Billing · Projects · CRM',
    intro: 'Consultants, CA and legal practices, agencies and advisors sell expertise and time, so knowing what was quoted, delivered and billed matters.',
    problems: [
      'Proposals and quotations are written from scratch each time.',
      'Time spent on client work is not recorded, so billing relies on estimates.',
      'Outstanding invoices are followed up from bank statements and memory.',
    ],
    solutions: [
      'Quotations that convert into invoices with GST details.',
      'Projects, tasks and timesheets per client.',
      'A clear list of unpaid and overdue invoices.',
    ],
    products: ['billing', 'projects', 'crm'],
    customIdeas: ['Client document portal', 'Compliance and due-date tracker', 'Engagement and renewal management'],
  },
  {
    slug: 'trading-distribution',
    icon: Truck,
    name: 'Trading & distribution',
    problem: 'Stock levels are only known after a physical count, so reorders happen late.',
    fix: 'Stock movement records, purchase orders and low-stock alerts.',
    fitLabel: 'Inventory · Billing',
    intro: 'Traders and distributors manage large catalogues, many suppliers and many customers, often across more than one location.',
    problems: [
      'Stock in and out is written in registers or separate spreadsheets.',
      'Purchase orders are placed by phone with no record to check deliveries against.',
      'Popular items run out because nobody is alerted in time.',
    ],
    solutions: [
      'A single product catalogue with current stock.',
      'Purchase orders and supplier records.',
      'Low-stock alerts and movement history.',
    ],
    products: ['inventory', 'billing'],
    customIdeas: ['Dealer or retailer ordering portal', 'Route and delivery tracking', 'Scheme and credit-limit management'],
  },
  {
    slug: 'retail',
    icon: Store,
    name: 'Retail',
    problem: 'Billing, stock and supplier orders live in different places and never quite match.',
    fix: 'Connected billing and stock with simple daily reports.',
    fitLabel: 'Inventory · Billing',
    intro: 'Shops and small retail chains need billing, stock and purchasing to agree with each other without hours of reconciliation.',
    problems: [
      'Sales and stock figures don’t match at the end of the day.',
      'Reordering depends on the owner walking the shelves.',
      'Daily numbers are collected by hand from each counter or branch.',
    ],
    solutions: [
      'Stock that updates as goods come in and go out.',
      'Reorder alerts for fast-moving items.',
      'Simple daily summaries for the owner.',
    ],
    products: ['inventory', 'billing'],
    customIdeas: ['Multi-branch dashboard', 'Customer loyalty records', 'Supplier ordering workflow'],
  },
  {
    slug: 'it-services',
    icon: Cpu,
    name: 'IT & technology services',
    problem: 'Support requests arrive by email, phone and chat, and some are never closed.',
    fix: 'Tickets with assignment, priority and a full service history.',
    fitLabel: 'Desk · Projects',
    intro: 'IT service companies and support providers juggle client projects and support requests at the same time.',
    problems: [
      'Support requests come in through several channels with no single list.',
      'It is unclear who owns which issue and how urgent it is.',
      'Project status is gathered through chat and meetings.',
    ],
    solutions: [
      'Tickets with owner, priority and history.',
      'Projects, milestones and tasks for delivery work.',
      'Reports on open work by person and client.',
    ],
    products: ['desk', 'projects'],
    customIdeas: ['AMC and contract tracking', 'Client portal for raising requests', 'Asset and licence register'],
  },
  {
    slug: 'growing-smes',
    icon: TrendingUp,
    name: 'Other growing SMEs',
    problem: 'The business has outgrown spreadsheets, but a full ERP feels too heavy and too generic.',
    fix: 'A custom internal system for exactly the workflows you run.',
    fitLabel: 'Custom software',
    intro: 'Many businesses don’t fit a single category. What they share is a process that has outgrown spreadsheets and messaging groups.',
    problems: [
      'The same data is typed into several places.',
      'Approvals and decisions are lost in chat history.',
      'Reports take a day of manual work every month.',
    ],
    solutions: [
      'A focused internal application for your workflow.',
      'Integrations between the tools you already use.',
      'Dashboards built from the work your team records.',
    ],
    products: [],
    customIdeas: ['Approval workflows', 'Operations dashboards', 'Customer or partner portals'],
  },
];
