// Numeric checks for the Chapter 6 problems and running-case numbers.
// Plain Node ES module, no dependencies. Exact fractions are compared with a tiny tolerance;
// integrals use composite Simpson rules on smooth integrands (error far below the tolerance).
// The urban x savings_account table is recomputed from public/data/household_survey.csv.
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const here = path.dirname(fileURLToPath(import.meta.url))
const csvPath = path.join(here, '..', '..', 'public', 'data', 'household_survey.csv')

function simpson(f, a, b, steps = 2000) {
  if (b <= a) return 0
  const h = (b - a) / steps
  let s = f(a) + f(b)
  for (let k = 1; k < steps; k++) s += f(a + k * h) * (k % 2 ? 4 : 2)
  return (s * h) / 3
}
// Integral over x in [a, b] of the integral over y in [lo(x), hi(x)] of f(x, y)
const dbl = (f, a, b, lo, hi) => simpson(x => simpson(y => f(x, y), lo(x), hi(x), 400), a, b, 400)

export function runChecks(check, close) {
  // p1: c (x + 2y) on the unit square
  check('ch6-p1 c = 2/3', close(dbl((x, y) => (2 / 3) * (x + 2 * y), 0, 1, () => 0, () => 1), 1, 1e-9))

  // p2: uniform density 2 on the triangle 0 <= x <= y <= 1; P(Y <= 1/2) = 1/4
  check('ch6-p2 P(Y<=1/2)', close(dbl(() => 2, 0, 0.5, x => x, () => 0.5), 0.25, 1e-9))
  check('ch6-p2 total 1', close(dbl(() => 2, 0, 1, x => x, () => 1), 1, 1e-9))

  // p3: c x y on 0 <= x <= y <= 1
  const f3 = (x, y) => 8 * x * y
  check('ch6-p3 c = 8', close(dbl(f3, 0, 1, x => x, () => 1), 1, 1e-9))
  const fX = x => 4 * x * (1 - x * x)
  const fY = y => 4 * y ** 3
  check('ch6-p3 fX', close(simpson(y => f3(0.3, y), 0.3, 1), fX(0.3), 1e-9))
  check('ch6-p3 fY', close(simpson(x => f3(x, 0.6), 0, 0.6), fY(0.6), 1e-9))
  check('ch6-p3 marginals integrate to 1', close(simpson(fX, 0, 1), 1, 1e-9) && close(simpson(fY, 0, 1), 1, 1e-9))
  check('ch6-p3 product at (0.5, 0.25)', close(fX(0.5) * fY(0.25), 0.09375, 1e-12))
  check('ch6-p3 conditional 2x/y^2 integrates', close(simpson(x => 2 * x / 0.49, 0, 0.7), 1, 1e-9))
  check('ch6-p3 P(X<=1/2 | Y=1)', close(simpson(x => 2 * x, 0, 0.5), 0.25, 1e-12))

  // p4 and running case: urban x savings_account from the CSV
  const lines = fs.readFileSync(csvPath, 'utf8').trim().split(/\r?\n/)
  const head = lines[0].split(',')
  const iu = head.indexOf('urban'), is = head.indexOf('savings_account')
  const cnt = { '11': 0, '10': 0, '01': 0, '00': 0 }
  for (const l of lines.slice(1)) { const r = l.split(','); cnt[r[iu] + r[is]]++ }
  check('ch6-p4 counts', cnt['11'] === 378 && cnt['10'] === 422 && cnt['01'] === 302 && cnt['00'] === 898, JSON.stringify(cnt))
  const n = 2000
  check('ch6-p4 joint probs', close(378 / n, 0.189, 1e-12) && close(422 / n, 0.211, 1e-12) && close(302 / n, 0.151, 1e-12) && close(898 / n, 0.449, 1e-12))
  check('ch6-p4 marginals', close((378 + 422) / n, 0.4, 1e-12) && close((378 + 302) / n, 0.34, 1e-12))
  check('ch6-p4 conditionals', close(378 / 800, 0.4725, 1e-12) && close(302 / 1200, 0.2517, 0.00005))
  check('ch6-p4 product under independence', close(0.4 * 0.34, 0.136, 1e-12))
  check('ch6-p4 expected counts', close(0.136 * n, 272, 1e-9))
  check('ch6-p4 true P(S) from DGP', close(0.4 * 0.45 + 0.6 * 0.25, 0.33, 1e-12))
  check('ch6-p4 ratio of conditionals', close((378 / 800) / (302 / 1200), 1.877, 0.0005))

  // p5: discrete tables
  const T1 = [[0.10, 0.20, 0.10], [0.15, 0.30, 0.15]]
  const rows = T1.map(r => r.reduce((a, b) => a + b, 0))
  const cols = [0, 1, 2].map(j => T1[0][j] + T1[1][j])
  check('ch6-p5 marginals', close(rows[0], 0.4, 1e-12) && close(rows[1], 0.6, 1e-12) && close(cols[0], 0.25, 1e-12) && close(cols[1], 0.5, 1e-12) && close(cols[2], 0.25, 1e-12))
  check('ch6-p5 T1 independent', T1.every((r, i) => r.every((v, j) => close(v, rows[i] * cols[j], 1e-12))))
  const T2 = [[0.10, 0.20, 0.10], [0.30, 0.20, 0.10]]
  check('ch6-p5 T2 total 1', close(T2.flat().reduce((a, b) => a + b, 0), 1, 1e-12))
  check('ch6-p5 T2 not independent', !close(T2[1][0], 0.6 * 0.4, 1e-9))
  check('ch6-p5 P(Y=2|X=1) both', close(0.15 / 0.6, 0.25, 1e-12) && close(0.10 / 0.6, 1 / 6, 1e-12))
  const z = [0, 0, 0, 0]
  T1.forEach((r, i) => r.forEach((v, j) => { z[i + j] += v }))
  check('ch6-p5 Z = X + Y', close(z[0], 0.10, 1e-12) && close(z[1], 0.35, 1e-12) && close(z[2], 0.40, 1e-12) && close(z[3], 0.15, 1e-12))

  // p6: Y = |2X| + 3 with f_X(x) = 1 - |x| on [-1, 1]
  const FY = y => { const t = (y - 3) / 2; return 2 * t - t * t }
  const PYle = y => simpson(x => 1 - Math.abs(x), -(y - 3) / 2, (y - 3) / 2)
  check('ch6-p6 CDF', close(FY(4), 0.75, 1e-12) && close(PYle(4), 0.75, 1e-9) && close(PYle(4.6), FY(4.6), 1e-9))
  check('ch6-p6 density (5 - y)/2 integrates to 1', close(simpson(y => (5 - y) / 2, 3, 5), 1, 1e-12))

  // p7: f = (21/4) x^2 y on x^2 <= y <= 1
  const f7 = (x, y) => (21 / 4) * x * x * y
  const fY7 = y => 3.5 * y ** 2.5
  check('ch6-p7 fY', close(simpson(x => f7(x, 0.64), -0.8, 0.8), fY7(0.64), 1e-9))
  check('ch6-p7 fY integrates to 1', close(simpson(fY7, 0, 1), 1, 1e-9))
  check('ch6-p7 P(Y<=1/2)', close(simpson(fY7, 0, 0.5), 0.5 ** 3.5, 1e-9) && close(0.5 ** 3.5, 0.0884, 0.00005))
  const fX7 = x => (21 / 8) * x * x * (1 - x ** 4)
  check('ch6-p7 P(|X|<=1/2) = 109/512', close(simpson(fX7, -0.5, 0.5), 109 / 512, 1e-9) && close(109 / 512, 0.2129, 0.00005))
  check('ch6-p7 product at (0.9, 0.5) positive', fX7(0.9) * fY7(0.5) > 0 && 0.81 > 0.5)
  // Intuition-box numbers in the chapter
  check('ch6 box: square limits give c = 3', close(1 / dbl((x, y) => x * x * y, -1, 1, () => 0, () => 1), 3, 1e-9))
  check('ch6 box: slice area at x = 1/2 is 315/512', close(simpson(y => f7(0.5, y), 0.25, 1), 315 / 512, 1e-9) && close(fX7(0.5), 315 / 512, 1e-12))
  check('ch6 box: rescaled slice 32/15 y', close((21 / 16) / (315 / 512), 32 / 15, 1e-12))
  check('ch6 box: f_X(0.5) f_Y(0.25) rounds to 0.094', close(fX(0.5) * fY(0.25), 0.094, 0.0005))
  check('ch6-p7 P(X>Y) = 3/20 (chapter)', close(dbl(f7, 0, 1, x => x * x, x => x), 0.15, 1e-9))
}
