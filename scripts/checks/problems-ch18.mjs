// Numeric checks for the Chapter 18 exam-style problems and running-case numbers.
// Plain Node ES module. Exact arithmetic for the hand problems; RD diagnostics are recomputed
// from public/data/labor_study.csv (synthetic data, cutoff 70).
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const csvPath = path.join(here, '..', '..', 'public', 'data', 'labor_study.csv')

function readCsv(file) {
  const lines = fs.readFileSync(file, 'utf8').trim().split(/\r?\n/)
  const head = lines[0].split(',')
  return lines.slice(1).map((l) => {
    const v = l.split(',')
    const o = {}
    head.forEach((k, i) => { o[k] = Number(v[i]) })
    return o
  })
}
function solve(A, b) {
  const n = A.length
  const M = A.map((r, i) => [...r, b[i]])
  for (let c = 0; c < n; c++) {
    let p = c
    for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r
    ;[M[c], M[p]] = [M[p], M[c]]
    for (let r = 0; r < n; r++) {
      if (r === c) continue
      const f = M[r][c] / M[c][c]
      for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k]
    }
  }
  return M.map((r, i) => r[n] / r[i])
}
function invert(A) {
  const n = A.length
  const cols = Array.from({ length: n }, (_, j) => solve(A, A.map((_, i) => (i === j ? 1 : 0))))
  return A.map((_, i) => cols.map((c) => c[i]))
}
// OLS with HC1 robust standard errors
function ols(X, y) {
  const n = X.length
  const k = X[0].length
  const XtX = Array.from({ length: k }, (_, i) => Array.from({ length: k }, (_, j) => X.reduce((s, r) => s + r[i] * r[j], 0)))
  const Xty = Array.from({ length: k }, (_, i) => X.reduce((s, r, t) => s + r[i] * y[t], 0))
  const b = solve(XtX, Xty)
  const e = y.map((v, t) => v - X[t].reduce((s, x, i) => s + x * b[i], 0))
  const inv = invert(XtX)
  const meat = Array.from({ length: k }, () => Array(k).fill(0))
  X.forEach((r, t) => { for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) meat[i][j] += e[t] ** 2 * r[i] * r[j] })
  const rob = inv.map((_, i) => Math.sqrt((n / (n - k)) * inv[i].reduce((s, a, p) => s + a * meat[p].reduce((s2, m, q) => s2 + m * inv[q][i], 0), 0)))
  return { b, rob }
}
// standard normal CDF (Abramowitz-Stegun 7.1.26 via erf)
function Phi(z) {
  const t = 1 / (1 + 0.3275911 * Math.abs(z) / Math.SQRT2)
  const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-(z * z) / 2)
  return z >= 0 ? 0.5 * (1 + y) : 0.5 * (1 - y)
}

