import { useState } from 'react'
import SupportFlowScrollStory from './SupportFlowScrollStory'

const platforms = [
  {
    name: 'Customer form',
    label: '01 / Capture',
    role: 'A customer starts the request in one place.',
    summary: 'A simple intake form gives every request a clean starting point.',
    copy:
      'Customers describe the issue once. The form captures who is asking, what happened and how urgent it is — without scattered messages.',
    input: 'Customer name, email, subject, details and urgency',
    output: 'A valid request with its own ticket reference',
    value: 'Every request starts with a traceable reference.',
  },
  {
    name: 'Node.js + n8n',
    label: '02 / Coordinate',
    role: 'The automation layer decides what should happen next.',
    summary: 'The controller validates, routes and coordinates the work.',
    copy:
      'The engine validates requests, determines category and priority, assigns an owner and calculates service deadlines before coordinating the tools.',
    input: 'A newly accepted request or a scheduled observation',
    output: 'The next approved action for the ticket',
    value: 'This removes repetitive coordination work from your team.',
  },
  {
    name: 'Trello',
    label: '03 / Manage work',
    role: 'Staff work from the board they already understand.',
    summary: 'The support task becomes a visible staff ticket.',
    copy:
      'A Trello card carries the reference, subject, owner and deadline. Staff move it as work progresses; SupportFlow observes the changes.',
    input: 'Ticket identity, owner and deadlines',
    output: 'A staff-facing work item with a visible status',
    value: 'The team can focus on solving the issue instead of maintaining several systems by hand.',
  },
  {
    name: 'Google Sheets',
    label: '04 / Register',
    role: 'A single register keeps the operation visible.',
    summary: 'Every ticket is tracked in one reporting register.',
    copy:
      'One row per ticket tracks the issue, owner, service deadlines and outcome. The register reflects the same canonical ticket, not a separate record.',
    input: 'The current ticket state',
    output: 'A synchronized row for reporting and review',
    value: 'You get a readable register for follow-up, reporting and accountability.',
  },
  {
    name: 'Gmail',
    label: '05 / Communicate',
    role: 'Customers stay informed while the work is happening.',
    summary: 'Updates are sent at the moments that matter.',
    copy:
      'SupportFlow sends acknowledgment, progress and resolution emails from the actual ticket data, subject to the delivery policy.',
    input: 'A confirmed ticket event',
    output: 'A customer update or a staff alert',
    value: 'Customers get visibility without your team manually chasing every message.',
  },
] as const

const intakeFlow = [
  {
    number: '01',
    title: 'The customer explains the issue once.',
    copy:
      'The form asks for the essentials only: name, email, subject, details and urgency. This keeps the process simple for the customer while giving the business enough context to act.',
  },
  {
    number: '02',
    title: 'SupportFlow prepares the ticket automatically.',
    copy:
      'The system validates the request, creates a ticket reference, identifies the category and priority, chooses the configured owner and calculates the response and resolution targets.',
  },
  {
    number: '03',
    title: 'The request becomes work for the team.',
    copy:
      'A Trello card, a register row and the customer acknowledgment all come from the same ticket reference. Everyone sees the same request moving through the same process.',
  },
] as const

const automationHighlights = [
  ['Category', 'Billing, Account, Technical or General'],
  ['Priority', 'Critical, High, Normal or Low'],
  ['Owner', 'Configured responsible staff member'],
  ['First response target', 'Calculated at intake'],
  ['Resolution target', 'Calculated at intake'],
  ['Customer acknowledgment', 'Prepared from the same ticket record'],
] as const

