import { memo, useEffect, useRef } from 'react'
import { ArrowDown } from 'lucide-react'
import { SHOWCASE } from '../../data/showcase'
import { SCENES } from './scenes'
import { clamp } from './util'
import './film.css'

/**
 * A tall section with a pinned stage. Scroll position is the playhead: each
 * scene gets a 0..1 progress and draws itself straight to the DOM, so React
 * never re-renders while scrolling. Every caption stays in the document for
 * screen readers; only the current one is visible.
 */
function Film({ slug }) {
  const ref = useRef(null)
  const { film, field, ink } = SHOWCASE[slug]
  const scene = SCENES[slug]

  useEffect(() => {
    const root = ref.current
    const view = root.querySelector('.film-view')
    const steps = [...root.querySelectorAll('.film-step')]
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const stops = scene.stops
    let raf = 0
    let pos = null

    const kick = () => { if (!raf) raf = requestAnimationFrame(tick) }
    const redraw = () => { pos = null; kick() }
    const cleanup = scene.setup?.(view, redraw)

    function tick() {
      raf = 0
      const r = root.getBoundingClientRect()
      let goal = clamp(-r.top / Math.max(1, r.height - window.innerHeight))
      // Reduced motion: hold each scene still and cut between them.
      if (calm) goal = stops[Math.round(goal * (stops.length - 1))]
      const seen = r.bottom > -50 && r.top < window.innerHeight + 50
      const next = calm || pos === null || !seen || Math.abs(goal - pos) < 0.0004 ? goal : pos + (goal - pos) * 0.14
      if (!seen && pos !== null) { pos = goal; return }
      pos = next
      const on = scene.draw(view, pos)
      steps.forEach((s, i) => s.classList.toggle('on', i === on))
      if (pos !== goal) kick()
    }

    window.addEventListener('scroll', kick, { passive: true })
    window.addEventListener('resize', redraw)
    kick()
    return () => {
      window.removeEventListener('scroll', kick)
      window.removeEventListener('resize', redraw)
      if (raf) cancelAnimationFrame(raf)
      cleanup?.()
    }
  }, [scene])

  const skip = () => ref.current.nextElementSibling?.scrollIntoView({ behavior: 'instant' })
  const { View } = scene

  return (
    <section ref={ref} className="film" style={{ height: `${film.length * 100}vh`, '--field': field, '--ink': ink }} aria-label={film.heading}>
      <div className="film-stage">
        <div className="film-view"><View /></div>
        <div className="film-cap">
          <div>
            <h2>{film.heading}</h2>
            <button type="button" onClick={skip} className="film-skip">Skip to the details <ArrowDown size={14} /></button>
          </div>
          <div className="film-steps">
            {film.steps.map(([title, body], i) => (
              <div key={title} className={`film-step ${i === 0 ? 'on' : ''}`}>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default memo(Film)
