import { useEffect, useId, useMemo, useRef, useState } from 'react'
import type { KeyboardEvent, PointerEvent } from 'react'
import type { FlowNode, NodeKind, WorkflowModel } from '../../data/supportFlowWorkflow'
import './WorkflowExplorer.css'

const palette: Record<NodeKind, string> = {
  start: '#67d9ed', process: '#67d9ed', decision: '#b5a4f5',
  success: '#6ce1b0', waiting: '#f1c47c', exception: '#f49ba5',
}
const defaultKindLabel: Record<NodeKind, string> = {
  start: 'Intake', process: 'Automation', decision: 'Decision',
  success: 'Outcome', waiting: 'Waiting / recovery', exception: 'Exception',
}
const clamp = (n: number, low: number, high: number) => Math.max(low, Math.min(high, n))
type Camera = { cx: number; cy: number; scale: number }
const speeds = [0.5, 1, 1.5, 2] as const

export default function WorkflowExplorer({ model, hideStepArrows = false, stageMedia, disclaimer }: { model: WorkflowModel; hideStepArrows?: boolean; stageMedia?:Record<string,{src:string;alt:string}>; disclaimer?:string }) {
  const kindLabel={...defaultKindLabel,...model.kindLabels}
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const [scenarioId, setScenarioId] = useState(model.scenarios[0].id)
  const scenario = model.scenarios.find(s => s.id === scenarioId) ?? model.scenarios[0]
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [speed, setSpeed] = useState<number>(1)
  const [inspected, setInspected] = useState<string | null>(null)
  const [overviewMode, setOverviewMode] = useState(false)
  const [follow, setFollow] = useState(true)
  const [engaged, setEngaged] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [panelHeight, setPanelHeight] = useState(0)
  const [manualCamera, setManualCamera] = useState<Camera | null>(null)
  const [size, setSize] = useState({ w: 1200, h: 516 })
  const [dragging, setDragging] = useState(false)
  const surface = useRef<HTMLDivElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const expandButton = useRef<HTMLButtonElement>(null)
  const inlinePanel = useRef<HTMLDivElement>(null)
  const wasExpanded = useRef(false)
  const drag = useRef<{ x: number; y: number; pointerId: number; moved: boolean; camera: Camera } | null>(null)
  const nodeMap = useMemo(() => new Map(model.nodes.map(n => [n.id,n])), [model])
  const current = scenario.steps[index] ?? scenario.steps[0]
  const active = nodeMap.get(inspected ?? current.node) ?? model.nodes[0]
  const last = index === scenario.steps.length - 1
  const next = scenario.steps[index + 1]
  const history = new Set(scenario.steps.slice(0,index).map(s=>s.node))
  const routeEdges = scenario.steps.slice(1,index + 1).map((s,i) =>
    s.edge ?? model.edges.find(e=>e.from===scenario.steps[i].node && e.to===s.node)?.id)
  const outgoing = model.edges.filter(e => e.from === active.id)
  const nextEdge = !inspected && next
    ? next.edge ?? model.edges.find(e=>e.from===current.node && e.to===next.node)?.id
    : undefined
  const incoming = index > 0 && !inspected ? routeEdges[routeEdges.length - 1] : undefined
  const related = new Set(outgoing.map(e=>e.to))
  const detail = inspected ? active.detail : current.detail ?? active.detail
  const focused = engaged || inspected !== null || index > 0
  const fitScale = Math.min((size.w - 24) / model.width, (size.h - 34) / model.height)
  const overview: Camera = { cx: model.width/2, cy:model.height/2, scale:Math.max(0.1,fitScale) }
  const focusScale = Math.max(overview.scale, Math.min(size.w / (size.w<540 ? 320 : 720), size.h / Math.min(model.height, 275), 1.35))
  const focusedCamera: Camera = {
    cx: clamp(active.x + model.nodeWidth/2, Math.min(model.width/2,size.w/(2*focusScale)), Math.max(model.width/2,model.width-size.w/(2*focusScale))),
    cy: clamp(active.y + model.nodeHeight/2, Math.min(model.height/2,size.h/(2*focusScale)), Math.max(model.height/2,model.height-size.h/(2*focusScale))),
    scale:focusScale,
  }
  const camera = manualCamera ?? (!overviewMode && follow && (focused || size.w < 540) ? focusedCamera : overview)
  const transform = `translate(${size.w/2-camera.cx*camera.scale}px,${(size.h-10)/2-camera.cy*camera.scale}px) scale(${camera.scale})`

  useEffect(() => {
    const el = surface.current
    if (!el) return
    const measure = () => {
      const {width,height}=el.getBoundingClientRect()
      if(width>0 && height>0) setSize({w:width,h:height})
    }
    measure()
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize',measure)
      return () => window.removeEventListener('resize',measure)
    }
    const observer=new ResizeObserver(measure)
    observer.observe(el)
    return ()=>observer.disconnect()
  },[expanded])

  useEffect(() => {
    if (!playing) return
    if (last) {
      setPlaying(false)
      return
    }
    const timer=window.setTimeout(()=>setIndex(i=>Math.min(i+1,scenario.steps.length-1)),2400/speed)
    return ()=>window.clearTimeout(timer)
  },[playing,last,index,speed,scenario.steps.length,scenarioId])

  useEffect(() => {
    const el=dialog.current
    if (!el) return
    if(expanded && !el.open) {
      if(typeof el.showModal==='function') el.showModal()
      else el.setAttribute('open','')
    } else if(!expanded && el.open) {
      if(typeof el.close==='function') el.close()
      else el.removeAttribute('open')
    }
    if(!expanded && wasExpanded.current) {
      expandButton.current?.focus()
    }
    wasExpanded.current=expanded
  },[expanded])

  function chooseScenario(id:string) {
    setOverviewMode(false);setScenarioId(id);setIndex(0);setPlaying(false);setInspected(null)
    setManualCamera(null);setEngaged(true)
  }
  function goTo(i:number) {
    setOverviewMode(false);setPlaying(false);setInspected(null);setIndex(clamp(i,0,scenario.steps.length-1));setEngaged(true)
    if(follow) setManualCamera(null)
  }
  function playPause() {
    if(playing) {setPlaying(false);return}
    if(last && !inspected) setIndex(0)
    setOverviewMode(false);setInspected(null);setEngaged(true);setPlaying(true)
    if(follow) setManualCamera(null)
  }
  function inspect(n:FlowNode) {
    setOverviewMode(false);setPlaying(false);setInspected(n.id===current.node?null:n.id);setEngaged(true)
    if(follow) setManualCamera(null)
  }
  function clearSelection() {
    // Keep scenario progress, but return to a neutral, fitted overview.
    setPlaying(false);setInspected(null);setOverviewMode(true)
    setEngaged(false);setManualCamera(null);setFollow(true)
  }
  function fit() {
    clearSelection()
  }
  function toggleFollow() {
    setFollow(v=>!v);setManualCamera(null);setEngaged(true)
  }
  function zoom(factor:number) {
    setFollow(false)
    setManualCamera({...camera,scale:clamp(camera.scale*factor,overview.scale*.75,Math.max(2.3,overview.scale*3))})
  }
  function startPan(e:PointerEvent<SVGSVGElement>) {
    if(e.button!==0 || (e.target as Element).closest('[data-flow-node]'))return
    if(drag.current)return
    drag.current={x:e.clientX,y:e.clientY,pointerId:e.pointerId,moved:false,camera}
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  function movePan(e:PointerEvent<SVGSVGElement>) {
    const d=drag.current
    if(!d || d.pointerId!==e.pointerId)return
    const dx=e.clientX-d.x, dy=e.clientY-d.y
    if(!d.moved) {
      if(Math.hypot(dx,dy)<6)return
      d.moved=true
      setFollow(false);setDragging(true)
    }
    setManualCamera({...d.camera,cx:d.camera.cx-dx/d.camera.scale,cy:d.camera.cy-dy/d.camera.scale})
  }
  function endPan(e:PointerEvent<SVGSVGElement>) {
    const d=drag.current
    if(!d || d.pointerId!==e.pointerId)return
    drag.current=null;setDragging(false)
    // Only a deliberate background click/tap clears the selection; dragging
    // or a cancelled pointer gesture must never reset the camera.
    if(e.type==='pointerup' && !d.moved && Math.hypot(e.clientX-d.x,e.clientY-d.y)<6) clearSelection()
  }
  function nodeKey(e:KeyboardEvent<SVGGElement>,n:FlowNode) {
    if(e.key==='Enter'||e.key===' ') {e.preventDefault();inspect(n)}
  }
  function edgeState(id:string,from:string,to:string) {
    if(overviewMode)return 'overview'
    if(id===nextEdge)return 'next'
    if(id===incoming)return 'arrived'
    if(from===active.id)return 'available'
    if(routeEdges.includes(id))return 'visited'
    if(to===active.id && inspected)return 'available'
    return focused?'muted':'overview'
  }
  function renderPanel(inDialog:boolean) {
    return <div className="wf-panel">
      <div className="wf-toolbar">
        <div className="wf-toolbar-title">
          <span className="wf-eyebrow">Workflow explorer <span className="wf-slash">/</span> {model.title}</span>
          <h3>Explore the possible paths</h3>
        </div>
        <div className="wf-top-actions">
          <label className="wf-select-label" htmlFor={`${uid}-scenario`}>Scenario
            <select id={`${uid}-scenario`} value={scenario.id} onChange={e=>chooseScenario(e.target.value)}>
              {model.scenarios.map(s=><option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </label>
          <button type="button" ref={inDialog?undefined:expandButton} className="wf-btn wf-icon-btn" onClick={()=>{if(!inDialog)setPanelHeight(inlinePanel.current?.getBoundingClientRect().height??0);setExpanded(!inDialog)}} aria-label={inDialog?'Close expanded diagram':'Expand diagram'} title={inDialog?'Close expanded diagram':'Expand diagram'}>
            {inDialog?<svg viewBox="0 0 20 20"><path d="m5 5 10 10M15 5 5 15"/></svg>:<svg viewBox="0 0 20 20"><path d="M3 8V3h5m4 0h5v5m0 4v5h-5m-4 0H3v-5"/></svg>}
          </button>
        </div>
      </div>
      <div className="wf-scenario-summary"><span className="wf-request">{scenario.request}</span><p>{scenario.description}</p></div>
      <div className="wf-graph-wrap">
        <div ref={surface} className={`wf-graph${dragging?' is-dragging':''}`} aria-label="Interactive workflow graph">
          <svg viewBox={`0 0 ${size.w} ${size.h}`} role="group" aria-label={`${model.title} business process diagram`} onPointerDown={startPan} onPointerMove={movePan} onPointerUp={endPan} onPointerCancel={endPan} onLostPointerCapture={endPan}>
            <defs>
              {Object.entries({...palette,muted:'#567084',route:'#80e4f1',arrived:'#67ccdf'}).map(([key,color])=><marker key={key} id={`${uid}-arrow-${key}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" fill={color}/></marker>)}
            </defs>
            <g className="wf-camera" style={{transform}}>
              <g className="wf-lane-labels" aria-hidden="true">{model.lanes?.map(l=><g key={l.label}><text x={l.x} y={l.y}>{l.label}</text><path d={l.line}/></g>)}</g>
              {model.edges.map(e=>{
                const state=edgeState(e.id,e.from,e.to)
                const target=nodeMap.get(e.to)!
                const color=state==='next'?'#80e4f1':state==='arrived'||state==='visited'?'#67ccdf':state==='muted'?'#567084':palette[target.kind]
                const marker=state==='next'?'route':state==='arrived'||state==='visited'?'arrived':state==='muted'?'muted':target.kind
                const labelWidth=(e.label?.length??0)*5.8+14
                return <g key={e.id} className={`wf-edge wf-edge--${state}`} style={{color}}>
                  <path d={e.path} className="wf-edge-line" markerEnd={`url(#${uid}-arrow-${marker})`}/>
                  {(state==='next'||state==='arrived')&&<path className={`wf-edge-motion${playing?' is-moving':''}`} d={e.path}/>}
                  {e.label&&e.labelX!==undefined&&e.labelY!==undefined&&<g className="wf-edge-label" transform={`translate(${e.labelX},${e.labelY})`}>
                    <rect x={-labelWidth/2} y="-10" width={labelWidth} height="19" rx="3"/>
                    <text textAnchor="middle" dy="3">{e.label}</text>
                  </g>}
                </g>
              })}
              {model.nodes.map(n=>{
                const selected=!overviewMode && n.id===active.id
                const visited=history.has(n.id)&&!selected
                const state=overviewMode?'overview':selected?'active':related.has(n.id)?'related':visited?'visited':focused?'muted':'overview'
                const accent=palette[n.kind]
                return <g key={n.id} data-flow-node={n.id} className={`wf-node wf-node--${state}`} transform={`translate(${n.x} ${n.y})`} style={{color:accent}} role="button" tabIndex={0} aria-pressed={selected} aria-label={`${n.title}, ${kindLabel[n.kind]}. Inspect stage`} onClick={()=>inspect(n)} onKeyDown={e=>nodeKey(e,n)} onFocus={e=>{if(e.currentTarget.matches(':focus-visible')){inspect(n);setFollow(true);setManualCamera(null)}}}>
                  <rect className="wf-node-halo" x="-4" y="-4" width={model.nodeWidth+8} height={model.nodeHeight+8} rx="11"/>
                  <rect className="wf-node-box" width={model.nodeWidth} height={model.nodeHeight} rx="7"/>
                  <rect className="wf-node-stripe" x="0" y="11" width="3" height={model.nodeHeight-22} rx="1.5"/>
                  <circle className="wf-node-dot" cx="15" cy="16" r="3.5"/>
                  <text className="wf-node-kind" x="25" y="19">{kindLabel[n.kind].toUpperCase()}</text>
                  {selected&&<text className="wf-node-current" x={model.nodeWidth-10} y="19" textAnchor="end">{inspected?'VIEW':'NOW'}</text>}
                  <text className="wf-node-title" x="11" y={model.nodeHeight-28}>{n.title}</text>
                  <text className="wf-node-subtitle" x="11" y={model.nodeHeight-12}>{n.subtitle}</text>
                </g>
              })}
            </g>
          </svg>
          <div className="wf-zoom" role="group" aria-label="Diagram view controls">
            <button type="button" className="wf-btn" onClick={()=>zoom(1.25)} aria-label="Zoom in" title="Zoom in">+</button>
            <button type="button" className="wf-btn" onClick={()=>zoom(.8)} aria-label="Zoom out" title="Zoom out">−</button>
            <button type="button" className="wf-btn" onClick={fit} title="Fit entire diagram">Fit</button>
            <button type="button" className={`wf-btn wf-follow${follow?' is-on':''}`} onClick={toggleFollow} aria-pressed={follow} title="Follow the selected stage">Follow</button>
          </div>
          <span className="wf-canvas-hint">{Math.round(camera.scale/overview.scale*100)}% · Click empty space to fit · Drag to pan</span>
        </div>
        <div className="wf-legend" aria-label="Diagram legend">
          {(['process','decision','waiting','success','exception'] as NodeKind[]).map(k=><span key={k}><i style={{background:palette[k]}}/>{kindLabel[k]}</span>)}
          <span className="wf-legend-trace"><i/>{overviewMode?'All paths':'Selected path'}</span>
        </div>
      </div>
      <div className="wf-playbar">
        <div className="wf-transport" role="group" aria-label="Playback controls">
          <button type="button" className="wf-btn wf-icon-btn" onClick={()=>goTo(0)} aria-label="Restart scenario" title="Restart"><svg viewBox="0 0 20 20"><path d="M4 8a6 6 0 1 1 1 6M4 3v5h5"/></svg></button>
{!hideStepArrows && <button type="button" className="wf-btn wf-icon-btn" onClick={()=>goTo(index-1)} disabled={index===0} aria-label="Previous step" title="Previous step"><svg viewBox="0 0 20 20"><path d="M5 4v12m11-11-8 5 8 5Z"/></svg></button>}
          <button type="button" className="wf-btn wf-play" onClick={playPause}><svg viewBox="0 0 20 20">{playing?<path d="M7 4v12m6-12v12"/>:<path d="m6 4 10 6-10 6Z"/>}</svg>{playing?'Pause':last?'Replay':'Play'}</button>
{!hideStepArrows && <button type="button" className="wf-btn wf-icon-btn" onClick={()=>goTo(index+1)} disabled={last} aria-label="Next step" title="Next step"><svg viewBox="0 0 20 20"><path d="M15 4v12M4 5l8 5-8 5Z"/></svg></button>}
        </div>
        <div className="wf-step-track" aria-label="Scenario steps">
          {scenario.steps.map((s,i)=><button key={`${i}-${s.node}`} type="button" aria-label={`Step ${i+1}: ${nodeMap.get(s.node)?.title}`} aria-current={i===index?'step':undefined} title={nodeMap.get(s.node)?.title} onClick={()=>goTo(i)} className={i===index?'is-current':i<index?'is-complete':''}/>)}
        </div>
        <span className="wf-counter">{String(index+1).padStart(2,'0')} / {String(scenario.steps.length).padStart(2,'0')}</span>
        <label className="wf-speed"><span className="wf-visually-hidden">Playback speed</span><select value={speed} onChange={e=>setSpeed(Number(e.target.value))}>{speeds.map(s=><option key={s} value={s}>{s}×</option>)}</select></label>
      </div>
      <div className="wf-detail" aria-live="polite" aria-atomic="true">
        {overviewMode ? <>
          <div className="wf-detail-main">
            <div className="wf-detail-kicker"><span>Full workflow</span><span>{model.title}</span></div>
            <h4>Workflow overview</h4>
            <p>Select any stage to see its connected paths, or play a scenario to follow the process step by step.</p>
          </div>
          <dl className="wf-io">
            <div><dt>Selected scenario</dt><dd>{scenario.name}</dd></div>
            <div><dt>Progress</dt><dd>Step {index+1} of {scenario.steps.length}</dd></div>
          </dl>
        </> : <>
        <div className="wf-detail-main">
          <div className="wf-detail-kicker"><span style={{color:palette[active.kind]}}>{inspected?'Inspecting stage':`Step ${index+1} of ${scenario.steps.length}`}</span><span>{active.system}</span></div>
          <h4>{active.title}</h4>
          <p>{detail}</p>
          {inspected&&<button className="wf-inline-link" type="button" onClick={()=>goTo(index)}>Return to scenario →</button>}
        </div>
        <dl className="wf-io">
          <div><dt>Input</dt><dd>{active.input}</dd></div>
          <div><dt>Output</dt><dd>{active.output}</dd></div>
          {outgoing.length>0&&<div><dt>Possible next stages</dt><dd className="wf-next-list">{outgoing.map(e=><button type="button" key={e.id} className="wf-inline-link" onClick={()=>inspect(nodeMap.get(e.to)!)}>{nodeMap.get(e.to)?.title} ↗</button>)}</dd></div>}
        </dl>
        </>}
      </div>
      {stageMedia?.[active.id] && <figure className="wf-stage-media"><a href={stageMedia[active.id].src} target="_blank" rel="noopener noreferrer"><img src={stageMedia[active.id].src} alt={stageMedia[active.id].alt} loading="lazy"/></a><figcaption>Actual SiteProof application capture · fictional demonstration data · open full image ↗</figcaption></figure>}
      <div className="wf-outcome"><span>{last&&!inspected&&!overviewMode?'Scenario outcome':'Expected outcome'}</span><p>{scenario.outcome}</p></div>
      <p className="wf-disclaimer">{disclaimer ?? <>Interactive simulation of {model.title}’s business logic. No live customer records, provider requests or emails are created.</>}</p>
    </div>
  }
  return <div className="wf-explorer">
    <div ref={inlinePanel} style={expanded?{minHeight:panelHeight}:undefined}>{!expanded&&renderPanel(false)}</div>
    <dialog ref={dialog} className="wf-dialog" aria-label={`${model.title} expanded workflow explorer`} onCancel={e=>{e.preventDefault();setExpanded(false)}} onClose={()=>setExpanded(false)} onClick={e=>{if(e.target===e.currentTarget)setExpanded(false)}}>
      {expanded&&renderPanel(true)}
    </dialog>
  </div>
}