const fields = [
  { label: 'Identity & request', entries: [ ['ticket_id','Stable reference for every connected record'],['customer_id','Identity derived from normalized email'],['customer_name','Customer-provided name'],['customer_email','Normalized contact address'],['subject','Request title'],['description','Original issue details'] ] },
  { label: 'Routing & lifecycle', entries: [ ['category','Billing, Account, Technical or General'],['priority','Critical, High, Normal or Low'],['assigned_owner','Configured responsible staff member'],['status','Current observed Trello stage'],['resolution_summary','Staff-recorded outcome'] ] },
  { label: 'Service clocks', entries: [ ['created_at','Original acceptance time'],['updated_at','Most recent canonical change'],['response_due_at','Original first-response deadline'],['resolution_due_at','Original resolution deadline'],['first_response_at','First observed In Progress time'],['resolved_at','Observed valid resolution time'],['closed_at','Observed terminal closure time'] ] },
  { label: 'Integration & delivery', entries: [ ['trello_card_id','Linked external card identifier'],['trello_url','Linked staff ticket URL'],['escalation_level','Current SLA escalation level'],['ack_delivery','Acknowledgment delivery state'],['last_sync_at','Most recent register synchronization'] ] },
] as const

const automations = [
  { title: 'Secure intake & duplicate protection', trigger: 'Customer submits the support form', system: 'Local form · Node.js · n8n intake', steps: [ ['Validate the request','Check required fields, email, length and the session-bound submission key. The local controller also checks readiness and operating policy.'], ['Resolve identity','Derive customer and ticket identities, then compare the request hash with any existing record.'], ['Branch on the result','Return the existing ticket for an exact replay; reject invalid or changed-content conflicts. Only a new valid request enters triage.'], ['Classify and persist','Apply category and urgency rules, select the configured owner, calculate deadlines and write the canonical ticket to Data Tables.'] ], outcome: 'A new ticket is accepted once, or an existing ticket is returned without creating another set of records.' },
  { title: 'Automatic registration & acknowledgment', trigger: 'New canonical ticket enters the worker queue', system: 'n8n provider step · Trello · Sheets · Gmail', steps: [ ['Find the card','Look up the exact ticket marker before attempting creation. An uncertain or conflicting identity is not blindly recreated.'], ['Create the staff task','Create the Trello card in New with the configured member, subject and deadline. Verify the returned identity.'], ['Register the ticket','Find the matching row in Tickets; append only when no existing row is present and creation is safe. Verify the write and synchronize card metadata.'], ['Notify the customer','Once registration settles, render the acknowledgment from the canonical event, check the delivery policy and send using one-use authorization.'] ], outcome: 'The same reference connects the staff card, spreadsheet record and customer acknowledgment.' },
  { title: 'Status synchronization & first response', trigger: 'Scheduled polling observes a staff change in Trello', system: 'Node.js scheduler · n8n · Trello · Sheets', steps: [ ['Read the card','Retrieve the known card and validate its board, identity marker and list. Map its list to a supported ticket status.'], ['Apply a valid transition','Reject unsupported transitions. When first observed In Progress, record the response timestamp; preserve the original deadline.'], ['Keep records aligned','Update the canonical ticket, synchronize the existing Sheet row and verify relevant provider writes. Unchanged observations skip redundant writes.'], ['Send eligible status update','Generate the status event and apply recipient, template, quota and one-use delivery checks.'] ], outcome: 'The team can work in Trello while the register and customer communication follow the observed changes.' },
  { title: 'Resolution & customer notification', trigger: 'Polling observes the card moved to Resolved', system: 'Trello · resolution parser · n8n · Sheets · Gmail', steps: [ ['Read staff resolution','Find exactly one dedicated resolution section, including supported Markdown-escaped headings.'], ['Validate the outcome','Reject missing, ambiguous, empty or placeholder summaries. Keep the original request separate from the staff resolution.'], ['Synchronize the existing record','Record the actual processing time, update the same Sheet row and mark the Trello due state complete. Verify writes.'], ['Deliver the result','Render the actual staff summary into the canonical resolution email and dispatch once if eligible.'] ], outcome: 'The customer receives the explanation written by staff and the original ticket retains its resolution history.' },
  { title: 'SLA observation & escalation', trigger: 'Scheduled polling checks an open ticket’s deadlines', system: 'Node.js · n8n rules · Trello · Sheets · Gmail', steps: [ ['Check response clock','Compare the current observation time with the original response target if no first response has been recorded.'], ['Check resolution clock','Compare the same observation with the original resolution target; Waiting for Customer does not pause the clock.'], ['Update escalation level','Increase the level when a new overdue condition is detected; update metadata and retain the original targets.'], ['Alert the responsible team','Create an eligible escalation event for the configured staff inbox, subject to the standing delivery policy.'] ], outcome: 'Overdue work becomes visible without falsely marking the issue as resolved or changing its original deadline.' },
  { title: 'Recovery & controlled delivery', trigger: 'An interrupted operation, invalid provider result or uncertain email', system: 'Durable journal · Data Tables · provider readback', steps: [ ['Preserve the intent','Record the operation, ticket identity and reserved budget before dispatch. Keep counters across restarts.'], ['Reconcile before writing','Look up existing card or row identity and read back known writes. Use bounded backoff for eligible transient uncertainty.'], ['Keep delivery controlled','Uncertain email sends are not automatically repeated as fresh sends; the system waits for a safe next action.'], ['Resume safely','Subsequent scheduled work continues from the durable state so the ticket can settle without inventing a second copy.'] ], outcome: 'Failures stay visible and recoverable without silently duplicating records or customer messages.' },
] as const

