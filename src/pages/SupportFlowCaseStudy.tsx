import SupportFlowScrollStory from './SupportFlowScrollStory'
import { Link } from 'react-router-dom'
import WhatsAppContact from '../components/WhatsAppContact'
import { SystemOverview, IntakeAndRouting, AutomationLibrary, RegisterAndSla } from './SupportFlowBlueprint'
import WorkflowExplorer from '../components/workflow/WorkflowExplorer'
import { supportFlowWorkflow } from '../data/supportFlowWorkflow'
import './StudioPortfolio.css'
import './SupportFlowCaseStudy.css'

const base = '/projects/supportflow/'

const stages = [
  { label: 'Request', actor: 'Customer', title: 'Start with one request.', copy: 'A customer describes the issue once. SupportFlow validates the details and creates a unique ticket reference, so the request has a place to go instead of getting lost in an inbox.', event: 'Request registered', records: [['Ticket reference', 'Created'], ['Category', 'Technical'], ['Priority', 'High']], image: 'request-receipt.webp', alt: 'Actual SupportFlow form result with private identifiers redacted', caption: 'Actual request form' },
  { label: 'Assign', actor: 'SupportFlow', title: 'Put the right person in charge.', copy: 'SupportFlow categorizes the request, sets service deadlines, assigns the configured staff member, creates the Trello card and registers it in Google Sheets. The customer receives an acknowledgment automatically.', event: 'Acknowledgment delivered', records: [['Responsible owner', 'Assigned'], ['Trello / Sheets', 'Registered'], ['Response target', '1 hour for High']], image: 'receipt-ack.webp', alt: 'Actual acknowledgment email confirming category, priority, owner and response deadline', caption: 'Actual acknowledgment email' },
  { label: 'Track', actor: 'Support team + SupportFlow', title: 'Keep everyone on the same page.', copy: 'Your team works in Trello. When staff move the ticket to In Progress, SupportFlow detects the change, updates the register, records the observed first response and informs the customer.', event: 'Progress update delivered', records: [['Ticket status', 'In Progress'], ['First response', 'Recorded'], ['Customer update', 'Sent automatically']], image: 'receipt-progress.webp', alt: 'Actual customer email stating that the support request is in progress', caption: 'Actual progress email' },
  { label: 'Resolve', actor: 'Support team + SupportFlow', title: 'Close the loop with a real answer.', copy: 'Staff enter the outcome and move the ticket to Resolved. SupportFlow synchronizes the resolution details and sends the customer the explanation written by staff — not a generic closing message.', event: 'Resolution delivered', records: [['Ticket status', 'Resolved'], ['Resolution', 'Synchronized'], ['Customer update', 'Sent automatically']], image: 'receipt-resolution.webp', alt: 'Actual resolution email containing the staff-recorded resolution', caption: 'Actual resolution email' },
] as const

const benefits = [
  { number: '01', title: 'For your customers', headline: 'No more wondering what happened.', copy: 'Customers receive a reference, a response target and updates at important stages of their request. They can understand what is happening without repeatedly asking for the latest status.', items: ['Automatic acknowledgment', 'Progress notification', 'Meaningful resolution email'] },
  { number: '02', title: 'For your support team', headline: 'Do the work. Leave the coordination to SupportFlow.', copy: 'Route Billing, Account, Technical and General requests to configured staff, prioritize work from Low to Critical and keep the register in sync. Staff stay in the board they already know.', items: ['Structured intake and assignment', 'Priority and deadlines', 'Automatic record synchronization'] },
  { number: '03', title: 'For your business', headline: 'Make responsibility visible.', copy: 'One reference connects the request, board, register and messages. Monitor deadlines and eligible escalations; persistent state, duplicate protection and verified writes help keep failures visible and recoverable.', items: ['Traceable ticket records', 'SLA monitoring', 'Controlled delivery and recovery'] },
] as const

