import { $, $$, clamp, mix, seg } from './util'

// Figures are the calculator's own answer for this household.
const LOAD = [
  ['3 ceiling fans', 225, 0.05],
  ['6 LED lights', 90, 0.11],
  ['TV', 100, 0.17],
  ['Refrigerator', 150, 0.23],
  ['Wi-Fi router', 20, 0.29],
]
const ROOMS = [0, 1, 2, 3, 4, 5].map((i) => [440 + (i % 3) * 112, 330 + Math.floor(i / 3) * 118])
const STREET = [[-40, 250, 190], [170, 330, 230], [810, 300, 210], [1030, 220, 250]]
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
const blend = (a, b, t) => a.map((c, i) => Math.round(mix(c, b[i], t)))
const css = (c) => `rgb(${c.join(',')})`
const [DAY_TOP, DUSK_TOP, NIGHT_TOP] = ['#4f93c9', '#8a4a2c', '#0a1024'].map(rgb)
const [DAY_LOW, DUSK_LOW, NIGHT_LOW] = ['#f4d9a0', '#f08a3c', '#1c2442'].map(rgb)
const [WALL_DAY, WALL_NIGHT] = ['#7d6a4c', '#10131f'].map(rgb)

function View() {
  return (
    <div className="solar">
      <svg viewBox="0 0 1200 620" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <circle className="sun" r="46" fill="#ffd36b" />
        {STREET.map(([x, h, w], k) => (
          <g key={x}>
            <rect x={x} y={590 - h} width={w} height={h} className="shade" />
            {[...Array(6)].map((_, i) => <rect key={i} className="street-win" x={x + 28 + (i % 3) * ((w - 70) / 2.4)} y={620 - h + Math.floor(i / 3) * 84} width="30" height="42" data-k={k} />)}
          </g>
        ))}
        <rect x="0" y="588" width="1200" height="40" fill="#1a1206" />
        <rect x="420" y="312" width="360" height="278" fill="#e9dcc3" />
        <rect x="404" y="300" width="392" height="16" fill="#c9b48d" />
        {[0, 1, 2].map((i) => (
          <g key={i} className="panel">
            <path d={`M${440 + i * 112} 292 L${470 + i * 112} 226 L${552 + i * 112} 226 L${522 + i * 112} 292Z`} fill="#17365f" stroke="#dfe9f7" strokeWidth="4" />
            <path d={`M${455 + i * 112} 259 H${537 + i * 112} M${511 + i * 112} 226 L${481 + i * 112} 292`} stroke="#6f93c4" strokeWidth="2" />
          </g>
        ))}
        {ROOMS.map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <rect width="96" height="102" rx="4" fill="#4a3f2c" />
            <rect className="room" width="96" height="102" rx="4" fill="#ffd97a" />
            {i < 3 && <g transform="translate(48 22)"><g className="fan"><path d="M-34 0H34M0 -9V9" stroke="#3a2a10" strokeWidth="6" strokeLinecap="round" /></g></g>}
            {i === 1 && <rect className="thing" data-i="2" x="22" y="52" width="52" height="32" rx="3" fill="#1b2a3a" />}
            {i === 3 && <g className="thing" data-i="3"><rect x="30" y="26" width="36" height="70" rx="4" fill="#fff" /><path d="M30 50H66" stroke="#8a7a5c" strokeWidth="3" /></g>}
            {i === 5 && <g className="thing" data-i="4"><rect x="26" y="70" width="44" height="14" rx="4" fill="#1b2a3a" /><path d="M34 70V48M62 70V48" stroke="#1b2a3a" strokeWidth="4" /></g>}
          </g>
        ))}
      </svg>
      <div className="solar-meter">
        <p className="watts"><b>0</b> W</p>
        <ul>{LOAD.map(([name, w]) => <li key={name}><span>{name}</span><span>{w} W</span></li>)}</ul>
      </div>
      <div className="solar-pack">
        <p className="pack-name">Glow</p>
        <p>1.95 kW solar, 2.2 kVA</p>
        <p className="pack-price">৳1,44,550</p>
        <p className="pack-back">About <b>5.6 hours</b> of backup</p>
      </div>
    </div>
  )
}

function draw(view, p) {
  const night = seg(p, 0.52, 0.68)
  const dusk = seg(p, 0.4, 0.54)
  $(view, '.solar').style.background = `linear-gradient(${css(blend(blend(DAY_TOP, DUSK_TOP, dusk), NIGHT_TOP, night))}, ${css(blend(blend(DAY_LOW, DUSK_LOW, dusk), NIGHT_LOW, night))})`
  const a = Math.PI * mix(0.86, -0.06, clamp(p / 0.62))
  const sun = $(view, '.sun')
  sun.setAttribute('cx', 600 + Math.cos(a) * 480)
  sun.setAttribute('cy', 560 - Math.sin(a) * 430)
  let watts = 0
  $$(view, '.solar-meter li').forEach((el, i) => {
    const g = seg(p, LOAD[i][2], LOAD[i][2] + 0.05)
    watts += LOAD[i][1] * g
    el.style.opacity = 0.35 + 0.65 * g
  })
  $(view, '.watts b').textContent = Math.round(watts)
  $$(view, '.fan').forEach((el) => { el.setAttribute('transform', `scale(${Math.cos(p * 90 * seg(p, 0.05, 0.1))} 1)`) })
  $$(view, '.room').forEach((el, i) => { el.style.opacity = seg(p, 0.11 + i * 0.008, 0.13 + i * 0.008) })
  $$(view, '.thing').forEach((el) => { const at = LOAD[+el.dataset.i][2]; el.style.opacity = 0.2 + 0.8 * seg(p, at, at + 0.05) })
  $$(view, '.panel').forEach((el, i) => {
    const g = seg(p, 0.4 + i * 0.03, 0.48 + i * 0.03)
    el.style.opacity = g
    el.style.transform = `translateY(${-(1 - g) * 160}px)`
  })
  // The street loses power; the house does not.
  $$(view, '.street-win').forEach((el) => { el.style.opacity = 0.85 - 0.75 * seg(p, 0.66 + el.dataset.k * 0.015, 0.68 + el.dataset.k * 0.015) })
  $$(view, '.shade').forEach((el) => { el.style.fill = css(blend(WALL_DAY, WALL_NIGHT, night)) })
  const pack = $(view, '.solar-pack')
  const g = seg(p, 0.4, 0.47)
  pack.style.opacity = g
  pack.style.transform = `translateY(${(1 - g) * 40}px)`
  $(view, '.pack-back').style.opacity = seg(p, 0.66, 0.72)
  return p < 0.19 ? 0 : p < 0.39 ? 1 : p < 0.62 ? 2 : p < 0.84 ? 3 : 4
}

export default { View, draw, stops: [0.18, 0.36, 0.52, 0.8, 1] }
