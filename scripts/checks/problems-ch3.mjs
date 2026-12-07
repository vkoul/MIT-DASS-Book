// Numeric checks for the Chapter 3 problems and running-case numbers.
// Plain Node ES module. Dataset numbers are recomputed from public/data/household_survey.csv.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
function readCsv(name) {
  const lines = fs.readFileSync(path.join(root, 'public', 'data', name), 'utf8').trim().split(/\r?\n/)
  const head = lines[0].split(',')
  return lines.slice(1).map(l => { const v = l.split(','); const o = {}; head.forEach((k, i) => { o[k] = v[i] }); return o })
}
const choose = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r }

export function runChecks(check, close) {
  // p1: c = 1/10, P(X >= 3) = 0.7
  const c1 = 1 / (1 + 2 + 3 + 4)
  check('ch3 p1 c', close(c1, 0.1, 1e-12))
  check('ch3 p1 P(X>=3)', close(c1 * 3 + c1 * 4, 0.7, 1e-12))

  // p2: U[0,4]
  check('ch3 p2 P(1<=X<=3)', close((3 - 1) / 4, 0.5, 1e-12))

  // p3: f = c x^2 on [0,2]
  const c3 = 1 / (8 / 3)
  check('ch3 p3 c', close(c3, 3 / 8, 1e-12))
  const F3 = x => x ** 3 / 8
  check('ch3 p3 P(1<X<=2)', close(F3(2) - F3(1), 7 / 8, 1e-12))
  check('ch3 p3 median', close(F3(Math.cbrt(4)), 0.5, 1e-12) && close(Math.cbrt(4), 1.587, 5e-4))
  check('ch3 p3 f(2)', close(c3 * 4, 1.5, 1e-12))
  let s = 0
  const N = 200000
  for (let i = 0; i < N; i++) { const x = (i + 0.5) * 2 / N; s += c3 * x * x * 2 / N }
  check('ch3 p3 density integrates to 1', close(s, 1, 1e-8))

  // p4 and running case: clinic visits from the CSV
  const hh = readCsv('household_survey.csv')
  const n = hh.length
  const cnt = k => hh.filter(r => +r.clinic_visits === k).length
  const counts = [0, 1, 2, 3].map(cnt)
  check('ch3 p4 counts 509/564/417/244', counts.join() === '509,564,417,244', counts.join())
  check('ch3 p4 4 or more = 266', n - counts.reduce((a, b) => a + b, 0) === 266)
  const F = k => hh.filter(r => +r.clinic_visits <= k).length / n
  check('ch3 p4 F(0..3)', close(F(0), 0.2545, 1e-9) && close(F(1), 0.5365, 1e-9) && close(F(2), 0.745, 1e-9) && close(F(3), 0.867, 1e-9))
  check('ch3 p4 P(2 or 3)', close(F(3) - F(1), 0.3305, 1e-9))
  check('ch3 4+ share 0.133', close(1 - F(3), 0.133, 1e-9))
  const meanVisits = hh.reduce((a, r) => a + +r.clinic_visits, 0) / n
  check('ch3 clinic mean 1.73', close(meanVisits, 1.73, 0.005))
  // Population P(0), F(2) under the DGP: Poisson(1.5 exp(Z)), Z ~ N(0, 0.6^2). Riemann sum on a fine grid
  // (deterministic; grid error far below the 5e-4 tolerance).
  let w = 0, p0 = 0, p1 = 0, p2 = 0
  for (let z = -8; z <= 8; z += 0.0005) {
    const phi = Math.exp(-z * z / 2)
    const l = 1.5 * Math.exp(0.6 * z)
    const e = Math.exp(-l)
    w += phi; p0 += phi * e; p1 += phi * e * l; p2 += phi * e * l * l / 2
  }
  check('ch3 population P(0) ~ 0.249', close(p0 / w, 0.249, 5e-4), String(p0 / w))
  check('ch3 population F(2) ~ 0.735', close((p0 + p1 + p2) / w, 0.735, 5e-4))
  check('ch3 Poisson(1.73) P(0) ~ 0.177', close(Math.exp(-1.73), 0.177, 5e-4))

  // Running case: savings_account as Bernoulli
  const sav = hh.filter(r => r.savings_account === '1').length
  check('ch3 savings 680 of 2000', sav === 680)
  const urb = hh.filter(r => r.urban === '1')
  const rur = hh.filter(r => r.urban === '0')
  const su = urb.filter(r => r.savings_account === '1').length / urb.length
  const sr = rur.filter(r => r.savings_account === '1').length / rur.length
  check('ch3 savings urban 0.4725', close(su, 0.4725, 1e-9))
  check('ch3 savings rural 0.252', close(sr, 0.252, 5e-4))
  check('ch3 population savings 0.33', close(0.4 * 0.45 + 0.6 * 0.25, 0.33, 1e-12))
  check('ch3 Bernoulli variance 0.2244', close(0.34 * 0.66, 0.2244, 1e-12))

  // p5: hypergeometric vs binomial
  const tot = choose(10, 3)
  check('ch3 p5 H P(X=2)', close(choose(4, 2) * choose(6, 1) / tot, 0.3, 1e-12))
  check('ch3 p5 H P(X=3)', close(choose(4, 3) / tot, 4 / 120, 1e-12))
  check('ch3 p5 B P(X=2)', close(3 * 0.4 ** 2 * 0.6, 0.288, 1e-12))
  check('ch3 p5 B P(X=3)', close(0.4 ** 3, 0.064, 1e-12))
  let hsum = 0
  for (let k = 0; k <= 3; k++) hsum += choose(4, k) * choose(6, 3 - k) / tot
  check('ch3 p5 H sums to 1', close(hsum, 1, 1e-12))

  // p6: f = x + y on the unit square (midpoint rule; boundary error O(1/M) for the triangle)
  const M = 1000
  let tot6 = 0, sq = 0, tri = 0, gt = 0
  for (let i = 0; i < M; i++) for (let j = 0; j < M; j++) {
    const x = (i + 0.5) / M, y = (j + 0.5) / M, f = (x + y) / (M * M)
    tot6 += f
    if (x <= 0.5 && y <= 0.5) sq += f
    if (x + y <= 1) tri += f
    if (x > y) gt += f
  }
  check('ch3 p6 c = 1', close(tot6, 1, 1e-6))
  check('ch3 p6 square 1/8', close(sq, 1 / 8, 1e-6))
  check('ch3 p6 triangle 1/3', close(tri, 1 / 3, 2e-3))
  check('ch3 p6 P(X>Y) 1/2', close(gt, 0.5, 2e-3))

  // p7: F_Z(z) = 1 - (1 + lz) e^{-lz}
  const FZ = (z, l) => 1 - (1 + l * z) * Math.exp(-l * z)
  check('ch3 p7 lambda=1 z=3', close(FZ(3, 1), 1 - 4 * Math.exp(-3), 1e-12) && close(FZ(3, 1), 0.801, 5e-4))
  check('ch3 p7 lambda=1/2 z=3', close(FZ(3, 0.5), 0.442, 5e-4))
  let tz = 0
  const K = 2000, l = 0.5, z = 3
  for (let i = 0; i < K; i++) for (let j = 0; j < K; j++) {
    const x = (i + 0.5) * z / K, y = (j + 0.5) * z / K
    if (x + y <= z) tz += l * l * Math.exp(-l * (x + y)) * (z / K) ** 2
  }
  check('ch3 p7 triangle integral matches', close(tz, FZ(3, 0.5), 2e-3), String(tz))
  check('ch3 headache square 0.903', close((1 - Math.exp(-3)) ** 2, 0.903, 5e-4))

  // Chapter text: pizza table = H(11, 6, 3); binomial table = B(6, 0.44) to 2 decimals
  const pizza = [0, 1, 2, 3].map(x => choose(6, x) * choose(5, 3 - x) / choose(11, 3) * 99)
  check('ch3 pizza H(11,6,3) = 6,36,45,12 /99', [6, 36, 45, 12].every((v, i) => close(pizza[i], v, 1e-9)), pizza.join())
  const curry = [0.03, 0.15, 0.29, 0.30, 0.18, 0.06, 0.01]
  check('ch3 B(6,0.44) table', curry.every((v, x) => close(choose(6, x) * 0.44 ** x * 0.56 ** (6 - x), v, 0.005)))
  check('ch3 pizza P(X>=1) 93/99', close(1 - 6 / 99, 93 / 99, 1e-12))
}
