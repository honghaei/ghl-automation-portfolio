import WorkflowExplorer from '../components/workflow/WorkflowExplorer'
import { dentalFlowWorkflow } from '../data/automationWorkflows'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import WhatsAppContact from '../components/WhatsAppContact'
import './StudioPortfolio.css'
import './DentalFlowCaseStudy.css'

const base = '/projects/dentalflow/'
const website = 'https://dentalflow-ai-portfolio.vercel.app/'
const gallery = [
  { file: 'portfolio-cover.webp', title: 'Amihan Dental Studio', detail: 'Actual deployed clinic website with the Talk to Cassidy launcher.' },
  { file: 'voice-interface.webp', title: 'Voice receptionist', detail: 'The updated consent-based call interface, ready for a live conversation.' },
  { file: 'chat-interface.webp', title: 'Direct text chat', detail: 'The latest interface starts a text session on the first message after consent; no separate Start Chat button.' },
  { file: 'services.webp', title: 'Clinic service catalog', detail: 'Service descriptions and appointment durations in the refined customer website.' },
  { file: 'service-selection.webp', title: 'Choose your care', detail: 'The updated three-step booking form with service and dentist selection.' },
  { file: 'live-chat-booking.webp', title: 'AI-assisted booking', detail: 'An earlier hosted text session prepared a consultation, followed by explicit website confirmation. Contact details are masked.' },
  { file: 'booking-form.webp', title: 'Direct booking', detail: 'The regular website form shows available appointment times for a selected service and dentist.' },
  { file: 'confirmed-booking.webp', title: 'Booking confirmed', detail: 'A genuine hosted booking returned a confirmed appointment and a private management action.' },
  { file: 'rescheduled-booking.webp', title: 'Voice-assisted reschedule', detail: 'A completed change to the existing appointment, reflected in Calendar and Sheets.' },
  { file: 'rescheduling-email.webp', title: 'Transactional email', detail: 'The matching rescheduling notice received in the approved test Inbox.' },
  { file: 'cancelled-booking.webp', title: 'Appointment cancelled', detail: 'The private appointment page shows the completed cancellation of a fictional booking.' },
]

const walkthroughGroups = [ { title: 'Discover & ask', start: 0, end: 4 }, { title: 'Book a visit', start: 4, end: 8 }, { title: 'Manage appointments', start: 8, end: 11 } ] as const

const features = [
  ['01', 'Respond to inquiries naturally', 'Give patients a choice of voice or chat for service questions and scheduling, with direct messaging after consent.'],
  ['02', 'Turn inquiries into appointments', 'Check real calendar availability before offering a time. Let patients book, reschedule or cancel without lengthy back-and-forth.'],
  ['03', 'Keep patients in control', 'Patients see the details and approve the appointment before it is saved, reducing misunderstandings and unintended changes.'],
  ['04', 'Keep your team in sync', 'Connect the calendar, appointment register and customer emails so staff do not have to update each system manually.'],
  ['05', 'Make appointment changes easy', 'Give patients a private link to manage their own appointment without creating another account or contacting reception.'],
  ['06', 'Reduce avoidable operational errors', 'Verify changes before sending notifications, protect against duplicate operations and stop safely when an outcome is uncertain.'],
]

function Architecture() {
  return <div className="df-architecture" aria-label="System architecture">
    <div className="df-arch-customer"><strong>Customer website</strong><span>React · TypeScript · Vercel</span></div>
    <div className="df-arch-branches">
      <div className="df-arch-node"><small>Conversation</small><strong>Cassidy / ElevenLabs</strong><span>Consented voice and text · client tools</span></div>
      <div className="df-arch-node"><small>Appointment authority</small><strong>Python API / Railway</strong><span>Explicit confirmation · persistent SQLite</span></div>
    </div>
    <p className="df-arch-arrow">Authenticated relay · scoped durable jobs</p>
    <div className="df-arch-node df-arch-local"><small>Owner-operated local runtime</small><strong>Windows worker → Docker n8n</strong><span>Private credentials · coordinated provider operations</span></div>
    <div className="df-arch-integrations">
      <div><strong>Google Calendar</strong><span>Availability & events</span></div>
      <div><strong>Google Sheets</strong><span>Appointment register</span></div>
      <div><strong>Gmail</strong><span>Lifecycle notifications</span></div>
    </div>
  </div>
}

