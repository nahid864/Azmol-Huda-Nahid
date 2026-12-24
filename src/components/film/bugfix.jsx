import { $, $$, clamp, seg } from './util'

// Run #522 on the demo shop, from the run's own record.
const LINES = [
  ['c', '# Run 522, demo-shop', -1, 0],
  ['', 'apply_discount gives the wrong total', 0, 0.12],
  ['c', '# tests/test_bug_522_discount.py', 0.18, 0.22],
  ['', 'def test_ten_percent_off():', 0.22, 0.27],
  ['', '    assert apply_discount(200, 10) == 180', 0.27, 0.34],
  ['bad', 'FAILED  190 != 180', 0.35, 0.38],
  ['c', '# shop/cart.py', 0.41, 0.44],
  ['old', '-   return round(total - percent, 2)', 0.44, 0.5],
  ['new', '+   return round(total * (1 - percent / 100), 2)', 0.51, 0.6],
  ['good', '6 passed', 0.76, 0.79],
]

function View() {
  return (
    <div className="bug">
      <div className="bug-sum">
        <p>10% off 200 taka</p>
        <div className="bug-num"><span className="n190">190</span><span className="n180">180</span></div>
        <div className="bug-tests" aria-hidden="true">{[0, 1, 2, 3, 4, 5].map((i) => <i key={i} />)}</div>
      </div>
      <div className="bug-win">
        <p className="bug-tab"><span>Private copy</span><span className="bug-applied">Applied to the project</span></p>
        <pre>{LINES.map(([k, text]) => <code key={text} className={k}>{text}{'\n'}</code>)}</pre>
      </div>
    </div>
  )
}

function draw(view, p) {
  $$(view, 'code').forEach((el, i) => {
    const [, text, a, b] = LINES[i]
    const shown = Math.round(clamp((p - a) / (b - a)) * text.length)
    el.style.clipPath = `inset(0 calc(100% - ${shown}ch) 0 0)`
  })
  $(view, 'code.old').style.opacity = 1 - 0.45 * seg(p, 0.5, 0.53)
  const turn = seg(p, 0.62, 0.7)
  $(view, '.n190').style.transform = `translateY(${-turn * 100}%)`
  $(view, '.n180').style.transform = `translateY(${(1 - turn) * 100}%)`
  $$(view, '.bug-tests i').forEach((el, i) => {
    el.className = p > 0.68 + i * 0.014 ? 'pass' : i === 0 && p > 0.36 ? 'fail' : ''
  })
  const done = seg(p, 0.84, 0.92)
  const win = $(view, '.bug-win')
  win.style.setProperty('--done', done)
  win.style.transform = `rotateY(${-14 * (1 - seg(p, 0.02, 0.18)) + 0}deg) translateX(${-Math.sin(done * Math.PI) * 28}px)`
  return p < 0.17 ? 0 : p < 0.4 ? 1 : p < 0.62 ? 2 : p < 0.82 ? 3 : 4
}

export default { View, draw, stops: [0, 0.39, 0.61, 0.81, 1] }
