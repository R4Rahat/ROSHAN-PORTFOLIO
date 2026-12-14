import { useEffect, useRef, useState } from 'react'

/* Gold squiggle doodle from the reference slides */
export function Squiggle({ className = '', style }) {
  return (
    <svg
      viewBox="0 0 90 24"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
      style={style}
    >
      <path
        d="M3 14 C 12 4, 20 4, 28 12 S 46 20, 56 10 S 76 3, 87 11"
        stroke="#ffa31a"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

/* Tiny “Name … Portfolio” corner labels seen on every slide */
export function CornerLabels() {
  return (
    <div className="pointer-events-none absolute inset-x-5 top-0 flex items-center justify-between pt-1 text-[10px] font-semibold tracking-[0.22em] text-white/50 uppercase sm:inset-x-8 sm:text-[11px]">
      <span>Roshan.Khan</span>
      <span>Portfolio</span>
    </div>
  )
}

/* Scroll-reveal wrapper (ported from portfolio.html .rv) */
export function Reveal({ children, className = '', delay = 0, as: Tag = 'div' }) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (e.isIntersecting) {
          setInView(true)
          io.unobserve(e.target)
        }
      }),
      { threshold: 0.15 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <Tag ref={ref} className={`rv ${inView ? 'in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  )
}

/* Animated count-up (ported from portfolio.html data-n counters) */
export function Counter({ to, suffix = '', className = '' }) {
  const ref = useRef(null)
  const [val, setVal] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let raf
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (!e.isIntersecting) return
        io.disconnect()
        const start = performance.now()
        const tick = (now) => {
          const p = Math.min((now - start) / 1400, 1)
          setVal(Math.round(to * (1 - Math.pow(1 - p, 3))))
          if (p < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      }),
      { threshold: 0.4 },
    )
    io.observe(el)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [to])
  return (
    <span ref={ref} className={className}>
      {val.toLocaleString('en-IN')}
      {suffix}
    </span>
  )
}

/* White Anton title + overlapping gold script, e.g. HELLO I'M / Roshan */
export function SlideHeading({ title, script, className = '', titleClass = '' }) {
  return (
    <div className={`relative inline-block ${className}`}>
      <h2
        className={`font-display text-[clamp(2rem,8.5vw,5.2rem)] leading-[0.95] tracking-wide text-white uppercase ${titleClass}`}
      >
        {title}
      </h2>
      {script && (
        <span className="font-script absolute -bottom-[0.55em] left-[8%] -rotate-3 text-[clamp(2.2rem,6vw,4.4rem)] leading-none whitespace-nowrap text-gold drop-shadow-[0_4px_18px_rgba(255,163,26,0.35)]">
          {script}
        </span>
      )}
    </div>
  )
}

/* Floating software-style badge, like the Ps / Ai / Pr squares in the reference */
export function ToolBadge({ label, sub, className = '', style }) {
  return (
    <div
      className={`font-display flex items-center justify-center rounded-xl border-2 border-black/60 text-lg shadow-[0_10px_25px_rgba(0,0,0,0.5)] ${className}`}
      style={style}
      title={sub}
    >
      {label}
    </div>
  )
}
