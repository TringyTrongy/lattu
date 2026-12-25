/** A heavy top turning on a point that stays put. Kilograms, metres, seconds. `u` is the way its axis leans and `L` is its angular momentum. */
export const M = 0.06, H = 0.030, G = 9.81, SPIN = 2.1e-5, LEAN = 6.7e-5, TOUCH = 0.83, EYE = 1 / 25;
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], by = (a, k) => a.map((v) => v * k), add = (a, b) => a.map((v, i) => v + b[i]), len = (a) => Math.hypot(...a);
/** Slower than this and it cannot stand up straight. Radians a second. */
export const ENOUGH = 2 * Math.sqrt(M * G * H * LEAN) / SPIN;
export function pull(speed, lean = 0.09, way = 0.6) { const u = [Math.sin(lean) * Math.cos(way), Math.cos(lean), Math.sin(lean) * Math.sin(way)]; return { u, L: by(u, SPIN * speed), angle: 0, time: 0, down: false, roll: 0 }; }
export const speed = (t) => dot(t.L, t.u) / SPIN, tilt = (t) => Math.acos(Math.max(-1, Math.min(1, t.u[1])));
/** Kinetic and potential together. */
export function energy(t) { const s = dot(t.L, t.u), p = add(t.L, by(t.u, -s)); return s * s / 2 / SPIN + dot(p, p) / 2 / LEAN + M * G * H * t.u[1]; }
function change({ u, L }, rub) { const du = by(cross(L, u), 1 / LEAN), s = dot(L, u); let dL = cross(by(u, H), [0, -M * G, 0]); if (rub) dL = add(add(dL, by(u, -s * rub)), by(add(L, by(u, -s)), -rub * 9)); return [du, dL]; }
/** One step, by Runge and Kutta. `rub` is how much spin is lost a second, as a share. */
export function step(t, dt, rub = 0.075) {
  if (t.down) { t.roll *= Math.exp(-dt * 1.9); const c = Math.cos(t.roll * dt), s = Math.sin(t.roll * dt), [x, y, z] = t.u; t.u = [x * c - z * s, y, x * s + z * c]; t.angle += t.roll * dt * (1 / Math.cos(TOUCH) - 1); t.time += dt; return t; }
  const go = (k, h) => ({ u: add(t.u, by(k[0], h)), L: add(t.L, by(k[1], h)) }), a = change(t, rub), b = change(go(a, dt / 2), rub), c = change(go(b, dt / 2), rub), d = change(go(c, dt), rub), mix = (i) => a[i].map((v, j) => (v + 2 * b[i][j] + 2 * c[i][j] + d[i][j]) * dt / 6);
  const w = speed(t); t.u = add(t.u, mix(0)); t.u = by(t.u, 1 / len(t.u)); t.L = add(t.L, mix(1)); t.angle += w * dt; t.time += dt;
  if (tilt(t) > TOUCH) { t.down = true; t.roll = Math.min(9, Math.max(2.5, speed(t) * 0.08)); } return t;
}
/** A knock from the side, square to the axis. */
export function poke(t, way, hard = 5e-4) { if (!t.down) { const p = [Math.cos(way), 0, Math.sin(way)]; t.L = add(t.L, by(add(p, by(t.u, -dot(p, t.u))), hard)); } return t; }
/** Paint. Screens store colour on a curve, so it has to be straightened before light can be averaged. */
export const PAINT = [['Yellow', '#f7ce26'], ['Blue', '#3f4ac4'], ['Red', '#d92b2b'], ['Green', '#12915a'], ['White', '#f7f3ea'], ['Black', '#1b1a1d']], RINGS = 3, SLICES = 12;
export const light = (hex) => [1, 3, 5].map((i) => { const v = parseInt(hex.slice(i, i + 2), 16) / 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }), hex = (rgb) => `#${rgb.map((v) => Math.round(255 * (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055)).toString(16).padStart(2, '0')).join('')}`;
const LIT = PAINT.map((p) => light(p[1]));
/** What a ring looks like once it is a blur: the plain average of the light coming off it. */
export const blend = (paint, ring) => { let s = [0, 0, 0]; for (let i = 0; i < SLICES; i++) s = add(s, LIT[paint[ring * SLICES + i]]); return by(s, 1 / SLICES); };
/** Running totals round each ring, so the shader can average any stretch of it exactly. */
export function totals(paint) { const out = []; for (let r = 0; r < RINGS; r++) { let s = [0, 0, 0]; out.push(...s); for (let i = 0; i < SLICES; i++) { s = add(s, by(LIT[paint[r * SLICES + i]], 1 / SLICES)); out.push(...s); } } return out; }
const all = (f) => Array.from({ length: RINGS * SLICES }, (_, i) => f(i % SLICES, Math.floor(i / SLICES)));
export const READY = [['Yellow and blue', all((i) => (i < 6 ? 0 : 1))], ['Red and green', all((i, r) => ((i + r) % 2 ? 2 : 3))], ['Black and white', all((i, r) => (i % 4 <= r ? 5 : 4))], ['A bit of everything', all((i, r) => (Math.floor(i / 2) + r * 2) % 6)]];
