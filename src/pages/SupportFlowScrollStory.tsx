import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'

type Step = { label: string; detail: string; icon: string }

function ToolIcon({ name }: { name: string }) {
  const paths: Record<string, ReactNode> = {
    form: <><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/></>,
    engine: <><circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M8.5 6h7M7 8l4 8M17 8l-4 8"/></>,
    board: <><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 7v10M15 7v6"/></>,
    sheet: <><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 9h16M4 15h16M11 9v12"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></>,
    check: <><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></>,
  }
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name] || paths.form}</svg>
}

/** The connection graphic follows the equal-height rail rows. All paths
 * remain visible; only the selected path carries the travelling signal. */
function FlowWiring({ count, active }: { count: number; active: number }) {
  const paths = Array.from({ length: count }, (_, i) => {
    const y = (i + .5) * 400 / count
    return `M 0 ${y} C 48 ${y}, 42 200, 100 200`
  })
  return <div className="sf-flow-wiring" aria-hidden="true">
    <svg viewBox="0 0 100 400" preserveAspectRatio="none" fill="none">
      {paths.map((d, i) => <path key={i} d={d} className="sf-wire-idle" vectorEffect="non-scaling-stroke" />)}
      <path d={paths[active]} className="sf-wire-glow" vectorEffect="non-scaling-stroke" />
      <path d={paths[active]} className="sf-wire-live" vectorEffect="non-scaling-stroke" />
      <g key={active} className="sf-wire-packet">
        <circle r="4" fill="#c8fffc"/><circle r="9" fill="none" stroke="#6be7e1" strokeWidth=".8" opacity=".6"/>
        <animateMotion path={paths[active]} dur="1.4s" repeatCount="indefinite" />
      </g>
    </svg>
    <span className="sf-wire-terminal" />
  </div>
}

/** Natural document scrolling, one stable interval per stage. Inactive panels
 * contribute their intrinsic height, so a longer stage never changes the pin
 * geometry mid-scroll. No wheel interception, nested scroller or forced zoom. */
export default function SupportFlowScrollStory({ steps, kind, eyebrow, title, intro, render }: { steps: readonly Step[]; kind: 'system' | 'journey'; eyebrow: string; title: string; intro: string; render: (index: number) => ReactNode }) {
  const root = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [pinned, setPinned] = useState(false)
  const geometry = useRef({ top: 120, stride: 240, enabled: false })
  const count = steps.length

  useLayoutEffect(() => {
    const node = root.current, content = frame.current
    if (!node || !content) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const nav = document.querySelector<HTMLElement>('.portfolio-navbar-wrap')
    const head = content.querySelector<HTMLElement>('.sf-story-head')
    const layout = content.querySelector<HTMLElement>('.sf-story-layout')
    let raf = 0
    const update = () => {
      raf = 0
      const { top, stride, enabled } = geometry.current
      if (enabled) setActive(Math.min(count - 1, Math.max(0, Math.floor((top - node.getBoundingClientRect().top + .5) / stride))))
    }
    const schedule = () => { if (!raf) raf = requestAnimationFrame(update) }
    const measure = () => {
      const top = Math.ceil(nav?.getBoundingClientRect().height ?? 110) + 10
      const available = Math.max(0, window.innerHeight - top - 14)
      node.style.setProperty('--sf-pin-top', `${top}px`)
      node.style.setProperty('--sf-available', `${available}px`)
      const gap = parseFloat(getComputedStyle(content).rowGap) || 0
      const naturalHeight = (head?.offsetHeight ?? 0) + gap + (layout?.offsetHeight ?? 0) + 4
      const enabled = !motion.matches && node.clientWidth >= 760 && available >= 360 && naturalHeight <= available
      const stride = Math.round(Math.max(175, Math.min(290, available * .47)))
      geometry.current = { top, stride, enabled }
      node.style.setProperty('--sf-travel', `${enabled ? stride * count : 0}px`)
      node.style.setProperty('--sf-frame-height', `${enabled ? available : 0}px`)
      setPinned(enabled)
      schedule()
    }
    measure()
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null
    if (head) observer?.observe(head)
    if (layout) observer?.observe(layout)
    if (nav) observer?.observe(nav)
    observer?.observe(node)
    window.addEventListener('resize', measure)
    window.addEventListener('scroll', schedule, { passive: true })
    motion.addEventListener('change', measure)
    return () => { observer?.disconnect(); window.removeEventListener('resize', measure); window.removeEventListener('scroll', schedule); motion.removeEventListener('change', measure); cancelAnimationFrame(raf) }
  }, [count])

  function choose(index: number) {
    if (geometry.current.enabled && root.current) {
      const { top, stride } = geometry.current
      window.scrollTo({ top: window.scrollY + root.current.getBoundingClientRect().top - top + stride * (index + .2), behavior: 'instant' })
    } else setActive(index)
  }

  return <div ref={root} className={`sf-scroll-story sf-scroll-story--${kind}`} data-pinned={pinned} data-active={active}>
    <div ref={frame} className="sf-scroll-frame">
      <header className="sf-story-head">
        <div className="sf-story-meta"><p className="sf-kicker">{eyebrow}</p><div className="sf-story-progress" aria-label={`Step ${active + 1} of ${count}`}><span>{String(active + 1).padStart(2, '0')}<small> / {String(count).padStart(2, '0')}</small></span><span className="sf-story-meter" aria-hidden="true">{steps.map((s,i) => <i key={s.label} className={i <= active ? 'is-lit' : ''}/>)}</span></div></div>
        <div className="sf-story-heading"><h2>{title}</h2><p>{intro}</p></div>
      </header>
      <div className="sf-story-layout">
        <ol className="sf-story-rail" aria-label={kind === 'system' ? 'Connected system steps' : 'Customer journey steps'}>
          {steps.map((step, i) => <li key={step.label} className={`sf-story-step ${i === active ? 'is-active' : i < active ? 'is-complete' : ''}`}>
            <button type="button" onClick={() => choose(i)} aria-current={i === active ? 'step' : undefined}>
              <span className="sf-story-node"><ToolIcon name={step.icon}/></span><span className="sf-story-copy"><strong>{step.label}</strong><small>{step.detail}</small></span><span className="sf-node-port" aria-hidden="true" />
            </button>
          </li>)}
        </ol>
        <FlowWiring count={count} active={active}/>
        <div className="sf-story-panels">
          {steps.map((step,i) => <div key={step.label} aria-hidden={i !== active} className={`sf-story-panel ${i === active ? 'is-visible' : ''}`}><div className="sf-story-content">{render(i)}</div></div>)}
        </div>
      </div>
    </div>
  </div>
}
