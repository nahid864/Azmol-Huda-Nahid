import { $, $$, P, clamp, ease, mix } from './util'

const LAYERS = [
  ['shopper-product', 'Product page'],
  ['shopper-cart-drawer', 'Cart drawer'],
  ['shopper-checkout', 'Checkout'],
  ['shopper-invoice', 'Invoice'],
  ['admin-dashboard', 'Admin dashboard'],
]

function View() {
  return (
    <div className="iso">
      <div className="iso-deck">
        {LAYERS.map(([src, alt]) => <figure key={src}><img src={`${P}edc/${src}.webp`} alt={alt} /></figure>)}
      </div>
    </div>
  )
}

// The deck tilts and opens; the active layer flies out, turns to face the
// viewer and returns. lx/ly/z1 place it in screen space from inside the tilt.
function draw(view, p) {
  const box = $(view, '.iso')
  const deck = $(view, '.iso-deck')
  const W = box.clientWidth
  const H = box.clientHeight
  const small = W < 760
  const w = Math.min(W * (small ? 0.9 : 0.56), H * (small ? 1.1 : 1.3))
  deck.style.setProperty('--w', `${w}px`)
  const open = ease(p / 0.12) * (1 - ease((p - 0.9) / 0.09))
  const t = clamp((p - 0.12) / 0.74) * 4
  const h = Math.floor(t)
  const at = clamp(h + ease((t - h) * 1.8 - 0.4), 0, 4)
  const k = mix(1, small ? 0.42 : 0.46, open)
  const X = (54 * open * Math.PI) / 180
  const Z = (34 * open * Math.PI) / 180
  const dx = small ? 0 : -W * 0.27 * open
  const dy = small ? -H * 0.27 * open : 0
  deck.style.transform = `translate(-50%,-50%) translate(${dx}px,${dy}px) scale3d(${k},${k},${k}) rotateX(${54 * open}deg) rotateZ(${-34 * open}deg)`
  const sx = (small ? 0 : W * 0.44) / k
  const sy = (small ? H * 0.5 : 0) / k
  const y1 = sy * Math.cos(X) + 500 * Math.sin(X)
  const z1 = -sy * Math.sin(X) + 500 * Math.cos(X)
  const lx = sx * Math.cos(Z) - y1 * Math.sin(Z)
  const ly = sx * Math.sin(Z) + y1 * Math.cos(Z)
  $$(deck, 'figure').forEach((el, i) => {
    const g = ease(clamp(1 - Math.abs(at - i) * 1.7)) * open
    const big = mix(1, (small ? 0.86 : 0.84) / k, g)
    el.style.transform = `translate3d(${lx * g}px,${ly * g}px,${(2 - i) * w * 0.26 * open * (1 - g) + z1 * g}px) rotateZ(${34 * g}deg) rotateX(${-54 * g}deg) scale(${big})`
    el.style.setProperty('--shade', open * (1 - g) * 0.35)
    el.style.opacity = p > 0.5 && i < 4 ? 1 - ease((p - 0.87) / 0.05) : 1
    el.style.zIndex = open < 0.02 ? (p > 0.5 ? i : 5 - i) : ''
    el.classList.toggle('on', g > 0.6)
  })
  return p < 0.12 ? 0 : Math.round(at)
}

export default { View, draw, stops: [0, 0.305, 0.49, 0.675, 1] }
