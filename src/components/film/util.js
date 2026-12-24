export const P = import.meta.env.BASE_URL + 'assets/images/projects/'
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
export const ease = (x) => { const t = clamp(x); return t * t * (3 - 2 * t) }
export const mix = (a, b, t) => a + (b - a) * t
/** Eased progress of `p` between `a` and `b`. */
export const seg = (p, a, b) => ease((p - a) / (b - a))
export const $ = (root, s) => root.querySelector(s)
export const $$ = (root, s) => [...root.querySelectorAll(s)]
export const isSmall = (el) => el.clientWidth < 760
/** Stops for scenes whose steps share the scroll equally. */
export const evenStops = (n) => Array.from({ length: n }, (_, i) => (i + 0.85) / n)