const targets = { Critical: ['15 min','4 hours'], High: ['1 hour','8 hours'], Normal: ['4 hours','24 hours'], Low: ['8 hours','72 hours'] } as const

function Heading({ number, eyebrow, title, copy }: { number: string; eyebrow: string; title: string; copy: string }) {
  return <div className="sf-section-heading sf-heading-split sf-reveal"><div><p className="sf-kicker">{number} / {eyebrow}</p><h2>{title}</h2></div><p>{copy}</p></div>
}

const systemSteps = platforms.map((item, i) => ({ label: item.name, detail: ['Collect the essentials','Validate and assign','Manage the work','Keep records in sync','Send customer updates'][i], icon: ['form','engine','board','sheet','mail'][i] }))
export function SystemOverview() {
  return <section className="sf-section sf-blueprint" id="supportflow-system" aria-label="SupportFlow system overview">
    <SupportFlowScrollStory kind="system" eyebrow="02 / System overview" title="Five tools. One support process." intro="One ticket reference connects the request, the staff task, the register and the customer updates." steps={systemSteps} render={index => {
      const platform = platforms[index]
      return <><p className="sf-kicker">{platform.name}</p><h3>{platform.role}</h3><p>{platform.copy}</p><dl className="sf-blueprint-io"><div><dt>What goes in</dt><dd>{platform.input}</dd></div><div><dt>What comes out</dt><dd>{platform.output}</dd></div></dl><p className="sf-story-value">{platform.value}</p></>
    }} />
  </section>
}

