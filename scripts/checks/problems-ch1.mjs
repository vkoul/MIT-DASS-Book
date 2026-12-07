// Numeric checks for the Chapter 1 problems and running case. Plain Node ES module.
// Household numbers are recomputed from public/data/household_survey.csv (synthetic data).
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const dataDir = path.resolve(here, '../../public/data')

function readCsv(file) {
  const [head, ...rows] = fs.readFileSync(path.join(dataDir, file), 'utf8').trim().split(/\r?\n/)
  const keys = head.split(',')
  return rows.map(l => Object.fromEntries(l.split(',').map((v, i) => [keys[i], v === 'NA' ? null : Number(v)])))
}
const mean = a => a.reduce((s, x) => s + x, 0) / a.length
const median = a => {
  const b = [...a].sort((x, y) => x - y)
  const n = b.length
  return n % 2 ? b[(n - 1) / 2] : (b[n / 2 - 1] + b[n / 2]) / 2
}

export function runChecks(check, close) {
  // p1: SE from a symmetric 95% interval
  check('ch1-p1 half-width 1.6 on both sides', close(-0.8 - -2.4, 1.6, 1e-12) && close(-2.4 - -4.0, 1.6, 1e-12))
  check('ch1-p1 SE ≈ 0.82', close(1.6 / 1.96, 0.82, 0.005), (1.6 / 1.96).toFixed(4))

  // p2: correlation of two trending series
  const A = [2, 3, 5, 6, 9]
  const D = [20, 22, 25, 27, 31]
  const ma = mean(A)
  const md = mean(D)
  let sxy = 0
  let sxx = 0
  let syy = 0
  A.forEach((a, i) => {
    sxy += (a - ma) * (D[i] - md)
    sxx += (a - ma) ** 2
    syy += (D[i] - md) ** 2
  })
  check('ch1-p2 sums 47, 30, 74', sxy === 47 && sxx === 30 && syy === 74)
  check('ch1-p2 r ≈ 0.998', close(sxy / Math.sqrt(sxx * syy), 0.998, 0.0005))

  // p3 and running case: urban vs rural (household CSV)
  const H = readCsv('household_survey.csv')
  const U = H.filter(r => r.urban === 1)
  const R = H.filter(r => r.urban === 0)
  check('ch1-p3 school mean urban 9.81', close(mean(U.map(r => r.school_head)), 9.81, 0.005))
  check('ch1-p3 school mean rural 6.11', close(mean(R.map(r => r.school_head)), 6.11, 0.005))
  check('ch1-p3 schooling gap 3.70', close(9.81 - 6.11, 3.7, 1e-9))
  const inc = g => g.map(r => r.income_reported).filter(x => x !== null)
  const u8 = median(inc(U.filter(r => r.school_head === 8)))
  const r8 = median(inc(R.filter(r => r.school_head === 8)))
  check('ch1-p3 median at 8 yrs urban 949.3', close(u8, 949.3, 0.05), u8)
  check('ch1-p3 median at 8 yrs rural 600.1', close(r8, 600.1, 0.05), r8)
  check('ch1-p3 ratio at 8 yrs ≈ 1.58', close(949.3 / 600.1, 1.58, 0.005))
  check('ch1-p3 overall ratio ≈ 1.92 (stats.ts medians)', close(1042.5 / 542.7, 1.92, 0.005))
  check('ch1-p3 reported-income medians agree with stats.ts within 2%',
    Math.abs(median(inc(U)) / 1042.5 - 1) < 0.02 && Math.abs(median(inc(R)) / 542.7 - 1) < 0.02)

  // p4 and p7: selection-bias arithmetic (exact fractions)
  const pUse = 0.4 * 0.8 + 0.6 * 0.2
  check('ch1-p4 P(use) = 0.44', close(pUse, 0.44, 1e-12))
  const y0Users = (0.32 * 70 + 0.12 * 60) / 0.44
  const y0Non = (0.08 * 70 + 0.48 * 60) / 0.56
  check('ch1-p4 users mean ≈ 70.27', close(y0Users + 3, 70.27, 0.005) && close(y0Users, 740 / 11, 1e-9))
  check('ch1-p4 non-users mean ≈ 61.43', close(y0Non, 430 / 7, 1e-9) && close(y0Non, 61.43, 0.005))
  check('ch1-p4 naive gap 8.84 = 3 + 450/77',
    close(y0Users + 3 - y0Non, 3 + 450 / 77, 1e-9) && close(450 / 77, 5.84, 0.005) && close(3 + 450 / 77, 8.84, 0.005))

  // p5: intervals
  check('ch1-p5 A interval [1.06, 6.94]', close(4 - 1.96 * 1.5, 1.06, 1e-9) && close(4 + 1.96 * 1.5, 6.94, 1e-9))
  check('ch1-p5 B interval [0.41, 1.59]', close(1 - 1.96 * 0.3, 0.412, 1e-9) && close(1 + 1.96 * 0.3, 1.588, 1e-9))
  check('ch1-p5 widths 5.88 and 1.18', close(2 * 1.96 * 1.5, 5.88, 1e-9) && close(2 * 1.96 * 0.3, 1.176, 1e-9))

  // p6: savings account by urban (household CSV, reported incomes)
  const obs = H.filter(r => r.income_reported !== null)
  const m = (u, s) => mean(obs.filter(r => (u === null || r.urban === u) && r.savings_account === s).map(r => r.income_reported))
  const table = [[null, 1, 909.4], [null, 0, 792.2], [1, 1, 1146.7], [1, 0, 1200.7], [0, 1, 622.7], [0, 0, 603.6]]
  for (const [u, s, v] of table) {
    check(`ch1-p6 mean income urban=${u} acct=${s} = ${v}`, close(m(u, s), v, 0.05), m(u, s).toFixed(2))
  }
  const share = s => mean(obs.filter(r => r.savings_account === s).map(r => r.urban))
  check('ch1-p6 urban share 54.7% / 31.6%', close(share(1), 0.547, 0.0005) && close(share(0), 0.316, 0.0005))
  check('ch1-p6 gaps', close(909.4 - 792.2, 117.2, 1e-9) && close(1146.7 - 1200.7, -54.0, 1e-9) && close(622.7 - 603.6, 19.1, 1e-9))

  // Running case in the chapter: log of the median ratio vs the DGP decomposition 0.4 + 0.06 x 3.7
  check('ch1 running case log ratio ≈ 0.65', close(Math.log(1042.5 / 542.7), 0.65, 0.005))
  check('ch1 running case DGP 0.4 + 0.06*3.7 ≈ 0.62', close(0.4 + 0.06 * 3.7, 0.622, 1e-9))
}
