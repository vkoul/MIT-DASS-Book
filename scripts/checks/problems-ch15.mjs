// Numeric checks for the Chapter 15 problems and running-case numbers.
// Plain Node ES module, no dependencies. Recomputes running-case numbers from
// public/data/household_survey.csv (reported incomes only, 1,928 households).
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
  const ic = head.indexOf('consumption')
  return lines.slice(1).map(l => {
    const r = l.split(',')
    return { urban: +r[iu], inc: r[ii] === 'NA' ? null : +r[ii], cons: +r[ic] }
  })
}

const epan = u => (Math.abs(u) <= 1 ? 0.75 * (1 - u * u) : 0)
const quartic = u => (Math.abs(u) <= 1 ? (15 / 16) * (1 - u * u) ** 2 : 0)
const unif = u => (Math.abs(u) <= 1 ? 0.5 : 0)
function nw(K, xs, ys, x0, h) {
  let sw = 0, swy = 0
  xs.forEach((x, i) => { const w = K((x - x0) / h); sw += w; swy += w * ys[i] })
  return swy / sw
}
function localLinear(K, xs, ys, x0, h) {
  let s0 = 0, s1 = 0, s2 = 0, t0 = 0, t1 = 0
  xs.forEach((x, i) => {
    const w = K((x - x0) / h), d = x - x0
    s0 += w; s1 += w * d; s2 += w * d * d; t0 += w * ys[i]; t1 += w * d * ys[i]
  })
  const det = s0 * s2 - s1 * s1
  return { level: (s2 * t0 - s1 * t1) / det, slope: (s0 * t1 - s1 * t0) / det }
}
const ecdf = (a, t) => a.filter(v => v <= t).length / a.length
function ksTwo(a, b) {
  let D = 0, at = null, Dplus = 0
  for (const t of [...a, ...b]) {
    const d = ecdf(a, t) - ecdf(b, t)
    if (Math.abs(d) > D) { D = Math.abs(d); at = t }
    if (d > Dplus) Dplus = d
  }
  return { D, at, Dplus }
}

