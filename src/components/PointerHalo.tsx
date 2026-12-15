import { useEffect, useRef } from 'react'

/** Decorative delayed follower; native pointer remains usable and visible. */
export default function PointerHalo() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    const media = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    let x=0,y=0,tx=0,ty=0,frame=0,last=0,visible=false
    function move(e: PointerEvent) {
      if (!media.matches || e.pointerType !== 'mouse') { hide(); return }
      tx=e.clientX;ty=e.clientY
      if (!visible) { x=tx;y=ty;visible=true;node!.classList.add('is-visible');frame=requestAnimationFrame(tick) }
      const target=e.target
      node!.classList.toggle('is-interactive',target instanceof Element && !!target.closest('a[href],button:not(:disabled),[role="button"],summary'))
    }
    function tick(now: number) {
      const dt=last ? Math.min(now-last,50) : 16.7;last=now
      const ease=1-Math.exp(-dt/85);x+=(tx-x)*ease;y+=(ty-y)*ease
      node!.style.transform=`translate3d(${x}px,${y}px,0)`
      if (visible) frame=requestAnimationFrame(tick)
    }
    function hide(){visible=false;last=0;cancelAnimationFrame(frame);node!.classList.remove('is-visible','is-interactive')}
    window.addEventListener('pointermove',move,{passive:true});document.documentElement.addEventListener('pointerleave',hide);window.addEventListener('blur',hide);media.addEventListener('change',hide);document.addEventListener('visibilitychange',hide)
    return ()=>{hide();window.removeEventListener('pointermove',move);document.documentElement.removeEventListener('pointerleave',hide);window.removeEventListener('blur',hide);media.removeEventListener('change',hide);document.removeEventListener('visibilitychange',hide)}
  },[])
  return <div ref={ref} className="studio-pointer-halo" aria-hidden="true"><span/></div>
}