export function IntakeAndRouting() {
  return <section className="sf-section sf-blueprint" id="supportflow-intake" aria-label="SupportFlow intake overview">
    <Heading number="03" eyebrow="Intake overview" title="From customer message to assigned work." copy="Instead of asking clients to interpret routing rules, this section shows the simple business outcome: one request goes in, and a ready-to-work ticket comes out." />
    <div className="sf-intake-story sf-reveal">
      <div className="sf-intake-steps">
        {intakeFlow.map(step => <article key={step.number} className="sf-intake-step"><span>{step.number}</span><div><h3>{step.title}</h3><p>{step.copy}</p></div></article>)}
      </div>
      <figure className="sf-blueprint-figure sf-intake-figure"><img src="/projects/supportflow/request-receipt.webp" alt="Actual SupportFlow customer form and acceptance receipt" loading="lazy"/><figcaption><span>Actual local intake interface</span><a href="/projects/supportflow/request-receipt.webp" target="_blank" rel="noopener noreferrer">Open screenshot ↗</a></figcaption></figure>
    </div>
    <div className="sf-intake-summary sf-reveal">
      <div>
        <p className="sf-kicker">What SupportFlow decides automatically</p>
        <h3>The request is organized before staff ever touch it.</h3>
        <p>SupportFlow converts the submission into a structured ticket with routing, ownership and service targets already attached. That means the team receives something ready to act on, not just a raw message.</p>
      </div>
      <dl className="sf-blueprint-list">
        {automationHighlights.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>
    </div>
  </section>
}

export function AutomationLibrary() {
  const [active,setActive]=useState<number|null>(0)
  return <div className="sf-automation-library sf-reveal"><div className="sf-library-heading"><div><p className="sf-kicker">Automation library</p><h3>Open each sequence.</h3></div><p>These six sequences describe actual runtime behavior, not six separately published workflows. Inspect the trigger, actions, decision points and outcome.</p></div>{automations.map((item,i)=><div className="sf-automation" key={item.title}><button type="button" className="sf-automation-toggle" aria-expanded={active===i} aria-controls={'sf-auto-'+i} onClick={()=>setActive(active===i?null:i)}><span className="sf-auto-number">{String(i+1).padStart(2,'0')}</span><span><strong>{item.title}</strong><small>{item.trigger}</small></span><span aria-hidden="true">{active===i?'−':'+'}</span></button><div id={'sf-auto-'+i} hidden={active!==i} className="sf-automation-body"><div className="sf-automation-meta"><p className="sf-kicker">Execution context</p><p>{item.system}</p><p className="sf-kicker">Outcome</p><p>{item.outcome}</p></div><ol className="sf-automation-steps">{item.steps.map(([title,copy],j)=><li key={title}><span aria-hidden="true">{String(j+1).padStart(2,'0')}</span><div><h4>{title}</h4><p>{copy}</p></div></li>)}</ol></div></div>)}</div>
}

export function RegisterAndSla() {
  const [group,setGroup]=useState(0)
  return <section className="sf-section sf-blueprint" id="supportflow-data" aria-label="Ticket data and service deadlines">
    <Heading number="06" eyebrow="Data and SLA" title="A register your team can actually use." copy="One 23-column Google Sheets row captures identity, routing, service deadlines, lifecycle and integration references. Explore the actual schema, then see how deadlines are calculated."/>
    <div className="sf-register sf-reveal"><div className="sf-register-head"><div><p className="sf-kicker">Google Sheets / Tickets</p><h3>Actual register schema</h3></div><span>23 fields / A:W</span></div><div className="sf-routing-options" role="group" aria-label="Register field groups">{fields.map((item,i)=><button type="button" key={item.label} aria-pressed={group===i} onClick={()=>setGroup(i)}>{item.label}</button>)}</div><table className="sf-blueprint-table"><thead><tr><th scope="col">Field</th><th scope="col">What it stores</th></tr></thead><tbody key={group}>{fields[group].entries.map(([name,meaning])=><tr key={name}><th scope="row"><code>{name}</code></th><td>{meaning}</td></tr>)}</tbody></table><p className="sf-caption">Schema view, not a fabricated spreadsheet screenshot. Try the product demo below to see a sample synchronized register.</p></div>
    <div className="sf-sla sf-reveal"><div><p className="sf-kicker">Service-level agreement</p><h3>Give each priority its own clock.</h3><p>Targets are calculated at intake and retained throughout the ticket’s lifecycle. First response means the first observed In Progress state, not an email-reply timestamp. Overdue levels can produce a staff alert; waiting does not stop elapsed time.</p></div><table className="sf-blueprint-table"><thead><tr><th scope="col">Priority</th><th scope="col">Response</th><th scope="col">Resolution</th></tr></thead><tbody>{Object.entries(targets).map(([priority,[response,resolution]])=><tr key={priority}><th scope="row">{priority}</th><td>{response}</td><td>{resolution}</td></tr>)}</tbody></table></div>
  </section>
}
