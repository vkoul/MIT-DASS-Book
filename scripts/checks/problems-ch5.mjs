// Numeric checks for the Chapter 5 problems and running-case numbers.
// Plain Node ES module, no dependencies. Recomputes running-case numbers from public/data/household_survey.csv.
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const here = path.dirname(fileURLToPath(import.meta.url))
const csvPath = path.join(here, '..', '..', 'public', 'data', 'household_survey.csv')

function loadHousehold() {
  const lines = fs.readFileSync(csvPath, 'utf8').trim().split(/\r?\n/)
  const head = lines[0].split(',')
  const iu = head.indexOf('urban')
  const ii = head.indexOf('income_reported')
  return lines.slice(1).map(l => {
    const r = l.split(',')
    return { urban: +r[iu], inc: r[ii] === 'NA' ? null : +r[ii] }
  })
}
const mean = a => a.reduce((s, v) => s + v, 0) / a.length
const median = a => {
  const s = [...a].sort((x, y) => x - y)
  const n = s.length
  return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2
}
const ecdf = (a, t) => a.filter(v => v <= t).length / a.length
const epan = u => (Math.abs(u) <= 1 ? 0.75 * (1 - u * u) : 0)
const normK = u => Math.exp(-u * u / 2) / Math.sqrt(2 * Math.PI)
const kde = (xs, h, K, x) => xs.reduce((s, xi) => s + K((x - xi) / h), 0) / (xs.length * h)
function simpson(f, a, b, steps = 20000) {
  const h = (b - a) / steps
  let s = f(a) + f(b)
  for (let k = 1; k < steps; k++) s += f(a + k * h) * (k % 2 ? 4 : 2)
  return (s * h) / 3
}

export function runChecks(check, close) {
  // p1: density heights with unequal bins (n = 20)
  check('ch5-p1 heights', close(4 / (20 * 10), 0.02, 1e-12) && close(10 / (20 * 10), 0.05, 1e-12) && close(6 / (20 * 20), 0.015, 1e-12))
  check('ch5-p1 total area 1', close(0.02 * 10 + 0.05 * 10 + 0.015 * 20, 1, 1e-12))

  // p2: ECDF of {3,5,5,8,12}
  const d2 = [3, 5, 5, 8, 12]
  check('ch5-p2 ecdf', close(ecdf(d2, 5), 0.6, 1e-12) && close(ecdf(d2, 7), 0.6, 1e-12) && close(ecdf(d2, 2.9), 0, 1e-12) && close(ecdf(d2, 12), 1, 1e-12))
  check('ch5-p2 median 5', median(d2) === 5)

  // p3: Epanechnikov KDE, data {2,3,6}, h = 2
  const d3 = [2, 3, 6]
  check('ch5-p3 f(3)', close(kde(d3, 2, epan, 3), 0.21875, 1e-12))
  check('ch5-p3 f(4.5)', close(kde(d3, 2, epan, 4.5), 0.109375, 1e-12))
  check('ch5-p3 f(5)', close(kde(d3, 2, epan, 5), 0.09375, 1e-12))
  check('ch5-p3 f(6)', close(kde(d3, 2, epan, 6), 0.125, 1e-12))
  check('ch5-p3 integrates to 1', close(simpson(x => kde(d3, 2, epan, x), -1, 9), 1, 1e-6))

  // p6: stochastic dominance with discrete distributions
  const FA = [0.2, 0.5, 1], FB = [0.4, 0.8, 1]
  check('ch5-p6 A dominates B', FA.every((v, i) => v <= FB[i] + 1e-12))
  check('ch5-p6 means', close(1 * 0.2 + 2 * 0.3 + 3 * 0.5, 2.3, 1e-12) && close(1 * 0.4 + 2 * 0.4 + 3 * 0.2, 1.8, 1e-12))
  // crossing CDFs: C = 0 or 10 w.p. 1/2 (mean 5), D = 4 (mean 4)
  const FC = t => (t < 0 ? 0 : t < 10 ? 0.5 : 1), FD = t => (t < 4 ? 0 : 1)
  check('ch5-p6 CDFs cross', FC(1) > FD(1) && FC(5) < FD(5))

  // p7: KDE mean and variance with normal kernel, data {2,3,6}, h = 1
  const m7 = simpson(x => x * kde(d3, 1, normK, x), -10, 20)
  const v7 = simpson(x => (x - 11 / 3) ** 2 * kde(d3, 1, normK, x), -10, 20)
  check('ch5-p7 KDE mean = sample mean', close(m7, 11 / 3, 1e-6))
  check('ch5-p7 KDE variance = 26/9 + h^2', close(v7, 26 / 9 + 1, 1e-6), `got ${v7}`)
  check('ch5-p7 normal KDE integrates to 1', close(simpson(x => kde(d3, 1, normK, x), -10, 20), 1, 1e-6))

  // Running case and p4/p5: recomputed from the CSV (reported incomes only)
  const hh = loadHousehold()
  const obs = hh.filter(h => h.inc !== null).map(h => h.inc)
  const u = hh.filter(h => h.inc !== null && h.urban === 1).map(h => h.inc)
  const r = hh.filter(h => h.inc !== null && h.urban === 0).map(h => h.inc)
  check('ch5 reported n = 1928', obs.length === 1928)
  check('ch5 reported mean 832.2', close(mean(obs), 832.2, 0.05))
  check('ch5 reported median 694.0', close(median(obs), 694.0, 0.05))
  const below = obs.filter(v => v < mean(obs)).length / obs.length
  check('ch5 share below mean 0.618', close(below, 0.618, 0.0005), `got ${below}`)
  const lg = obs.map(Math.log)
  check('ch5 mean log 6.545', close(mean(lg), 6.545, 0.0005))
  check('ch5 median log 6.542', close(median(lg), 6.542, 0.0005))
  check('ch5 exp(mean log) 695.6', close(Math.exp(mean(lg)), 695.6, 0.05))
  const want = { 500: [0.071, 0.435], 750: [0.233, 0.753], 1000: [0.480, 0.897], 1500: [0.779, 0.975] }
  for (const [t, [wu, wr]] of Object.entries(want)) {
    check(`ch5 ECDF at ${t}`, close(ecdf(u, +t), wu, 0.0005) && close(ecdf(r, +t), wr, 0.0005), `U ${ecdf(u, +t)} R ${ecdf(r, +t)}`)
  }
  check('ch5 urban/rural reported n', u.length === 761 && r.length === 1167)
  check('ch5-p5 urban reported median about 1031', close(median(u), 1031, 0.5), `got ${median(u)}`)
  check('ch5 rural reported median about 543', close(median(r), 543, 0.5), `got ${median(r)}`)
  // p4 arithmetic on the stats.ts (true-income) quantiles
  check('ch5-p4 quantile gaps', close(1569.3 - 698.2, 871.1, 1e-9) && close(698.2 - 325.3, 372.9, 1e-9))
  check('ch5-p4 mean/median ratio', close(849.8 / 698.2, 1.217, 0.0005))
}
