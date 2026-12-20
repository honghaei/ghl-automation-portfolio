import { ghlProjects } from '../data/ghlProjects'
import CSquaredShowcase from './CSquaredShowcase'
import ScrollProcessTimeline from '../components/ScrollProcessTimeline'
import './GHLProjectCaseStudy.css'

type GHLProjectCaseStudyProps = {
  slug?: string
}

function getSlugFromPath() {
  const parts = window.location.pathname.split('/').filter(Boolean)
  return parts[parts.length - 1] ?? ''
}

export default function GHLProjectCaseStudy({
  slug,
}: GHLProjectCaseStudyProps) {
  const activeSlug = slug ?? getSlugFromPath()
  const project = ghlProjects.find((item) => item.slug === activeSlug)

  if (activeSlug === 'csquared-crm-sales-automation') {
    return <CSquaredShowcase />
  }

  if (!project) {
    return (
      <div className="ghl-case-page">
        <main className="ghl-case-shell ghl-case-hero">
          <a className="ghl-case-back" href="/#projects">
            ← Back to GoHighLevel Projects
          </a>

          <div className="ghl-case-badge-row">
            <span className="ghl-case-badge">GoHighLevel Project</span>
          </div>

          <h1 className="ghl-case-title">Project not found.</h1>

          <p className="ghl-case-summary">
            This case study is not available. Return to the portfolio and choose
            another GoHighLevel project.
          </p>
        </main>
      </div>
    )
  }

  return (
    <div className="ghl-case-page">
      <main>
        <section className="ghl-case-shell ghl-case-hero">
          <a className="ghl-case-back" href="/#projects">
            ← Back to GoHighLevel Projects
          </a>

          <div className="ghl-case-badge-row">
            <span className="ghl-case-badge">{project.badge}</span>
          </div>

          <h1 className="ghl-case-title">{project.title}</h1>

          <p className="ghl-case-summary">{project.description}</p>

          <div className="ghl-case-tools">
            {project.tools.map((tool) => (
              <span className="ghl-case-tool" key={tool}>
                {tool}
              </span>
            ))}
          </div>
        </section>

        {project.heroImage && (
          <section className="ghl-case-shell ghl-case-hero-media" aria-label="Project visual preview">
            <a href={project.heroImage} target="_blank" rel="noreferrer" aria-label="Open the CSQUARED landing page screenshot">
              <img src={project.heroImage} alt="CSQUARED branded camera rental landing page in the GoHighLevel editor" />
            </a>
            <p>{project.heroCaption}</p>
          </section>
        )}

        <section className="ghl-case-section">
          <div className="ghl-case-shell ghl-case-grid">
            <article className="ghl-case-panel">
              <p className="ghl-case-kicker">The Problem</p>
              <h2>Where work stalls</h2>
              <p>{project.problem}</p>
            </article>

            <article className="ghl-case-panel">
              <p className="ghl-case-kicker">The Solution</p>
              <h2>The proposed handoff</h2>
              <p>{project.solution}</p>
            </article>
          </div>
        </section>

        <section className="ghl-case-section">
          <div className="ghl-case-shell">
            <div className="ghl-case-section-head">
              <p className="ghl-case-kicker">System Flow</p>
              <h2>Who acts at each step?</h2>
              <p>
                {project.flowIntro ??
                  'A high-level view of how leads, bookings, opportunities, and follow-up actions move through the system from entry to outcome.'}
              </p>
            </div>

            <ScrollProcessTimeline
              title={project.title}
              steps={project.workflow.map(step => typeof step === 'string' ? { title: step, detail: project.solution } : step)}
              note={project.pilot ? 'Proposed workflow. This walkthrough does not run automations or contact customers.' : undefined}
            />
          </div>
        </section>

        {project.verification && (
          <section className="ghl-case-section" aria-labelledby="ghl-case-verification-title">
            <div className="ghl-case-shell">
              <div className="ghl-case-section-head">
                <p className="ghl-case-kicker">Capabilities &amp; deployment</p>
                <h2 id="ghl-case-verification-title">What the system offers and how it can expand.</h2>
                <p>Explore the core workflows and the additional integration needed for business deployment.</p>
              </div>
              <div className="ghl-case-verification-grid">
                <article className="ghl-case-verification-panel">
                  <h3><span aria-hidden="true">✓</span> Core implementation</h3>
                  <ul>{project.verification.completed.map((item) => <li key={item}>{item}</li>)}</ul>
                </article>
                <article className="ghl-case-verification-panel ghl-case-verification-panel--pending">
                  <h3><span aria-hidden="true">○</span> Further integration</h3>
                  <ul>{project.verification.pending.map((item) => <li key={item}>{item}</li>)}</ul>
                </article>
              </div>
            </div>
          </section>
        )}

        <section className="ghl-case-section">
          <div className="ghl-case-shell">
            <div className="ghl-case-section-head">
              <p className="ghl-case-kicker">{project.pilot ? 'Pilot planning' : 'Project evidence'}</p>
              <h2>{project.pilot ? 'What to check in a pilot' : 'Project screenshots'}</h2>
              <p>
                {project.evidenceNote ??
                  'Selected CRM, funnel, booking, pipeline, and workflow screens from the build are documented here to show how the system works behind the scenes.'}
              </p>
            </div>

            <div className="ghl-case-screenshot-grid">
              {project.screenshots.map((screenshot, index) => (
                <article
                  className={`ghl-case-screenshot${screenshot.image ? ' ghl-case-screenshot--with-image' : ''}`}
                  key={screenshot.title}
                >
                  {screenshot.image && (
                    <a
                      className="ghl-case-screenshot-link"
                      href={screenshot.image}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open full-size screenshot: ${screenshot.title}`}
                    >
                      <img src={screenshot.image} alt={screenshot.title} loading="lazy" />
                      <span className="ghl-case-screenshot-expand">View full image ↗</span>
                    </a>
                  )}
                  <div className="ghl-case-screenshot-copy">
                    <span>
                      {screenshot.label ?? `${project.pilot ? 'Measure' : 'Project screenshot'} ${String(index + 1).padStart(2, '0')}`}
                    </span>
                    <h3>{screenshot.title}</h3>
                    <p>{screenshot.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {project.loomUrl && (
          <section className="ghl-case-section">
            <div className="ghl-case-shell">
              <div className="ghl-case-cta">
                <div>
                  <p className="ghl-case-kicker">Video Walkthrough</p>
                  <h2>See the system in action.</h2>
                  <p>
                    Watch a short walkthrough covering the CRM structure,
                    automation logic, and customer journey.
                  </p>
                </div>

                <a
                  className="ghl-case-button"
                  href={project.loomUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Watch Walkthrough ↗
                </a>
              </div>
            </div>
          </section>
        )}

        <section className="ghl-case-section">
          <div className="ghl-case-shell">
            <div className="ghl-case-cta">
              <div>
                <p className="ghl-case-kicker">Work With Me</p>
                <h2>{project.pilot?.title ?? 'Need a system like this for your business?'}</h2>
                <p>{project.pilot?.prompt ?? 'I can adapt your CRM, calendar and follow-up rules to your team.'}</p>
              </div>

              <a className="ghl-case-button" href="/#contact">
                Contact Me ↗
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
