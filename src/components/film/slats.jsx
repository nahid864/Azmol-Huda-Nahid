import { $, $$, P, clamp, ease } from './util'

const VIEWS = [
  ['storefront-menu', 'Guest', '#7a3a12'],
  ['roles/waiter/floor-tables', 'Waiter', '#8f4715'],
  ['roles/manager/pos-till-session', 'Manager', '#a65418'],
  ['roles/owner/manage-dashboard', 'Owner', '#bf621c'],
  ['roles/super-admin/platform-plans', 'Platform', '#d1531c'],
]

function View() {
  return (
    <div className="slats">
      {VIEWS.map(([src, name, colour]) => (
        <div key={name} className="slat" style={{ background: colour }}>
          <img src={`${P}savoria/${src}.webp`} alt={`What the ${name.toLowerCase()} sees`} />
          <span style={{ background: colour }}><b>{name}</b></span>
        </div>
      ))}
    </div>
  )
}

function draw(view, p) {
  const t = p * 4
  const h = Math.floor(t)
  const at = clamp(h + ease((t - h) * 1.6 - 0.3), 0, 4)
  $$(view, '.slat').forEach((el, i) => {
    const g = clamp(1 - Math.abs(at - i))
    el.style.flexGrow = 1 + 13 * g
    $(el, 'span').style.opacity = 1 - clamp(g * 2.2 - 0.5)
  })
  return Math.round(at)
}

export default { View, draw, stops: [0, 0.25, 0.5, 0.75, 1] }
