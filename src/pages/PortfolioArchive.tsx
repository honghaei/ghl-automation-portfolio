import { Link, useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { categories, portfolioWork, type CategoryId } from '../data/portfolioWork'
import { useState } from 'react'
import WhatsAppContact from '../components/WhatsAppContact'
import './StudioPortfolio.css'

const ArchiveLink = motion(Link)

export default function PortfolioArchive() {
  const [params, setParams] = useSearchParams()
  const raw = params.get('category')
  const selected = categories.find(c => c.id === raw)
  const filter: CategoryId | 'all' = selected?.id ?? 'all'
  const [search, setSearch] = useState('')
  const technology=params.get('technology')||'all'
  const technologies=Array.from(new Set(portfolioWork.flatMap(p=>[...p.tools]))).sort()
  const reduce = useReducedMotion()
  const matches = portfolioWork.filter(p => (filter === 'all' || p.category === filter) && (technology==='all'||p.tools.includes(technology)) && `${p.title} ${p.description} ${p.tools.join(' ')}`.toLowerCase().includes(search.trim().toLowerCase()))
  // Velora belongs to two categories but leads to a single case study.
  const items = matches.filter((item, index) => matches.findIndex(other => other.path === item.path) === index)
  return <main className="studio-archive">
    <div className="portfolio-home-section">
      <Link to="/#projects" className="studio-text-link">← Back to portfolio</Link>
      <motion.header className="studio-archive-head" initial={reduce ? false : {opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:reduce?0:.65,ease:[.22,1,.36,1]}}>
        <p className="portfolio-home-eyebrow">Work / Project archive</p>
        <h1>{selected ? selected.title : 'The project archive.'}</h1>
        <p>{selected ? selected.description : 'Search by task, industry or tool. See how each system changes the work, who uses it and what I tested.'}</p>
      </motion.header>
      <div className="studio-archive-controls">
        <div className="studio-filter" aria-label="Filter projects">
          <button type="button" onClick={() => setParams({})} aria-pressed={filter === 'all'}>All work</button>
          {categories.map(c => <button key={c.id} type="button" aria-pressed={filter === c.id} onClick={() => setParams({ category: c.id })}>{c.short}</button>)}
        </div>
        <label className="studio-search"><span>Search work</span><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Try booking or support…" type="search"/></label>
        <label className="studio-search"><span>Technology</span><select aria-label="Filter by technology" value={technology} onChange={e=>{const next=new URLSearchParams(params);if(e.target.value==='all')next.delete('technology');else next.set('technology',e.target.value);setParams(next)}}><option value="all">All technologies</option>{technologies.map(t=><option key={t} value={t}>{t}</option>)}</select></label>
      </div>
      <p className="studio-archive-count" aria-live="polite">{items.length} {items.length === 1 ? 'project' : 'projects'}</p>
      <motion.div layout={!reduce} className="studio-archive-list">
        <AnimatePresence mode="popLayout">
          {items.map((p, i) => <motion.article layout={reduce ? false : 'position'} key={`${p.category}-${p.id}`} initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? {opacity:1} : { opacity: 0, y: -9 }} transition={reduce ? {duration:0} : { opacity:{duration:.3,delay:Math.min(i,5)*.055}, y:{duration:.45,delay:Math.min(i,5)*.055,ease:[.22,1,.36,1]}, layout:{duration:.42,ease:[.22,1,.36,1]} }} className="studio-archive-row">
            <ArchiveLink to={p.path} initial={reduce ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{once:true, amount:.13}} transition={{duration:reduce?0:.55,ease:[.22,1,.36,1]}}>
              <span className="studio-archive-number">{String(i+1).padStart(2,'0')}</span>
              <div className="studio-archive-info"><span className="studio-tile-kicker">{categories.find(c => c.id === p.category)?.short}</span><h2>{p.title}</h2><p>{p.description}</p><small>{p.tools.slice(0,4).join(' / ')}</small></div>
              <div className={`studio-archive-image${p.id === 'supportflow' ? ' studio-archive-supportflow' : ''}`}>{p.image ? <img src={p.image} alt={`${p.title} preview`} loading="lazy"/> : <span>Case study</span>}</div>
              <span className="studio-arrow" aria-hidden="true">↗</span>
            </ArchiveLink>
          </motion.article>)}
        </AnimatePresence>
      </motion.div>
      {!items.length && <motion.p initial={reduce?false:{opacity:0}} animate={{opacity:1}} className="studio-empty">No projects match that search. Try another keyword or category.</motion.p>}
      <motion.div className="studio-archive-footer" initial={reduce?false:{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:reduce?0:.55}}><h2>Where does your team lose time?</h2><Link to="/#contact" className="portfolio-primary-btn">Discuss your project ↗</Link></motion.div>
    </div>
    <WhatsAppContact/>
  </main>
}
