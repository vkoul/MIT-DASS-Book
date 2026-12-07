// Numeric checks for the Chapter 19 exam-style problems and running-case numbers.
// Plain Node ES module. Labor-study IV numbers are recomputed from public/data/labor_study.csv.
import { readFileSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const LABOR = fileURLToPath(new URL('../../public/data/labor_study.csv', import.meta.url))

function readCsv(path) {
  const [head, ...rows] = readFileSync(path, 'utf8').trim().split(/\r?\n/)
  const keys = head.split(',')
  return rows.map((line) => {
    const v = line.split(',')
    const o = {}
    keys.forEach((k, i) => { o[k] = v[i] === 'NA' ? null : Number(v[i]) })
    return o
  })
}
const mean = (a) => a.reduce((s, x) => s + x, 0) / a.length
const cov = (a, b) => {
  const ma = mean(a)
  const mb = mean(b)
  let s = 0
  for (let i = 0; i < a.length; i++) s += (a[i] - ma) * (b[i] - mb)
  return s / a.length
}

export function runChecks(check, close) {
  // p1: Wald with outcome means 52 vs 50 and take-up 0.70 vs 0.20.
  const p1 = (52 - 50) / (0.7 - 0.2)
  check('ch19-p1 Wald estimate is 4', close(p1, 4, 1e-12), `computed ${p1}`)

  // p2: exclusion violation. Wald = beta + delta / first stage.
  const p2bias = 0.03 / 0.2
  check('ch19-p2 exclusion bias 0.03/0.2 = 0.15', close(p2bias, 0.15, 1e-12), `computed ${p2bias}`)
  check('ch19-p2 Wald with beta 0.10 is 0.25', close(0.1 + p2bias, 0.25, 1e-12))

  // p3: labor study distance instrument (stats.ts: firstStageSlope -0.049, reducedForm -0.00385, slope 0.0786).
  const p3 = -0.00385 / -0.049
  check('ch19-p3 IV = reduced form / first stage = 0.0786', close(p3, 0.0786, 5e-5), `computed ${p3.toFixed(5)}`)
  check('ch19-p3 OLS minus truth 0.110 - 0.08 = 0.030', close(0.110 - 0.08, 0.03, 1e-12))
  check('ch19-p3 OVB identity 0.1111 x 0.2789 = 0.031', close(0.1111 * 0.2789, 0.031, 5e-4), `computed ${(0.1111 * 0.2789).toFixed(4)}`)
  check('ch19-p3 t on first stage sqrt(264) = 16.2', close(Math.sqrt(264), 16.25, 0.01), `computed ${Math.sqrt(264).toFixed(3)}`)
  check('ch19-p3 10 km lowers educ by 0.49 years and log wage by 0.0385', close(10 * 0.049, 0.49, 1e-12) && close(10 * 0.00385, 0.0385, 1e-12))
  if (existsSync(LABOR)) {
    const L = readCsv(LABOR)
    if (L.length === 3000) {
      const d = L.map((r) => r.distance_km)
      const e = L.map((r) => r.educ)
      const y = L.map((r) => r.log_wage)
      const fs = cov(d, e) / cov(d, d)
      const rf = cov(d, y) / cov(d, d)
      const iv = cov(d, y) / cov(d, e)
      check('ch19 CSV: first-stage slope -0.049', close(fs, -0.049, 5e-4), `computed ${fs.toFixed(5)}`)
      check('ch19 CSV: reduced form -0.00385', close(rf, -0.00385, 5e-6), `computed ${rf.toFixed(6)}`)
      check('ch19 CSV: IV slope 0.0786 equals rf/fs', close(iv, 0.0786, 5e-5) && close(iv, rf / fs, 1e-12), `computed ${iv.toFixed(5)}`)
    } else {
      check('ch19 CSV: labor_study.csv has 3000 rows', false, `found ${L.length}`)
    }
  }

  // p4: reading RCT Wald (stats.ts values).
  const wald = 3.678 / 0.6483
  check('ch19-p4 observed Wald 3.678/0.6483 = 5.67', close(wald, 5.674, 0.002), `computed ${wald.toFixed(4)}`)
  const clean = 3.163 / 0.6325
  check('ch19-p4 clean Wald 3.163/0.6325 = 5.00', close(clean, 5.0, 0.002), `computed ${clean.toFixed(4)}`)
  check('ch19-p4 naive minus truth 7.219 - 5 = 2.219', close(7.219 - 5, 2.219, 1e-9))
  check('ch19-p4 attrition bias in ITT 3.678 - 3.163 = 0.515', close(3.678 - 3.163, 0.515, 1e-9))

  // p5: complier types. Shares AT 0.2, C 0.5, NT 0.3; Y(0) means 10, 9, 8; effects AT 6, C 4.
  const ey1 = 0.2 * 16 + 0.5 * 13 + 0.3 * 8
  const ey0 = 0.2 * 16 + 0.5 * 9 + 0.3 * 8
  const fs5 = (0.2 + 0.5) - 0.2
  check('ch19-p5 E[Y|Z=1] = 12.1, E[Y|Z=0] = 10.1', close(ey1, 12.1, 1e-12) && close(ey0, 10.1, 1e-12))
  check('ch19-p5 Wald = 2/0.5 = 4 = complier effect', close((ey1 - ey0) / fs5, 4, 1e-12))
  const asTreated = (0.2 * 16 + 0.5 * 13) / 0.7 - 8
  check('ch19-p5 as-treated comparison in Z=1 arm is 5.857', close(asTreated, 5.857, 5e-4), `computed ${asTreated.toFixed(4)}`)

  // p6: six observations, 2SLS by hand.
  const Z = [1, 1, 1, 0, 0, 0]
  const A = [1, 1, 0, 1, 0, 0]
  const Y = [10, 8, 6, 7, 4, 5]
  const pi1 = cov(Z, A) / cov(Z, Z)
  const g1 = cov(Z, Y) / cov(Z, Z)
  check('ch19-p6 first stage 1/3', close(pi1, 1 / 3, 1e-12), `computed ${pi1}`)
  check('ch19-p6 reduced form 8/3', close(g1, 8 / 3, 1e-12), `computed ${g1}`)
  const pi0 = mean(A) - pi1 * mean(Z)
  const Ahat = Z.map((z) => pi0 + pi1 * z)
  const b2sls = cov(Ahat, Y) / cov(Ahat, Ahat)
  check('ch19-p6 second-stage slope on fitted values is 8 = Wald', close(b2sls, 8, 1e-9) && close(g1 / pi1, 8, 1e-9), `computed ${b2sls}`)
  const ols = cov(A, Y) / cov(A, A)
  check('ch19-p6 OLS of Y on A is 10/3', close(ols, 10 / 3, 1e-9), `computed ${ols}`)

  // p7: defiers twist. Compliers 0.4 effect 5, defiers 0.1 effect 1.
  const w7 = (0.4 * 5 - 0.1 * 1) / (0.4 - 0.1)
  check('ch19-p7 Wald with defiers is 1.9/0.3 = 6.333', close(w7, 19 / 3, 1e-12), `computed ${w7}`)
  check('ch19-p7 equal effects 5 give Wald 5', close((0.4 * 5 - 0.1 * 5) / 0.3, 5, 1e-12))

  // Lecture example (Ghana scholarship) ratios quoted in the chapter.
  check('ch19 lecture Wald women 0.185/1.227 = 0.151', close(0.185 / 1.227, 0.151, 5e-4), `computed ${(0.185 / 1.227).toFixed(4)}`)
  check('ch19 lecture Wald men 0.125/1.115 = 0.112', close(0.125 / 1.115, 0.112, 5e-4), `computed ${(0.125 / 1.115).toFixed(4)}`)
}
