// Numeric checks for the Chapter 17 exam-style problems and running-case numbers.
// Plain Node ES module. Exact arithmetic for the hand problems; the running-case numbers are
// recomputed from public/data/labor_study.csv (synthetic data) and compared with stats.ts values.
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
function ols(X, y) {
  const n = X.length
  const k = X[0].length
  const XtX = Array.from({ length: k }, (_, i) => Array.from({ length: k }, (_, j) => X.reduce((s, r) => s + r[i] * r[j], 0)))
  const Xty = Array.from({ length: k }, (_, i) => X.reduce((s, r, t) => s + r[i] * y[t], 0))
  const b = solve(XtX, Xty)
  const e = y.map((v, t) => v - X[t].reduce((s, x, i) => s + x * b[i], 0))
  const s2 = e.reduce((s, v) => s + v * v, 0) / (n - k)
  const inv = invert(XtX)
  return { b, se: inv.map((r, i) => Math.sqrt(s2 * r[i])) }
}
const mean = (a) => a.reduce((s, v) => s + v, 0) / a.length

export function runChecks(check, close) {
  // ---- P1: t statistic for H0: beta_j = 0.5 ----
  check('ch17-p1 t = (0.8 - 0.5)/0.12 = 2.5', close((0.8 - 0.5) / 0.12, 2.5, 1e-12))

  // ---- P2: OVB arithmetic ----
  check('ch17-p2 bias = 0.10 * 0.30 = 0.03', close(0.1 * 0.3, 0.03, 1e-12))
  check('ch17-p2 short = 0.08 + 0.03 = 0.11', close(0.08 + 0.1 * 0.3, 0.11, 1e-12))

  // ---- P3: dummies and interaction from four cell means ----
  const wc = 20, wt = 26, mc = 24, mt = 27
  const alpha = wc, beta = wt - wc, gamma = mc - wc, delta = (mt - mc) - (wt - wc)
  check('ch17-p3 alpha=20 beta=6 gamma=4 delta=-3', alpha === 20 && beta === 6 && gamma === 4 && delta === -3)
  check('ch17-p3 mean men control = alpha+gamma = 24', alpha + gamma === 24)
  check('ch17-p3 treatment effect men = beta+delta = 3', beta + delta === 3)
  check('ch17-p3 men treated = alpha+beta+gamma+delta = 27', alpha + beta + gamma + delta === mt)
  // with equal cell sizes the pooled treatment effect is the average 4.5
  check('ch17-p3 equal-size average effect 4.5', close((6 + 3) / 2, 4.5, 1e-12))

  // ---- P4: running dataset OVB identity (stats.ts values) ----
  check('ch17-p4 gamma*delta = 0.1111*0.2789 = 0.0310', close(0.1111 * 0.2789, 0.0310, 0.0001))
  check('ch17-p4 short-long = 0.110-0.079 = 0.031', close(0.110 - 0.079, 0.031, 1e-12))
  check('ch17-p4 t short = 0.11/0.0041 = 26.8', close(0.11 / 0.0041, 26.8, 0.05))
  check('ch17-p4 CI lower 0.102', close(0.11 - 1.96 * 0.0041, 0.102, 0.0005))
  check('ch17-p4 CI upper 0.118', close(0.11 + 1.96 * 0.0041, 0.118, 0.0005))
  check('ch17-p4 long CI [0.0696, 0.0884] includes 0.08', 0.079 - 1.96 * 0.0048 < 0.08 && 0.079 + 1.96 * 0.0048 > 0.08)

  // ---- P5: linear combination test ----
  const v1 = 0.0004, v2 = 0.0001, c12 = -0.0001
  const g = 0.08 - 2 * 0.03
  const varG = v1 + 4 * v2 - 4 * c12
  check('ch17-p5 R beta = 0.02', close(g, 0.02, 1e-12))
  check('ch17-p5 Var = 0.0012', close(varG, 0.0012, 1e-15))
  const tG = g / Math.sqrt(varG)
  check('ch17-p5 t = 0.577', close(tG, 0.577, 0.0005))
  check('ch17-p5 F = t^2 = 1/3', close(tG * tG, 1 / 3, 1e-9))
  check('ch17-p5 one-sided t = 0.08/0.02 = 4', close(0.08 / Math.sqrt(v1), 4, 1e-9))
  // ignoring the covariance gives Var 0.0008
  check('ch17-p5 wrong Var (no cov) = 0.0008, t = 0.707', close(g / Math.sqrt(v1 + 4 * v2), 0.7071, 0.0001))

  // ---- P6: functional form and DiD ----
  check('ch17-p6 exact log-level 100*(exp(0.07)-1) = 7.25', close(100 * (Math.exp(0.07) - 1), 7.25, 0.01))
  check('ch17-p6 log-log exact 100*(1.1^0.4 - 1) = 3.89', close(100 * (Math.pow(1.1, 0.4) - 1), 3.89, 0.01))
  check('ch17-p6 step-dummy bin means', close((4 + 6) / 2, 5, 1e-12) && close((7 + 9 + 11) / 3, 9, 1e-12))
  check('ch17-p6 DiD = (9.0-8.0)-(9.5-8.8) = 0.3', close((9.0 - 8.0) - (9.5 - 8.8), 0.3, 1e-12))

  // ---- P7: mediator twist ----
  check('ch17-p7 short = total = 0.05 + 0.5*0.2 = 0.15', close(0.05 + 0.5 * 0.2, 0.15, 1e-12))

  // ---- Running case: recompute from the CSV ----
  const rows = readCsv(csvPath)
  const y = rows.map((d) => d.log_wage)
  const short = ols(rows.map((d) => [1, d.educ]), y)
  const long = ols(rows.map((d) => [1, d.educ, d.ability]), y)
  const aux = ols(rows.map((d) => [1, d.educ]), rows.map((d) => d.ability))
  check('csv short slope 0.110', close(short.b[1], 0.110, 0.0005))
  check('csv short se 0.0041', close(short.se[1], 0.0041, 0.00005))
  check('csv long slope 0.079', close(long.b[1], 0.079, 0.0005))
  check('csv OVB identity exact', close(short.b[1] - long.b[1], long.b[2] * aux.b[1], 1e-9))
  const fem = rows.filter((d) => d.female === 1).map((d) => d.log_wage)
  const mal = rows.filter((d) => d.female === 0).map((d) => d.log_wage)
  check('csv mean log wage women 2.660', close(mean(fem), 2.660, 0.0005))
  check('csv mean log wage men 2.782', close(mean(mal), 2.782, 0.0005))
  const dum = ols(rows.map((d) => [1, d.female]), y)
  check('csv dummy slope = difference in means = -0.122', close(dum.b[1], mean(fem) - mean(mal), 1e-9) && close(dum.b[1], -0.122, 0.0005))
  check('csv dummy slope se 0.018', close(dum.se[1], 0.018, 0.0005))
  check('csv dummy t = -6.8', close(dum.b[1] / dum.se[1], -6.8, 0.05))
}