export default function DentalFlowCaseStudy() {
  const [active, setActive] = useState(0)
  const current = gallery[active]
  const group = walkthroughGroups.find(g => active >= g.start && active < g.end) ?? walkthroughGroups[0]
  return <main className="studio-archive studio-dental-case df-case">
    <div className="portfolio-home-section">
      <Link to="/work?category=automation" className="studio-text-link">← AI & workflow automation</Link>
      <div className="df-hero-grid">
      <header className="studio-archive-head df-heading">
        <p className="portfolio-home-eyebrow">Featured project / AI & workflow automation</p>
        <h1>DentalFlow AI</h1>
        <p className="df-subtitle">Let patients book while reception is busy.</p>
        <p>At a small dental practice, a call to change a visit can interrupt check-in. DentalFlow lets patients ask about services by voice or chat, choose an available time and confirm changes themselves. Reception can stay with the patient at the desk.</p>
        <div className="df-actions">
          <a className="portfolio-primary-btn" href={website} target="_blank" rel="noopener noreferrer">Visit deployed website ↗</a>
          <a className="portfolio-secondary-btn" href="#dentalflow-demo">Watch the recorded demo ↓</a>
          <a className="portfolio-secondary-btn" href="#dentalflow-workflow">Explore the workflow ↓</a>
        </div>
        <p className="df-demo-note">Fictional clinic demo. The recording works anytime. Live scheduling requires the owner’s computer to be online.</p>
      </header>

      <figure className="df-hero-visual">
        <img src={base + 'showcase-cover.webp'} width={1448} height={1086} alt="Illustrated DentalFlow AI product showcase with Amihan branding, a voice receptionist and appointment booking cards" />
        <figcaption><span>DentalFlow AI · conceptual product cover</span><span>Actual product recording below</span></figcaption>
      </figure>
      </div>
      <div className="df-metrics">
        <div><strong>3</strong><span>Self-service appointment actions</span><small>Book · reschedule · cancel</small></div>
        <div><strong>3</strong><span>Automated email types</span><small>Confirmation · reschedule · cancellation</small></div>
        <div><strong>2</strong><span>AI interaction modes</span><small>Voice · text chat</small></div>
        <div><strong>3</strong><span>Connected Google services</span><small>Calendar · Sheets · Gmail</small></div>
      </div>

      <section className="df-section df-recording" id="dentalflow-demo">
        <p className="portfolio-home-eyebrow">Watch the product in action</p>
        <h2>From a conversation to a confirmed visit.</h2>
        <div className="df-video-card">
          <div className="df-video-top"><span>LIVE PRODUCT RECORDING</span><span>2:22 · Voice &amp; booking</span></div>
          <video controls playsInline preload="none" poster={base + 'demo-poster.webp'} aria-label="Cassidy voice receptionist and appointment booking demonstration">
            <source src={base + 'cassidy-demo.mp4'} type="video/mp4" />
            Your browser does not support embedded video. <a href={base + 'cassidy-demo.mp4'}>Open the recording</a>.
          </video>
          <div className="df-video-summary">
            <div><strong>01 / Ask Cassidy</strong><span>Explore dental services through natural voice interaction.</span></div>
            <div><strong>02 / Find a time</strong><span>Request a consultation and hear available appointment slots.</span></div>
            <div><strong>03 / Confirm</strong><span>Review the website card and see the confirmed booking.</span></div>
          </div>
          <p className="df-video-note">Edited from an actual December 8 demonstration. Contact-entry, Inbox and lengthy processing portions are omitted; the final review and result excerpts are muted. No live session is needed to play this recording.</p>
        </div>
      </section>

      <div className="studio-case-grid df-overview">
        <section><p className="portfolio-home-eyebrow">01 / The business challenge</p><h2>One change can mean three updates.</h2><p>When a patient needs a later time, a receptionist may trade messages, move the calendar event, edit the appointment list and email the new details. Miss one step and the desk and patient may expect different times.</p></section>
        <section><p className="portfolio-home-eyebrow">02 / The business solution</p><h2>The patient approves the new time.</h2><p>Cassidy checks the calendar and offers alternatives if a slot is taken. The patient reviews the change on the website. The system checks the updated calendar and register before queuing email. An uncertain update stops for review.</p></section>
      </div>

      <section className="df-section" id="dentalflow-workflow">
        <p className="portfolio-home-eyebrow">03 / Interactive workflow</p>
        <h2>How DentalFlow AI works</h2>
        <p className="df-body">Try an unavailable slot or leave a booking unconfirmed. The simulation shows why a conversation alone cannot reserve a time.</p>
        <WorkflowExplorer model={dentalFlowWorkflow} />
      </section>

      <section className="df-section">
        <p className="portfolio-home-eyebrow">04 / What your business gains</p>
        <h2>Fewer calls to arrange a visit.</h2>
        <div className="df-feature-grid">{features.map(([num, title, desc]) =>
          <article key={num}><span className="df-index">{num}</span><h3>{title}</h3><p>{desc}</p></article>
        )}</div>
      </section>

      <section className="df-section">
        <p className="portfolio-home-eyebrow">05 / Connected systems</p>
        <h2>Your customer experience and business records, connected.</h2>
        <Architecture />
        <p className="df-body">The receptionist does not directly commit an appointment. The backend enforces ownership and confirmation, tracks persistent intent and versioned records, and coordinates independent provider readbacks through the private owner worker. Emails are queued after the verified appointment change; accepted or uncertain sends are not blindly repeated.</p>
        <div className="df-tech">{['React', 'TypeScript', 'Vite', 'Python', 'SQLite', 'n8n', 'ElevenLabs', 'Docker', 'Google Calendar', 'Google Sheets', 'Gmail', 'Vercel', 'Railway'].map(tech => <span key={tech}>{tech}</span>)}</div>
      </section>

      <section className="df-section" id="dentalflow-evidence">
        <p className="portfolio-home-eyebrow">06 / Product walkthrough</p>
        <h2>See the real customer journey.</h2>
        <div className="df-walkthrough">
          <div className="df-walkthrough-groups" role="group" aria-label="Walkthrough chapters">{walkthroughGroups.map((g,i)=><button key={g.title} type="button" aria-pressed={g===group} onClick={()=>setActive(g.start)}><span>0{i+1}</span>{g.title}</button>)}</div>
          <div className="df-walkthrough-layout">
            <div className="df-walkthrough-index" role="group" aria-label="Select screenshot"><p className="df-walkthrough-count">Step {String(active+1).padStart(2,'0')} of {gallery.length}</p>{gallery.slice(group.start,group.end).map((shot,i)=><button type="button" key={shot.file} aria-pressed={active===group.start+i} onClick={()=>setActive(group.start+i)}><span>{String(group.start+i+1).padStart(2,'0')}</span>{shot.title}</button>)}</div>
            <figure className="df-walkthrough-visual" key={current.file} aria-live="polite"><a className="df-walkthrough-image" href={base+current.file} target="_blank" rel="noopener noreferrer" aria-label={'Open full image: '+current.title}><img src={base+current.file} alt={current.title}/></a><figcaption><div><strong>{current.title}</strong><p>{current.detail}</p></div><a className="studio-text-link" href={base+current.file} target="_blank" rel="noopener noreferrer">Open full image ↗</a></figcaption></figure>
          </div>
        </div>
      </section>

      <section className="df-section">
        <p className="portfolio-home-eyebrow">07 / Reception workload</p>
        <h2>What could a clinic get back?</h2>
        <div className="df-results">
          <article><h3>A quieter front desk</h3><p>Illustrative example — if 12 routine changes a day move to self-service and each avoids four minutes of staff work, that frees 48 minutes a day for check-in and patient questions.</p></article>
          <article><h3>Fewer calls to double-check</h3><p>Confirmation and change emails give patients a written record. Their private link shows the current appointment even when an older receipt still lists the original time.</p></article>
          <article><h3>A decision for the practice manager</h3><p>In a pilot, count completed self-service changes, calls that still need help and time spent fixing exceptions. Compare net staff time recovered with the cost of voice sessions and hosting.</p></article>
        </div>
        <p className="df-demo-note">The recording and screenshots use fictional appointments and actual integrations. The walkthrough illustrates customer and staff experiences rather than measured business savings.</p>
      </section>

      <section className="df-section df-limits">
        <p className="portfolio-home-eyebrow">08 / Bring this to your business</p>
        <h2>How does your practice handle a change of plans?</h2>
        <p>I can adapt the service list, dentist schedules and review rules to your practice. Amihan Dental Studio is a fictional example. Live demonstrations depend on an owner-operated PC, Docker, n8n and a worker, so continuous availability would require a different hosting setup.</p>
        <p>The demo covers booking, rescheduling and cancellation. Timed reminders and any effect on missed appointments remain untested. Voice timing and background audio depend on browser support.</p>
        <p>Fictional clinic and test records only. Do not enter real patient or sensitive medical information.</p>
        <div className="df-actions"><a className="portfolio-primary-btn" href={website} target="_blank" rel="noopener noreferrer">Explore DentalFlow AI ↗</a><Link className="portfolio-secondary-btn" to="/#contact">Discuss a solution for your business</Link></div>
      </section>
    </div>
    <WhatsAppContact />
  </main>
}
