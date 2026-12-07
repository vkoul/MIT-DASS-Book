// Numerical checks for the two mock final exams (src/data/mockExams.tsx).
// Plain Node ES module, no dependencies beyond node:fs. Independently authored.
// Exact checks use closed-form arithmetic, enumeration or BigInt counting. Numerical integration
// (Simpson's rule with thousands of panels) gives the normal and t CDFs to about 1e-10, far tighter
// than the stated tolerances, which only absorb the rounding used in the printed answers.
// Simulation checks use a fixed-seed mulberry32 generator; each tolerance is at least 4 Monte Carlo
// standard errors (stated next to the check).

import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

function mulberry32(seed) {
  let a = seed >>> 0
  return function next() {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const expDraw = (u, rate) => -Math.log(1 - u()) / rate

function simpson(f, a, b, n = 4000) {
  const h = (b - a) / n
  let s = f(a) + f(b)
  for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h)
  return (s * h) / 3
}
const phi = x => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI)
const Phi = z => (z >= 0 ? 0.5 + simpson(phi, 0, z) : 0.5 - simpson(phi, 0, -z))
const invert = (cdf, p) => {
  let lo = -20, hi = 20
  for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (cdf(m) < p) lo = m; else hi = m }
  return (lo + hi) / 2
}
const zq = p => invert(Phi, p)
function lgamma(x) {
  const g = 7
  const c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313,
    -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7]
  if (x < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * x)) - lgamma(1 - x)
  x -= 1
  let a = c[0]
  const t = x + g + 0.5
  for (let i = 1; i < g + 2; i++) a += c[i] / (x + i)
  return 0.5 * Math.log(2 * Math.PI) + (x + 0.5) * Math.log(t) - t + Math.log(a)
}
const tCdf = (x, df) => {
  const k = Math.exp(lgamma((df + 1) / 2) - lgamma(df / 2)) / Math.sqrt(df * Math.PI)
  const f = t => k * Math.pow(1 + t * t / df, -(df + 1) / 2)
  return x >= 0 ? 0.5 + simpson(f, 0, x) : 0.5 - simpson(f, 0, -x)
}
function binom(n, k) {
  let r = 1n
  for (let i = 0n; i < BigInt(k); i++) r = (r * BigInt(n - Number(i))) / (i + 1n)
  return r
}
const mean = xs => xs.reduce((s, x) => s + x, 0) / xs.length
function combos(arr, k) {
  if (k === 0) return [[]]
  if (arr.length < k) return []
  const [h, ...t] = arr
  return [...combos(t, k - 1).map(c => [h, ...c]), ...combos(t, k)]
}

