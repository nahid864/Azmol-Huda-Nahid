import { $, $$, P } from './util'

// 90 frames of one finished video, packed 30 to a sheet (6 x 5).
const FRAMES = 90
const COVERS = [1, 2, 3, 4, 5, 6, 7, 9, 11]
const row = (k) => [0, 1].flatMap(() => COVERS.map((_, i) => COVERS[(i * k + k) % 9]))

function View() {
  return (
    <div className="reel">
      <div className="reel-rows" aria-hidden="true">
        {[1, 2, 4].map((k) => (
          <div key={k}>{row(k).map((n, i) => <img key={i} src={`${P}nui-studio/cover-${n}.webp`} alt="" />)}</div>
        ))}
      </div>
      <div className="reel-phone">
        <canvas width="396" height="704" role="img" aria-label="A finished video about emperor penguins, moved by scrolling" />
      </div>
    </div>
  )
}

function setup(view, redraw) {
  view._sheets = [1, 2, 3].map((n) => {
    const im = new Image()
    im.onload = redraw
    im.src = `${P}nui-studio/film${n}.webp`
    return im
  })
  return () => { view._sheets.forEach((im) => { im.onload = null }) }
}

function draw(view, p) {
  const f = Math.round(p * (FRAMES - 1))
  const sheet = view._sheets[Math.floor(f / 30)]
  const k = f % 30
  if (sheet.complete && sheet.naturalWidth) {
    $(view, 'canvas').getContext('2d').drawImage(sheet, (k % 6) * 396, Math.floor(k / 6) * 704, 396, 704, 0, 0, 396, 704)
  }
  $$(view, '.reel-rows > div').forEach((el, i) => { el.style.transform = `translateX(${i % 2 ? -34 + p * 30 : -4 - p * 30}%)` })
  return Math.min(4, Math.floor(p * 5))
}

export default { View, setup, draw, stops: [0.1, 0.3, 0.5, 0.7, 0.95] }