export default function SupportFlowCaseStudy() {
  return <main className="studio-archive sf-case">
    <div className="portfolio-home-section sf-shell">
      <Link to="/work?category=automation" className="sf-back">← All automation projects</Link>
      <header className="sf-hero">
        <div className="sf-hero-copy">
          <p className="sf-kicker">SupportFlow / Customer support operations</p>
          <h1>Every request.<br/>Accounted for.</h1>
          <p className="sf-lead">Give your team a better way to manage customer support. SupportFlow handles ticket intake, assignment, tracking and customer updates, so your staff can focus on solving the issue.</p>
          <div className="sf-hero-meta" aria-label="Connected platforms"><span>n8n</span><span>Trello</span><span>Google Sheets</span><span>Gmail</span></div>
          <div className="sf-actions">
            <Link className="sf-cta" to="/#contact">Discuss your support system <span aria-hidden="true">↗</span></Link>
            <a className="sf-link" href="#supportflow-journey">See customer journey <span aria-hidden="true">↓</span></a>
          </div>
          <p className="sf-hero-note"><span aria-hidden="true"/> Customer intake · Staff coordination · Automated follow-ups</p>
        </div>
        <figure className="sf-hero-visual">
          <img src={base + 'hero-supportflow.webp'} width={1536} height={1024} alt="SupportFlow concept artwork illustrating support intake, Trello ticket management, a Google Sheets register and automatic Gmail updates" fetchPriority="high" />
          <figcaption><span>SupportFlow · conceptual product visual</span><span>Actual product screenshots below ↓</span></figcaption>
        </figure>
      </header>
      <nav className="sf-blueprint-nav sf-reveal" aria-label="SupportFlow page contents"><span>Explore the build</span><a href="#supportflow-system">System</a><a href="#supportflow-intake">Intake</a><a href="#supportflow-journey">Journey</a><a href="#supportflow-workflow">Automations</a><a href="#supportflow-data">Data &amp; SLA</a><a href="#supportflow-usecases">Use cases</a></nav>

      <section className="sf-section sf-problem" aria-labelledby="sf-problem-title">
        <div className="sf-section-heading sf-reveal"><p className="sf-kicker">01 / Why it matters</p><h2 id="sf-problem-title">Your support team shouldn't be spending its day chasing tickets.</h2></div>
        <div className="sf-problem-detail sf-reveal"><p>When requests arrive in different places, staff have to copy information, assign work manually, keep spreadsheets current and remember to send updates. The customer waits while the team coordinates.</p><div className="sf-comparison"><div><span>Before</span><p>Scattered requests<br/>Manual handoffs<br/>Unclear progress</p></div><span className="sf-comparison-arrow" aria-hidden="true">→</span><div><span>With SupportFlow</span><p>One ticket reference<br/>Clear ownership<br/>Automatic updates</p></div></div></div>
      </section>

      <SystemOverview />
      <IntakeAndRouting />

      <section className="sf-section sf-journey-section" id="supportflow-journey" aria-label="Customer communication">
        <SupportFlowScrollStory kind="journey" eyebrow="04 / Customer communication" title="From first request to real resolution." intro="The actual support form and customer emails, connected through one ticket." steps={stages.map((s,i) => ({ label:s.label, detail:['Customer submits the issue','Acknowledgment delivered','Progress update sent','Resolution email delivered'][i], icon:['form','mail','board','check'][i] }))} render={index => {
          const stage = stages[index]
          return <><div className="sf-journey-copy"><p className="sf-kicker">{stage.event}</p><h3>{stage.title}</h3><p>{stage.copy}</p></div><figure className="sf-stage-evidence"><div className="sf-evidence-frame"><img src={base + stage.image} alt={stage.alt}/></div><figcaption><span>{stage.caption}</span><a href={base + stage.image} target="_blank" rel="noopener noreferrer">Open full screenshot ↗</a>{index === 2 && <a href={base + 'staff-ticket.webp'} target="_blank" rel="noopener noreferrer">View actual staff ticket ↗</a>}</figcaption></figure></>
        }} />
      </section>

      <section className="sf-section sf-workflow-section" id="supportflow-workflow" aria-labelledby="sf-workflow-title">
        <div className="sf-section-heading sf-heading-split sf-reveal"><div><p className="sf-kicker">05 / Automation blueprint</p><h2 id="sf-workflow-title">See every automation in motion.</h2></div><p>Play a scenario or select any step to see what SupportFlow does next. Discover how it handles urgent issues, duplicate requests, missed deadlines and interrupted integrations.</p></div>
        <div className="sf-reveal"><WorkflowExplorer model={supportFlowWorkflow} hideStepArrows /></div>
        <AutomationLibrary />
      </section>

      <RegisterAndSla />

      

      <section className="sf-section sf-benefits-section" aria-labelledby="sf-benefits-title">
        <div className="sf-section-heading sf-reveal"><p className="sf-kicker">07 / Who benefits</p><h2 id="sf-benefits-title">Better support for everyone involved.</h2></div>
        <div className="sf-benefit-list">{benefits.map(item => <article key={item.number} className="sf-benefit sf-reveal"><div className="sf-benefit-index"><span>{item.number}</span><p>{item.title}</p></div><div className="sf-benefit-copy"><h3>{item.headline}</h3><p>{item.copy}</p></div><ul>{item.items.map(text => <li key={text}>{text}</li>)}</ul></article>)}</div>
      </section>

      <section className="sf-section sf-usecases" id="supportflow-usecases" aria-labelledby="sf-usecases-title">
        <div className="sf-section-heading sf-heading-split sf-reveal"><div><p className="sf-kicker">08 / Where it fits</p><h2 id="sf-usecases-title">Different requests.<br/>One organized process.</h2></div><p>Adapt the support categories, owners and service targets to the way your business works.</p></div>
        <div className="sf-usecase-list sf-reveal">
          {[
            ['Agencies & IT teams', 'Client reports a broken integration', 'Route technical issues to a specialist, track the deadline and notify the client when the fix is ready.'],
            ['Online stores & service businesses', 'Customer asks about an invoice or refund', 'Send billing inquiries to the configured owner and keep the request traceable until staff record the answer.'],
            ['Small support teams', 'Customer needs help accessing an account', 'Give account requests a responsible owner and a consistent follow-up process.'],
          ].map(([type, request, outcome]) => <article key={type}><p className="sf-kicker">{type}</p><h3>{request}</h3><p>{outcome}</p></article>)}
        </div>
      </section>

      <section className="sf-section sf-closing" aria-labelledby="sf-close-title"><div className="sf-section-heading sf-reveal"><p className="sf-kicker">09 / Adapt it to your business</p><h2 id="sf-close-title">Let's make your support process work better.</h2></div><div className="sf-closing-copy sf-reveal"><p>Tell me how requests reach your business, who handles them and what customers need to hear. I can adapt the workflow to your categories, staff responsibilities and service targets.</p><Link className="sf-cta" to="/#contact">Discuss your requirements <span aria-hidden="true">↗</span></Link><p className="sf-caption">Available as a local working prototype. Public intake, real customer delivery and deployment can be scoped for your business. Incoming email replies are handled by staff, not automatically ingested by the current build.</p><Link className="sf-link" to="/work?category=automation">Explore more automation projects ↗</Link></div></section>
    </div>
    <WhatsAppContact />
  </main>
}