export function runChecks(check, close) {
  const Z975 = zq(0.975)
  const Z80 = zq(0.8)

  // ---------------------------------------------------------------- structure
  const here = dirname(fileURLToPath(import.meta.url))
  const src = readFileSync(join(here, '..', '..', 'src', 'data', 'mockExams.tsx'), 'utf8')
  const start2 = src.indexOf('const exam2')
  const part1 = src.slice(src.indexOf('const exam1'), start2)
  const part2 = src.slice(start2, src.indexOf('export const mockExams'))
  for (const [name, part, prefix] of [['mock-1', part1, 'm1'], ['mock-2', part2, 'm2']]) {
    const pts = [...part.matchAll(/^\s{4}points: (\d+),/gm)].map(m => Number(m[1]))
    const ids = [...part.matchAll(/^\s{4}id: '([^']+)',/gm)].map(m => m[1])
    const answers = [...part.matchAll(/^\s{4}answer: /gm)].length
    check(`mock: ${name} has 9-11 problems`, ids.length >= 9 && ids.length <= 11, `${ids.length}`)
    check(`mock: ${name} points total 100`, pts.reduce((s, x) => s + x, 0) === 100, `${pts}`)
    check(`mock: ${name} every problem has points and an answer`, pts.length === ids.length && answers === ids.length)
    check(`mock: ${name} ids are ${prefix}-p1..`, ids.every((id, i) => id === `${prefix}-p${i + 1}`), ids.join(','))
  }
  check('mock: both exams are 180 minutes', (src.match(/durationMinutes: 180/g) || []).length === 2)

  // ================================================================ MOCK 1
  // P1 Bayes
  const pT = 0.9 * 0.2 + 0.15 * 0.8
  check('m1-p1a: P(T) = 0.30', close(pT, 0.3, 1e-12))
  check('m1-p1b: P(E|T) = 0.60', close(0.18 / pT, 0.6, 1e-12))
  const both = 0.81 * 0.2 + 0.0225 * 0.8
  check('m1-p1c: P(E|T1T2) = 0.90', close(0.162 / both, 0.9, 1e-12))
  check('m1-p1d: P(T1T2) = 0.18 vs 0.09', close(both, 0.18, 1e-12) && close(pT * pT, 0.09, 1e-12))

  // P2 joint density 3x on 0<y<x<1 (exact integrals via Simpson, polynomial so exact up to rounding)
  const fy = y => 1.5 * (1 - y * y)
  check('m1-p2a: c = 3 (integral of x^2 = 1/3)', close(3 * simpson(x => x * x, 0, 1), 1, 1e-12))
  check('m1-p2b: f_X and f_Y integrate to 1', close(simpson(x => 3 * x * x, 0, 1), 1, 1e-12) && close(simpson(fy, 0, 1), 1, 1e-12))
  check('m1-p2c: E[Y] = 3/8', close(simpson(y => y * fy(y), 0, 1), 3 / 8, 1e-12))
  check('m1-p2d: P(Y > 1/2) = 5/16', close(simpson(fy, 0.5, 1), 5 / 16, 1e-12))
  const EXY = simpson(x => simpson(y => x * y * 3 * x, 0, x, 200), 0, 1, 400)
  check('m1-p2d: Cov = 3/160', close(EXY - 0.75 * 0.375, 3 / 160, 1e-9))
  {
    // Monte Carlo: sample X by inverse CDF (F_X = x^3), then Y | X ~ U(0, X). n = 400k; SE of mean ~ 0.0004.
    const u = mulberry32(101)
    let sy = 0, shi = 0
    const n = 400000
    for (let i = 0; i < n; i++) { const x = Math.cbrt(u()); const y = x * u(); sy += y; if (y > 0.5) shi++ }
    check('m1-p2 sim: E[Y] ~ 0.375 (tol 0.002, 5 SE)', close(sy / n, 0.375, 0.002))
    check('m1-p2 sim: P(Y>1/2) ~ 0.3125 (tol 0.004, 5 SE)', close(shi / n, 0.3125, 0.004))
  }

  // P3 Y = exp(-X), X ~ Exp(2)
  check('m1-p3b: E[Y] = int 2y^2 = 2/3', close(simpson(y => 2 * y * y, 0, 1), 2 / 3, 1e-12))
  check('m1-p3b: e^{-1/2} = 0.607', close(Math.exp(-0.5), 0.607, 5e-4))
  check('m1-p3c: P(M > 1) = e^-4 = 0.018', close(Math.exp(-4), 0.018, 5e-4))
  {
    const u = mulberry32(202)
    let sY = 0, sM = 0, cdf = 0
    const n = 400000
    for (let i = 0; i < n; i++) {
      const x1 = expDraw(u, 2), x2 = expDraw(u, 2)
      sY += Math.exp(-x1); sM += Math.min(x1, x2)
      if (Math.exp(-x1) <= 0.5) cdf++
    }
    // SE: sd(Y) = sqrt(1/2 - 4/9) = 0.236 -> 0.00037; sd(M) = 0.25 -> 0.0004; binomial 0.25 -> 0.0007
    check('m1-p3 sim: E[e^-X] ~ 2/3 (tol 0.002)', close(sY / n, 2 / 3, 0.002))
    check('m1-p3 sim: E[min] ~ 1/4 (tol 0.002)', close(sM / n, 0.25, 0.002))
    check('m1-p3 sim: F_Y(0.5) ~ 0.25 (tol 0.003)', close(cdf / n, 0.25, 0.003))
  }

  // P4 moments
  const cov = -0.4 * 200 * 50
  check('m1-p4a: Var(A+B) = 34500, sd 185.7', 40000 + 2500 + 2 * cov === 34500 && close(Math.sqrt(34500), 185.7, 0.05))
  check('m1-p4b: Var(0.9A+B) = 27700', close(0.81 * 40000 + 2500 + 2 * 0.9 * cov, 27700, 1e-9))
  check('m1-p4b: Cov(A, A+B) = 36000', 40000 + cov === 36000)
  const Ey = 0.4 * 1200 + 0.6 * 600
  const within = 0.4 * 500 ** 2 + 0.6 * 300 ** 2
  const between = 0.4 * (1200 - Ey) ** 2 + 0.6 * (600 - Ey) ** 2
  check('m1-p4c: E = 840, within 154000, between 86400', Ey === 840 && within === 154000 && close(between, 86400, 1e-9))
  check('m1-p4c: sd 490.3, between share 0.36', close(Math.sqrt(within + between), 490.3, 0.05) && close(between / (within + between), 0.36, 0.005))

  // P5 Poisson and CLT
  check('m1-p5a: P(X=0) = 0.223', close(Math.exp(-1.5), 0.223, 5e-4))
  check('m1-p5a: P(X>=2) = 0.442', close(1 - Math.exp(-1.5) * 2.5, 0.442, 5e-4))
  check('m1-p5b: z = 1.633, tail 0.051', close(0.2 / Math.sqrt(0.015), 1.633, 5e-4) && close(1 - Phi(0.2 / Math.sqrt(0.015)), 0.051, 5e-4))
  {
    let t = Math.exp(-150), c = 0
    for (let k = 0; k <= 170; k++) { if (k > 0) t *= 150 / k; c += t }
    check('m1-p5b: exact Poisson(150) P(S>=171) ~ 0.049', close(1 - c, 0.049, 5e-4), `${1 - c}`)
  }
  check('m1-p5c: overdispersed z = 1.191, tail 0.117',
    close(0.2 / Math.sqrt(0.0282), 1.191, 5e-4) && close(1 - Phi(0.2 / Math.sqrt(0.0282)), 0.117, 5e-4))
  check('m1-p5c: variance ratio ~ 1.6 and 1.9', close(2.82 / 1.73, 1.63, 0.01) && close(2.82 / 1.5, 1.88, 0.01))

  // P6 uniform estimators
  {
    const n = 5, th = 10
    check('m1-p6c: MSE(2xbar) = 6.67', close(th * th / (3 * n), 6.667, 5e-3))
    const v2 = (n * th * th) / ((n + 1) ** 2 * (n + 2))
    check('m1-p6c: MSE(max) = 4.76 = 2θ²/((n+1)(n+2))', close(v2 + (th / (n + 1)) ** 2, 4.762, 5e-3) && close(v2 + (th / (n + 1)) ** 2, 2 * th * th / ((n + 1) * (n + 2)), 1e-12))
    check('m1-p6c: MSE((n+1)/n max) = 2.86', close(((n + 1) / n) ** 2 * v2, th * th / (n * (n + 2)), 1e-12) && close(th * th / 35, 2.857, 5e-3))
    const s = [2, 7, 4, 9, 3]
    check('m1-p6d: estimates 10, 9, 10.8', close(2 * mean(s), 10, 1e-12) && Math.max(...s) === 9 && close(1.2 * 9, 10.8, 1e-12))
    // simulation of the three MSEs: 200k reps; relative SE of a squared-error mean ~ 0.3%
    const u = mulberry32(303)
    const R = 200000
    let m1 = 0, m2 = 0, m3 = 0, e2 = 0, q1 = 0, q2 = 0, q3 = 0
    for (let r = 0; r < R; r++) {
      let sum = 0, mx = 0
      for (let i = 0; i < n; i++) { const x = th * u(); sum += x; if (x > mx) mx = x }
      const a = (2 * sum / n - th) ** 2, b = (mx - th) ** 2, c = (1.2 * mx - th) ** 2
      m1 += a; m2 += b; m3 += c; q1 += a * a; q2 += b * b; q3 += c * c; e2 += mx
    }
    // Tolerance = 4 Monte Carlo standard errors of each simulated MSE, computed from the draws.
    const mcSe = (s, q) => Math.sqrt((q / R - (s / R) ** 2) / R)
    check('m1-p6 sim: MSE 2xbar ~ 6.67 (within 4 MC SE)', close(m1 / R, 100 / 15, 4 * mcSe(m1, q1)), `${m1 / R}`)
    check('m1-p6 sim: MSE max ~ 4.76 (within 4 MC SE)', close(m2 / R, 200 / 42, 4 * mcSe(m2, q2)), `${m2 / R}`)
    check('m1-p6 sim: MSE rescaled ~ 2.86 (within 4 MC SE)', close(m3 / R, 100 / 35, 4 * mcSe(m3, q3)), `${m3 / R}`)
    check('m1-p6 sim: E[max] ~ 8.33 (tol 0.01)', close(e2 / R, 50 / 6, 0.01))
  }

  // P7 CI, test, power, sample size
  {
    const se = 570 / 20
    check('m1-p7a: SE 28.5, CI [794.1, 905.9]', se === 28.5 && close(850 - 1.96 * se, 794.1, 0.05) && close(850 + 1.96 * se, 905.9, 0.05))
    const z = 50 / se
    check('m1-p7b: z = 1.754, p = 0.079', close(z, 1.754, 5e-4) && close(2 * (1 - Phi(z)), 0.079, 5e-4))
    const d = 80 / se
    const pw = Phi(d - Z975) + Phi(-Z975 - d)
    check('m1-p7c: delta 2.807, power 0.80', close(d, 2.807, 5e-4) && close(pw, 0.80, 0.005), `${pw}`)
    const nReq = (((Z975 + Z80) * 570) / 50) ** 2
    check('m1-p7d: n = 1020.04 -> 1021', close(nReq, 1020.04, 0.01) && Math.ceil(nReq) === 1021)
    check('m1-p7d: with 1.96 and 0.84 about 1019', Math.ceil(((2.8 * 570) / 50) ** 2) === 1019)
  }

  // P8 Neyman and Fisher
  {
    const T = [7, 9, 11], C = [4, 6, 5]
    const v = xs => { const m = mean(xs); return xs.reduce((s, x) => s + (x - m) ** 2, 0) / (xs.length - 1) }
    check('m1-p8a: tau = 4', mean(T) - mean(C) === 4)
    check('m1-p8b: s_t^2 = 4, s_c^2 = 1', v(T) === 4 && v(C) === 1)
    const se = Math.sqrt(4 / 3 + 1 / 3)
    check('m1-p8b: SE 1.291, t 3.10', close(se, 1.291, 5e-4) && close(4 / se, 3.10, 5e-3))
    const all = [...T, ...C]
    const assigns = combos([0, 1, 2, 3, 4, 5], 3)
    let extreme = 0, minP = Infinity
    const stat = idx => { const t = idx.map(i => all[i]); const c = all.filter((_, i) => !idx.includes(i)); return Math.abs(mean(t) - mean(c)) }
    for (const a of assigns) if (stat(a) >= 4 - 1e-12) extreme++
    check('m1-p8c: 20 assignments, Fisher p = 2/20', assigns.length === 20 && extreme === 2)
    // (d) minimum p-value over any outcome values: random distinct outcomes, each assignment ties with its mirror
    const u = mulberry32(404)
    for (let r = 0; r < 200; r++) {
      const ys = Array.from({ length: 6 }, () => u())
      const st = idx => { const t = idx.map(i => ys[i]); const c = ys.filter((_, i) => !idx.includes(i)); return Math.abs(mean(t) - mean(c)) }
      for (const a of assigns) {
        const obs = st(a)
        const cnt = assigns.filter(b => st(b) >= obs - 1e-12).length
        if (cnt / 20 < minP) minP = cnt / 20
      }
    }
    check('m1-p8d: smallest possible two-sided Fisher p-value is 0.10', close(minP, 0.1, 1e-12))
  }

  // P9 OLS by hand and OVB
  {
    const x = [0, 1, 2, 3, 4], y = [1, 3, 2, 5, 4]
    const xb = mean(x), yb = mean(y)
    const sxy = x.reduce((s, xi, i) => s + (xi - xb) * (y[i] - yb), 0)
    const sxx = x.reduce((s, xi) => s + (xi - xb) ** 2, 0)
    const b1 = sxy / sxx, b0 = yb - b1 * xb
    const res = x.map((xi, i) => y[i] - b0 - b1 * xi)
    const ssr = res.reduce((s, r) => s + r * r, 0)
    const sst = y.reduce((s, yi) => s + (yi - yb) ** 2, 0)
    check('m1-p9a: b1 = 0.8, b0 = 1.4', close(b1, 0.8, 1e-12) && close(b0, 1.4, 1e-12))
    check('m1-p9a: residuals -0.4, 0.8, -1, 1.2, -0.6', [-0.4, 0.8, -1, 1.2, -0.6].every((r, i) => close(res[i], r, 1e-12)))
    check('m1-p9a: SSR 3.6, R2 0.64', close(ssr, 3.6, 1e-12) && close(1 - ssr / sst, 0.64, 1e-12))
    const s2 = ssr / 3, se = Math.sqrt(s2 / sxx)
    check('m1-p9b: sigma2 1.2, SE 0.346, t 2.31', close(s2, 1.2, 1e-12) && close(se, 0.346, 5e-4) && close(b1 / se, 2.31, 5e-3))
    check('m1-p9b: t_{3,0.975} = 3.18', close(invert(t => tCdf(t, 3), 0.975), 3.18, 0.005))
    check('m1-p9c: e^0.11 - 1 = 11.6%', close(Math.exp(0.11) - 1, 0.116, 5e-4))
    check('m1-p9d: OVB 0.079 + 0.1111*0.2789 = 0.110', close(0.079 + 0.1111 * 0.2789, 0.110, 5e-4) && close(0.1111 * 0.2789, 0.031, 5e-4))
    check('m1-p9e: CI [0.0696, 0.0884]', close(0.079 - 1.96 * 0.0048, 0.0696, 5e-5) && close(0.079 + 1.96 * 0.0048, 0.0884, 5e-5))
  }

  // P10 IV / Wald
  check('m1-p10a: first stage 0.6325, Wald 5.00', close(0.6842 - 0.0517, 0.6325, 1e-12) && close(3.163 / 0.6325, 5.00, 0.005))
  check('m1-p10b: never-takers 0.3158', close(1 - 0.6842, 0.3158, 1e-12))
  check('m1-p10d: Wald with stayers 5.67', close(3.678 / 0.6483, 5.67, 0.005))
  check('m1-p10d: attrition bias ~0.5 and 1/0.65 ~ 1.5', close(3.678 - 3.163, 0.515, 1e-9) && close(1 / 0.6483, 1.54, 0.01))
  check('m1-p10e: true return 0.08 = (0.10 - 0.02)/1', close((0.10 - 0.02) / 1.0, 0.08, 1e-12))
  {
    // simulate a fuzzy RD with a direct effect: Wald = beta + direct/firststage
    const u = mulberry32(505)
    let y1 = 0, y0 = 0, s1 = 0, s0 = 0, n1 = 0, n0 = 0
    for (let i = 0; i < 200000; i++) {
      const z = u() < 0.5 ? 1 : 0
      const S = 12 + 1.0 * z + (u() - 0.5) * 3
      const Y = 0.08 * S + 0.02 * z + (u() - 0.5) * 0.5
      if (z) { y1 += Y; s1 += S; n1++ } else { y0 += Y; s0 += S; n0++ }
    }
    const w = (y1 / n1 - y0 / n0) / (s1 / n1 - s0 / n0)
    // SE of the reduced form ~ 0.0015 (noise sd 0.27 total over 100k per arm); tolerance 0.006
    check('m1-p10e sim: Wald with a direct effect ~ 0.10, not 0.08', close(w, 0.10, 0.006), `${w}`)
  }

  // ================================================================ MOCK 2
  // P1 counting
  check('m2-p1a: complete 30*29/(60*59) = 0.246', close((30 * 29) / (60 * 59), 0.246, 5e-4))
  {
    const tot = binom(60, 30)
    const pk = k => Number((binom(20, k) * binom(40, 30 - k) * 10n ** 15n) / tot) / 1e15
    check('m2-p1b: P(L=10) = 0.215', close(pk(10), 0.215, 5e-4), `${pk(10)}`)
    let m = 0, v = 0, far = 0
    for (let k = 0; k <= 20; k++) { m += k * pk(k) }
    for (let k = 0; k <= 20; k++) { v += (k - m) ** 2 * pk(k); if (Math.abs(k - 10) >= 3) far += pk(k) }
    check('m2-p1b: E[L] = 10, Var = 3.39', close(m, 10, 1e-9) && close(v, 3.39, 5e-3) && close(30 * (1 / 3) * (2 / 3) * (30 / 59), v, 1e-9))
    check('m2-p1b: P(L != 10) ~ 0.79, P(|L-10|>=3) ~ 0.17', close(1 - pk(10), 0.785, 0.005) && close(far, 0.17, 0.005))
  }
  {
    // simulate pairs: 30 pairs (10 large-large), one coin each; L is always 10
    const u = mulberry32(606)
    let ok = true, bothDiff = 0
    const R = 100000
    for (let r = 0; r < R; r++) {
      let L = 0
      const coins = []
      for (let p = 0; p < 30; p++) { const c = u() < 0.5; coins.push(c); if (p < 10) L += 1 }
      if (L !== 10) ok = false
      if (coins[0] && coins[1]) bothDiff++ // first school of pair 0 and of pair 1 treated
    }
    check('m2-p1c: L = 10 under pairs', ok)
    check('m2-p1a sim: different pairs both treated ~ 0.25 (tol 0.006, 4.4 SE)', close(bothDiff / R, 0.25, 0.006))
  }

  // P2 discrete joint
  {
    const p = [[0.20, 0.05], [0.25, 0.15], [0.15, 0.20]]
    const px = p.map(r => r[0] + r[1]), py1 = p.reduce((s, r) => s + r[1], 0)
    const EX = px.reduce((s, q, x) => s + x * q, 0), EX2 = px.reduce((s, q, x) => s + x * x * q, 0)
    check('m2-p2a: marginals 0.25, 0.40, 0.35; P(Y=1) = 0.40', [0.25, 0.4, 0.35].every((q, i) => close(px[i], q, 1e-12)) && close(py1, 0.4, 1e-12))
    check('m2-p2a: E[X] 1.10, Var 0.59', close(EX, 1.1, 1e-12) && close(EX2 - EX * EX, 0.59, 1e-12))
    const e1 = p.reduce((s, r, x) => s + x * r[1], 0) / py1, e0 = p.reduce((s, r, x) => s + x * r[0], 0) / (1 - py1)
    check('m2-p2b: conditional PF 0.125, 0.375, 0.5', [0.125, 0.375, 0.5].every((q, i) => close(p[i][1] / py1, q, 1e-12)))
    check('m2-p2b: E[X|Y=1] 1.375, E[X|Y=0] 0.917, LIE', close(e1, 1.375, 1e-12) && close(e0, 0.917, 5e-4) && close(0.6 * e0 + 0.4 * e1, EX, 1e-12))
    const EXY = p.reduce((s, r, x) => s + x * r[1], 0)
    const cv = EXY - EX * py1
    check('m2-p2c: Cov 0.11, Corr 0.29', close(cv, 0.11, 1e-12) && close(cv / Math.sqrt(0.59 * 0.24), 0.29, 5e-3))
    check('m2-p2c: dependence cell 0.20 vs 0.15', close(px[0] * (1 - py1), 0.15, 1e-12))
    check('m2-p2d: slope 0.458 = difference in means', close(cv / 0.24, e1 - e0, 1e-12) && close(cv / 0.24, 0.458, 5e-4))
  }

  // P3 lognormal
  {
    const mu = Math.log(600), s = 0.45
    check('m2-p3b: mean 663.9', close(600 * Math.exp(s * s / 2), 663.9, 0.05))
    check('m2-p3c: z 1.135, P(Y>1000) 0.128', close(Math.log(1000 / 600) / s, 1.135, 5e-4) && close(1 - Phi(Math.log(5 / 3) / s), 0.128, 5e-4))
    check('m2-p3d: Phi^-1(0.9) = 1.2816, F^-1(0.9) = 1068', close(zq(0.9), 1.2816, 1e-4) && close(Math.exp(mu + s * zq(0.9)), 1068, 0.5))
    // density integrates to 1 and has the stated mean (numerical, on a wide range)
    const f = y => phi((Math.log(y) - mu) / s) / (s * y)
    check('m2-p3a: density integrates to 1', close(simpson(f, 1e-6, 20000, 200000), 1, 1e-6))
    const u = mulberry32(707)
    let sm = 0, above = 0
    const n = 400000
    for (let i = 0; i < n; i++) { const y = Math.exp(mu + s * Math.sqrt(-2 * Math.log(1 - u())) * Math.cos(2 * Math.PI * u())); sm += y; if (y > 1000) above++ }
    // sd(Y) = 314.6 -> SE 0.5; binomial 0.128 -> SE 0.0005
    check('m2-p3 sim: mean ~ 663.9 (tol 2.5)', close(sm / n, 663.9, 2.5))
    check('m2-p3 sim: P(Y>1000) ~ 0.128 (tol 0.0025)', close(above / n, 0.1282, 0.0025))
  }

  // P4 design effects
  {
    const k = 50
    const deff = 1 + (k - 1) * 0.3597
    check('m2-p4b: deff 18.6, n_eff 107', close(deff, 18.6, 0.05) && close(2000 / deff, 107, 0.5))
    const d2 = 1 + 49 * 0.0753
    check('m2-p4c: deff 4.69, n_eff 426', close(d2, 4.69, 0.005) && close(2000 / d2, 426, 0.6))
    const d3 = 1 + 4 * 0.3597
    check('m2-p4d: deff 2.44, n_eff 820', close(d3, 2.44, 0.005) && close(2000 / d3, 820, 0.5))
    // Monte Carlo: m = 40 clusters of k = 50 with ICC 0.36; variance of the mean vs formula.
    const u = mulberry32(808)
    const norm = () => Math.sqrt(-2 * Math.log(1 - u())) * Math.cos(2 * Math.PI * u())
    const rho = 0.3597, R = 4000
    const means = []
    for (let r = 0; r < R; r++) {
      let s = 0
      for (let j = 0; j < 40; j++) { const a = Math.sqrt(rho) * norm(); for (let i = 0; i < k; i++) s += a + Math.sqrt(1 - rho) * norm() }
      means.push(s / 2000)
    }
    const vm = mean(means.map(x => x * x)) - mean(means) ** 2
    const target = deff / 2000
    // relative SE of a variance estimate from R = 4000 draws ~ sqrt(2/R) = 2.2%; tolerance 10%
    check('m2-p4a sim: Var(mean) matches sigma2[1+(k-1)rho]/(mk) within 10%', Math.abs(vm / target - 1) < 0.1, `${vm / target}`)
  }

  // P5 normal and t
  check('m2-p5a: 1 - Phi(1.5) = 0.067', close(1 - Phi(1.5), 0.067, 5e-4))
  check('m2-p5b: 1 - Phi(2) = 0.023', close(1 - Phi(2), 0.023, 5e-4))
  check('m2-p5c: 2(1 - Phi(0.707)) = 0.48', close(2 * (1 - Phi(10 / Math.sqrt(200))), 0.48, 5e-3))
  {
    const t15 = invert(t => tCdf(t, 15), 0.975)
    check('m2-p5d: t_{15,0.975} = 2.131', close(t15, 2.131, 5e-4), `${t15}`)
    check('m2-p5d: CI [45.61, 58.39] and z CI [46.12, 57.88]',
      close(52 - 2.131 * 3, 45.61, 0.005) && close(52 + 2.131 * 3, 58.39, 0.005) && close(52 - 1.96 * 3, 46.12, 0.005) && close(52 + 1.96 * 3, 57.88, 0.005))
  }

  // P6 clustered SEs and power
  check('m2-p6a: t naive 9.0, clustered 3.46', close(3.678 / 0.408, 9.0, 0.05) && close(3.678 / 1.063, 3.46, 0.005))
  check('m2-p6a: CIs [2.88, 4.48] and [1.59, 5.76]',
    close(3.678 - 1.96 * 0.408, 2.88, 0.005) && close(3.678 + 1.96 * 0.408, 4.48, 0.005) &&
    close(3.678 - 1.96 * 1.063, 1.59, 0.006) && close(3.678 + 1.96 * 1.063, 5.76, 0.005))
  check('m2-p6b: (1.063/0.408)^2 = 6.79 vs 6.85', close((1.063 / 0.408) ** 2, 6.79, 0.005) && close(1 + 39 * 0.15, 6.85, 1e-12))
  check('m2-p6c: MDE 2.98 and 1.15', close((Z975 + Z80) * 1.063, 2.98, 0.005) && close((Z975 + Z80) * 0.409, 1.15, 0.005))
  check('m2-p6d: 1 - 0.95^10 = 0.40', close(1 - 0.95 ** 10, 0.40, 0.005))

  // P7 exponential MLE
  {
    const x = [2, 4, 1, 3, 10]
    const S = x.reduce((a, b) => a + b, 0)
    check('m2-p7a: MLE 0.25', close(5 / S, 0.25, 1e-12))
    check('m2-p7c: unbiased 0.20', close(4 / S, 0.2, 1e-12))
    check('m2-p7d: median ln2/0.25 = 2.77', close(Math.log(2) / 0.25, 2.77, 0.005))
    check('m2-p7d: CI [0.49, 7.51]', close(4 - 1.96 * 4 / Math.sqrt(5), 0.49, 0.005) && close(4 + 1.96 * 4 / Math.sqrt(5), 7.51, 0.005))
    // simulation of E[1/xbar] with n = 5, lambda = 1: 1.25. var(1/xbar) = n^2 lambda^2/((n-1)^2(n-2)) = 0.52 -> SE 0.0011
    const u = mulberry32(909)
    let s = 0
    const R = 400000
    for (let r = 0; r < R; r++) { let t = 0; for (let i = 0; i < 5; i++) t += expDraw(u, 1); s += 5 / t }
    check('m2-p7c sim: E[MLE] ~ 1.25 lambda (tol 0.006)', close(s / R, 1.25, 0.006), `${s / R}`)
  }

  // P8 attrition and power
  check('m2-p8a: bias 0.515', close(3.678 - 3.163, 0.515, 1e-9))
  {
    const shift = (50.64 - 50.20) - (50.18 - 50.25)
    check('m2-p8a: baseline shift 0.51, times 0.6 = 0.31, ~60% of bias', close(shift, 0.51, 1e-9) && close(0.6 * shift, 0.31, 0.005) && close(0.6 * shift / 0.515, 0.6, 0.02))
    const k = 0.15 + 0.85 / 40
    const J = ((Z975 + Z80) / 2) ** 2 * 100 * k / 0.25
    check('m2-p8c: J = 134.4 (exact z), 134 with 2.80, so 136 schools', close(J, 134.4, 0.05) && close(1.4 ** 2 * 100 * k / 0.25, 134.3, 0.05) && Math.ceil(J / 2) * 2 === 136)
    check('m2-p8c: MDE with 60 schools 2.99', close((Z975 + Z80) * 10 * Math.sqrt(k / 15), 2.99, 0.005))
    const k80 = 0.15 + 0.85 / 80
    check('m2-p8d: MDE with 80 per school 2.90', close(k80, 0.1606, 5e-5) && close((Z975 + Z80) * 10 * Math.sqrt(k80 / 15), 2.90, 0.005))
  }

  // P9 Mincer
  check('m2-p9a: e^-0.1128 - 1 = -10.7%', close(Math.exp(-0.1128) - 1, -0.107, 5e-4))
  check('m2-p9b: marginal 0.0205, peak 33.3', close(0.0293 - 2 * 0.00044 * 10, 0.0205, 1e-9) && close(0.0293 / 0.00088, 33.3, 0.05))
  check('m2-p9c: 0.5544 log points, ~74%', close(4 * 0.1104 + 0.1128, 0.5544, 1e-9) && close(Math.exp(0.5544) - 1, 0.74, 0.005))
  check('m2-p9d: robust CI [0.1028, 0.1180]', close(0.1104 - 1.96 * 0.00388, 0.1028, 5e-5) && close(0.1104 + 1.96 * 0.00388, 0.1180, 5e-5))

  // P10 IV distance
  check('m2-p10a: IV 0.0786', close(0.00385 / 0.049, 0.0786, 5e-5))
  check('m2-p10c: 10 km -> -0.49 years, -0.0385, ~3.9%', close(10 * 0.049, 0.49, 1e-12) && close(1 - Math.exp(-0.0385), 0.038, 0.001))

  // P11 RD
  check('m2-p11a: jump 0.14, ~15%', close(2.94 - 2.80, 0.14, 1e-12) && close(Math.exp(0.14) - 1, 0.15, 0.001))
  {
    const ci = (b, se) => [b - 1.96 * se, b + 1.96 * se]
    const [a1, b1] = ci(0.0724, 0.0717), [a2, b2] = ci(0.1446, 0.0537), [a3, b3] = ci(0.1175, 0.0414)
    check('m2-p11b: h5 CI [-0.068, 0.213]', close(a1, -0.068, 5e-4) && close(b1, 0.213, 5e-4))
    check('m2-p11b: h10 CI [0.039, 0.250]', close(a2, 0.039, 5e-4) && close(b2, 0.250, 5e-4))
    check('m2-p11b: h20 CI [0.036, 0.199]', close(a3, 0.036, 5e-4) && close(b3, 0.199, 5e-4))
    check('m2-p11b: all three CIs contain 0.10; only h5 contains 0', [a1, a2, a3].every((a, i) => a < 0.1 && [b1, b2, b3][i] > 0.1) && a1 < 0 && a2 > 0 && a3 > 0)
  }
}
