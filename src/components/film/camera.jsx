import { $, $$, P, clamp, ease, mix } from './util'

// Follows one demo patient from desk to desk. Each card is 1600x1000 world
// units; `row` is where the patient sits on that screen.
const CARDS = [
  ['patients', 'Patient list', [290, 548, 1296, 66]],
  ['admissions', 'Admissions', [290, 790, 1296, 106]],
  ['prescriptions', 'Prescriptions', [290, 290, 1296, 66]],
  ['appointments-queue', 'Appointment queue', [290, 440, 1296, 108]],
  ['billing', 'Patient balances', [290, 718, 1296, 60]],
].map(([src, alt, row], i) => ({ src, alt, row, x: i * 2050, y: i % 2 ? 760 : 0 }))

const TRAIL = CARDS.map((c, i) => {
  const X = c.x + 800
  const Y = c.y + 500
  if (!i) return `M${X} ${Y}`
  const p = CARDS[i - 1]
  const m = (p.x + 800 + X) / 2
  return `C${m} ${p.y + 500} ${m} ${Y} ${X} ${Y}`
}).join('')

function View() {
  return (
    <div className="cam">
      <div className="cam-world">
        <svg width="1" height="1" aria-hidden="true">
          <path className="cam-trail" fill="none" stroke="#FF5A1F" strokeWidth="14" strokeLinecap="round" pathLength="1" strokeDasharray="1" d={TRAIL} />
        </svg>
        {CARDS.map((c) => (
          <figure key={c.src} style={{ left: c.x, top: c.y }}>
            <img src={`${P}medicore/${c.src}.webp`} alt={`${c.alt} screen, demo data`} />
            <div className="cam-ring" style={{ left: c.row[0], top: c.row[1], width: c.row[2], height: c.row[3] }} />
          </figure>
        ))}
      </div>
    </div>
  )
}

function draw(view, p) {
  const box = $(view, '.cam')
  const W = box.clientWidth
  const H = box.clientHeight
  const small = W < 760
  const fit = Math.min(W / 1720, H / 1080)
  const near = small ? W / 860 : Math.min(W / 1420, fit * 1.75)
  const half = H / near / 2
  const keys = CARDS.flatMap((c) => [
    [c.x + 800, c.y + 500, fit],
    [c.x + (small ? 700 : 940), c.y + (half > 540 ? 500 : clamp(c.row[1] + c.row[3] / 2, half - 60, 1060 - half)), near],
  ])
  const q = p * (keys.length - 1) * 0.999
  const i = Math.floor(q)
  const u = ease((q - i) * 1.25 - 0.12)
  const travelling = i % 2 === 1
  const [a, b] = [keys[i], keys[i + 1]]
  const s = mix(a[2], b[2], u) * (travelling ? 1 - 0.28 * Math.sin(Math.PI * u) : 1)
  $(view, '.cam-world').style.transform = `translate(${W / 2 - mix(a[0], b[0], u) * s}px,${H / 2 - mix(a[1], b[1], u) * s}px) scale(${s})`
  $$(view, '.cam-ring').forEach((r, j) => r.classList.toggle('on', (i === 2 * j && u > 0.45) || (i === 2 * j + 1 && u < 0.12)))
  $(view, '.cam-trail').style.strokeDashoffset = 1 - clamp((i >> 1) + (travelling ? u : 0), 0, 4) / 4
  return Math.min(4, Math.floor((q + 0.45) / 2))
}

export default { View, draw, stops: [0, 1, 2, 3, 4].map((i) => (2 * i + 1) / 9) }
