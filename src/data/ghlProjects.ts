export type GHLProject = {
  slug: string
  title: string
  badge: string
  status: string
  description: string
  tools: string[]
  problem: string
  solution: string
  workflow: (string | { title: string; detail: string })[]
  pilot?: { title: string; prompt: string }
  screenshots: {
    title: string
    description: string
    image?: string
    label?: string
    group?: 'experience' | 'operations' | 'automation'
  }[]
  flowIntro?: string
  evidenceNote?: string
  verification?: {
    completed: string[]
    pending: string[]
  }
  heroImage?: string
  heroCaption?: string
  image?: string
  loomUrl?: string
}

export const ghlProjects: GHLProject[] = [
  {
    slug: 'flowdesk-support-ticketing-automation',
    title: 'FlowDesk | Support Ticketing & Automation',
    badge: 'Flagship GoHighLevel Project',
    status: 'Support operations automation',
    image: '/projects/flowdesk/flowdesk-cover.webp',
    heroImage: '/projects/flowdesk/flowdesk-cover.webp',
    heroCaption: 'Conceptual project cover based on FlowDesk architecture. The case study below includes genuine GoHighLevel evidence.',
    description:
      'Support teams using GoHighLevel can group repeat requests, flag urgent tickets and see which customers are waiting for a reply.',
    tools: ['GoHighLevel', 'CRM', 'Workflows', 'Support Operations'],
    problem:
      'Support requests scattered across emails and manual notes lack a dependable operational record, consistent customer communication, and clear ticket ownership.',
    solution:
      'I designed a support pipeline and data model around native opportunity IDs; created a branded intake form, eight specialized workflows, five email templates, and guard-led lifecycle logic. Intake, email delivery and reply-aware handling connect the support journey to CRM records.',
    workflow: [
      'Customer submits a structured support request',
      'Intake Router finds the eligible active ticket or creates a New/Open opportunity',
      'Native opportunity ID becomes the ticket reference',
      'Lifecycle workflows route by category, urgency and stage',
      'Additional information requests and email replies enter a controlled review path',
      'Successful and no-response closure policies are modeled distinctly',
      'Reopen window requires exact ticket and reply evidence before automatic operation',
    ],
    verification: {
      completed: [
        'Eight existing GoHighLevel workflows configured and documented',
        'Controlled intake, ticket creation, category routing, native ticket ID, and email delivery verified',
        'Workflow-specific email reply detection and internal-review notification verified',
        'Five branded email templates and a styled support intake form captured',
              ],
      pending: [
        'Unattended live 72/120/168-hour closure and reopen integration remains approval- and evidence-gated',
        'Exact reply-to-opportunity/cycle attribution and permanent duplicate-event guards require additional live integration',
      ],
    },
    evidenceNote:
      'Synthetic demonstration records and controlled email tests. Offline tests are separate from live production validation; workflow screenshots show configured Draft workflows, not a published unattended service.',
    screenshots: [
      { title: 'Branded FlowDesk intake', description: 'Illustrative intake design reference; not a claim of a live captured form.', image: '/projects/flowdesk/support-form-showcase.webp', label: 'Design concept', group: 'experience' },
      { title: 'GoHighLevel pipeline', description: 'Actual CRM opportunity board with support lifecycle stages.', image: '/projects/flowdesk/crm-pipeline-board.webp', label: 'GHL CRM', group: 'operations' },
      { title: 'Eight workflow overview', description: 'Saved workflow inventory in Draft state.', image: '/projects/flowdesk/crm-workflows-list.webp', label: 'GHL Automation', group: 'automation' },
    ],
  },
  {
    slug: 'velora-aesthetics-crm-automation',
    title: 'Velora Aesthetics | CRM & Consultation Automation',
    badge: 'Consultation automation',
    status: 'Featured Case Study',
    image: '/projects/velora/screenshots/01-funnel-pages/velora-landing-hero-editor.png',
    description:
      'Aesthetics coordinators can see who is ready to book and who already has a consultation, so they can focus follow-up on open inquiries.',
    tools: ['GoHighLevel', 'CRM', 'Funnels', 'Automation', 'Calendars'],
    problem:
      'Consultation inquiries, lead qualification, calendar bookings, and follow-ups are harder to coordinate when records and steps are disconnected.',
    solution:
      'I connected a branded funnel to a structured pipeline, native qualification rules, a consultation calendar, and lifecycle workflows, to connect inquiries with consultation booking and confirmation.',
    workflow: [
      'Inquiry Submitted',
      'Contact & Opportunity Created',
      'Qualified for Consultation',
      'Invitation Delivered',
      'Appointment Booked',
      'Confirmation Delivered',
    ],
    screenshots: [
      {title: 'Landing Page', description: 'Real branded inquiry landing page.'},
      {title: 'CRM Qualification', description: 'Qualification logic, stage movement, and eligibility guard.'},
      {title: 'Booking Confirmation', description: 'Verified appointment, redirect, and email delivery.'},
    ],
  },
  {
    slug: 'camera-rental-booking-automation',
    title: 'Camera Rental Booking & Automation System',
    badge: 'Workflow concept / Camera rentals',
    status: 'System Design',
    description: 'A proposed GoHighLevel process for owner-run rental counters. Separating a request from a confirmed pickup could spare renters a wasted trip and staff a last-minute scramble for gear.',
    tools: ['GoHighLevel', 'Forms', 'Calendars', 'Pipelines'],
    problem: 'One employee agrees to a weekend pickup in chat while another is still waiting for the previous renter to return the kit. A deposit receipt alone cannot tell the team whether the camera is ready.',
    solution: 'Keep requests pending until staff check the equipment calendar and payment evidence. Only approved reservations would receive pickup details, giving the counter a reliable list to prepare from.',
    flowIntro: 'Walk through a proposed rental from the first message to the return. These are design decisions for a future build.',
    workflow: [
      { title: 'Inquiry', detail: 'A renter names the kit and rental dates. Staff record the request without promising inventory.' },
      { title: 'Rental form', detail: 'Collect a pickup time and return plan. Ask for missing details before moving on.' },
      { title: 'Availability', detail: 'Staff check the planned return and turnaround time. If the kit is unavailable, offer a different date or camera.' },
      { title: 'Payment review', detail: 'The counter checks the agreed deposit against payment records. A mismatch keeps the request pending.' },
      { title: 'Confirmation', detail: 'An employee confirms the reservation only after the checks pass and records who approved it.' },
      { title: 'Pickup reminder', detail: 'A reminder would use the confirmed time and location. A cancellation should stop the reminder.' },
      { title: 'Return', detail: 'After the equipment comes back, staff check its condition and follow up on missing items before making it available again.' },
    ],
    evidenceNote: 'No live booking, payment or inventory integration is demonstrated here. The separate CSQUARED project shows a controlled intake test.',
    screenshots: [
      { title: 'Complete requests', description: 'Count how often staff must contact a renter again for missing dates or equipment details.' },
      { title: 'Availability checks', description: 'Review requests changed because a kit was still on hire or under inspection.' },
      { title: 'Deposit exceptions', description: 'Check whether staff can find unresolved payments before confirming pickup.' },
      { title: 'Pickup changes', description: 'Compare last-minute corrections per confirmed rental with the current chat process.' },
    ],
    pilot: { title: 'What has to happen before pickup?', prompt: 'Share your turnaround times, deposit rules and handover checklist. I can design a pilot for one equipment category.' },
  },

  {
    slug: 'csquared-crm-sales-automation',
    title: 'CSQUARED | Camera Rental CRM & Intake Automation',
    badge: 'Camera Rental CRM & Automation',
    status: 'GHL CRM & Workflow Design',
    description:
      'Camera rental staff can review dates and handover details in one CRM record before promising gear or requesting a deposit.',
    tools: ['GoHighLevel', 'CRM', 'Guarded Workflows', 'Supabase'],
    image: '/projects/csquared/csquared-card-preview.webp',
    heroImage: '/projects/csquared/csquared-hero-showcase.webp',
    heroCaption: 'Custom project illustration based on the CSQUARED design; actual GHL screenshots are shown in the evidence gallery.',
    problem:
      'Rental inquiries contain equipment, dates, handover choices, and customer details that must be tracked reliably. Capturing a request should not accidentally confirm availability, payment, or a booking.',
    solution:
      'I built a branded rental-intake funnel and configured the GHL CRM, pipelines, custom fields, rental calendar, and 13 draft workflows. A controlled synthetic inquiry demonstrated the intake-to-opportunity path; Workflow 01 uses an exact guard to create an internal HOLD task. The separate PostgreSQL integration is designed to reject unverified source associations.',
    flowIntro:
      'The steps below describe the verified synthetic intake and HOLD path. They are not a live booking or payment journey.',
    workflow: [
      'Rental inquiry submitted (synthetic Meetup test)',
      'GHL contact and New Inquiry opportunity created',
      'Workflow 01 applies an exact synthetic-test guard',
      'Internal HOLD task references native opportunity ID',
      'Request remains unconfirmed — no booking or payment',
    ],
    verification: {
      completed: [
        'Eight configured GHL funnel steps and archived customer-facing page design previews',
        'Sales & Booking and Rental Operations pipelines, custom fields, and rental calendar',
        'Controlled synthetic form submission and matching CRM opportunity',
        'Workflow 01 guarded internal HOLD action evidenced by synthetic execution logs; 13 workflows retained in Draft',
        'Supabase schema migrations verified and an offline exact-record integration design prepared',
      ],
      pending: [
        'Authenticated end-to-end GHL-to-Supabase ingestion and database owner attestation',
        'Final form-rule equivalence and opportunity field-value verification',
        'Eleven later-stage workflow drafts still lack configured entry triggers; identity, payment, handover and inspection automation not validated',
        'Operational availability checks, bookings, payment processing, and inventory reservations',
      ],
    },
    evidenceNote:
      'Customer-facing images are offline design previews reconstructed from preserved GHL page sources. CRM, workflows, forms and execution logs are genuine GHL screenshots captured October 30, 2026; private test contact details were redacted. No live booking, payment, or hosted ingestion is claimed.',
    screenshots: [
      {
        title: 'Branded camera-rental landing',
        description: 'Offline reconstructed landing-page design, demonstrating the product offer and request-first call to action.',
        label: 'Offline design preview',
        group: 'experience',
        image: '/projects/csquared/preview-landing.webp',
      },
      {
        title: 'Rental planner & cost estimate',
        description: 'Handover date/time, duration and Meetup selection with an explanatory estimate. This is not live availability.',
        label: 'Offline design preview',
        group: 'experience',
        image: '/projects/csquared/preview-rental-planner.webp',
      },
      {
        title: 'Application & review process',
        description: 'Explains why requests, identity review, payment checks and actual reservations are separate decisions.',
        label: 'Offline design preview',
        group: 'experience',
        image: '/projects/csquared/preview-application-process.webp',
      },
      {
        title: 'Rental agreement overview',
        description: 'Archived agreement-page visual; signing is unavailable and the legal text still requires owner review.',
        label: 'Offline design preview',
        group: 'experience',
        image: '/projects/csquared/preview-agreement.webp',
      },
      {
        title: 'Identity review stage',
        description: 'Identity requirements and human review presented without claiming automated verification.',
        label: 'Offline design preview',
        group: 'experience',
        image: '/projects/csquared/preview-identity.webp',
      },
      {
        title: 'Deposit review stage',
        description: 'Draft deposit step. Payment collection and automated verification are not active.',
        label: 'Offline design preview',
        group: 'experience',
        image: '/projects/csquared/preview-deposit.webp',
      },
      {
        title: 'Confirmation gate',
        description: 'Draft customer-facing confirmation screen that makes no camera reservation.',
        label: 'Offline design preview',
        group: 'experience',
        image: '/projects/csquared/preview-confirmation.webp',
      },
      {
        title: 'GoHighLevel inquiry form',
        description: 'Existing native request form layout with renter and handover preferences.',
        label: 'GHL form capture',
        group: 'operations',
        image: '/projects/csquared/native-inquiry-form.webp',
      },
      {
        title: 'Sales & Booking pipeline',
        description: 'Seven configured CRM stages; synthetic inquiry visible in New Inquiry.',
        label: 'GHL configuration',
        group: 'operations',
        image: '/projects/csquared/sales-booking-pipeline.webp',
      },
      {
        title: 'Rental Operations pipeline',
        description: 'Separate eight-stage operations board; no opportunity was shown in this view.',
        label: 'GHL configuration',
        group: 'operations',
        image: '/projects/csquared/rental-operations-pipeline.webp',
      },
      {
        title: 'Rental record custom fields',
        description: 'Structured field definitions for dates, status, IDs, incidents, late fees and return handling.',
        label: 'GHL configuration',
        group: 'operations',
        image: '/projects/csquared/rental-custom-fields.webp',
      },
      {
        title: 'Controlled synthetic opportunity',
        description: 'One test opportunity preserved as New Inquiry / Open with FORM source and no confirmed booking; contact details redacted.',
        label: 'GHL synthetic test · redacted',
        group: 'operations',
        image: '/projects/csquared/synthetic-opportunity-redacted.webp',
      },
      {
        title: 'Rental calendar configuration',
        description: 'Existing CSQUARED calendar view; screenshot does not verify booking automation.',
        label: 'GHL configuration',
        group: 'operations',
        image: '/projects/csquared/rental-calendar.webp',
      },
      {
        title: 'Workflow 01 — guarded intake',
        description: 'Opportunity creation trigger, exact synthetic-match gate and internal HOLD task; identifying test condition redacted.',
        label: 'GHL builder · controlled path',
        group: 'automation',
        image: '/projects/csquared/workflow-01-builder-redacted.webp',
      },
      {
        title: 'Workflow 01 — execution evidence',
        description: 'Executed internal HOLD task and finished historical test path. No customer notification or reservation was performed.',
        label: 'GHL execution logs',
        group: 'automation',
        image: '/projects/csquared/workflow-01-execution.webp',
      },
      {
        title: 'Workflow 07 — identity queue',
        description: 'Document-status trigger and internal identity-review task illustrate how staff can be assigned sensitive verification work. This path has not been execution-tested.',
        label: 'GHL builder · Review design',
        group: 'automation',
        image: '/projects/csquared/workflow-07-builder.webp',
      },
    ],
  },

  {
    slug: 'b2b-agency-sales-pipeline',
    title: 'B2B Agency Sales Pipeline',
    badge: 'Workflow concept / Agency sales',
    status: 'System Design',
    description: 'A proposed pipeline for small B2B agencies where founders sell alongside client work. Each open proposal would have an owner and a next action so promising conversations are less likely to go quiet.',
    tools: ['GoHighLevel', 'Pipelines', 'Email', 'Automation'],
    problem: 'A founder sends a proposal and returns to delivery work. The account manager assumes someone else followed up. By the next sales meeting, nobody remembers the buyer’s decision date.',
    solution: 'Record the owner, buyer’s timeline and next step together. A due reminder would bring an unanswered proposal back to the seller, who decides whether to call, revise the scope or close the deal.',
    flowIntro: 'Follow one proposed agency sale. A reply should pause scheduled outreach so the seller can address the buyer’s actual question.',
    workflow: [
      { title: 'New lead', detail: 'Capture the company, point of contact and service requested. Check for an existing opportunity before assigning an owner.' },
      { title: 'First contact', detail: 'The owner reviews fit and offers a discovery call. If the brief falls outside the agency’s scope, record why and stop.' },
      { title: 'Discovery call', detail: 'The buyer chooses a time. The seller records scope, budget and who will make the decision.' },
      { title: 'Proposal sent', detail: 'Add the proposal date, owner and agreed review date so a teammate can cover the next conversation.' },
      { title: 'Follow-up', detail: 'If the review date passes without a reply, remind the owner. A reply or changed timeline should pause the reminder.' },
      { title: 'Decision', detail: 'Mark the deal won or lost. A win prompts a delivery handoff. A loss records the reason and ends sales reminders.' },
    ],
    evidenceNote: 'This is a proposed process. A pilot would need to confirm reminder timing, reply handling and the handoff to delivery.',
    screenshots: [
      { title: 'Ownership', description: 'Count open proposals without a named seller or review date.' },
      { title: 'First contact', description: 'Compare how long a new inquiry waits for a personal reply.' },
      { title: 'Discovery', description: 'Check whether each completed call leaves the seller with an agreed next step.' },
      { title: 'Proposal follow-up', description: 'Track overdue follow-ups and any reminders sent after a buyer responded.' },
    ],
    pilot: { title: 'Where do your proposals stall?', prompt: 'Show me your sales stages and how you agree on the next contact date. I can tailor a pipeline to the way your team sells.' },
  },
]
