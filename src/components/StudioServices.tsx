import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { categories, featuredWork, portfolioWork, type CategoryId, type WorkItem } from '../data/portfolioWork'
import StudioIcon from './StudioIcon'

export function WorkTile({ item, summary, title = item.title, className = '', previewImage }: { item: WorkItem; summary: string; title?: string; className?: string; previewImage?: string }) {
  const image = previewImage ?? item.image
  return <Link to={item.path} className={`studio-work-tile ${className}`}>
    {image && <div className="studio-tile-image"><img src={image} alt={`${item.title} project preview`} loading="lazy" /></div>}
    <div className="studio-tile-text"><span className="studio-tile-kicker">{categories.find(c => c.id === item.category)?.short}</span>
      <h3>{title}</h3><p>{summary}</p>
      {item.id === 'dentalflow-ai' && <small className="studio-status">Recorded demo available</small>}
    </div>
    <span className="studio-arrow" aria-hidden="true">↗</span>
  </Link>
}

export default function StudioServices() {
  const [active, setActive] = useState<CategoryId>('crm')
  const reduce = useReducedMotion()
  const panel = useRef<HTMLDivElement>(null)
  const scene = useRef<HTMLDivElement>(null)
  const [wiring, setWiring] = useState({ width: 1, height: 1, paths: [] as string[], nodes: [] as { x: number; y: number }[] })
  const [inView, setInView] = useState(false)
  const [pageVisible, setPageVisible] = useState(!document.hidden)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  useEffect(() => {
    const node = panel.current
    if (!node || !('IntersectionObserver' in window)) { setInView(true); return }
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting && entry.intersectionRatio >= .18), { threshold: .18 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    const sync = () => setPageVisible(!document.hidden)
    document.addEventListener('visibilitychange', sync)
    return () => document.removeEventListener('visibilitychange', sync)
  }, [])
  useEffect(() => {
    const node = scene.current
    if (!node) return
    const measure = () => {
      const bounds = node.getBoundingClientRect()
      const rows = Array.from(node.querySelectorAll<HTMLElement>('.studio-service-row'))
      const preview = node.querySelector<HTMLElement>('.studio-service-preview')?.getBoundingClientRect()
      if (!preview || !rows.length || !bounds.width || !bounds.height) return
      const horizontal = preview.left > rows[0].getBoundingClientRect().right + 8
      const paths = rows.map((row,i) => {
        const r = row.getBoundingClientRect(), y = r.top + r.height/2 - bounds.top
        if (horizontal) {
          const x = r.right-bounds.left, ex = preview.left-bounds.left, ey = preview.top+preview.height*(.32+i*.12)-bounds.top
          const gap = ex-x
          return `M${x} ${y} C${x+gap*.65} ${y} ${ex-gap*.65} ${ey} ${ex} ${ey}`
        }
        const x = r.left-bounds.left, ex = preview.left-bounds.left, ey = preview.top+preview.height/2-bounds.top
        const lane = Math.max(2, Math.min(x,ex)-13)
        return `M${x} ${y} H${lane+5} Q${lane} ${y} ${lane} ${y+5} V${ey-5} Q${lane} ${ey} ${lane+5} ${ey} H${ex}`
      })
      const nodes = rows.map(row => {
        const dot = row.querySelector<HTMLElement>('.studio-service-node')?.getBoundingClientRect()
        const r = row.getBoundingClientRect()
        return { x: (dot ? dot.left + dot.width/2 : r.left - 12) - bounds.left,
          y: r.top + r.height/2 - bounds.top }
      })
      setWiring({width:bounds.width,height:bounds.height,paths,nodes})
    }
    measure()
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null
    observer?.observe(node)
    node.querySelectorAll('.studio-service-row, .studio-service-preview').forEach(el=>observer?.observe(el))
    window.addEventListener('resize',measure)
    return()=>{observer?.disconnect();window.removeEventListener('resize',measure)}
  }, [])
  const playing = !reduce && inView && pageVisible && !hovered && !focused
  useEffect(() => {
    if (!playing) return
    const timer = window.setTimeout(() => setActive(current => categories[(categories.findIndex(c => c.id === current)+1)%categories.length].id), 1300)
    return () => window.clearTimeout(timer)
  }, [active, playing])
  const activeIndex = categories.findIndex(c => c.id === active)
  const activeNode = wiring.nodes[activeIndex]
  const selected = featuredWork.find(item => item.category === active)!
  return <>
    <section className="studio-section studio-services" id="services" aria-labelledby="studio-services-heading">
      <div className="portfolio-home-section studio-split">
        <div className="studio-section-intro">
          <p className="portfolio-home-eyebrow">02 / Services</p>
          <h2 id="studio-services-heading">What I can<br/><span>build.</span></h2>
          <p>Tell me where work slows down. I can connect tools you already use, automate a handoff or build a custom application when your team needs one.</p>
          <Link to="/work" className="studio-text-link">Explore all projects <span aria-hidden="true">↗</span></Link>
        </div>
        <div ref={panel} className="studio-service-panel" data-playing={playing}>
          <div className="studio-service-topline"><span>Explore a service</span></div>
          <div ref={scene} className="studio-service-scene" onFocusCapture={e => { if (e.target.matches(':focus-visible')) setFocused(true) }} onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false) }}>
          <svg className="studio-service-wiring" viewBox={`0 0 ${wiring.width} ${wiring.height}`} preserveAspectRatio="none" aria-hidden="true">
            {wiring.nodes.length > 1 && <path className="studio-selection-rail" d={`M${wiring.nodes[0].x} ${wiring.nodes[0].y} ${wiring.nodes.slice(1).map(n=>`L${n.x} ${n.y}`).join(' ')}`} />}
            {activeNode && <motion.circle className="studio-selection-beacon" r={5.5} initial={false} animate={{cx:activeNode.x,cy:activeNode.y}} transition={{duration:reduce ? 0 : .38,ease:[.22,1,.36,1]}} />}
            {wiring.paths.map((path,i)=><path key={i} d={path} className="studio-wiring-base"/>)}
            {wiring.paths[activeIndex] && <path key={active} className="studio-wiring-active" d={wiring.paths[activeIndex]}/>}
          </svg>
          <div className="studio-service-index" aria-label="Explore services">
            {categories.map((c, i) => <div className={`studio-service-row ${active === c.id ? 'is-active' : ''}`} key={c.id} onPointerEnter={e=>{if(e.pointerType==='mouse'){setHovered(true);setFocused(false);setActive(c.id)}}} onPointerLeave={e=>{if(e.pointerType==='mouse')setHovered(false)}}>
              <button type="button" className="studio-service-select" onPointerEnter={e => { if (e.pointerType === 'mouse') setActive(c.id) }} onFocus={() => setActive(c.id)} onClick={() => setActive(c.id)} aria-pressed={active === c.id} aria-controls="studio-service-preview">
                <span className="studio-service-node" aria-hidden="true"/><span className="studio-service-icon"><StudioIcon name={c.icon}/></span>
                <span className="studio-service-copy"><strong>{c.title}</strong><span>{c.description}</span></span><span className="studio-service-number" aria-hidden="true">0{i+1}</span>
              </button>
              <Link className="studio-service-go" to={`/work?category=${c.id}`} aria-label={`Browse ${c.title} projects`}>↗</Link>
            </div>)}
          </div>
          <div className="studio-service-preview" id="studio-service-preview">
              <motion.div className="studio-service-preview-inner" key={active} initial={reduce ? false : { opacity: 0, y: 10, clipPath: 'inset(0 0 12% 0)' }} animate={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0 0)' }} transition={{ duration: reduce ? 0 : .29, ease: [0.22, 1, 0.36, 1] }}>
                <img src={selected.image} alt={`${selected.title} preview`} loading="lazy"/>
                <div><span className="studio-tile-kicker">Selected project</span><strong>{selected.title}</strong><div className="studio-output-bars" aria-hidden="true"><i/><i/><i/></div><Link to={`/work?category=${active}`} className="studio-text-link">View service projects ↗</Link></div>
              </motion.div>
          </div>
          </div>
        </div>
      </div>
    </section>
    <section id="projects" className="studio-section studio-selected" aria-labelledby="studio-selected-heading">
      <div className="portfolio-home-section studio-split">
        <div className="studio-section-intro">
          <p className="portfolio-home-eyebrow">03 / Selected work</p>
          <h2 id="studio-selected-heading">Inside the<br/><span>work.</span></h2>
          <p>Follow a ticket, watch a booking or explore a spending decision. Each project shows what the software handles and where people step in.</p>
          <Link to="/work" className="portfolio-secondary-btn">View all projects <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="studio-work-mosaic">
          <WorkTile item={featuredWork[0]} summary="Flag urgent tickets and keep replies in view." className="studio-tile-main"/>
          <WorkTile item={portfolioWork.find(item => item.id === 'pengpeng-ai-expense-tracker')!} title="Pengpeng" summary="Budget until payday." className="studio-tile-funnel"/>
          <WorkTile item={featuredWork[2]} summary="Let patients book online." className="studio-tile-automation studio-tile-dentalflow" previewImage="/projects/dentalflow/selected-work.webp"/>
          <WorkTile item={portfolioWork.find(item => item.id === 'supportflow')!} summary="Update clients from Trello." className="studio-tile-development studio-tile-supportflow"/>
          <WorkTile item={featuredWork[3]} summary="Study buying patterns." className="studio-tile-development studio-tile-leadsense"/>
        </div>
      </div>
    </section>
  </>
}
