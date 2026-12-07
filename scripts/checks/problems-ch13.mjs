// Numeric checks for the Chapter 13 problems (src/data/problems/ch13.tsx) and the chapter's running cases.
// Plain Node, no dependencies. Running-dataset numbers are recomputed from public/data/*.csv; if the RCT
// CSV is missing or empty, the rows are rebuilt with buildAll() from scripts/datasets/generate.mjs
// (same seeds, so the same data).
import { readFileSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildAll } from '../datasets/generate.mjs'

const here = dirname(fileURLToPath(import.meta.url))
const root = resolve(here, '../..')

// ---------- special functions ----------
function erf(x) {
  const s = x < 0 ? -1 : 1
  const z = Math.abs(x)
  const t = 1 / (1 + 0.3275911 * z)
  const p = ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t
  return s * (1 - p * Math.exp(-z * z))
}
const Phi = (z) => 0.5 * (1 + erf(z / Math.SQRT2))
const LZ = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313,
  -176.61503916999385, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7]
function gammaFn(z) {
  if (z < 0.5) return Math.PI / (Math.sin(Math.PI * z) * gammaFn(1 - z))
  const w = z - 1
  let x = LZ[0]
  for (let i = 1; i < 9; i++) x += LZ[i] / (w + i)
  const t = w + 7.5
  return Math.sqrt(2 * Math.PI) * t ** (w + 0.5) * Math.exp(-t) * x
}
function tcdf(t, nu) {
  const C = gammaFn((nu + 1) / 2) / (Math.sqrt(nu * Math.PI) * gammaFn(nu / 2))
  const f = (x) => C * (1 + (x * x) / nu) ** (-(nu + 1) / 2)
  const a = Math.abs(t), N = 4000, h = a / N
  let s = f(0) + f(a)
  for (let i = 1; i < N; i++) s += (i % 2 ? 4 : 2) * f(i * h)
  const area = (s * h) / 3
  return t >= 0 ? 0.5 + area : 0.5 - area
}
function bisect(f, lo, hi, p) {
  for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (f(m) < p) lo = m; else hi = m }
  return (lo + hi) / 2
}
const tq = (p, nu) => bisect((t) => tcdf(t, nu), 0, 20, p)
const zq = (p) => bisect(Phi, -10, 10, p)

// ---------- data ----------
function readCsv(file) {
  let txt = ''
  try { txt = readFileSync(resolve(root, 'public/data', file), 'utf8').trim() } catch { txt = '' }
  if (!txt) return null
  const L = txt.split(/\r?\n/)
  const h = L[0].split(',')
  return L.slice(1).map((l) => {
    const v = l.split(',')
    const o = {}
    h.forEach((k, i) => { o[k] = v[i] === 'NA' || v[i] === '' ? null : +v[i] })
    return o
  })
}
function rctRows() {
  const rows = readCsv('reading_rct.csv')
  if (rows && rows.length) return rows

  return buildAll().data.rct.map((r) => ({ ...r, endline_observed: r.endline_observed ?? null }))
}
const mean = (a) => a.reduce((s, x) => s + x, 0) / a.length
const sdev = (a) => { const m = mean(a); return Math.sqrt(a.reduce((s, x) => s + (x - m) ** 2, 0) / (a.length - 1)) }

