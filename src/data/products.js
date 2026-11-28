/**
 * ============================================================================
 * PRODUCTS.JS — Anjaya product portfolio (single source of truth)
 * ============================================================================
 *
 * Every product is an independent application with its own users, billing
 * and deployment. This file only describes them for the company website.
 *
 * RULES
 * - No prices anywhere. Pricing lives inside each product's own app.
 * - `status` must be confirmed by the founders before publishing.
 * - `features` are the planned scope. Pages must label them by status
 *   ("Planned scope" for anything not Available).
 * - `appUrl` stays null until the product is confirmed live for customers.
 *   When set, product CTAs link to the app instead of the enquiry form.
 * - `pageReady`: true when /products/<slug> exists. Long-form page copy
 *   lives in productDetails.js so it only loads on product pages.
 * ============================================================================
 */

import { Users, ReceiptText, Package, Headset, SquareKanban } from 'lucide-react';

/** Status vocabulary. Keys are used in data; labels are shown to visitors. */
export const PRODUCT_STATUS = {
  available: {
    label: 'Available',
    className: 'status-available',
    description: 'Live for customers. Sign up or log in from the product site.',
  },
  'early-access': {
    label: 'Early Access',
    className: 'status-early-access',
    description: 'Usable today by a limited group while we finish the first release.',
  },
  'in-development': {
    label: 'In Development',
    className: 'status-in-development',
    description: 'Being built now. Talk to us if you want to try it early.',
  },
  'coming-soon': {
    label: 'Coming Soon',
    className: 'status-coming-soon',
    description: 'On our roadmap. Scope may change before release.',
  },
};

export const products = [
  {
    slug: 'crm',
    name: 'Anjaya CRM',
    shortName: 'CRM',
    icon: Users,
    // FOUNDERS: confirm status. crm.anjayasystems.com responds today, but
    // whether customers can use it has not been confirmed.
    status: 'in-development',
    isFirst: true,
    tagline: 'Leads, follow-ups and your sales pipeline in one place.',
    summary:
      'For teams that sell through calls, site visits and meetings. Capture every enquiry, schedule the next follow-up and see where each deal stands — instead of tracking it across WhatsApp chats and spreadsheets.',
    audience: ['Real estate agencies', 'Sales teams', 'Consultants', 'Service companies'],
    useCase: 'Managing enquiries and follow-ups until a lead becomes a customer.',
    features: [
      'Lead management',
      'Contact management',
      'Follow-up reminders',
      'Meetings',
      'Sales pipeline',
      'Team management',
      'Reports',
    ],
    suggestedDomain: 'crm.anjayasystems.com',
    appUrl: null,
    pageReady: true,
  },
  {
    slug: 'billing',
    name: 'Anjaya Billing',
    shortName: 'Billing',
    icon: ReceiptText,
    status: 'coming-soon',
    tagline: 'Quotations, GST invoices and payment follow-up.',
    summary:
      'Create a quotation, convert it into an invoice with the GST details your customer needs, share it as a PDF and keep track of what has been paid and what is still outstanding.',
    audience: ['Freelancers', 'Consultants', 'Service providers', 'Traders'],
    useCase: 'Raising invoices and knowing who still owes you money.',
    features: [
      'Quotations',
      'Invoices',
      'GST details on invoices',
      'Payment tracking',
      'Outstanding reports',
      'Invoice PDFs',
    ],
    suggestedDomain: 'billing.anjayasystems.com',
    appUrl: null,
    pageReady: true,
  },
  {
    slug: 'inventory',
    name: 'Anjaya Inventory',
    shortName: 'Inventory',
    icon: Package,
    status: 'coming-soon',
    tagline: 'Stock, suppliers and purchase orders.',
    summary:
      'Keep one product catalogue, record every stock movement, raise purchase orders to suppliers and get alerted before an item runs out.',
    audience: ['Distributors', 'Traders', 'Retailers', 'Small manufacturers'],
    useCase: 'Knowing what is in stock and what needs to be reordered.',
    features: [
      'Product catalogue',
      'Categories',
      'Stock management',
      'Suppliers',
      'Purchase orders',
      'Stock movements',
      'Low-stock alerts',
      'Inventory reports',
    ],
    suggestedDomain: 'inventory.anjayasystems.com',
    appUrl: null,
    pageReady: true,
  },
  {
    slug: 'desk',
    name: 'Anjaya Desk',
    shortName: 'Desk',
    icon: Headset,
    status: 'coming-soon',
    tagline: 'Support tickets and service requests.',
    summary:
      'Log every complaint and service request as a ticket, assign it to the right person, set its priority and keep a full service history for each customer.',
    audience: ['Service companies', 'After-sales teams', 'IT support providers'],
    useCase: 'Making sure no customer complaint is forgotten.',
    features: [
      'Support tickets',
      'Customer complaints',
      'Ticket assignment',
      'Priority management',
      'Service history',
      'Team management',
      'Reports',
    ],
    suggestedDomain: 'desk.anjayasystems.com',
    appUrl: null,
    pageReady: true,
  },
  {
    slug: 'projects',
    name: 'Anjaya Projects',
    shortName: 'Projects',
    icon: SquareKanban,
    status: 'coming-soon',
    tagline: 'Projects, tasks, milestones and timesheets.',
    summary:
      'Break work into milestones and tasks, assign it across the team, record time spent and see progress without chasing people for updates.',
    audience: ['Agencies', 'Consultancies', 'IT service teams', 'Internal project teams'],
    useCase: 'Delivering client and internal projects on schedule.',
    features: [
      'Project management',
      'Task assignment',
      'Milestones',
      'Team collaboration',
      'Timesheets',
      'Progress tracking',
      'Project reports',
    ],
    suggestedDomain: 'projects.anjayasystems.com',
    appUrl: null,
    pageReady: true,
  },
];

/** Where a product card should send the visitor, in priority order. */
export const getProductLink = (product) => {
  if (product.appUrl && product.status === 'available') {
    return { href: product.appUrl, external: true, label: `Open ${product.shortName}` };
  }
  if (product.pageReady) {
    return { to: `/products/${product.slug}`, label: `Explore ${product.shortName}` };
  }
  return {
    to: `/contact?interest=${product.slug}`,
    label: product.status === 'coming-soon' ? 'Register interest' : `Ask about ${product.shortName}`,
  };
};

export const getProductBySlug = (slug) => products.find((p) => p.slug === slug);

/** Enquiry link for a product, used by product-page CTAs. */
export const getProductEnquiryPath = (product) =>
  `/contact?type=product&interest=${product.slug}`;
