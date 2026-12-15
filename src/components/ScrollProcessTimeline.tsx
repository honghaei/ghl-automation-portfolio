import { useId, useState } from 'react'
import './CompactProcessTimeline.css'

export type ProcessStep = { title: string; detail: string; eyebrow?: string; href?: string }
type ProcessLayout = 'route' | 'pipeline' | 'layers'

export default function ScrollProcessTimeline({
  steps, title, note, layout = 'route',
}: { steps: ProcessStep[]; title: string; note?: string; layout?: ProcessLayout }) {
  const [selected, setSelected] = useState(0)
  const panelId = useId()
  if (!steps.length) return null
  const active = Math.min(selected, steps.length - 1)
  const step = steps[active]
  const count = String(steps.length).padStart(2, '0')
  return (
    <section className={`compact-process cp-${layout}`} aria-label={title}>
      <header className="compact-process-header">
        <h3>{title}</h3>
        <span>{layout === 'layers' ? 'System architecture' : layout === 'pipeline' ? 'Pipeline overview' : 'Process overview'} · {steps.length} stages</span>
      </header>
      <div className="compact-process-body">
        <ol className="compact-process-track" aria-label="Select a stage">
          {steps.map((item, index) => (
            <li key={`${index}-${item.title}`}>
              <button type="button" className={`compact-process-stage${index === active ? ' is-active' : ''}`}
                aria-pressed={index === active} aria-controls={panelId}
                onClick={() => setSelected(index)}>
                <span className="compact-process-index">{String(index + 1).padStart(2, '0')}</span>
                <span className="compact-process-label">{item.title}</span>
                <span className="compact-process-indicator" aria-hidden="true">{index === active ? '↗' : '·'}</span>
              </button>
            </li>
          ))}
        </ol>
        <div id={panelId} className="compact-process-detail" aria-live="polite">
          <div className="compact-process-stage-mark" aria-hidden="true"><span>{String(active + 1).padStart(2, '0')}</span><small>/ {count}</small></div>
          <div className="compact-process-copy" key={active}>
            <span className="compact-process-eyebrow">{step.eyebrow ?? `STAGE ${String(active + 1).padStart(2, '0')}`}</span>
            <h4>{step.title}</h4>
            <p>{step.detail}</p>
            {step.href && <a className="compact-process-link" href={step.href} target="_blank" rel="noopener noreferrer">Explore this page ↗</a>}
          </div>
          <div className="compact-process-controls">
            <button type="button" aria-label="Previous stage" disabled={active === 0} onClick={() => setSelected(active - 1)}>←</button>
            <div className="compact-process-progress" aria-hidden="true">{steps.map((_, i) => <i key={i} className={i === active ? 'is-active' : ''}/>)}</div>
            <button type="button" aria-label="Next stage" disabled={active === steps.length - 1} onClick={() => setSelected(active + 1)}>→</button>
          </div>
        </div>
      </div>
      {note && <footer className="compact-process-footer">{note}</footer>}
    </section>
  )
}