export function runChecks(check, close) {
  // P1: case 1 interval
  check('P1 SE = 12/6 = 2', close(12 / Math.sqrt(36), 2, 1e-12))
  check('P1 interval [46.08, 53.92]', close(50 - 1.96 * 2, 46.08, 1e-9) && close(50 + 1.96 * 2, 53.92, 1e-9))

  // P2: t interval and z coverage
  const t8 = tq(0.975, 8)
  check('P2 t(0.975, 8) = 2.306', close(t8, 2.306, 5e-4), t8.toFixed(4))
  check('P2 interval [15.388, 24.612]', close(20 - 2.306 * 2, 15.388, 1e-9) && close(20 + t8 * 2, 24.612, 5e-4))
  const covZ8 = 2 * tcdf(1.96, 8) - 1
  check('P2 coverage of 1.96 interval with df 8 is about 0.914', close(covZ8, 0.914, 5e-4), covZ8.toFixed(4))

  // P3: alpha-beta trade-off, sigma^2 = 9
  const se3 = 3 / 6
  check('P3a alpha = beta = 0.1587', close(1 - Phi(0.5 / se3), 0.1587, 1e-4) && close(Phi((0.5 - 1) / se3), 0.1587, 1e-4))
  const k = zq(0.95) * se3
  check('P3b k = 0.822', close(k, 0.822, 5e-4), k.toFixed(4))
  check('P3b beta = 0.361, power 0.639', close(Phi((k - 1) / se3), 0.361, 5e-4) && close(1 - Phi((k - 1) / se3), 0.639, 5e-4))
  const k2 = zq(0.95) * 0.25
  check('P3c k = 0.411, beta = 0.009', close(k2, 0.411, 5e-4) && close(Phi((k2 - 1) / 0.25), 0.009, 5e-4), Phi((k2 - 1) / 0.25).toFixed(5))

  // P4 and running case 1: household income, recomputed from the CSV
  const H = readCsv('household_survey.csv')
  check('household CSV is readable', !!H && H.length === 2000)
  const inc = H.filter((r) => r.income_reported !== null).map((r) => r.income_reported)
  check('P4 1,928 reported incomes', inc.length === 1928, String(inc.length))
  check('P4 mean 832.2 and sd 545.3', close(mean(inc), 832.2, 0.05) && close(sdev(inc), 545.3, 0.05), `${mean(inc).toFixed(2)} ${sdev(inc).toFixed(2)}`)
  const se4 = 545.3 / Math.sqrt(1928)
  check('P4a SE = 12.42', close(se4, 12.42, 0.005))
  check('P4a interval [807.9, 856.5]', close(832.2 - 1.96 * se4, 807.9, 0.05) && close(832.2 + 1.96 * se4, 856.5, 0.05))
  check('P4b true mean 849.8 inside, 6.7 below upper end, centre 17.6 below truth',
    849.8 < 832.2 + 1.96 * se4 && close(832.2 + 1.96 * se4 - 849.8, 6.7, 0.06) && close(849.8 - 832.2, 17.6, 1e-9))
  const b = 17.6 / se4
  const missRate = 1 - (Phi(1.96 - b) - Phi(-1.96 - b))
  check('P4b a bias of 17.6 with SE 12.42 gives a miss rate of about 29%', close(missRate, 0.29, 0.01), missRate.toFixed(4))
  const vm = []
  for (let v = 1; v <= 40; v++) vm.push(mean(H.filter((r) => r.village === v && r.income_reported !== null).map((r) => r.income_reported)))
  check('P4c village means: mean 835.3, sd 301.8', close(mean(vm), 835.3, 0.05) && close(sdev(vm), 301.8, 0.05), `${mean(vm).toFixed(2)} ${sdev(vm).toFixed(2)}`)
  const t39 = tq(0.975, 39)
  const se4c = 301.8 / Math.sqrt(40)
  check('P4c t(0.975, 39) = 2.023', close(t39, 2.023, 5e-4), t39.toFixed(4))
  check('P4c SE 47.72, interval [738.8, 931.8]', close(se4c, 47.72, 0.005) && close(835.3 - t39 * se4c, 738.8, 0.05) && close(835.3 + t39 * se4c, 931.8, 0.05))
  check('P4c SE ratio 3.84', close(se4c / se4, 3.84, 0.005))

  // P5 and running case 2: Reading Boost Trial ITT
  const R = rctRows()
  const st = R.filter((r) => r.endline_observed !== null)
  const yt = st.filter((r) => r.treated === 1).map((r) => r.endline_observed)
  const yc = st.filter((r) => r.treated === 0).map((r) => r.endline_observed)
  const itt = mean(yt) - mean(yc)
  check('P5 ITT among stayers is 3.678', close(itt, 3.678, 5e-4), itt.toFixed(4))
  const neyman = Math.sqrt(sdev(yt) ** 2 / yt.length + sdev(yc) ** 2 / yc.length)
  check('P5 Neyman (naive) SE is 0.408', close(neyman, 0.408, 5e-4), neyman.toFixed(4))
  check('P5a naive interval [2.878, 4.478], t = 9.01', close(3.678 - 1.96 * 0.408, 2.878, 5e-4) && close(3.678 + 1.96 * 0.408, 4.478, 5e-4) && close(3.678 / 0.408, 9.01, 0.005))
  check('P5b clustered interval [1.595, 5.761], t = 3.46', close(3.678 - 1.96 * 1.063, 1.595, 5e-4) && close(3.678 + 1.96 * 1.063, 5.761, 5e-4) && close(3.678 / 1.063, 3.46, 0.005))
  const p5 = 2 * (1 - Phi(3.678 / 1.063))
  check('P5b p about 0.0005, below 0.01', close(p5, 0.0005, 0.0001) && p5 < 0.01, p5.toFixed(5))
  check('P5c design effect 6.85, sqrt 2.62, SE ratio 2.61', close(1 + 39 * 0.15, 6.85, 1e-9) && close(Math.sqrt(6.85), 2.62, 0.005) && close(1.063 / 0.408, 2.61, 0.005))
  // School-level analysis (one observation per school), used in the running case.
  const sm = { 1: [], 0: [] }
  for (let s = 1; s <= 60; s++) {
    const a = st.filter((r) => r.school === s)
    sm[a[0].treated].push(mean(a.map((r) => r.endline_observed)))
  }
  const dSchool = mean(sm[1]) - mean(sm[0])
  const seSchool = Math.sqrt(sdev(sm[1]) ** 2 / 30 + sdev(sm[0]) ** 2 / 30)
  check('Running case: school-level difference 3.59 with SE 1.09', close(dSchool, 3.59, 0.005) && close(seSchool, 1.09, 0.005), `${dSchool.toFixed(3)} ${seSchool.toFixed(3)}`)

  // P6: sample size
  const zz = 1.96 + zq(0.8)
  check('P6 (0.8416 + 1.96)^2 = 7.849', close(zz ** 2, 7.849, 5e-4))
  const N = (tau, g) => (zz ** 2 * 100) / (tau ** 2 * g * (1 - g))
  check('P6a N = 784.9', close(N(2, 0.5), 784.9, 0.05))
  check('P6b N = 1046.5', close(N(2, 0.25), 1046.5, 0.05))
  check('P6c N = 3139.6', close(N(1, 0.5), 3139.6, 0.05))
  const pow = Phi(2 / 1 - 1.96) + Phi(-2 - 1.96)
  check('P6d power about 0.516', close(pow, 0.516, 5e-4), pow.toFixed(4))

  // P7: optimal gamma and ratio
  check('P7 gamma(1-gamma) maximal at 1/2', [0.1, 0.2, 0.3, 0.4, 0.6].every((g) => g * (1 - g) < 0.25))
  check('P7 ratio 0.25/0.16 = 1.5625', close(0.25 / 0.16, 1.5625, 1e-12))

  // Chapter text: lecture-style alpha-beta example, sigma^2 = 4, n = 25 is not used; our example uses 9 and 36.
  // Running-case CI using stats.ts mean of all incomes vs observed: share missing 72/2000.
  check('Running case: 72 of 2,000 incomes missing (3.6%)', 2000 - inc.length === 72)

  // Chapter text: alpha-beta trade-off with sigma^2 = 4, n = 25 (SE 0.4)
  const ab = (kk) => [1 - Phi(kk / 0.4), Phi((kk - 1) / 0.4)]
  check('Text k = 0.4: alpha 0.159, beta 0.067', close(ab(0.4)[0], 0.159, 5e-4) && close(ab(0.4)[1], 0.067, 5e-4))
  check('Text k = 0.658: alpha 0.050, beta 0.196', close(ab(0.658)[0], 0.05, 5e-4) && close(ab(0.658)[1], 0.196, 5e-4))
  check('Text k = 0.8: alpha 0.023, beta 0.309', close(ab(0.8)[0], 0.023, 5e-4) && close(ab(0.8)[1], 0.309, 5e-4))
  // Coin example: P(9 or more of one face in 10 fair tosses)
  check('Text coin: two-sided p for 9 heads of 10 is about 2% (22/1024)', close(22 / 1024, 0.0215, 1e-4))
  // Power with half the planned effect: lambda = 2.8016 / 2
  const half = Phi(zz / 2 - 1.96)
  check('Text: power falls to about 29% if the true effect is half the planned one', close(half, 0.29, 0.005), half.toFixed(4))
  check('Text: power example misses about 48% (1 - 0.516)', close(1 - 0.516, 0.48, 0.005))
}
