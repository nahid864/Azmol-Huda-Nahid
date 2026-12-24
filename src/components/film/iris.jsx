import { $$, P, seg } from './util'

const SCENES = [
  ['hero', 'Opening scene: a kettle over a coffee cup'],
  ['story-1', 'The pour, part way through'],
  ['story-2', 'The full cup, with directions to the shop'],
  ['story-3', 'Three cards: pour-over, beans and a seat'],
]

function View() {
  return (
    <div className="iris">
      {SCENES.map(([src, alt]) => <img key={src} src={`${P}beanova/${src}.webp`} alt={alt} />)}
    </div>
  )
}

// Each scene opens out of the cup.
function draw(view, p) {
  const t = p * 3
  $$(view, '.iris img').forEach((el, i) => {
    const g = i ? seg(t, i - 0.75, i - 0.1) : 1
    el.style.clipPath = g >= 1 ? 'none' : `circle(${g * 80}% at 54% 45%)`
    el.style.transform = `scale(${1 + 0.09 * Math.max(0, t - i + 1) * (i < 3 ? 1 : 0)})`
  })
  return Math.min(3, Math.floor(t + 0.45))
}

export default { View, draw, stops: [0, 1 / 3, 2 / 3, 1] }
