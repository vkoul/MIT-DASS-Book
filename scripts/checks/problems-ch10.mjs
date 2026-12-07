// Numeric checks for the Chapter 10 problems and running cases.
// Exact sums for discrete distributions; dataset numbers are recomputed from the household CSV.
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
function choose(n, k) { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r) }
const binom = (n, p, k) => choose(n, k) * p ** k * (1 - p) ** (n - k)
const pois = (m, k) => { let f = 1; for (let i = 2; i <= k; i++) f *= i; return Math.exp(-m) * m ** k / f }
// Standard normal CDF via Abramowitz and Stegun 7.1.26 (error < 1.5e-7).
function normCdf(z) {
  const x = z / Math.SQRT2, s = x < 0 ? -1 : 1, ax = Math.abs(x)
  const t = 1 / (1 + 0.3275911 * ax)
  const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-ax * ax)
  return 0.5 * (1 + s * y)
}

export function runChecks(check, close) {
  // p1
  check('ch10-p1 P(X=2) = 0.264', close(binom(5, 0.25, 2), 0.264, 0.0005))
  check('ch10-p1 P(X>=1) = 0.763, mean 1.25, var 0.9375', close(1 - 0.75 ** 5, 0.763, 0.0005) && close(5 * 0.25 * 0.75, 0.9375, 1e-12))
  // p2
  check('ch10-p2 P(X>65) = 0.0668', close(1 - normCdf(1.5), 0.0668, 0.00005))
  check('ch10-p2 mistake z = 0.15 gives about 0.44', close(1 - normCdf(0.15), 0.44, 0.005))
  // p3 and running case: clinic visits
  const H = readCsv('household_survey.csv')
  const c = H.map(r => r.clinic_visits)
  const m = c.reduce((s, x) => s + x, 0) / c.length
  const v = c.reduce((s, x) => s + (x - m) ** 2, 0) / (c.length - 1)
  check('ch10-p3 sample mean 1.73, variance 2.82', close(m, 1.73, 0.005) && close(v, 2.82, 0.005))
  const share = k => c.filter(x => x === k).length / c.length
  check('ch10-p3 observed share of zeros 0.2545', close(share(0), 0.2545, 1e-12))
  check('ch10-p3 Poisson P(0)=0.177, P(1)=0.307, P(>=2)=0.516', close(pois(1.73, 0), 0.177, 0.0005) && close(pois(1.73, 1), 0.307, 0.0005) && close(1 - pois(1.73, 0) - pois(1.73, 1), 0.516, 0.0005))
  check('ch10-p3 dispersion ratio 1.63, implied Var(lambda) 1.09', close(2.82 / 1.73, 1.63, 0.005) && close(2.82 - 1.73, 1.09, 1e-9))
  const obsGe5 = c.filter(x => x >= 5).length / c.length
  let poisLt5 = 0; for (let k = 0; k < 5; k++) poisLt5 += pois(1.73, k)
  check('ch10-p3 more large counts than Poisson (P(>=5): 0.067 vs 0.032)', close(obsGe5, 0.067, 0.0005) && close(1 - poisLt5, 0.032, 0.0005) && obsGe5 > 1 - poisLt5)
  check('ch10 running case observed P(1) 0.282, P(2) 0.2085', close(share(1), 0.282, 1e-12) && close(share(2), 0.2085, 1e-12))
  check('ch10 running case Poisson P(2) 0.265', close(pois(1.73, 2), 0.265, 0.0005))
  const um = (u) => { const cc = H.filter(r => r.urban === u).map(r => r.clinic_visits); return cc.reduce((s, x) => s + x, 0) / cc.length }
  check('ch10 running case urban 1.72 vs rural 1.74 mean visits', close(um(1), 1.72, 0.005) && close(um(0), 1.74, 0.005))
  // p4 hypergeometric
  const hyp = choose(20, 2) * choose(30, 3) / choose(50, 5)
  check('ch10-p4 C(50,5) = 2118760, P(X=2) = 0.364', choose(50, 5) === 2118760 && choose(30, 3) === 4060 && close(hyp, 0.364, 0.0005))
  check('ch10-p4 hyper var 1.102, binomial 0.3456 and 1.2', close(5 * 0.4 * 0.6 * 45 / 49, 1.102, 0.0005) && close(binom(5, 0.4, 2), 0.3456, 1e-12))
  let hsum = 0; for (let k = 0; k <= 5; k++) hsum += k * choose(20, k) * choose(30, 5 - k) / choose(50, 5)
  check('ch10-p4 hypergeometric mean 2 by direct sum', close(hsum, 2, 1e-9))
  check('ch10-p4 correction at N = 5000 is 0.999', close(4995 / 4999, 0.999, 0.0005))
  // p5 geometric and negative binomial
  check('ch10-p5 P(first on call 3) = 0.140625', close(0.75 ** 2 * 0.25, 0.140625, 1e-15))
  check('ch10-p5 means 4 and 3; r=3 mean 12, var 36', 1 / 0.25 === 4 && close(0.75 / 0.25, 3, 1e-12) && 3 / 0.25 === 12 && close(3 * 0.75 / 0.0625, 36, 1e-12))
  // p6 normal approximation
  const n = 400, p = 0.34, mu = n * p, sd = Math.sqrt(n * p * (1 - p))
  check('ch10-p6 mean 136, var 89.76, sd 9.474', close(mu, 136, 1e-9) && close(n * p * (1 - p), 89.76, 1e-9) && close(sd, 9.474, 0.0005))
  check('ch10-p6 corrected z 1.425, P = 0.077', close((149.5 - mu) / sd, 1.425, 0.0005) && close(1 - normCdf((149.5 - mu) / sd), 0.077, 0.0005))
  check('ch10-p6 uncorrected z 1.478, P = 0.070', close(14 / sd, 1.478, 0.0005) && close(1 - normCdf(14 / sd), 0.070, 0.0005))
  // exact binomial tail, summing terms by the ratio recursion
  let lower = 0, term = (1 - p) ** n
  for (let k = 0; k < 150; k++) { lower += term; term *= ((n - k) / (k + 1)) * (p / (1 - p)) }
  check('ch10-p6 exact binomial P(X>=150) = 0.078', close(1 - lower, 0.078, 0.0005), `exact = ${(1 - lower).toFixed(4)}`)
  check('ch10-p6 share sd 0.0237', close(Math.sqrt(p * (1 - p) / n), 0.0237, 0.00005))
  // p7 Poisson moments and mixture
  let e1 = 0, e2 = 0; for (let k = 0; k < 60; k++) { e1 += k * pois(2.5, k); e2 += k * (k - 1) * pois(2.5, k) }
  check('ch10-p7 Poisson E = mu, E[X(X-1)] = mu^2 (mu = 2.5)', close(e1, 2.5, 1e-9) && close(e2, 6.25, 1e-9))
  let mm1 = 0, mm2 = 0; for (let k = 0; k < 80; k++) { const q = 0.5 * pois(1, k) + 0.5 * pois(3, k); mm1 += k * q; mm2 += k * k * q }
  check('ch10-p7 mixture mean 2, variance 3', close(mm1, 2, 1e-9) && close(mm2 - mm1 * mm1, 3, 1e-9))
  check('ch10-p7 mixture P(0) 0.209 vs Poisson(2) 0.135', close(0.5 * (Math.exp(-1) + Math.exp(-3)), 0.209, 0.0005) && close(Math.exp(-2), 0.135, 0.0005))
}
