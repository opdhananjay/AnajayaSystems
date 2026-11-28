/**
 * ============================================================================
 * PRODUCTDETAILS.JS — long-form copy for /products/<slug> pages
 * ============================================================================
 * Keyed by product slug (see products.js). Loaded only by ProductDetail.jsx.
 *
 * Writing rules
 * - Describe problems and intended outcomes. No measured results
 *   ("saves 40% time"), no customer counts, no prices.
 * - Features are planned scope until the product is Available. The page
 *   labels them accordingly — keep the wording here status-neutral.
 * ============================================================================
 */

export const productDetails = {
  crm: {
    whoTitle: 'Made for businesses that sell through conversations.',
    seo: {
      title: 'Anjaya CRM: Lead and Follow-up Management',
      description:
        'Anjaya CRM helps real estate agencies, consultants and sales teams capture enquiries, schedule follow-ups and track the sales pipeline in one place.',
    },
    problem: {
      title: 'Leads slip through when follow-ups live in people’s heads.',
      points: [
        'Enquiries arrive from portals, phone calls, walk-ins and WhatsApp, and get noted in different places.',
        'Follow-up dates are remembered rather than scheduled, so interested buyers go quiet.',
        'Owners cannot see what each salesperson is working on without asking.',
        'When someone leaves, their leads and conversation history leave with them.',
      ],
    },
    whoFor: [
      { title: 'Real estate agencies', body: 'Track buyers and tenants from first enquiry through site visits to closing.' },
      { title: 'Sales teams', body: 'Give every salesperson a clear list of who to call today, and give managers the full picture.' },
      { title: 'Consultants and service firms', body: 'Keep client conversations, meetings and next steps in one shared record.' },
    ],
    featureDetails: [
      { title: 'Lead management', body: 'Record every enquiry with its source, requirement and owner, so nothing stays in a notebook.' },
      { title: 'Contact management', body: 'One record per customer with their details, history and related leads.' },
      { title: 'Follow-up reminders', body: 'Schedule the next call or visit and see what is due today and what is overdue.' },
      { title: 'Meetings', body: 'Log site visits and meetings against the lead, with notes on what was discussed.' },
      { title: 'Sales pipeline', body: 'Move leads through stages you define and see where each deal stands.' },
      { title: 'Team management', body: 'Assign leads to team members and control who can see what.' },
      { title: 'Reports', body: 'See enquiries by source, stage and salesperson without building spreadsheets.' },
    ],
    benefits: [
      { title: 'Fewer missed follow-ups', body: 'Every lead has a next step and a date, not just a phone number.' },
      { title: 'A shared view of the pipeline', body: 'Owners and managers see the same information as the team.' },
      { title: 'History that stays with the business', body: 'Conversations and notes remain in the system when people change roles.' },
      { title: 'Less manual reporting', body: 'Status updates come from the work already recorded.' },
    ],
  },

  billing: {
    whoTitle: 'Made for businesses that invoice clients every month.',
    seo: {
      title: 'Anjaya Billing: GST Invoicing and Payment Tracking',
      description:
        'Anjaya Billing is planned invoicing software for Indian businesses: quotations, GST invoices, PDF invoices and outstanding payment tracking.',
    },
    problem: {
      title: 'Invoices go out, but nobody is sure what has been paid.',
      points: [
        'Quotations and invoices are typed up in Word or Excel templates, one at a time.',
        'GST details have to be checked by hand on every invoice.',
        'Payments arrive by bank transfer, UPI and cheque, and are matched to invoices from memory.',
        'Following up on outstanding amounts means scrolling through files and bank statements.',
      ],
    },
    whoFor: [
      { title: 'Freelancers and consultants', body: 'Send professional invoices and know exactly who still owes you.' },
      { title: 'Service providers', body: 'Turn agreed quotations into invoices without retyping anything.' },
      { title: 'Small businesses and traders', body: 'Keep invoicing and collections in one place instead of scattered files.' },
    ],
    featureDetails: [
      { title: 'Quotations', body: 'Prepare quotations and convert accepted ones into invoices.' },
      { title: 'Invoices', body: 'Create invoices with your business details, line items and terms.' },
      { title: 'GST details on invoices', body: 'Include GSTIN and tax details required on Indian invoices.' },
      { title: 'Payment tracking', body: 'Record full and part payments against each invoice.' },
      { title: 'Outstanding reports', body: 'See unpaid and overdue invoices by customer.' },
      { title: 'Invoice PDFs', body: 'Download or share invoices as PDF files.' },
    ],
    benefits: [
      { title: 'Consistent, professional invoices', body: 'Every invoice follows the same format with the right details.' },
      { title: 'Clear view of receivables', body: 'Know what is outstanding without reconciling spreadsheets.' },
      { title: 'Less retyping', body: 'Quotation details carry straight into the invoice.' },
      { title: 'Easier follow-up', body: 'Overdue invoices are listed, so collection calls start from facts.' },
    ],
  },

  inventory: {
    whoTitle: 'Made for businesses that buy, store and sell goods.',
    seo: {
      title: 'Anjaya Inventory: Stock and Purchase Management',
      description:
        'Anjaya Inventory is planned stock software for traders and retailers: product catalogue, stock movements, purchase orders and low-stock alerts.',
    },
    problem: {
      title: 'You only find out an item is out of stock when a customer asks for it.',
      points: [
        'Stock levels are known only after a physical count.',
        'Goods in and goods out are written in registers or separate spreadsheets.',
        'Purchase orders are sent by phone or WhatsApp with no record to check deliveries against.',
        'Reorders happen late because nobody is alerted when stock runs low.',
      ],
    },
    whoFor: [
      { title: 'Distributors and traders', body: 'Track stock across a large catalogue and reorder from suppliers on time.' },
      { title: 'Retailers', body: 'Know what is on the shelf and what needs to be ordered this week.' },
      { title: 'Small manufacturers', body: 'Keep raw material and finished goods stock in one place.' },
    ],
    featureDetails: [
      { title: 'Product catalogue', body: 'One list of items with codes, units and descriptions.' },
      { title: 'Categories', body: 'Group products the way your business thinks about them.' },
      { title: 'Stock management', body: 'Current quantity for every item, updated as stock moves.' },
      { title: 'Suppliers', body: 'Supplier details and what you buy from each of them.' },
      { title: 'Purchase orders', body: 'Raise orders to suppliers and check deliveries against them.' },
      { title: 'Stock movements', body: 'A record of every item in and out, with date and reason.' },
      { title: 'Low-stock alerts', body: 'Set a minimum level per item and see what needs reordering.' },
      { title: 'Inventory reports', body: 'Stock summaries and movement history when you need them.' },
    ],
    benefits: [
      { title: 'Stock you can trust', body: 'Quantities come from recorded movements, not guesses.' },
      { title: 'Reorders on time', body: 'Low-stock alerts flag items before they run out.' },
      { title: 'Clear supplier records', body: 'Every purchase order is written down and traceable.' },
      { title: 'Fewer counting surprises', body: 'Differences show up early instead of at year-end.' },
    ],
  },

  desk: {
    whoTitle: 'Made for businesses that look after customers after the sale.',
    seo: {
      title: 'Anjaya Desk: Support Ticket Management',
      description:
        'Anjaya Desk is planned helpdesk software for service and support teams: tickets, complaint tracking, assignment, priorities and service history.',
    },
    problem: {
      title: 'Complaints arrive everywhere and some are never closed.',
      points: [
        'Requests come in by phone, email, WhatsApp and in person, with no single list.',
        'It is unclear who is handling which complaint.',
        'Urgent issues wait behind routine ones because there are no priorities.',
        'When a customer calls again, nobody can see what was done last time.',
      ],
    },
    whoFor: [
      { title: 'Service companies', body: 'Manage installation, repair and maintenance requests from customers.' },
      { title: 'After-sales teams', body: 'Handle warranty and product complaints with a full record.' },
      { title: 'IT support providers', body: 'Track client issues from report to resolution.' },
    ],
    featureDetails: [
      { title: 'Support tickets', body: 'Every request becomes a ticket with a number, status and owner.' },
      { title: 'Customer complaints', body: 'Record the complaint, the customer and the product or service involved.' },
      { title: 'Ticket assignment', body: 'Assign tickets to the right person or team.' },
      { title: 'Priority management', body: 'Mark urgent tickets so they are handled first.' },
      { title: 'Service history', body: 'See every past ticket for a customer before you respond.' },
      { title: 'Team management', body: 'Manage support staff and their roles.' },
      { title: 'Reports', body: 'Open, overdue and resolved tickets by team member and category.' },
    ],
    benefits: [
      { title: 'No forgotten complaints', body: 'Every request is on one list until it is closed.' },
      { title: 'Clear ownership', body: 'Each ticket has one person responsible for it.' },
      { title: 'Better repeat conversations', body: 'Staff see the customer’s history before replying.' },
      { title: 'Visible workload', body: 'Managers see what is open and where it is stuck.' },
    ],
  },

  projects: {
    whoTitle: 'Made for teams that deliver work as projects.',
    seo: {
      title: 'Anjaya Projects: Project and Task Management',
      description:
        'Anjaya Projects is planned project software for agencies and internal teams: projects, tasks, milestones, timesheets and progress tracking.',
    },
    problem: {
      title: 'Project status lives in group chats and weekly meetings.',
      points: [
        'Tasks are assigned in chat messages and get lost in the scroll.',
        'Nobody is sure which milestone a project is on until someone asks.',
        'Time spent on client work is not recorded, so effort is hard to justify.',
        'Managers spend their time chasing updates instead of removing blockers.',
      ],
    },
    whoFor: [
      { title: 'Agencies and consultancies', body: 'Run several client projects at once with clear tasks and deadlines.' },
      { title: 'IT service teams', body: 'Plan delivery in milestones and record time against each project.' },
      { title: 'Internal project teams', body: 'Coordinate work across departments without long status meetings.' },
    ],
    featureDetails: [
      { title: 'Project management', body: 'Create projects with owners, dates and descriptions.' },
      { title: 'Task assignment', body: 'Break work into tasks and assign each one to a person.' },
      { title: 'Milestones', body: 'Group tasks into milestones with target dates.' },
      { title: 'Team collaboration', body: 'Comments and updates stay attached to the task they are about.' },
      { title: 'Timesheets', body: 'Record time spent on each project and task.' },
      { title: 'Progress tracking', body: 'See what is done, in progress and overdue at a glance.' },
      { title: 'Project reports', body: 'Summaries of progress and time by project and team member.' },
    ],
    benefits: [
      { title: 'Everyone knows what to do next', body: 'Tasks have owners and dates, not just chat mentions.' },
      { title: 'Status without meetings', body: 'Progress is visible to anyone who needs it.' },
      { title: 'Effort you can show', body: 'Timesheets record where time actually went.' },
      { title: 'Earlier warnings', body: 'Overdue tasks surface before the deadline is missed.' },
    ],
  },
};
