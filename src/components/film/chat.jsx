import { $, $$, clamp, mix, seg } from './util'

// The conversation is the sample one on Nuigent's own public page.
const MODELS = ['Groq', 'Groq', 'Groq', 'Groq', 'Groq', 'Gemini']

function View() {
  return (
    <div className="chat">
      <div className="chat-phone" lang="bn">
        <p className="chat-top" lang="en">Everyday Crackers.BD</p>
        <p className="b in" data-at="0">ভাই, এই লাইটটার দাম কত?</p>
        <p className="b out" data-at="0.7">আসসালামু আলাইকুম! মিনি COB LED লাইটটির দাম ৳৪৫০। ঢাকায় ডেলিভারি ৳৬০, ঢাকার বাইরে ৳১২০।</p>
        <p className="b in" data-at="0.77">২টা নিব। মিরপুর ১০।</p>
        <p className="b done" data-at="0.84" lang="en">Order captured: 2 × Mini COB LED, Mirpur 10, ৳960</p>
      </div>
      <div className="chat-desk">
        <p className="clock"><b>11:47</b> PM</p>
        <dl className="facts-card">
          <div><dt>Mini COB LED</dt><dd>৳450</dd></div>
          <div><dt>Delivery in Dhaka</dt><dd>৳60</dd></div>
          <div><dt>Outside Dhaka</dt><dd>৳120</dd></div>
        </dl>
        {MODELS.map((m, i) => <div key={i} className="model"><b>{m}</b><i /><i /><i /></div>)}
        <div className="draft">
          <p lang="bn">মিনি COB LED লাইটটির দাম ৳৪৫০…</p>
          <span className="ok">Approved</span>
        </div>
        <dl className="bill">
          <div><dt>2 × Mini COB LED</dt><dd>৳900</dd></div>
          <div><dt>Delivery in Dhaka</dt><dd>৳60</dd></div>
          <div className="sum"><dt>Total</dt><dd>৳960</dd></div>
          <div className="stock"><dt>Stock on the shop website</dt><dd>−2</dd></div>
        </dl>
      </div>
    </div>
  )
}

function draw(view, p) {
  $$(view, '.b').forEach((el) => {
    const at = +el.dataset.at
    const g = at === 0 ? 1 : seg(p, at - 0.03, at + 0.02)
    el.style.opacity = g
    el.style.transform = `translateY(${(1 - g) * 24}px) scale(${mix(0.94, 1, g)})`
  })
  const clock = $(view, '.clock')
  const late = seg(p, 0.1, 0.15)
  clock.style.opacity = 1 - late
  clock.style.transform = `translate(-50%,-50%) translateY(${-late * 60}px)`
  const facts = $(view, '.facts-card')
  const inF = seg(p, 0.12, 0.2)
  const outF = seg(p, 0.36, 0.42)
  facts.style.opacity = inF * (1 - outF)
  facts.style.transform = `translate(-50%,-50%) translateY(${(1 - inF) * 60 - outF * 60}px)`
  $$(facts, 'div').forEach((el, i) => { el.style.setProperty('--g', seg(p, 0.2 + i * 0.04, 0.25 + i * 0.04)) })

  const desk = $(view, '.chat-desk')
  const rx = desk.clientWidth * 0.33
  const ry = desk.clientHeight * 0.34
  const join = seg(p, 0.5, 0.6)
  $$(view, '.model').forEach((el, i) => {
    const g = seg(p, 0.37 + i * 0.012, 0.43 + i * 0.012)
    const a = (i / 6) * Math.PI * 2 - Math.PI / 2 + join * 1.4
    const r = (1 - join) * mix(1.5, 1, g)
    el.style.opacity = g * (1 - seg(p, 0.57, 0.6))
    el.style.transform = `translate(-50%,-50%) translate(${Math.cos(a) * rx * r}px,${Math.sin(a) * ry * r}px) scale(${mix(1, 0.7, join)})`
  })

  const draft = $(view, '.draft')
  const away = seg(p, 0.68, 0.74)
  draft.style.opacity = seg(p, 0.55, 0.6) * (1 - away)
  draft.style.transform = `translate(-50%,-50%) translateX(${-away * desk.clientWidth * 0.7}px) scale(${mix(0.8, 1, seg(p, 0.55, 0.61))})`
  const ok = seg(p, 0.64, 0.67)
  $(draft, '.ok').style.opacity = ok
  $(draft, '.ok').style.transform = `rotate(-8deg) scale(${mix(1.8, 1, ok)})`

  const bill = $(view, '.bill')
  const g = seg(p, 0.79, 0.85)
  bill.style.opacity = g
  bill.style.transform = `translate(-50%,-50%) translateY(${(1 - g) * 70}px)`
  $(bill, '.stock').style.opacity = seg(p, 0.88, 0.93)
  return clamp(p < 0.14 ? 0 : p < 0.36 ? 1 : p < 0.6 ? 2 : p < 0.77 ? 3 : 4, 0, 4)
}

export default { View, draw, stops: [0, 0.33, 0.48, 0.67, 1] }
