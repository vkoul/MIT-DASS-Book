// Numeric checks for the Chapter 9 problems and running cases.
// Exact arithmetic on small tables; dataset numbers are recomputed from the CSV files.
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

function readCsv(name) {
  const path = fileURLToPath(new URL(`../../public/data/${name}`, import.meta.url))
  const [head, ...rows] = readFileSync(path, 'utf8').trim().split(/\r?\n/)
  const keys = head.split(',')
  return rows.map(line => {
    const v = line.split(',')
    const o = {}
    keys.forEach((k, i) => { o[k] = v[i] === 'NA' ? null : Number(v[i]) })
    return o
  })
}
const mean = a => a.reduce((s, x) => s + x, 0) / a.length
const popCov = (a, b) => { const ma = mean(a), mb = mean(b); return a.reduce((s, x, i) => s + (x - ma) * (b[i] - mb), 0) / a.length }

export function runChecks(check, close) {
  // p1
  check('ch9-p1 E(3X-2) = 10', 3 * 4 - 2 === 10)
  check('ch9-p1 Var = 18, SD = 4.24', 9 * 2 === 18 && close(Math.sqrt(18), 4.24, 0.005))
  // p2
  const ex = 0 * 0.5 + 1 * 0.3 + 2 * 0.2, ex2 = 0 * 0.5 + 1 * 0.3 + 4 * 0.2
  check('ch9-p2 Var = 0.61', close(ex, 0.7, 1e-12) && close(ex2 - ex * ex, 0.61, 1e-12))
  // p3 joint table
  const t = [[0.2, 0.2, 0.1], [0.1, 0.1, 0.3]]
  const px = t.map(r => r.reduce((s, x) => s + x, 0))
  const ey = t.map((r, i) => r.reduce((s, p, y) => s + y * p, 0) / px[i])
  check('ch9-p3 E(Y|X) = 0.8, 1.4', close(ey[0], 0.8, 1e-12) && close(ey[1], 1.4, 1e-12))
  const EY = px[0] * ey[0] + px[1] * ey[1]
  const py = [0, 1, 2].map(y => t[0][y] + t[1][y])
  check('ch9-p3 LIE E(Y) = 1.1 = marginal', close(EY, 1.1, 1e-12) && close(py[1] + 2 * py[2], 1.1, 1e-12))
  const exy = t[1][1] + 2 * t[1][2]
  const cv = exy - px[1] * EY
  const vy = py[1] + 4 * py[2] - EY * EY
  const rho = cv / Math.sqrt(px[1] * px[0] * vy)
  check('ch9-p3 Cov = 0.15, Var(Y) = 0.69, rho = 0.36', close(cv, 0.15, 1e-12) && close(vy, 0.69, 1e-12) && close(rho, 0.36, 0.005))
  check('ch9-p3 dependence P(0,0) != P(X=0)P(Y=0)', !close(t[0][0], px[0] * py[0], 1e-9))
  // p4 and running case: savings accounts by urban status, from the household CSV
  const H = readCsv('household_survey.csv')
  const urb = H.filter(r => r.urban === 1), rur = H.filter(r => r.urban === 0)
  const pu = mean(urb.map(r => r.savings_account)), pr = mean(rur.map(r => r.savings_account))
  const wu = urb.length / H.length
  check('ch9-p4 shares 0.4725 and 0.2517, urban weight 0.4', close(pu, 0.4725, 1e-12) && close(pr, 0.2517, 5e-5) && close(wu, 0.4, 1e-12))
  check('ch9-p4 rural savers 302 of 1200', rur.filter(r => r.savings_account === 1).length === 302 && rur.length === 1200)
  const es = wu * pu + (1 - wu) * pr
  const between = wu * (1 - wu) * (pu - pr) ** 2
  const within = wu * pu * (1 - pu) + (1 - wu) * pr * (1 - pr)
  check('ch9-p4 E(S) = 0.34', close(es, 0.34, 1e-12))
  check('ch9-p4 between 0.0117, within 0.2127', close(between, 0.0117, 5e-5) && close(within, 0.2127, 5e-5))
  check('ch9-p4 total variance identity 0.2244', close(between + within, es * (1 - es), 1e-12) && close(es * (1 - es), 0.2244, 1e-12))
  check('ch9-p4 gap 22 points, between share 5.2%', close(pu - pr, 0.2208, 5e-5) && close(between / (es * (1 - es)), 0.052, 0.0005))
  check('ch9 log income between share 36% (stats.ts values add up)', close(0.1331 / 0.3701, 0.36, 0.005) && close(0.1331 + 0.237, 0.3701, 1e-9))
  // p5
  check('ch9-p5 Var(X+Y)=17, Var(X-Y)=9, avg 4.25, rho 1/3, indep 13',
    9 + 4 + 4 === 17 && 9 + 4 - 4 === 9 && close(17 / 4, 4.25, 1e-12) && close(2 / 6, 1 / 3, 1e-12) && 9 + 4 === 13)
  // p6 random sum
  const ET = 20 * 10, VT = 400 * 10 + 25 * 10
  check('ch9-p6 E(T) = 200, Var(T) = 4250', ET === 200 && VT === 4250)
  check('ch9-p6 Chebyshev bound 0.251', close(VT / 130 ** 2, 0.251, 0.0005))
  // p7 and running case: Cov(educ, ability) from the labor CSV
  const L = readCsv('labor_study.csv')
  const e = L.map(r => r.educ), a = L.map(r => r.ability)
  const cea = popCov(e, a), ve = popCov(e, e), va = popCov(a, a)
  check('ch9-p7 Cov(educ, ability) = 1.115, Var(educ) = 3.997', close(cea, 1.115, 0.0005) && close(ve, 3.997, 0.0005))
  check('ch9-p7 slope 0.279 matches stats.ts abilityOnEduc 0.2789', close(cea / ve, 0.2789, 0.00005) && close(1.115 / 3.997, 0.279, 0.0005))
  check('ch9-p7 corr(educ, ability) = 0.57, Var(ability) = 0.964', close(cea / Math.sqrt(ve * va), 0.57, 0.005) && close(va, 0.964, 0.0005))
  check('ch9 running case OVB preview 0.1111 x 0.2789 = 0.031', close(0.1111 * 0.2789, 0.031, 0.0005))
}
