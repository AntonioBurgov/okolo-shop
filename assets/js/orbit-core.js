// Where each figure stands on the ring. d = distance from the front in steps; x is in ring radii.
const lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => Math.min(b, Math.max(a, v));
/** Shortest signed distance on a ring of n. */
export const wrap = (d, n) => { const m = ((d % n) + n) % n; return m >= n / 2 ? m - n : m; };
export function place(d) {
  const a = Math.abs(d), near = clamp(1 - a, 0, 1), s = near * near * (3 - 2 * near), t = Math.min(a, 3) * Math.PI / 4;
  return { x: d === 0 ? 0 : Math.sign(d) * Math.sin(t), z: Math.cos(t), scale: lerp(lerp(.5, .42, clamp(a - 1, 0, 1)), 1, s), colour: s, opacity: lerp(clamp(3 - a, 0, 1) * lerp(.5, .3, clamp(a - 1, 0, 1)), 1, s) };
}
/** Resting step after letting go: a flick adds up to .45 of a step, so one swipe is one step however hard; a long slow drag may pass two. */
export function snap(p, v, from) {
  let to = Math.round(p + clamp(v * .18, -.45, .45));
  if (Math.abs(v) > 1.2) to = v > 0 ? Math.max(to, from + 1) : Math.min(to, from - 1);
  return clamp(to, from - 2, from + 2);
}
/** 1 at rest on a step, 0 halfway: the texts follow the finger and change while unseen. */
export const focus = (p) => clamp(1 - Math.abs(p - Math.round(p)) * 2.6, 0, 1);
