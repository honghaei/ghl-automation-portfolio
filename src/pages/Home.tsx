import { useState } from 'react'
import { Link } from 'react-router-dom'
import './HomeRedesign.css'
import './StudioPortfolio.css'
import TalkingMascot from '../components/mascot/TalkingMascot'
import ChovyTourSection from '../components/tour/ChovyTourSection'
import StudioServices from '../components/StudioServices'
import ContactInquiry from '../components/ContactInquiry'
import HeroActionIcon from '../components/HeroActionIcon'
import StudioIcon from '../components/StudioIcon'

type FAQItem = {
  question: string
  answer: string
}

const faqs: FAQItem[] = [
  {question:'Can you build something that is not listed in your portfolio?',answer:'Absolutely. My portfolio shows examples of my work, not the limits of what I can build. I can take a new concept, research the requirements, choose the right technology and turn it into a practical working solution.'},
  {question:'Can you turn my idea into a complete application?',answer:'Yes. I can work from an initial idea or detailed specification, design the interface and system architecture, build the frontend and backend, integrate services, and test the result. I will identify any technical constraints early and recommend a realistic scope.'},
  {question:'Can you work with unfamiliar technologies or complex requirements?',answer:'Yes. I approach unfamiliar tools by researching their documentation, testing small prototypes and validating the integration. I am comfortable adapting my stack to the project instead of forcing every problem into the same framework.'},
  {question:'Can you improve or extend software that already exists?',answer:'Yes. I can review an existing codebase, identify issues or opportunities, add features, improve usability and reliability, or integrate new functionality while preserving what already works. We can agree on priorities before making changes.'},
  {question:'Can you connect my existing systems instead of replacing them?',answer:'Yes. I can design workflows around existing CRM, calendars, spreadsheets, email and custom applications using supported APIs and integrations, with attention to validation and reliability.'},
  {question:'Are you available for freelance or remote work?',answer:'Yes. I am open to freelance and remote opportunities in AI automation, CRM systems, web and mobile development. Share your goals, expected scope and timeline so we can discuss the right approach.'},
  {question:'How do I start a project with you?',answer:'Use the project inquiry form, email or WhatsApp. Describe the business problem, the tools you currently use and your desired outcome. I can reply by email and discuss scope and next steps directly.'},
]

const skills = [
  ['automation','AI & Workflow Automation','n8n, ElevenLabs, Python, APIs'],
  ['crm','GoHighLevel & CRM','Pipelines, workflows, lead management'],
  ['funnel','Funnels & Landing Pages','GoHighLevel, responsive interfaces'],
  ['code','Web Development','Angular, Vue.js, React, TypeScript, Next.js, Laravel'],
  ['code','App Development','React Native, Expo, AsyncStorage, RAG (Retrieval-Augmented Generation)'],
  ['automation','Data & Integrations','Google APIs, SQLite, Supabase, MySQL'],
]

export default function Home() {
  const [openFaq, setOpenFaq] = useState(0)
  const [tourOpen, setTourOpen] = useState(false)
  return <div className="portfolio-home studio-home" id="home">
    <main>
      <section className="portfolio-home-section portfolio-hero portfolio-hero--mascot studio-hero" aria-labelledby="studio-hero-title">
        <div className="portfolio-hero-copy">
          <p className="portfolio-home-eyebrow">Open for opportunities</p>
          <h1 className="portfolio-hero-title" id="studio-hero-title">Hi, I&apos;m <span className="accent">Charles Jacob Lat</span></h1>
          <p className="portfolio-hero-roles"><span className="accent">Automation Specialist</span> · GHL Specialist · Funnel Builder · <span className="accent">Web Developer</span> · App Developer</p>
          <p className="portfolio-hero-description">I turn ideas into working software — intelligent automation, connected systems, custom websites and mobile applications. I adapt the technology to the problem and take ownership from concept through implementation.</p>
          <div className="portfolio-hero-actions"><Link className="portfolio-primary-btn studio-explore-btn" to="/#projects"><svg className="studio-cta-perimeter" aria-hidden="true" focusable="false"><rect className="studio-cta-track" rx="25" ry="25" pathLength="100"/><rect className="studio-cta-halo" rx="25" ry="25" pathLength="100"/><rect className="studio-cta-light" rx="25" ry="25" pathLength="100"/></svg><HeroActionIcon name="folder"/><span>Explore my Work</span><HeroActionIcon name="arrow"/></Link><Link className="portfolio-secondary-btn studio-touch-btn" to="/#contact"><HeroActionIcon name="chat"/><span>Get in Touch</span><HeroActionIcon name="arrow"/></Link></div>
        </div>
        <div className="studio-mascot-stage">
          <TalkingMascot contactHref="#contact"/>
        </div>
      </section>
      <div className="portfolio-home-section studio-tour" id="tour">
        <button type="button" className="studio-tour-toggle" aria-expanded={tourOpen} aria-controls="studio-tour-content" onClick={() => setTourOpen(v => !v)}>
          <span className="studio-tour-play" aria-hidden="true">▷</span><span><small>01 / Interactive experience</small><strong>Take a guided tour with Chovy</strong></span><span className="studio-tour-duration">4 min · AI voice</span><span className="studio-tour-chevron" aria-hidden="true">{tourOpen ? '−' : '+'}</span>
        </button>
        <div id="studio-tour-content">{tourOpen && <ChovyTourSection/>}</div>
      </div>
      <StudioServices/>
      <section className="studio-section studio-about" id="about" aria-labelledby="about-title">
        <div className="portfolio-home-section studio-about-layout">
          <div className="studio-section-intro">
            <p className="portfolio-home-eyebrow">04 / About me</p>
            <h2 id="about-title">The builder<br/><span>behind the work.</span></h2>
            <p>I&apos;m a Computer Science graduate focused on AI automation, CRM operations, full-stack development and mobile applications. I design the logic, build the interface, validate the behavior and document the result.</p>
            <p>I value proactive problem-solving, clear communication and ownership from requirements to delivery.</p>
          </div>
          <div className="studio-about-portrait"><img src="/assets/mascot/closing.svg" alt="Chovy, portfolio mascot" loading="lazy"/></div>
          <div id="skills" className="studio-capabilities">
            <h3>Core capabilities</h3>
            <div className="studio-skill-index">{skills.map(([icon, title, detail]) => <div key={title}><StudioIcon name={icon}/><span><strong>{title}</strong><small>{detail}</small></span></div>)}</div>
          </div>
        </div>
      </section>
      <section className="studio-section studio-faq" id="faqs" aria-labelledby="faq-title">
        <div className="portfolio-home-section studio-split">
          <div className="studio-section-intro"><p className="portfolio-home-eyebrow">05 / FAQ</p><h2 id="faq-title">Frequently asked<br/><span>questions.</span></h2><p>Quick answers about my work, process and collaboration.</p></div>
          <div className="studio-faq-list">{faqs.map((f,i) => <div key={f.question} className={`studio-faq-item ${openFaq===i?'is-open':''}`}>
            <button type="button" aria-expanded={openFaq===i} aria-controls={`studio-faq-${i}`} onClick={()=>setOpenFaq(openFaq===i?-1:i)}>{f.question}<span aria-hidden="true">{openFaq===i?'−':'+'}</span></button>
            <div id={`studio-faq-${i}`} className="studio-faq-answer" aria-hidden={openFaq!==i}><div><p>{f.answer}</p></div></div>
          </div>)}</div>
        </div>
      </section>
      <ContactInquiry/>
    </main>
  </div>
}
