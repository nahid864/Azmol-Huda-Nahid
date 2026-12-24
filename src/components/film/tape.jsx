import { $, $$, P, clamp, ease } from './util'

// Every figure is on the demo screens beside the tape.
const PARTS = [
  ['orders', 'Order list', 'Order BLM-000413', [['Counter sale', '2 items'], ['Total', '৳660.00']]],
  ['ledger', 'Stock ledger', 'Stock', [['Chicken breast', '−172.80 g'], ['Left on the shelf', '11,827.20 g']]],
  ['recipes', 'Recipe costing', 'What it cost', [['Food cost', '৳121.93'], ['Left after food cost', '৳538.07']]],
  ['foodpanda', 'Foodpanda reconciliation', 'Foodpanda, this month', [['46 orders', '৳53,520'], ['Commission', '−৳13,380'], ['You keep', '৳40,140']]],
  ['reports-profit', 'Profit and loss', 'The month', [['Net revenue', '৳232,210.00'], ['Food cost', '−৳91,819.67'], ['Running costs', '−৳7,535.00'], ['Net profit', '৳132,855.33']]],
]

function View() {
  return (
    <div className="tape">
      <div className="tape-screens">
        {PARTS.map(([src, alt]) => <figure key={src}><img src={`${P}pos/${src}.webp`} alt={`${alt}, demo data`} className={src === 'reports-profit' ? 'cut' : ''} /></figure>)}
      </div>
      <div className="tape-slot">
        <div className="tape-paper">
          <p className="tape-brand">Bloomsberry</p>
          {PARTS.map(([src, , title, rows]) => (
            <div key={src} className="tape-part">
              <h4>{title}</h4>
              {rows.map(([a, b]) => <p key={a}><span>{a}</span><span>{b}</span></p>)}
            </div>
          ))}
        </div>
      </div>
      <div className="tape-printer" aria-hidden="true" />
    </div>
  )
}

function draw(view, p) {
  const t = clamp(p / 0.96) * 5
  const h = Math.min(4, Math.floor(t))
  const paper = $(view, '.tape-paper')
  const ends = $$(view, '.tape-part').map((el) => el.offsetTop + el.offsetHeight)
  const from = h ? ends[h - 1] : 0
  // Paper feeds in small jerks, one text line at a time, like a real printer.
  const raw = from + (ends[h] - from) * ease((t - h) * 1.7)
  const out = Math.round(raw / 7) * 7 + 18
  paper.style.transform = `translateY(${-Math.min(out, paper.offsetHeight)}px)`
  const at = clamp(h - 1 + ease((t - h) * 3), 0, 4)
  $$(view, '.tape-screens figure').forEach((el, i) => {
    const d = i - at
    el.style.transform = `translateY(${-d * 108}%) scale(${1 - Math.min(Math.abs(d), 1) * 0.08})`
  })
  return h
}

export default { View, draw, stops: [0.17, 0.36, 0.55, 0.74, 1] }
