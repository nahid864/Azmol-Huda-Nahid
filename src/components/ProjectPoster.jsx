import { useEffect, useRef } from 'react'

const P = import.meta.env.BASE_URL + 'assets/images/projects/nui-studio/'
const COVERS = [[3, 20, -9, 2, 1], [20, 13, -4, 4, 2], [57, 13, 4, 3, 2], [74, 20, 9, 5, 1]]

/** Plays its clip once, when it first comes into view. */
function Clip() {
  const ref = useRef(null)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const video = ref.current
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      video.play().catch(() => {})
      io.disconnect()
    }, { threshold: 0.6 })
    io.observe(video)
    return () => io.disconnect()
  }, [])
  return <video ref={ref} src={`${P}clip.mp4`} poster={`${P}cover-1.webp`} muted playsInline preload="none" aria-label="A silent clip from a finished video about penguins" />
}

/** A project's front-page picture: several of its screens on its own colour. */
export default function ProjectPoster({ show }) {
  return (
    <div className={`poster ${show.fan ? 'poster-fan' : ''}`} style={{ background: show.field }}>
      {show.fan ? (
        <>
          {COVERS.map(([x, y, a, n, z]) => (
            <figure key={n} style={{ left: `${x}%`, top: `${y}%`, width: '23%', '--a': `${a}deg`, zIndex: z }}>
              <img src={`${P}cover-${n}.webp`} alt="Video cover made by the studio" loading="lazy" />
            </figure>
          ))}
          <figure style={{ left: '36.5%', top: '4%', width: '27%', '--a': '0deg', zIndex: 4 }}><Clip /></figure>
        </>
      ) : (
        show.art.map((a) => (
          <figure key={a.src} style={{ left: `${a.x}%`, top: `${a.y}%`, width: `${a.w}%` }}>
            <img src={a.src} alt={a.cap} loading="lazy" decoding="async" />
            <figcaption aria-hidden="true">{a.cap}</figcaption>
          </figure>
        ))
      )}
    </div>
  )
}
