import { Link, useParams } from 'react-router-dom'
import ScrollProcessTimeline from '../components/ScrollProcessTimeline'
import { funnels } from '../data/funnels'
import './FunnelCaseStudy.css'

type FunnelStory = {
  kicker: string
  headline: string
  highlight: string
  brief: [string, string]
  design: [string, string]
  pilot: [string, string]
  narrative: string
  businessProblem: string
  conversionGoal: string
  audienceExperience: string
  decisions: { title: string; body: string }[]
  captions: string[]
  buildNotes: string[]
  closing: string
}

const stories: Record<string, FunnelStory> = {
  'aura-skin-studio': {
    kicker: 'Skincare consultation / GoHighLevel',
    headline: 'Start with a concern,',
    highlight: 'then explore care.',
    brief: ['“Where do I start?”', 'is a useful inquiry.'],
    design: ['Give clients room', 'to explain.'],
    pilot: ['What would help', 'your front desk prepare?'],
    narrative: 'A first-time skincare client may know what bothers them without knowing which service to choose. AURA shows independent studios how to guide that visitor toward a more useful first conversation with reception.',
    businessProblem: 'A message asking “Which service should I book?” leaves the coordinator to ask about the concern, the service of interest and how the client would like to meet. Each missing detail adds another exchange.',
    conversionGoal: 'Help a visitor describe what they want from a consultation before the studio asks them to commit to a time.',
    audienceExperience: 'Visitors try sample choices and see which fields are required. The last page confirms the exercise is complete. No request reaches a clinic.',
    decisions: [
      { title: 'Introduce the practice', body: 'Warm ivory, burgundy and skincare photography carry the same studio identity from the landing page into the consultation step.' },
      { title: 'Ask for useful context', body: 'Separate questions for the concern and the service help a coordinator understand what the visitor wants to discuss.' },
      { title: 'Set expectations', body: 'The preview uses fictional contact details and disables free text. Visitors can test the process without sharing private information.' },
    ],
    captions: [
      'A visitor can explore the studio and find one clear invitation to start a consultation.',
      'Choose a sample skin concern, service interest and preferred consultation type. Missing choices prompt a correction.',
      'The completion page ends the demo without creating an appointment.',
      'Three linked GoHighLevel pages keep the studio introduction, sample request and completion message in order.',
    ],
    buildNotes: ['GoHighLevel funnel builder', 'Responsive landing and form pages', 'Custom branded styling', 'Connected three-step navigation', 'Sample-only interaction and validation'],
    closing: 'I can connect a studio’s own consultation choices to a staffed inbox or CRM. In a pilot, compare how many inquiries include enough detail for a first reply and how often reception has to ask for missing preferences.',
  },
  'forme-coaching': {
    kicker: 'Fitness coaching / GoHighLevel',
    headline: 'A better first call',
    highlight: 'starts before it rings.',
    brief: ['Make time for', 'the right conversation.'],
    design: ['Four questions', 'before a call.'],
    pilot: ['What do you ask', 'every prospect?'],
    narrative: 'Independent trainers often spend the start of a discovery call asking the same questions. FORME shows how a short application could give a coach the prospect’s goals and training background before they meet.',
    businessProblem: 'A direct message asking about rates gives a coach little to go on. The prospect may want a format the coach does not offer, and neither person finds out until the call.',
    conversionGoal: 'Give prospects enough context to decide whether to apply and coaches a consistent starting point for a conversation about fit.',
    audienceExperience: 'Prospects try sample answers and complete the exercise. A real coach would still decide whether the program fits and who should receive a call.',
    decisions: [
      { title: 'Show the offer up front', body: 'The training photography and black-and-lime page lead into a single application link. Prospects can review the approach before they start.' },
      { title: 'Ask about the obstacle', body: 'A fitness goal alone leaves out what has made it hard to reach. Asking about the biggest challenge gives a coach a more specific opening question.' },
      { title: 'Keep acceptance separate', body: 'Required choices prompt a correction when skipped. The final screen ends the demo without promising a coaching place.' },
    ],
    captions: [
      'The program page introduces the training method and invites interested visitors to apply.',
      'Choose a goal, training experience, preferred coaching format and biggest challenge. Only sample selections are available.',
      'The visitor sees a demo completion message. No information goes to a coach.',
      'The GoHighLevel builder connects the offer, application and final screen in one sequence.',
    ],
    buildNotes: ['GoHighLevel funnel builder', 'Branded black-and-lime design system', 'Responsive application interface', 'Three connected funnel steps', 'Sample-only interaction and validation'],
    closing: 'I can tailor the application to your programs and connect it to a review queue. Compare minutes spent on routine questions per call, then check whether the extra step discourages suitable applicants.',
  },
}