export function runChecks(check, close) {
  // ---- P1: dummy-shift model ----
  check('ch18-p1 just above = 92 + 8 = 100', 92 + 8 === 100)
  check('ch18-p1 at 22 above: 100 - 0.5*12 = 94', close(92 + 8 - 0.5 * 12, 94, 1e-12))

  // ---- P2: triangular weights, h = 5 ----
  const w = [1, 2, 4, 5, 6].map((x) => Math.max(0, 1 - Math.abs(x) / 5))
  check('ch18-p2 weights 0.8 0.6 0.2 0 0', close(w[0], 0.8, 1e-12) && close(w[1], 0.6, 1e-12) && close(w[2], 0.2, 1e-12) && w[3] === 0 && w[4] === 0)

  // ---- P3: hand local linear vs common slope ----
  const pts = [[-3, 10], [-2, 11], [-1, 12], [0, 16], [1, 18], [2, 20]]
  const left = ols(pts.slice(0, 3).map(([x]) => [1, x]), pts.slice(0, 3).map((p) => p[1]))
  const right = ols(pts.slice(3).map(([x]) => [1, x]), pts.slice(3).map((p) => p[1]))
  check('ch18-p3 left intercept 13 slope 1', close(left.b[0], 13, 1e-9) && close(left.b[1], 1, 1e-9))
  check('ch18-p3 right intercept 16 slope 2', close(right.b[0], 16, 1e-9) && close(right.b[1], 2, 1e-9))
  check('ch18-p3 separate-lines jump = 3', close(right.b[0] - left.b[0], 3, 1e-9))
  const common = ols(pts.map(([x]) => [1, x >= 0 ? 1 : 0, x]), pts.map((p) => p[1]))
  check('ch18-p3 common slope 1.5, jump 2.5, intercept 14', close(common.b[2], 1.5, 1e-9) && close(common.b[1], 2.5, 1e-9) && close(common.b[0], 14, 1e-9))
  const inter = ols(pts.map(([x]) => { const D = x >= 0 ? 1 : 0; return [1, D, x, D * x] }), pts.map((p) => p[1]))
  check('ch18-p3 interacted model jump 3 and slope change 1', close(inter.b[1], 3, 1e-9) && close(inter.b[3], 1, 1e-9))

  // chapter intuition box: raw-mean comparison on the six-point worked table
  check('ch18 text: right mean 49/3 minus left mean 25/3 = 8', close((15 + 16 + 18) / 3 - (6 + 9 + 10) / 3, 8, 1e-12))

  // ---- P4: running dataset bandwidths (stats.ts values) ----
  const rd = { h5: [0.0724, 0.0717], h10: [0.1446, 0.0537], h20: [0.1175, 0.0414] }
  const ci = (j, s) => [j - 1.96 * s, j + 1.96 * s]
  check('ch18-p4 h5 CI [-0.068, 0.213]', close(ci(...rd.h5)[0], -0.068, 0.0005) && close(ci(...rd.h5)[1], 0.213, 0.0005))
  check('ch18-p4 h10 CI [0.039, 0.250]', close(ci(...rd.h10)[0], 0.039, 0.0005) && close(ci(...rd.h10)[1], 0.250, 0.0005))
  check('ch18-p4 h20 CI [0.036, 0.199]', close(ci(...rd.h20)[0], 0.036, 0.0005) && close(ci(...rd.h20)[1], 0.199, 0.0005))
  check('ch18-p4 all CIs include 0.10', Object.values(rd).every(([j, s]) => j - 1.96 * s < 0.1 && j + 1.96 * s > 0.1))
  check('ch18-p4 SE ratio h5/h20 = 1.73', close(0.0717 / 0.0414, 1.73, 0.005))
  check('ch18-p4 sqrt(n ratio) = 1.85', close(Math.sqrt(2550 / 745), 1.85, 0.005))
  check('ch18-p4 total effect 0.08*1 + 0.02 = 0.10', close(0.08 * 1 + 0.02, 0.1, 1e-12))
  check('ch18-p4 t at h20 = 2.84', close(0.1175 / 0.0414, 2.84, 0.005))

  // ---- P5: density check (normal N(60,10) shape) ----
  const n = 3000
  const exp = [[60, 65], [65, 70], [70, 75], [75, 80]].map(([a, b]) => n * (Phi((b - 60) / 10) - Phi((a - 60) / 10)))
  check('ch18-p5 expected counts 574 450 276 132', close(exp[0], 574, 1) && close(exp[1], 450, 1) && close(exp[2], 276, 1) && close(exp[3], 132, 1))
  check('ch18-p5 expected ratio 70-75 / 65-70 = 0.61', close(exp[2] / exp[1], 0.61, 0.005))
  check('ch18-p5 observed ratio 257/488 = 0.53', close(257 / 488, 0.527, 0.001))
  // hypothetical heaped table
  check('ch18-p5 heap: 70 vs average of neighbours 30 and 46 -> 70/38 = 1.84', close(70 / ((30 + 46) / 2), 1.84, 0.005))

  // ---- P6: cubic baseline, no true effect ----
  // line fit of x^3 on [0,1], uniform: slope = (1/5 - 1/8)/(1/12) = 0.9, intercept = 1/4 - 0.9/2 = -0.2
  const slope = (1 / 5 - 1 / 8) / (1 / 12)
  check('ch18-p6 right slope 0.9, intercept -0.2', close(slope, 0.9, 1e-12) && close(1 / 4 - slope / 2, -0.2, 1e-12))
  check('ch18-p6 fake jump h=1 = -0.4; h=0.5 = -0.05', close(-0.4 * 1 ** 3, -0.4, 1e-12) && close(-0.4 * 0.5 ** 3, -0.05, 1e-12))
  // quadratic fit of x^3 on [0,1]: normal equations with moments 1/(k+1)
  const q = solve([[1, 1 / 2, 1 / 3], [1 / 2, 1 / 3, 1 / 4], [1 / 3, 1 / 4, 1 / 5]], [1 / 4, 1 / 5, 1 / 6])
  check('ch18-p6 quadratic fit a=1/20 b=-3/5 c=3/2', close(q[0], 0.05, 1e-9) && close(q[1], -0.6, 1e-9) && close(q[2], 1.5, 1e-9))
  // right intercept +1/20; by oddness of x^3 the left intercept is -1/20; jump = 2/20
  check('ch18-p6 interacted quadratic fake jump = 1/20 - (-1/20) = +0.10', close(q[0] - (-q[0]), 0.1, 1e-9))
  // numerical confirmation on a fine grid (population regression)
  const N = 20000
  const xs = Array.from({ length: N }, (_, i) => -1 + ((i + 0.5) * 2) / N)
  const fitLin = ols(xs.map((x) => { const D = x >= 0 ? 1 : 0; return [1, D, x, D * x] }), xs.map((x) => 0.5 + x ** 3))
  check('ch18-p6 grid: interacted linear jump -0.4', close(fitLin.b[1], -0.4, 1e-4))
  const fitQ = ols(xs.map((x) => { const D = x >= 0 ? 1 : 0; return [1, D, x, x * x, D * x, D * x * x] }), xs.map((x) => 0.5 + x ** 3))
  check('ch18-p6 grid: interacted quadratic jump +0.1', close(fitQ.b[1], 0.1, 1e-4))

  // ---- P7: fuzzy-style ratio with a direct effect ----
  check('ch18-p7 ratio = beta + gamma/pi = 0.08 + 0.02/1 = 0.10', close(0.08 + 0.02 / 1, 0.1, 1e-12))
  check('ch18-p7 dataset ratio 0.1446/0.9623 = 0.150', close(0.1446 / 0.9623, 0.150, 0.0005))
  check('ch18-p7 bias with pi = 0.5: 0.02/0.5 = 0.04', close(0.02 / 0.5, 0.04, 1e-12))

  // ---- Running case: recompute diagnostics from the CSV ----
  const rows = readCsv(csvPath)
  const rdFit = (c, h, yv) => {
    const near = rows.filter((d) => Math.abs(d.test_score - c) <= h)
    const D = (d) => (d.test_score >= c ? 1 : 0)
    const f = ols(near.map((d) => [1, D(d), d.test_score - c, D(d) * (d.test_score - c)]), near.map(yv))
    return { jump: f.b[1], se: f.rob[1], n: near.length }
  }
  const w10 = rdFit(70, 10, (d) => d.log_wage)
  check('csv RD h10 jump 0.1446 se 0.0537 n 1437', close(w10.jump, 0.1446, 0.00005) && close(w10.se, 0.0537, 0.00005) && w10.n === 1437)
  const e10 = rdFit(70, 10, (d) => d.educ)
  check('csv educ jump h10 0.96 (se 0.19)', close(e10.jump, 0.96, 0.005) && close(e10.se, 0.19, 0.005))
  const f10 = rdFit(70, 10, (d) => d.female)
  check('csv female jump h10 -0.05 (se 0.05)', close(f10.jump, -0.048, 0.0005) && close(f10.se, 0.054, 0.0005))
  const d10 = rdFit(70, 10, (d) => d.distance_km)
  check('csv distance jump h10 0.22 (se 1.28)', close(d10.jump, 0.22, 0.005) && close(d10.se, 1.28, 0.005))
  const counts = [[60, 65], [65, 70], [70, 75], [75, 80]].map(([a, b]) => rows.filter((d) => d.test_score >= a && d.test_score < b).length)
  check('csv counts 566 488 257 126', counts.join(',') === '566,488,257,126')
  const plac = [50, 55, 60, 65].map((c) => rdFit(c, 5, (d) => d.log_wage))
  check('csv placebo jumps -0.042 0.077 0.116 -0.012', close(plac[0].jump, -0.042, 0.0005) && close(plac[1].jump, 0.077, 0.0005) && close(plac[2].jump, 0.116, 0.0005) && close(plac[3].jump, -0.012, 0.0005))
  check('csv placebo SEs 0.071 0.054 0.053 0.059', close(plac[0].se, 0.071, 0.0005) && close(plac[1].se, 0.054, 0.0005) && close(plac[2].se, 0.053, 0.0005) && close(plac[3].se, 0.059, 0.0005))
}
