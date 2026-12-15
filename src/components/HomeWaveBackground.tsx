import { useEffect, useRef } from 'react'

type Point = { x: number; y: number }
type Sample = Point & { distance: number }
type Trail = { samples: Sample[]; length: number; head: number; tail: number; speed: number; opacity: number; width: number }
type Slot = { trail: Trail | null; wait: number }
const random = (min: number, max: number) => min + Math.random() * (max - min)
const mix = (a: number, b: number, t: number) => a + (b - a) * t

/** A new finite light trail gets its own random entry, exit, curve and lifetime.
 * Arc-length sampling keeps its motion smooth in every direction. */
function createTrail(w: number, h: number, initial = false): Trail {
  const margin = 96
  const edgePoint = (edge: number): Point => {
    switch (edge) {
      case 0: return { x: -margin, y: random(0, h) }
      case 1: return { x: w + margin, y: random(0, h) }
      case 2: return { x: random(0, w), y: -margin }
      default: return { x: random(0, w), y: h + margin }
    }
  }
  const entry = Math.floor(random(0, 4))
  // Prefer a cross-screen journey, but allow adjacent edges too.
  const opposite = entry ^ 1
  const other = [0, 1, 2, 3].filter(edge => edge !== entry && edge !== opposite)
  let exit = Math.random() < .62 ? opposite : other[Math.floor(random(0, other.length))]
  const a = edgePoint(entry)
  let d = edgePoint(exit)
  if (Math.hypot(d.x - a.x, d.y - a.y) < Math.min(w, h) * .75) {
    exit = opposite
    d = edgePoint(exit)
  }
  const dx = d.x - a.x, dy = d.y - a.y
  const span = Math.hypot(dx, dy)
  const nx = -dy / span, ny = dx / span
  // A broad asymmetric S-curve, with only a subtle secondary ripple.
  // A soft moving light ribbon, not a comet with a bright circular head.
  const scale = Math.min(w, h)
  const amplitude = Math.min(span * .13, scale * random(.075, .145))
  const polarity = Math.random() < .5 ? -1 : 1
  const phase = random(-.7, .7)
  const bow = random(-.45, .45) * amplitude
  const samples: Sample[] = [{ ...a, distance: 0 }]
  let length = 0
  const count = Math.max(96, Math.ceil(span / 6))
  for (let i = 1; i <= count; i++) {
    const t = i / count
    const envelope = Math.sin(Math.PI * t)
    const offset = envelope * (polarity * amplitude * Math.sin(2 * Math.PI * t + phase) + bow)
    const point = {
      x: mix(a.x, d.x, t) + nx * offset,
      y: mix(a.y, d.y, t) + ny * offset,
    }
    const prev = samples[samples.length - 1]
    length += Math.hypot(point.x - prev.x, point.y - prev.y)
    samples.push({ ...point, distance: length })
  }
  return {
    samples, length,
    head: initial ? length * random(.22, .8) : 0,
    tail: Math.min(length * .7, scale * random(.48, .83)),
    speed: Math.max(42, length / random(9, 16)),
    opacity: random(.40, .65), width: random(.65, 1.15),
  }
}

function pointAt(trail: Trail, distance: number): Point {
  const { samples } = trail
  let lo = 0, hi = samples.length - 1
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1
    if (samples[mid].distance < distance) lo = mid
    else hi = mid
  }
  const a = samples[lo], b = samples[hi]
  const t = Math.max(0, Math.min(1, (distance - a.distance) / Math.max(.0001, b.distance - a.distance)))
  return { x: mix(a.x, b.x, t), y: mix(a.y, b.y, t) }
}

function paintTrail(ctx: CanvasRenderingContext2D, trail: Trail) {
  const start = Math.max(0, trail.head - trail.tail)
  const end = Math.min(trail.length, trail.head)
  if (end - start < .01) return
  // A continuous traveling pulse with feathered ends. The peak is just
  // behind the leading edge; no detached head, circles or particle clutter.
  const bands = 44
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  for (let i = 0; i < bands; i++) {
    const from = mix(start, end, i / bands)
    const to = mix(start, end, (i + 1) / bands)
    const p = Math.max(0, Math.min(1, ((from + to) / 2 - (trail.head - trail.tail)) / trail.tail))
    const envelope = Math.pow(Math.sin(Math.PI * p), 1.15) * (.45 + .55 * p)
    const alpha = envelope * trail.opacity
    const first = pointAt(trail, from)
    ctx.beginPath()
    ctx.moveTo(first.x, first.y)
    const steps = Math.max(1, Math.ceil((to - from) / 4))
    for (let j = 1; j <= steps; j++) {
      const point = pointAt(trail, mix(from, to, j / steps))
      ctx.lineTo(point.x, point.y)
    }
    ctx.lineWidth = 11 + 3 * envelope
    ctx.strokeStyle = `rgba(32,104,228,${alpha * .065})`
    ctx.stroke()
    ctx.lineWidth = 4 + 2 * envelope
    ctx.strokeStyle = `rgba(44,137,246,${alpha * .22})`
    ctx.stroke()
    ctx.lineWidth = Math.max(.35, trail.width * (.4 + .6 * envelope))
    ctx.strokeStyle = `rgba(130,202,255,${alpha * 1.25})`
    ctx.stroke()
  }
}

export default function HomeWaveBackground() {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const node = canvas.current
    const ctx = node?.getContext('2d')
    if (!node || !ctx) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let w = 0, h = 0, frame = 0, last = 0
    let slots: Slot[] = []

    function draw() {
      ctx!.clearRect(0, 0, w, h)
      if (reduced.matches) return
      for (const slot of slots) if (slot.trail) paintTrail(ctx!, slot.trail)
    }
    function resize() {
      w = node!.clientWidth
      h = node!.clientHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      node!.width = Math.max(1, Math.round(w * dpr))
      node!.height = Math.max(1, Math.round(h * dpr))
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
      slots = w && h ? Array.from({ length: w < 650 ? 1 : 3 }, (_, i) => ({
        trail: i === 0 && !reduced.matches ? createTrail(w, h, true) : null,
        wait: random(1.6, 5.4),
      })) : []
      draw()
    }
    function tick(now: number) {
      const dt = last ? Math.min((now - last) / 1000, .06) : 0
      last = now
      for (const slot of slots) {
        if (slot.trail) {
          slot.trail.head += slot.trail.speed * dt
          if (slot.trail.head - slot.trail.tail >= slot.trail.length - .01) {
            slot.trail = null
            slot.wait = random(1.2, 4.8)
          }
        } else {
          slot.wait -= dt
          if (slot.wait <= 0) slot.trail = createTrail(w, h)
        }
      }
      draw()
      frame = requestAnimationFrame(tick)
    }
    function sync() {
      cancelAnimationFrame(frame)
      last = 0
      draw()
      if (!document.hidden && !reduced.matches) frame = requestAnimationFrame(tick)
    }
    resize()
    sync()
    window.addEventListener('resize', resize)
    reduced.addEventListener('change', sync)
    document.addEventListener('visibilitychange', sync)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      reduced.removeEventListener('change', sync)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [])
  return <div className="home-blue-backdrop" aria-hidden="true"><div className="home-blue-atmosphere"/><canvas ref={canvas} className="home-flow-canvas"/></div>
}