export function runChecks(check, close) {
  // p1: two-sample KS statistic on X = {1,2,4,6}, Y = {3,5,7,8}
  const X = [1, 2, 4, 6], Y = [3, 5, 7, 8]
  const ks = ksTwo(X, Y)
  check('ch15-p1 D = 0.5', close(ks.D, 0.5, 1e-12))
  check('ch15-p1 one-sided D+ = 0.5 (F_n above G_m)', close(ks.Dplus, 0.5, 1e-12))
  check('ch15-p1 max |F-G| over Y side = 0', close(ksTwo(Y, X).Dplus, 0, 1e-12))
  check('ch15-p1 ECDFs at x = 2', close(ecdf(X, 2), 0.5, 1e-12) && close(ecdf(Y, 2), 0, 1e-12))

  // chapter worked example: X = {2,4,5}, Y = {1,3,6,7}
  const wk = ksTwo([2, 4, 5], [1, 3, 6, 7])
  check('ch15 text KS example D = 0.5 at x = 5', close(wk.D, 0.5, 1e-12) && wk.at === 5)
  check('ch15 text KS example large-sample cutoff 1.04', close(1.36 * Math.sqrt(7 / 12), 1.04, 5e-3))
  // p2 and p3 data
  const xs = [1, 2, 3, 4, 6], ys = [2, 3, 7, 6, 10]
  check('ch15-p2 uniform kernel at 3, h = 1.5: 16/3', close(nw(unif, xs, ys, 3, 1.5), 16 / 3, 1e-12))
  check('ch15-p3a Epanechnikov weights at 3, h = 2', close(epan(-0.5), 0.5625, 1e-12) && close(epan(-1), 0, 1e-12) && close(epan(1.5), 0, 1e-12))
  check('ch15-p3a NW Epanechnikov = 5.5', close(nw(epan, xs, ys, 3, 2), 5.5, 1e-12))
  check('ch15-p3b quartic weights', close(quartic(0.5), 0.52734375, 1e-12) && close(quartic(0), 0.9375, 1e-12))
  check('ch15-p3b NW quartic = 193/34', close(nw(quartic, xs, ys, 3, 2), 193 / 34, 1e-12))
  check('ch15-p3c leave-one-out at 3 = 4.5, error 2.5', close(nw(epan, [1, 2, 4, 6], [2, 3, 6, 10], 3, 2), 4.5, 1e-12))
  check('ch15-p3c in-sample error 1.5', close(7 - nw(epan, xs, ys, 3, 2), 1.5, 1e-12))
  check('ch15-p3d tiny bandwidth fits the point exactly', close(nw(epan, xs, ys, 3, 0.5), 7, 1e-12))

  // p6: optimal bandwidth for MSE(h) = (0.2 h^2)^2 + 0.00075 / h
  const mse = h => (0.2 * h * h) ** 2 + 0.00075 / h
  const hStar = (0.00075 / 0.16) ** 0.2
  check('ch15-p6 h* = 0.342', close(hStar, 0.342, 5e-4))
  check('ch15-p6 first-order condition', close(0.16 * hStar ** 3, 0.00075 / hStar ** 2, 1e-12))
  check('ch15-p6 MSE at h* = 0.00274', close(mse(hStar), 0.00274, 5e-6))
  check('ch15-p6 squared bias 0.000548 and variance 0.002192 at h*', close((0.2 * hStar * hStar) ** 2, 0.000548, 5e-7) && close(0.00075 / hStar, 0.002192, 5e-7))
  check('ch15-p6 variance = 4 x squared bias at h*', close((0.00075 / hStar) / ((0.2 * hStar * hStar) ** 2), 4, 1e-9))
  check('ch15-p6 h* is a minimum (grid)', [0.2, 0.3, 0.4, 0.5].every(h => mse(h) >= mse(hStar)))
  check('ch15-p6 scale factor 4^(-1/5) = 0.758', close(4 ** -0.2, 0.758, 5e-4))
  check('ch15-p6 MSE falls by 4^(-4/5) = 0.330', close(4 ** -0.8, 0.330, 5e-4))
  check('ch15-p6 MSE values in chapter example', close(mse(0.1), 0.0075, 1e-5) && close(mse(0.4), 0.0029, 1e-4))

  // Running case and p4/p5: household consumption on reported income
  const H = loadHousehold().filter(d => d.inc !== null)
  check('ch15 RC reported incomes n = 1928', H.length === 1928)
  const edges = [0, 500, 1000, 1500, 2000, Infinity]
  const expect = [[562, 390.0, 357.8], [850, 628.9, 721.6], [319, 921.2, 1211.5], [117, 1170.4, 1671.4], [80, 1622.6, 2598.6]]
  const binStats = []
  for (let b = 0; b < 5; b++) {
    const s = H.filter(d => d.inc >= edges[b] && d.inc < edges[b + 1])
    const mc = s.reduce((a, d) => a + d.cons, 0) / s.length
    const mi = s.reduce((a, d) => a + d.inc, 0) / s.length
    binStats.push([s.length, mc, mi])
    check(`ch15 RC bin ${b + 1}: n, mean consumption, mean income`, s.length === expect[b][0] && close(mc, expect[b][1], 0.05) && close(mi, expect[b][2], 0.05))
  }
  // p4a slopes between adjacent bin means (using the rounded table values the problem prints)
  const slopes = [0.657, 0.597, 0.542, 0.488]
  for (let b = 0; b < 4; b++) {
    const s = (expect[b + 1][1] - expect[b][1]) / (expect[b + 1][2] - expect[b][2])
    check(`ch15-p4a slope between bins ${b + 1} and ${b + 2} = ${slopes[b]}`, close(s, slopes[b], 5e-4))
  }
  // p4b true marginal propensity 0.7 - 0.0001 x at the midpoints of the bin means
  const mids = [(357.8 + 721.6) / 2, (1211.5 + 1671.4) / 2]
  check('ch15-p4b true slopes 0.646 and 0.556', close(0.7 - 0.0001 * mids[0], 0.646, 5e-4) && close(0.7 - 0.0001 * mids[1], 0.556, 5e-4))
  // p4c and running case: kernel vs local linear at income 1000, h = 400; truth 800
  const inc = H.map(d => d.inc), cons = H.map(d => d.cons)
  const nw1000 = nw(epan, inc, cons, 1000, 400)
  const ll1000 = localLinear(epan, inc, cons, 1000, 400)
  check('ch15 RC NW at 1000, h = 400: 759.9', close(nw1000, 759.9, 0.05))
  check('ch15 RC local linear at 1000, h = 400: 796.4 and slope 0.59', close(ll1000.level, 796.4, 0.1) && close(ll1000.slope, 0.59, 0.005))
  check('ch15 RC NW at 1000, h = 100: 797.5', close(nw(epan, inc, cons, 1000, 100), 797.5, 0.05))
  check('ch15 RC true m(1000) = 800', close(150 + 0.7 * 1000 - 0.00005 * 1e6, 800, 1e-9))
  check('ch15 RC window counts at 1000 (h = 100, 400): 203, 908', inc.filter(v => Math.abs(v - 1000) <= 100).length === 203 && inc.filter(v => Math.abs(v - 1000) <= 400).length === 908)
  check('ch15 RC window count at 3000, h = 200: 8', inc.filter(v => Math.abs(v - 3000) <= 200).length === 8)
  // p5 and running case: KS urban vs rural reported income
  const U = H.filter(d => d.urban === 1).map(d => d.inc), R = H.filter(d => d.urban === 0).map(d => d.inc)
  check('ch15 RC urban and rural counts 761 and 1167', U.length === 761 && R.length === 1167)
  const k = ksTwo(R, U)
  check('ch15 RC KS D = 0.528 at income 761.7', close(k.D, 0.528, 5e-4) && close(k.at, 761.7, 0.05))
  check('ch15 RC rural ECDF 0.769, urban 0.242 at 761.7', close(ecdf(R, k.at), 0.769, 5e-4) && close(ecdf(U, k.at), 0.242, 5e-4))
  check('ch15 RC one-sided: rural CDF never below urban', close(ksTwo(U, R).Dplus, 0, 1e-12))
  const crit = 1.358 * Math.sqrt((761 + 1167) / (761 * 1167))
  check('ch15-p5a 5% critical value 0.0633', close(crit, 0.0633, 5e-5))
  check('ch15-p5a scaled statistic sqrt(nm/(n+m)) D = 11.33', close(Math.sqrt(761 * 1167 / 1928) * 0.528, 11.33, 0.005))
  check('ch15 RC ECDFs at 1000: rural 0.897, urban 0.480', close(ecdf(R, 1000), 0.897, 5e-4) && close(ecdf(U, 1000), 0.480, 5e-4))
}