const stageNames = ['01 / LANDING EXPERIENCE', '02 / INTERACTIVE STEP', '03 / COMPLETION', '04 / PLATFORM IMPLEMENTATION']

export default function FunnelCaseStudy() {
  const { slug } = useParams<{ slug: string }>()
  const funnel = funnels.find((item) => item.slug === slug && item.theme !== 'velora')

  if (!funnel) {
    return <main className="funnel-case-page"><div className="funnel-case-shell funnel-case-empty"><Link to="/#funnels">← Back to funnels</Link><h1>Funnel not found.</h1></div></main>
  }

  const story = stories[funnel.slug]
  const urls = [funnel.previewUrl, funnel.formUrl, funnel.thankYouUrl]

  return (
    <main className={`funnel-case-page funnel-case-page--${funnel.theme}`}>
      <div className="funnel-case-shell">
        <Link className="funnel-case-back" to="/#funnels">← All GoHighLevel funnels</Link>
        <header className="funnel-case-hero" aria-labelledby="funnel-title">
          <div className="funnel-case-hero-copy">
            <span className="funnel-case-eyebrow">{story.kicker}</span>
            <p className="funnel-case-brand">{funnel.name} <span>/ Customer experience case study</span></p>
            <h1 id="funnel-title">{story.headline} <em>{story.highlight}</em></h1>
            <p className="funnel-case-lead">{story.narrative}</p>
            <div className="funnel-case-tags"><span>Built in GoHighLevel</span><span>{funnel.goal}</span><span>3 connected screens</span></div>
            <div className="funnel-case-hero-actions">
              <a href={funnel.previewUrl} target="_blank" rel="noopener noreferrer" className="funnel-case-primary">Explore working preview ↗</a>
              <a href="#funnel-experience" className="funnel-case-outline">Explore the customer journey ↓</a>
            </div>
            {funnel.theme === 'aura' && <a className="funnel-case-client-cta" href="/#contact">Plan a consultation flow for your studio ↗</a>}
            <p className="funnel-case-disclaimer"><strong>Demonstration build.</strong> Fictional brand. The preview uses sample choices and collects no personal details.</p>
          </div>
          <div className="funnel-case-hero-art">
            <a className="funnel-case-hero-image" href={funnel.previewUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open working ${funnel.name} funnel`}>
              <img src={funnel.screenshots[0].src} alt={`Actual ${funnel.name} GoHighLevel landing experience`} />
              <span>Visit actual GoHighLevel preview ↗</span>
            </a>
            <div className="funnel-case-hero-art-bottom"><span>CREATIVE DIRECTION / WORKING FUNNEL</span><span>{funnel.name.toUpperCase()}</span></div>
          </div>
        </header>
      </div>

      <section className="funnel-case-proof-band" aria-label="Implementation facts">
        <div className="funnel-case-shell funnel-case-proof-row">
          <div><strong>03</strong><span>Connected funnel steps</span></div>
          <div><strong>GHL</strong><span>Native platform builder</span></div>
          <div><strong>Responsive</strong><span>Desktop and mobile</span></div>
          <div><strong>Demo</strong><span>No live submissions</span></div>
        </div>
      </section>

      <section className="funnel-case-section" id="funnel-problem">
        <div className="funnel-case-shell">
          <div className="funnel-case-section-title"><span className="funnel-case-eyebrow">01 / The brief</span><h2>{story.brief[0]} <em>{story.brief[1]}</em></h2><p>{story.conversionGoal}</p></div>
          <div className="funnel-case-brief-grid">
            <article><span>THE BUSINESS CHALLENGE</span><h3>Where time goes</h3><p>{story.businessProblem}</p></article>
            <article><span>MY APPROACH</span><h3>How I addressed it</h3><p>{funnel.approach}</p></article>
            <article><span>THE CUSTOMER EXPERIENCE</span><h3>What visitors can try</h3><p>{story.audienceExperience}</p></article>
          </div>
        </div>
      </section>

      <section className="funnel-case-section funnel-case-section--process" id="funnel-experience">
        <div className="funnel-case-shell">
          <div className="funnel-case-section-title"><span className="funnel-case-eyebrow">02 / Journey architecture</span><h2>Three connected stages. <em>One clear direction.</em></h2><p>Select any step to see what visitors do there or open its GoHighLevel preview.</p></div>
          <ScrollProcessTimeline title={`${funnel.name} / Funnel journey`} steps={funnel.steps.map((step,i)=>({title:step,detail:story.captions[i] ?? 'A step in the visitor journey.',eyebrow:`FUNNEL STEP ${String(i+1).padStart(2,'0')}`,href:urls[i]}))} note="Select a stage and explore its original saved funnel preview."/>
        </div>
      </section>

      <section className="funnel-case-section">
        <div className="funnel-case-shell">
          <div className="funnel-case-section-title"><span className="funnel-case-eyebrow">03 / Experience decisions</span><h2>{story.design[0]} <em>{story.design[1]}</em></h2></div>
          <div className="funnel-case-decisions">
            {story.decisions.map((item, i) => <article key={item.title}><span>{String(i + 1).padStart(2,'0')}</span><h3>{item.title}</h3><p>{item.body}</p></article>)}
          </div>
        </div>
      </section>

      <section className="funnel-case-section funnel-case-section--work" id="funnel-case-evidence">
        <div className="funnel-case-shell">
          <div className="funnel-case-section-title"><span className="funnel-case-eyebrow">04 / Walk through the actual build</span><h2>From first impression <em>to completed journey.</em></h2><p>Each image shows a genuine page or builder view from the saved GoHighLevel project. Each screen has a different purpose in the customer experience.</p></div>
          <div className="funnel-case-storyboard">
            {funnel.screenshots.map((shot, i) => <article className={`funnel-case-scene${i % 2 === 1 ? ' funnel-case-scene--reverse' : ''}`} key={shot.src}>
              <a className="funnel-case-scene-media" href={shot.src} target="_blank" rel="noopener noreferrer" aria-label={`View complete ${shot.title} screenshot`}>
                <img src={shot.src} alt={`${funnel.name}: ${shot.title}`} loading="lazy" />
                <span>View original capture ↗</span>
              </a>
              <div className="funnel-case-scene-copy"><span className="funnel-case-eyebrow">{stageNames[i] || `0${i + 1} / PROJECT EVIDENCE`}</span><h3>{shot.title}</h3><p>{story.captions[i] || shot.note}</p><small>{shot.note}</small>{i < 3 && <a href={urls[i]} target="_blank" rel="noopener noreferrer">Open this step ↗</a>}</div>
            </article>)}
          </div>
        </div>
      </section>

      <section className="funnel-case-section">
        <div className="funnel-case-shell funnel-case-delivery">
          <div className="funnel-case-delivery-intro"><span className="funnel-case-eyebrow">05 / Implementation</span><h2>Built directly <em>inside GoHighLevel.</em></h2><p>I built the pages, navigation and sample field checks in the funnel builder. A working inbox or CRM integration would be a separate step.</p><p className="funnel-case-verification">{funnel.testNote} Conversion and revenue impact remain unmeasured.</p></div>
          <div className="funnel-case-delivery-list">{story.buildNotes.map((note,i)=><div key={note}><span>{String(i+1).padStart(2,'0')}</span><strong>{note}</strong></div>)}</div>
        </div>
      </section>

      <section className="funnel-case-section funnel-case-bottom"><div className="funnel-case-shell funnel-case-bottom-inner"><div><span className="funnel-case-eyebrow">Planning a pilot</span><h2>{story.pilot[0]} <em>{story.pilot[1]}</em></h2><p>{story.closing}</p></div><div className="funnel-case-bottom-actions"><a className="funnel-case-primary" href={funnel.previewUrl} target="_blank" rel="noopener noreferrer">Explore {funnel.name} ↗</a><a className="funnel-case-outline" href="/#contact">Discuss a project ↗</a></div></div></section>
    </main>
  )
}
