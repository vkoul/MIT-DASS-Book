// Numeric checks for the Chapter 11 problem set and running-case numbers.
// Exact arithmetic where possible. Running-case values from the synthetic household CSV are
// recomputed from public/data/household_survey.csv.
import { readFileSync } from 'node:fs'

function erf(x) {
  const s = x < 0 ? -1 : 1
  const a = Math.abs(x)
  const t = 1 / (1 + 0.3275911 * a)
  const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-a * a)
  return s * y
}
const Phi = (z) => 0.5 * (1 + erf(z / Math.SQRT2))

function loadIncome() {
  const url = new URL('../../public/data/household_survey.csv', import.meta.url)
  const lines = readFileSync(url, 'utf8').trim().split(/\r?\n/)
  const head = lines[0].split(',')
  const k = head.indexOf('income_reported')
  return lines.slice(1).map(l => l.split(',')[k]).filter(v => v !== 'NA').map(Number)
}

export function runChecks(check, close) {
  // p1
  check('ch11-p1 Var = 36/9 = 4, SD = 2', close(36 / 9, 4, 1e-12) && close(Math.sqrt(36 / 9), 2, 1e-12))
  // p2
  check('ch11-p2 weights sum to 1', close((1 + 2 + 3) / 6, 1, 1e-12))
  check('ch11-p2 Var = 14/36 = 7/18 = 0.389 > 1/3', close(14 / 36, 7 / 18, 1e-12) && close(7 / 18, 0.389, 0.0005) && 7 / 18 > 1 / 3)
  // p3
  check('ch11-p3 SD of mean = 0.2', close(Math.sqrt(4 / 100), 0.2, 1e-12))
  check('ch11-p3 1 - Phi(1.5) = 0.0668', close(1 - Phi(1.5), 0.0668, 0.00005))
  // Exact: sum of 100 Exp(rate 0.5) > 230  <=>  Poisson(115) <= 99
  let p = Math.exp(-115)
  let c = p
  for (let j = 1; j <= 99; j++) { p *= 115 / j; c += p }
  check('ch11-p3 exact gamma tail is about 0.072', close(c, 0.072, 0.0005), `got ${c}`)
  check('ch11-p3 skew of mean of 100 exponentials = 0.2', close(2 / Math.sqrt(100), 0.2, 1e-12))
  // p4 and running case
  const deffAll = 1 + 49 * 0.3597
  const deffReg = 1 + 49 * 0.0753
  check('ch11-p4 deff ignoring region = 18.63 (stats.ts 18.623)', close(deffAll, 18.63, 0.005) && close(deffAll, 18.623, 0.005))
  check('ch11-p4 n_eff ignoring region about 107', close(2000 / 18.623, 107.4, 0.05))
  check('ch11-p4 deff within region = 4.69 (stats.ts 4.689)', close(deffReg, 4.69, 0.005) && close(deffReg, 4.689, 0.001))
  check('ch11-p4 n_eff within region about 427', close(2000 / 4.689, 426.5, 0.05))
  const naive = Math.sqrt(0.3701 / 2000)
  check('ch11-p4 naive SE 0.0136', close(naive, 0.0136, 0.00005))
  check('ch11-p4 adjusted SE 0.0587', close(naive * Math.sqrt(18.63), 0.0587, 0.00005))
  check('ch11-p4 village-mean check 0.3695/sqrt(40) = 0.0584', close(0.3695 / Math.sqrt(40), 0.0584, 0.00005))
  // p5
  const s = [0.5, 0.6, 3.9, 0.8, 1.2]
  const sorted = [...s].sort((a, b) => a - b)
  check('ch11-p5 2*mean = 2.8', close(2 * s.reduce((a, b) => a + b, 0) / s.length, 2.8, 1e-12))
  check('ch11-p5 max = 3.9', Math.max(...s) === 3.9)
  check('ch11-p5 2*median = 1.6', close(2 * sorted[2], 1.6, 1e-12))
  check('ch11-p5 Var(2Xbar) = theta^2/(3n): 4*(1/12)/n', close(4 * (1 / 12) / 7, 1 / (3 * 7), 1e-12))
  // p6
  const sd = Math.sqrt(0.34 * 0.66 / 400)
  check('ch11-p6 SD(p-hat) = 0.0237', close(sd, 0.0237, 0.00005))
  check('ch11-p6 Phi(-1.69) = 0.046', close(Phi((0.30 - 0.34) / sd), 0.046, 0.0005))
  check('ch11-p6 wrong SD 0.474 gives about 0.47', close(Math.sqrt(0.34 * 0.66), 0.474, 0.0005) && close(Phi(-0.04 / Math.sqrt(0.34 * 0.66)), 0.47, 0.005))
  // p7: brute-force covariance sum for k = 3 clusters of m = 4
  {
    const k = 3, m = 4, rho = 0.3, sigma2 = 2
    const n = k * m
    let total = 0
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      if (i === j) total += sigma2
      else if (Math.floor(i / m) === Math.floor(j / m)) total += rho * sigma2
    }
    check('ch11-p7 Var(sum) = n sigma^2 [1 + (m-1) rho] by enumeration', close(total, n * sigma2 * (1 + (m - 1) * rho), 1e-12))
  }
  // Running case: skewness of reported income from the CSV and of means of 25 and 100 draws
  const inc = loadIncome()
  const n = inc.length
  const mu = inc.reduce((a, b) => a + b, 0) / n
  const m2 = inc.reduce((a, x) => a + (x - mu) ** 2, 0) / n
  const m3 = inc.reduce((a, x) => a + (x - mu) ** 3, 0) / n
  const skew = m3 / m2 ** 1.5
  check('ch11 running case: reported income skewness is 2.1', close(skew, 2.08, 0.01), `got ${skew}`)
  check('ch11 running case: skew of mean of 25 is 0.42, of 100 is 0.21', close(skew / 5, 0.42, 0.005) && close(skew / 10, 0.21, 0.005))
  check('ch11 running case: SE of mean income at n = 25 is 568.3/5 = 113.7', close(568.3 / 5, 113.7, 0.05))
}
