// Port Chicago Explosion. Timed to words.json (226 words, 68.639 s).
export const FPS = 30;
export const TOTAL = 2059;
export const D0 = 0.0;
export const PARK: V3 = [150, D0, -150];
export const POND_AT: V3 = [150, D0, -150];
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const easeOut = (u: number) => 1 - (1 - clamp01(u)) ** 4;
export const EXPLODE = 23.63; // munitions detonated (distant, respectful kick)
export const HIT = 44.45; // convicted (gavel kick)
export const FLAK = 20.94; // fire flashed
export const PATCH = 28.47; // Luckily
export const KETTLE = 49.66; // fireworks analogy
export type Light = "day" | "golden";
export type Crowd = "none";
export type ShotDef = { id: number; a: number; b: number; light: Light; crowd: Crowd; tau: (t: number) => number; towns?: boolean };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 128, light: "day", crowd: "none", tau: (t) => t },
  { id: 2, a: 128, b: 294, light: "day", crowd: "none", tau: (t) => t },
  { id: 3, a: 294, b: 433, light: "day", crowd: "none", tau: (t) => t },
  { id: 4, a: 433, b: 592, light: "golden", crowd: "none", tau: (t) => t },
  { id: 5, a: 592, b: 724, light: "golden", crowd: "none", tau: (t) => t },
  { id: 6, a: 724, b: 854, light: "golden", crowd: "none", tau: (t) => t },
  { id: 7, a: 854, b: 990, light: "day", crowd: "none", tau: (t) => t },
  { id: 8, a: 990, b: 1135, light: "day", crowd: "none", tau: (t) => t },
  { id: 9, a: 1135, b: 1249, light: "day", crowd: "none", tau: (t) => t },
  { id: 10, a: 1249, b: 1387, light: "day", crowd: "none", tau: (t) => t },
  { id: 11, a: 1387, b: 1555, light: "day", crowd: "none", tau: (t) => t },
  { id: 12, a: 1555, b: 1700, light: "day", crowd: "none", tau: (t) => t },
  { id: 13, a: 1700, b: 1819, light: "day", crowd: "none", tau: (t) => t },
  { id: 14, a: 1819, b: 1932, light: "day", crowd: "none", tau: (t) => t },
  { id: 15, a: 1932, b: 2059, light: "golden", crowd: "none", tau: (t) => t },
];
export const XFADE: Record<number, number> = { 3: 8, 5: 8, 6: 8, 7: 8, 10: 8, 11: 8, 12: 8, 14: 8, 15: 8 };
export const FLASH_AT = 128;
export const shotAt = (f: number) => SHOTS.find((s) => f >= s.a && f < s.b) ?? SHOTS[SHOTS.length - 1];
export const layersAt = (f: number): { id: number; alpha: number }[] => {
  for (const s of SHOTS) {
    const x = XFADE[s.id];
    if (x && f >= s.a - x / 2 && f < s.a + x / 2) return [{ id: s.id - 1, alpha: 1 }, { id: s.id, alpha: (f - (s.a - x / 2) + 1) / (x + 1) }];
  }
  return [{ id: shotAt(f).id, alpha: 1 }];
};
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
type Shot = Partial<Cam> & { pos: V3; look: V3 };
type Key = { f: number; dur?: number; cut?: boolean; s: (f: number) => Shot };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
const mix = (a: Cam, b: Cam, k: number): Cam => ({
  pos: a.pos.map((v, i) => v + (b.pos[i] - v) * k) as V3, look: a.look.map((v, i) => v + (b.look[i] - v) * k) as V3,
  fov: a.fov + (b.fov - a.fov) * k, roll: a.roll + (b.roll - a.roll) * k,
});
const full = (c: Shot): Cam => ({ fov: 40, roll: 0, ...c });
const run = (keys: Key[], f: number) => {
  let cur = full(keys[0].s(f));
  for (let i = 1; i < keys.length; i++) {
    const k = keys[i];
    if (f < k.f) break;
    cur = k.cut ? full(k.s(f)) : mix(cur, full(k.s(f)), glide((f - k.f) / (k.dur ?? 24)));
  }
  return cur;
};
const T = (f: number) => f / FPS;
const pushK = (f: number, f0: number, rate: number, punch = 0, n = 35) => {
  const x = Math.max(0, f - f0);
  let s = rate * x;
  if (punch > rate) for (let i = 0; i < Math.min(x, n); i++) s += (punch - rate) * Math.max(0, Math.min(1, (i + 0.5) / 8, (n - i - 0.5) / 8));
  return Math.exp(-s);
};
const dolly = (pos: V3, look: V3, k: number, rest: Partial<Cam> = {}): Shot =>
  ({ pos: [look[0] + (pos[0] - look[0]) * k, look[1] + (pos[1] - look[1]) * k, look[2] + (pos[2] - look[2]) * k], look, ...rest });
