import { useRef, useState, lazy, Suspense } from 'react'
import type { PointerEvent } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import {
  asset,
  management,
  field,
  workflow,
  stageMedia,
  defects,
} from '../data/siteproof'
import './SiteProofShowcase.css'
const WorkflowExplorer = lazy(
  () => import('../components/workflow/WorkflowExplorer'),
)
const label = (s: string) => s.replaceAll('_', ' ')
const colors: Record<string, string> = {
  critical: '#bd4747',
  high: '#de7c3a',
  medium: '#b1953c',
  low: '#5f8d91',
}
function Screens({ mobile = false }: { mobile?: boolean }) {
  const views = mobile ? field : management
  const [index, setIndex] = useState(0)
  const v = views[index]
  return (
    <div className={mobile ? 'sp-gallery sp-mobile-gallery' : 'sp-gallery'}>
      <div
        className="sp-view-selector"
        role="group"
        aria-label={
          mobile ? 'Field application views' : 'Management application views'
        }
      >
        {views.map((s, i) => (
          <button
            key={s[0]}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
          >
            {s[1]}
          </button>
        ))}
      </div>
      <figure>
        <a
          href={asset(v[0] + '.webp')}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={'Open full screenshot: ' + v[1]}
        >
          <img
            src={asset(v[0] + '.webp')}
            alt={
              'Actual ' +
              (mobile ? 'Vue field portal: ' : 'Angular management portal: ') +
              v[1]
            }
            loading="lazy"
            decoding="async"
            width={mobile ? 390 : 1440}
            height={mobile ? 844 : 1000}
          />
        </a>
        <figcaption>
          <strong>{v[1]}</strong>
          <small>
            Actual application capture · fictional demonstration data · open
            full image ↗
          </small>
        </figcaption>
      </figure>
    </div>
  )
}
function PlanDemo() {
  const [severity, setSeverity] = useState('all'),
    [status, setStatus] = useState('all'),
    [selected, setSelected] = useState(defects[0].id),
    [zoom, setZoom] = useState(1),
    [pan, setPan] = useState({ x: 0, y: 0 })
  const svg = useRef<SVGSVGElement>(null)
  const drag = useRef<{ x: number; y: number; px: number; py: number } | null>(
    null,
  )
  const filtered = defects.filter(
    (d) =>
      (severity === 'all' || d.severity === severity) &&
      (status === 'all' || d.status === status),
  )
  const d = filtered.find((x) => x.id === selected) ?? filtered[0]
  function down(e: PointerEvent<SVGSVGElement>) {
    if (e.button !== 0) return
    drag.current = { x: e.clientX, y: e.clientY, px: pan.x, py: pan.y }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  function move(e: PointerEvent<SVGSVGElement>) {
    if (!drag.current || !svg.current) return
    const matrix = svg.current.getScreenCTM()
    if (!matrix) return
    const a = new DOMPoint(drag.current.x, drag.current.y).matrixTransform(
        matrix.inverse(),
      ),
      b = new DOMPoint(e.clientX, e.clientY).matrixTransform(matrix.inverse())
    setPan({ x: drag.current.px + b.x - a.x, y: drag.current.py + b.y - a.y })
  }
  return (
    <div className="sp-plan-demo">
      <div className="sp-plan-filters">
        <label>
          Severity
          <select
            value={severity}
            onChange={(e) => setSeverity(e.target.value)}
          >
            <option value="all">All severities</option>
            {['critical', 'high', 'medium', 'low'].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label>
          Status
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="all">All statuses</option>
            {[
              'reported',
              'assigned',
              'in_progress',
              'awaiting_verification',
              'rework_required',
              'verified',
            ].map((s) => (
              <option key={s} value={s}>
                {label(s)}
              </option>
            ))}
          </select>
        </label>
        <span aria-live="polite">{filtered.length} mapped findings</span>
      </div>
      <div className="sp-map-layout">
        <div className="sp-map-panel">
          <div className="sp-map-tools">
            <span>Unit 1004 · Type B</span>
            <div>
              <button
                aria-label="Zoom out floor plan"
                onClick={() => setZoom((z) => Math.max(0.7, z - 0.2))}
              >
                −
              </button>
              <output aria-label="Floor plan zoom">
                {Math.round(zoom * 100)}%
              </output>
              <button
                aria-label="Zoom in floor plan"
                onClick={() => setZoom((z) => Math.min(2.6, z + 0.2))}
              >
                +
              </button>
              <button
                onClick={() => {
                  setPan({ x: 0, y: 0 })
                  setZoom(1)
                }}
              >
                Reset plan
              </button>
            </div>
          </div>
          <svg
            ref={svg}
            viewBox="0 0 800 600"
            role="group"
            aria-label="Interactive SiteProof floor plan"
            tabIndex={0}
            onPointerDown={down}
            onPointerMove={move}
            onPointerUp={() => (drag.current = null)}
            onPointerCancel={() => (drag.current = null)}
            onKeyDown={(e) => {
              const delta: Record<string, [number, number]> = {
                ArrowLeft: [-20, 0],
                ArrowRight: [20, 0],
                ArrowUp: [0, -20],
                ArrowDown: [0, 20],
              }
              if (delta[e.key]) {
                e.preventDefault()
                const [x, y] = delta[e.key]
                setPan((p) => ({ x: p.x + x, y: p.y + y }))
              }
            }}
          >
            <g
              data-testid="plan-layer"
              transform={`translate(${pan.x} ${pan.y}) scale(${zoom})`}
            >
              <image href={asset('floorplan.svg')} width="800" height="600" />
              {filtered.map((item, i) => (
                <g
                  key={item.id}
                  transform={`translate(${item.x * 800} ${item.y * 600})`}
                  role="button"
                  tabIndex={0}
                  aria-label={'Select ' + item.title}
                  aria-pressed={d?.id === item.id}
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={() => setSelected(item.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      e.stopPropagation()
                      setSelected(item.id)
                    }
                  }}
                >
                  <circle r="66" fill="transparent" />
                  <circle
                    r={d?.id === item.id ? 26 : 23}
                    fill="white"
                    stroke={colors[item.severity]}
                    strokeWidth="3"
                  />
                  <circle r="17" fill={colors[item.severity]} />
                  <text y="6" fill="white" textAnchor="middle" fontSize="18">
                    {i + 1}
                  </text>
                </g>
              ))}
            </g>
          </svg>
          <p className="sp-note">
            Drag to pan. Focus the plan and use arrow keys; Tab to select
            markers. Zoom changes the view, never the saved normalized
            coordinates.
          </p>
          <div className="sp-marker-list" aria-label="Findings on this plan">
            {filtered.map((item) => (
              <button
                key={item.id}
                aria-pressed={d?.id === item.id}
                onClick={() => setSelected(item.id)}
              >
                {item.room} · {item.title}
              </button>
            ))}
          </div>
        </div>
        <aside className="sp-finding" aria-live="polite">
          {d ? (
            <>
              <span className="sp-eyebrow">
                {d.id} · {d.room}
              </span>
              <h3>{d.title}</h3>
              <div className="sp-tags">
                <span>{d.severity}</span>
                <span>{label(d.status)}</span>
              </div>
              <p>{d.description}</p>
              <p className="sp-note">
                Saved location: {d.x.toFixed(3)}, {d.y.toFixed(3)}
              </p>
              <details>
                <summary>Inspect illustrative evidence</summary>
                <img
                  src={asset('illustrative-evidence.png')}
                  alt="Illustrative synthetic test evidence; not a real construction photograph"
                  loading="lazy"
                />
                <p className="sp-note">
                  Synthetic fixture from SiteProof’s browser tests. Actual
                  portal evidence views appear in the application captures
                  above.
                </p>
              </details>
              <details open>
                <summary>Repair & verification history</summary>
                <ol>
                  {d.history.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ol>
              </details>
            </>
          ) : (
            <>
              <h3>No matching findings</h3>
              <p>
                Change a filter to restore the markers. No product records are
                changed.
              </p>
            </>
          )}
        </aside>
      </div>
    </div>
  )
}
function Readiness() {
  const [inspected, setInspected] = useState(false),
    [blocking, setBlocking] = useState(0),
    [observations, setObservations] = useState(2)
  const ready = inspected && blocking === 0
  return (
    <div className="sp-readiness">
      <div>
        <label className="sp-check">
          <input
            type="checkbox"
            checked={inspected}
            onChange={(e) => setInspected(e.target.checked)}
          />
          Required inspection completed
        </label>
        <label>
          Unresolved blocking defects
          <input
            type="number"
            min="0"
            max="100"
            value={blocking}
            onChange={(e) =>
              setBlocking(
                Math.max(
                  0,
                  Math.min(100, Math.trunc(Number(e.target.value) || 0)),
                ),
              )
            }
          />
        </label>
        <label>
          Unresolved non-blocking observations
          <input
            type="number"
            min="0"
            max="100"
            value={observations}
            onChange={(e) =>
              setObservations(
                Math.max(
                  0,
                  Math.min(100, Math.trunc(Number(e.target.value) || 0)),
                ),
              )
            }
          />
        </label>
        <button
          onClick={() => {
            setInspected(false)
            setBlocking(0)
            setObservations(2)
          }}
        >
          Reset readiness
        </button>
      </div>
      <div
        className={'sp-readiness-result ' + (ready ? 'is-ready' : '')}
        role="status"
      >
        <span>{ready ? '✓' : '◇'}</span>
        <h3>
          {ready
            ? 'Ready for turnover'
            : !inspected
              ? 'Inspection required'
              : 'Repairs outstanding'}
        </h3>
        <p>
          {!inspected
            ? 'Zero reported defects cannot prove that somebody inspected the unit. Complete the required inspection first.'
            : blocking
              ? `${blocking} blocking ${blocking === 1 ? 'defect needs' : 'defects need'} engineer verification before handover.`
              : 'The required inspection is complete and no unresolved blocking defects remain.'}
        </p>
        <small>
          {observations} non-blocking{' '}
          {observations === 1 ? 'observation remains' : 'observations remain'}{' '}
          visible; they do not prevent readiness.
        </small>
        <code>inspectionComplete &amp;&amp; blockers === 0</code>
      </div>
    </div>
  )
}
const architecture = [
  [
    'Angular Management',
    'Project-wide decisions, assignments and engineer review. HttpClient calls the shared API with its own session.',
  ],
  [
    'Vue Field',
    'Inspection reporting, camera-friendly uploads and contractor repairs. Pinia owns a separate field session.',
  ],
  [
    'FastAPI REST API',
    'Validates the active user, role, contractor ownership, room coordinates and permitted lifecycle transition. It persists changes transactionally.',
  ],
  [
    'SQLite Database',
    'Stores defects, assignments, submissions, engineer decisions, retry receipts and audit history across restarts.',
  ],
  [
    'Evidence Storage',
    'Stores resized, metadata-stripped JPEGs. Authenticated file endpoints enforce defect visibility before serving evidence.',
  ],
]
function Architecture() {
  const [active, setActive] = useState(2)
  return (
    <div className="sp-architecture">
      <div className="sp-architecture-graph" aria-label="System architecture">
        <div className="sp-architecture-pair">
          {[0, 1].map((i) => (
            <button
              key={i}
              aria-pressed={i === active}
              onClick={() => setActive(i)}
            >
              {architecture[i][0]}
              <small>{i ? 'Field operations' : 'Management portal'}</small>
            </button>
          ))}
        </div>
        <span className="sp-connection">
          ↓ authenticated REST requests ↑ refresh / polling
        </span>
        <button aria-pressed={active === 2} onClick={() => setActive(2)}>
          FastAPI REST API<small>One authoritative workflow layer</small>
        </button>
        <span className="sp-connection">
          ↓ persist records and protected images
        </span>
        <div className="sp-architecture-pair">
          {[3, 4].map((i) => (
            <button
              key={i}
              aria-pressed={i === active}
              onClick={() => setActive(i)}
            >
              {architecture[i][0]}
            </button>
          ))}
        </div>
      </div>
      <div aria-live="polite">
        <span className="sp-eyebrow">Inside the system</span>
        <h3>{architecture[active][0]}</h3>
        <p>{architecture[active][1]}</p>
        <p className="sp-note">
          A report submitted in Vue is committed by FastAPI. Angular retrieves
          it from that same API on refresh or its next polling tick.
          Synchronization uses polling and refresh, not WebSockets.
        </p>
      </div>
    </div>
  )
}
const engineering = [
  [
    'Angular / structured management',
    [
      [
        'Standalone components & lazy routes',
        'Router loadComponent loads each standalone page on demand, keeping page ownership explicit.',
      ],
      [
        'Dependency injection, services & signals',
        'Injected Auth, Api and Workspace services own shared concerns. Signals update identity, settings and page state.',
      ],
      [
        'RxJS & Reactive Forms',
        'Debounced search and lifecycle-bound polling control repeated reads. FormBuilder validates reports, assignments and administration forms.',
      ],
      [
        'HttpClient, interceptors & route guards',
        'Typed calls share authentication headers and expiry handling. Guards restore sessions and restrict navigation; server checks remain authoritative.',
      ],
      [
        'Component communication',
        'The SVG plan receives records and emits selections or normalized points. Its parent owns the form and API mutations.',
      ],
    ],
  ],
  [
    'Vue / focused field operations',
    [
      [
        'Composition API & reactive state',
        'Setup-style SFCs use ref and reactive for findings, photos and selections. Computed properties derive floors, units and role capabilities.',
      ],
      [
        'Watchers & stale responses',
        'Unit changes clear dependent state, abort old reads and check response revisions before updating rooms.',
      ],
      [
        'Props, emits & reusable SFCs',
        'FloorPlan emits typed selection/placement events. FieldCard and EvidenceGallery reuse layout and image handling.',
      ],
      [
        'Composables & Pinia',
        'useFeedback coordinates overlapping actions and recovery messages; polling cleans up on unmount. Pinia owns the independent field session.',
      ],
      [
        'Vue Router',
        'Lazy routes load field pages. Authentication checks protect tasks and inspection screens; logout cancels requests and clears the field token.',
      ],
    ],
  ],
  [
    'Shared / reliable product behavior',
    [
      [
        'TypeScript contracts & REST APIs',
        'Shared interfaces and normalized geometry keep portal payloads consistent while FastAPI owns validation.',
      ],
      [
        'Authentication & authorization',
        'The API reloads the active user and checks role and ownership. Other contractors cannot read a repair or its images; managers and contractors cannot verify repairs.',
      ],
      [
        'Idempotent requests & error recovery',
        'A scoped UUID and persistent receipt recover the original report or image after a lost response. Changed retry content receives a conflict.',
      ],
      [
        'Images & database persistence',
        'Pillow applies camera orientation and resizes images before stripping metadata. SQLite preserves attempts, decisions and activity; protected files retain their record links.',
      ],
      [
        'Responsive design & accessibility',
        'Persistent account actions, independent sidebar scrolling, labelled controls and keyboard alternatives support smaller screens.',
      ],
    ],
  ],
] as const
export default function SiteProofShowcase() {
  const reduce = useReducedMotion()
  return (
    <main className="sp-case studio-archive">
      <div className="sp-shell">
        <Link to="/work?category=development" className="sp-back">
          ← Development projects
        </Link>
        <motion.header
          className="sp-hero"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <div>
            <p className="sp-eyebrow">SiteProof / Construction technology</p>
            <h1>
              Every finding.
              <br />A clear path to <em>verified.</em>
            </h1>
            <p className="sp-subtitle">
              Construction Inspection &amp; Defect Management System
            </p>
            <p>
              For residential construction teams, one unverified repair can delay a
              unit handover. SiteProof shows site managers where the defect is,
              who must fix it and whether an engineer has signed off.
            </p>
            <div className="sp-actions">
              <a className="sp-primary" href="#sp-product">
                Explore the product ↘
              </a>
              <a href="#sp-plan">Try the floor plan ↗</a>
            </div>
            <div className="sp-stack">
              Angular · Vue.js · TypeScript · FastAPI · SQLite
            </div>
          </div>
          <div className="sp-hero-art">
            <div className="sp-desktop-shot">
              <span>SiteProof · Angular management portal</span>
              <img
                src={asset('01-angular-dashboard.webp')}
                alt="Actual SiteProof Angular dashboard with quality metrics and residential floor plan"
                width="1440"
                height="1000"
                decoding="async"
              />
            </div>
            <figure className="sp-hero-phone">
              <img
                src={asset('11-field-dashboard.webp')}
                alt="Actual SiteProof Vue field dashboard"
                width="390"
                height="844"
                decoding="async"
              />
              <figcaption>Vue · Field operations</figcaption>
            </figure>
          </div>
        </motion.header>
        <p className="sp-boundary">
          Working local product · Actual application captures below · Labelled
          React portfolio simulations run independently of the product backend.
        </p>
        <nav className="sp-page-nav" aria-label="SiteProof page sections">
          {[
            ['sp-product', 'Two portals'],
            ['sp-workflow', 'Workflow'],
            ['sp-plan', 'Floor plan'],
            ['sp-turnover', 'Readiness'],
            ['sp-architecture', 'Architecture'],
            ['sp-engineering', 'Engineering'],
          ].map(([id, title]) => (
            <a key={id} href={'#' + id}>
              {title}
            </a>
          ))}
        </nav>
        <section className="sp-section sp-problem">
          <div>
            <p className="sp-eyebrow">01 / Why SiteProof exists</p>
            <h2>
              A small defect can hold up a <em>whole handover.</em>
            </h2>
          </div>
          <div>
            <p>
              A contractor texts a photo of a repaired leak. Which unit is it in?
              Has an engineer checked it? If the answers sit in separate chats
              and spreadsheets, the handover meeting becomes a search for proof.
            </p>
            <p>
              I linked each floor-plan marker to the contractor, deadline and repair
              photos. An engineer can approve the fix or return it for rework.
              The site manager can see what still blocks handover before scheduling a visit.
            </p>
            <div className="sp-outcomes">
              {[
                ['Locate', 'A room and pin guide the crew to the repair.'],
                ['Own', 'A named contractor gives site leads someone to follow up with.'],
                [
                  'Verify',
                  'Each repair attempt stays on record for the next inspection.',
                ],
              ].map(([a, b]) => (
                <div key={a}>
                  <strong>{a}</strong>
                  <span>{b}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="sp-product" className="sp-section">
          <div className="sp-section-heading">
            <p className="sp-eyebrow">
              02 / One quality record, two working contexts
            </p>
            <h2>
              Built for the office.
              <br />
              <em>Ready for the site.</em>
            </h2>
            <p>
              Managers and engineers coordinate the whole project in Angular:
              dashboard, project explorer, floor plans, defect register,
              contractor assignment, verification, turnover, activity and
              administration.
            </p>
          </div>
          <div className="sp-portal-heading">
            <span>A / Angular management portal</span>
            <p>Project visibility, repair ownership and quality decisions.</p>
          </div>
          <Screens />
          <div className="sp-field-story">
            <div>
              <span className="sp-eyebrow">B / Vue field portal</span>
              <h2>
                The details travel
                <br />
                <em>with the work.</em>
              </h2>
              <p>
                Inspectors capture findings where they find them. Contractors
                see their assigned repairs, record progress and provide fresh
                evidence for each attempt. Engineers retain the final decision.
              </p>
              <ul>
                <li>
                  Field dashboard, room selection and photographic evidence.
                </li>
                <li>Exact location, ownership and repair deadline.</li>
                <li>
                  Progress updates, repair submission and preserved rework
                  history.
                </li>
              </ul>
            </div>
            <Screens mobile />
          </div>
        </section>
        <section id="sp-workflow" className="sp-section">
          <div className="sp-section-heading">
            <p className="sp-eyebrow">03 / Follow the work</p>
            <h2>
              From first report to
              <br />
              <em>independent sign-off.</em>
            </h2>
            <p>
              Explore all twelve stages. Follow first-time approval or a repair
              that needs rework. Select a stage to see who acts, what is
              submitted and what the backend preserves.
            </p>
          </div>
          <Suspense fallback={<p role="status">Loading workflow explorer…</p>}>
            <WorkflowExplorer
              model={workflow}
              stageMedia={stageMedia}
              disclaimer="React portfolio simulation of SiteProof’s workflow. Images are actual application captures; no live product records are read or written."
            />
          </Suspense>
        </section>
        <section id="sp-plan" className="sp-section">
          <div className="sp-section-heading">
            <p className="sp-eyebrow">04 / Try the spatial workspace</p>
            <h2>
              An issue has a place.
              <br />
              <em>Make it unmistakable.</em>
            </h2>
            <p>
              The actual SiteProof Type B SVG and normalized coordinates power
              this React portfolio simulation. Select markers, filter findings,
              inspect evidence and follow history. All sample records exist only
              in page memory.
            </p>
          </div>
          <PlanDemo />
        </section>
        <section id="sp-turnover" className="sp-section">
          <div className="sp-section-heading">
            <p className="sp-eyebrow">05 / A useful handover signal</p>
            <h2>
              Ready means
              <br />
              <em>inspected and verified.</em>
            </h2>
            <p>
              Try a unit with no reported defects and an incomplete inspection.
              It still needs a visit. Once inspected, the unit is ready only
              when all blockers are cleared. Minor observations can stay open,
              so the team can distinguish urgent repairs from later work.
            </p>
          </div>
          <Readiness />
        </section>
        <section id="sp-architecture" className="sp-section">
          <div className="sp-section-heading">
            <p className="sp-eyebrow">06 / Connected by design</p>
            <h2>
              Two interfaces.
              <br />
              <em>One source of truth.</em>
            </h2>
            <p>
              Select a component to explore its responsibility in the actual
              product.
            </p>
          </div>
          <Architecture />
        </section>
        <section id="sp-engineering" className="sp-section">
          <div className="sp-section-heading">
            <p className="sp-eyebrow">07 / Engineering behind the experience</p>
            <h2>
              Practical decisions.
              <br />
              <em>Visible in the product.</em>
            </h2>
            <p>
              I designed the data model, API rules and both frontend workflows,
              then checked late responses, interrupted uploads and repair
              attempts that need another review.
            </p>
          </div>
          {engineering.map(([title, items]) => (
            <div key={title} className="sp-engineering-row">
              <h3>{title}</h3>
              <div>
                {items.map(([name, text]) => (
                  <details key={name}>
                    <summary>{name}</summary>
                    <p>{text}</p>
                  </details>
                ))}
              </div>
            </div>
          ))}
          <p className="sp-proof">
            Supporting verification: 157 reported passing checks and 11
            corrected UAT defects in the standalone product. Chromium, Firefox
            and Playwright WebKit covered the complete workflow. This is a local
            demonstration, not commercial deployment or security certification;
            physical iPhone and actual Safari testing were not performed.
          </p>
        </section>
        <section className="sp-section sp-close">
          <p className="sp-eyebrow">Planning a site pilot</p>
          <h2>
            Fewer repeat visits?
            <br />
            <em>Test it on one floor.</em>
          </h2>
          <p>
            I can adapt the floor plans, trade assignments and sign-off rules to
            your project. Compare time spent locating defects and repeat trips for
            missing evidence across similar units. Track rejected repairs separately
            so quality checks stay visible.
          </p>
          <Link className="sp-primary" to="/#contact">
            Discuss your project ↗
          </Link>
          <Link to="/work?category=development">
            Explore more development work →
          </Link>
          <p className="sp-note">
            The Angular and Vue product currently runs locally. This showcase
            uses self-contained assets and simulations; it exposes no local
            product endpoints, credentials or database.
          </p>
        </section>
      </div>
    </main>
  )
}