const S1a=(f:number)=>dolly([7.5, 4.8, 15.5],[0.6, 2.5, 0],pushK(f,0,0.0017),{fov:45,roll:0});
const S1b=(f:number)=>dolly([-6.4, 4.5, 14.3],[0.6, 2.4, 0],pushK(f,64,0.0017),{fov:43,roll:0.035});
const S2a=(f:number)=>dolly([-8.5, 6.0, 16.5],[0, 1.7, 0],pushK(f,128,0.0017),{fov:45,roll:0});
const S2b=(f:number)=>dolly([7.2, 5.7, 15.3],[0, 1.6, 0],pushK(f,211,0.0017),{fov:43,roll:-0.035});
const S3a=(f:number)=>dolly([8.5, 6.0, 16.5],[0, 1.7, 0],pushK(f,294,0.0017),{fov:45,roll:0});
const S3b=(f:number)=>dolly([-7.2, 5.7, 15.3],[0, 1.6, 0],pushK(f,363,0.0017),{fov:43,roll:0.035});
const S4a=(f:number)=>dolly([-6.8, 5.6, 14.5],[0, 2.3, 0],pushK(f,433,0.0017),{fov:45,roll:0});
const S4b=(f:number)=>dolly([5.8, 5.3, 13.3],[0, 2.2, 0],pushK(f,512,0.0017),{fov:43,roll:-0.035});
const S5a=(f:number)=>dolly([-8.5, 6.0, 16.5],[0, 1.7, 0],pushK(f,592,0.0017),{fov:45,roll:0});
const S5b=(f:number)=>dolly([7.2, 5.7, 15.3],[0, 1.6, 0],pushK(f,658,0.0017),{fov:43,roll:0.035});
const S6a=(f:number)=>dolly([6.8, 5.2, 14],[0, 1.9, 0],pushK(f,724,0.0017),{fov:45,roll:0});
const S6b=(f:number)=>dolly([-5.8, 4.9, 12.8],[0, 1.8, 0],pushK(f,789,0.0017),{fov:43,roll:-0.035});
const S7a=(f:number)=>dolly([-3.6, 4.4, 12.5],[0, 1.7, 0],pushK(f,854,0.0017),{fov:45,roll:0});
const S7b=(f:number)=>dolly([3.1, 4.1, 11.3],[0, 1.6, 0],pushK(f,922,0.0017),{fov:43,roll:0.035});
const S8a=(f:number)=>dolly([6.8, 5.2, 14],[0, 1.9, 0],pushK(f,990,0.0017),{fov:45,roll:0});
const S8b=(f:number)=>dolly([-5.8, 4.9, 12.8],[0, 1.8, 0],pushK(f,1062,0.0017),{fov:43,roll:-0.035});
const S9a=(f:number)=>dolly([-5.2, 4.6, 12.5],[0, 1.8, 0],pushK(f,1135,0.0017),{fov:45,roll:0});
const S9b=(f:number)=>dolly([4.4, 4.3, 11.3],[0, 1.7, 0],pushK(f,1192,0.0017),{fov:43,roll:0.035});
const S10a=(f:number)=>dolly([3.6, 4.4, 12.5],[0, 1.7, 0],pushK(f,1249,0.0017),{fov:45,roll:0});
const S10b=(f:number)=>dolly([-3.1, 4.1, 11.3],[0, 1.6, 0],pushK(f,1318,0.0017),{fov:43,roll:-0.035});
const S11a=(f:number)=>dolly([-5.2, 5.9, 13.5],[0, 3.2, 0],pushK(f,1387,0.0017),{fov:45,roll:0});
const S11b=(f:number)=>dolly([4.4, 5.6, 12.3],[0, 3.1, 0],pushK(f,1471,0.0017),{fov:43,roll:0.035});
const S12a=(f:number)=>dolly([-6.8, 5.6, 14.5],[0, 2.3, 0],pushK(f,1555,0.0017),{fov:45,roll:0});
const S12b=(f:number)=>dolly([5.8, 5.3, 13.3],[0, 2.2, 0],pushK(f,1627,0.0017),{fov:43,roll:-0.035});
const S13a=(f:number)=>dolly([8.5, 6.0, 16.5],[0, 1.8, 0],pushK(f,1700,0.0017),{fov:45,roll:0});
const S13b=(f:number)=>dolly([-7.2, 5.7, 15.3],[0, 1.7, 0],pushK(f,1759,0.0017),{fov:43,roll:0.035});
const S14a=(f:number)=>dolly([-6.8, 4.7, 14],[0, 2.3, 0],pushK(f,1819,0.0017),{fov:45,roll:0});
const S14b=(f:number)=>dolly([5.8, 4.4, 12.8],[0, 2.2, 0],pushK(f,1875,0.0017),{fov:43,roll:-0.035});
const S15a=(f:number)=>dolly([8.5, 6.0, 16.5],[0, 1.8, 0],pushK(f,1932,0.0017),{fov:45,roll:0});
const S15b=(f:number)=>dolly([-7.2, 5.7, 15.3],[0, 1.7, 0],pushK(f,1995,0.0017),{fov:43,roll:0.035});
const CAMS: Record<number, Key[]> = {
 1:[{f:0,s:S1a},{f:64,dur:26,s:S1b}],
 2:[{f:128,s:S2a},{f:211,dur:26,s:S2b}],
 3:[{f:294,s:S3a},{f:363,dur:26,s:S3b}],
 4:[{f:433,s:S4a},{f:512,dur:26,s:S4b}],
 5:[{f:592,s:S5a},{f:658,dur:26,s:S5b}],
 6:[{f:724,s:S6a},{f:789,dur:26,s:S6b}],
 7:[{f:854,s:S7a},{f:922,dur:26,s:S7b}],
 8:[{f:990,s:S8a},{f:1062,dur:26,s:S8b}],
 9:[{f:1135,s:S9a},{f:1192,dur:26,s:S9b}],
 10:[{f:1249,s:S10a},{f:1318,dur:26,s:S10b}],
 11:[{f:1387,s:S11a},{f:1471,dur:26,s:S11b}],
 12:[{f:1555,s:S12a},{f:1627,dur:26,s:S12b}],
 13:[{f:1700,s:S13a},{f:1759,dur:26,s:S13b}],
 14:[{f:1819,s:S14a},{f:1875,dur:26,s:S14b}],
 15:[{f:1932,s:S15a},{f:1995,dur:26,s:S15b}],
};
const KICKS: [number, number][] = [[HIT, 0.45], [EXPLODE, 0.7]];
export const kickAt = (t: number) => {
  let a = 0;
  for (const [t0, g] of KICKS) {
    const n = Math.floor((t - t0) * FPS + 1e-6);
    if (n >= 0 && n < 7) a += g * (n % 2 ? -1 : 1) * (1 - n / 7) ** 1.5;
  }
  return a;
};
export const camAt = (id: number, f: number): Cam => {
  const c = run(CAMS[id], f), a = kickAt(SHOTS[id - 1].tau(T(f)));
  if (!a) return c;
  const d: V3 = [c.look[0] - c.pos[0], c.look[1] - c.pos[1], c.look[2] - c.pos[2]];
  const L = Math.hypot(...d), h = Math.hypot(d[0], d[2]) || 1;
  const m = (3 / 640) * Math.tan((c.fov * Math.PI) / 360) * L * a;
  return { ...c, look: [c.look[0] - (d[2] / h) * m, c.look[1] + 0.6 * m, c.look[2] + (d[0] / h) * m], roll: c.roll + a * 0.004 };
};
export const keyEnd = (id: number, f: number) => {
  let e = 0;
  for (const k of CAMS[id]) if (f >= k.f) e = k.f + (k.cut ? 0 : k.dur ?? 24);
  return Math.max(f, e);
};
export type Dof = { f: number; dur?: number; cInf: number; focus?: (f: number) => V3 };
export const DOF: Dof[] = [
{f:0,cInf:5,focus:()=>[0,1.8,0]}, {f:128,cInf:7,focus:()=>[0,1.8,0]}, {f:294,cInf:5,focus:()=>[0,1.8,0]}, {f:433,cInf:7,focus:()=>[0,1.8,0]}, {f:592,cInf:5,focus:()=>[0,1.8,0]}, {f:724,cInf:7,focus:()=>[0,1.8,0]}, {f:854,cInf:5,focus:()=>[0,1.8,0]}, {f:990,cInf:7,focus:()=>[0,1.8,0]}, {f:1135,cInf:5,focus:()=>[0,1.8,0]}, {f:1249,cInf:7,focus:()=>[0,1.8,0]}, {f:1387,cInf:5,focus:()=>[0,1.8,0]}, {f:1555,cInf:7,focus:()=>[0,1.8,0]}, {f:1700,cInf:5,focus:()=>[0,1.8,0]}, {f:1819,cInf:7,focus:()=>[0,1.8,0]}, {f:1932,cInf:5,focus:()=>[0,1.8,0]},
];
export const dofAt = (f: number) => {
  let i = 0; while (i + 1 < DOF.length && f >= DOF[i + 1].f) i++;
  const d = DOF[i], p = DOF[Math.max(0, i - 1)];
  const k = d.dur ? Math.min(1, (f - d.f) / d.dur) : 1;
  return { cInf: p.cInf + (d.cInf - p.cInf) * k, focus: d.focus };
};
export const focusAt = (id: number, f: number): V3 => {
  const d = dofAt(f);
  return d.focus ? d.focus(f) : camAt(id, f).look;
};
export type Fg = { a: number; b: number; kit: string; pos: V3; s?: number; yaw?: number };
export const FOREGROUND: Fg[] = [];
