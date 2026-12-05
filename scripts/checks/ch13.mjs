// Numerical checks for Chapter 13 (Confidence Intervals, Hypothesis Tests, and Power).
// Independently authored. Plain Node, no dependencies, deterministic (mulberry32 seeds).
// Usage from a harness: import { runChecks } from './scripts/checks/ch13.mjs'
//   runChecks(check, close)  where check(name, ok, detail?) records one result.
// The second argument is accepted for interface consistency; this module uses its own tolerances.

const near = (a, b, tol) => Math.abs(a - b) <= tol

// ---------- deterministic randomness ----------
function mulberry32(seed) {
  let a = seed >>> 0
  return function next() {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// Box-Muller standard normal draw from a uniform generator.
function normalDraw(rng) {
  let u = 0
  while (u === 0) u = rng()
  const v = rng()
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v)
}

// ---------- special functions ----------
// Abramowitz and Stegun 7.1.26 erf approximation, absolute error below 1.5e-7.
function erf(x) {
  const sign = x < 0 ? -1 : 1
  const z = Math.abs(x)
  const t = 1 / (1 + 0.3275911 * z)
  const poly = ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t
  return sign * (1 - poly * Math.exp(-z * z))
}
const Phi = (z) => 0.5 * (1 + erf(z / Math.SQRT2))

// Monotone bisection: returns x with f(x) close to target on [lo, hi].
function bisect(f, lo, hi, target) {
  for (let i = 0; i < 100; i++) {
    const mid = (lo + hi) / 2
    if (f(mid) < target) lo = mid
    else hi = mid
  }
  return (lo + hi) / 2
}
const zQuantile = (p) => bisect(Phi, -10, 10, p)

// Lanczos approximation to the gamma function (relative error about 1e-13 for z > 0.5).
const LANCZOS = [
  0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313,
  -176.61503916999385, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6,
  1.5056327351493116e-7,
]
function gammaFn(z) {
  if (z < 0.5) return Math.PI / (Math.sin(Math.PI * z) * gammaFn(1 - z))
  const w = z - 1
  let x = LANCZOS[0]
  for (let i = 1; i < 9; i++) x += LANCZOS[i] / (w + i)
  const t = w + 7.5
  return Math.sqrt(2 * Math.PI) * t ** (w + 0.5) * Math.exp(-t) * x
}

// Student t CDF by Simpson integration of the density (accurate to about 1e-9 here).
function tcdf(t, nu) {
  const C = gammaFn((nu + 1) / 2) / (Math.sqrt(nu * Math.PI) * gammaFn(nu / 2))
  const f = (x) => C * (1 + (x * x) / nu) ** (-(nu + 1) / 2)
  const a = Math.abs(t)
  const N = 4000
  const h = a / N
  let s = f(0) + f(a)
  for (let i = 1; i < N; i++) s += (i % 2 === 1 ? 4 : 2) * f(i * h)
  const area = (s * h) / 3
  return t >= 0 ? 0.5 + area : 0.5 - area
}
const tQuantile = (p, nu) => bisect((t) => tcdf(t, nu), 0, 20, p)

// ---------- power of a two-sided z test (known sigma) ----------
// Reject H0: mu = 0 when |Xbar| > c, with c = zCrit * SE. Under mu = delta, power is:
function zTestPower(delta, sigma, n, zCrit = 1.96) {
  const SE = sigma / Math.sqrt(n)
  const c = zCrit * SE
  return 1 - Phi((c - delta) / SE) + Phi((-c - delta) / SE)
}

export function runChecks(check, _close) {
  // 1. Critical t value with 24 degrees of freedom (n = 25).
  const tc = tQuantile(0.975, 24)
  check('Ch13 t critical value t(0.975, df = 24) is 2.0639', near(tc, 2.0639, 5e-5), `(${tc.toFixed(5)})`)

  // 2. Worked t-interval: n = 25, sample mean 10.4, sample sd 3.0.
  const n = 25
  const xbar = 10.4
  const s = 3.0
  const SE = s / Math.sqrt(n)
  check('Ch13 standard error s/sqrt(n) = 3.0/5 = 0.6', near(SE, 0.6, 1e-12))
  const lower = xbar - tc * SE
  const upper = xbar + tc * SE
  check('Ch13 95% t-interval lower bound rounds to 9.162', near(lower, 9.162, 5e-4), `(${lower.toFixed(4)})`)
  check('Ch13 95% t-interval upper bound rounds to 11.638', near(upper, 11.638, 5e-4), `(${upper.toFixed(4)})`)
  check('Ch13 the hypothesised value 10 lies inside the 95% interval', lower < 10 && 10 < upper)

  // 3. Two-sided t test of H0: mu = 10 for the same data.
  const tObs = (xbar - 10) / SE
  check('Ch13 observed t statistic is 2/3', near(tObs, 2 / 3, 1e-12))
  const pT = 2 * (1 - tcdf(Math.abs(tObs), 24))
  check('Ch13 two-sided t p-value is about 0.51', near(pT, 0.51, 0.01), `(${pT.toFixed(4)})`)
  check('Ch13 p-value above 0.05 is consistent with 10 inside the 95% interval', pT > 0.05)

  // 4. z-test p-value for z = 2.5.
  const pZ = 2 * (1 - Phi(2.5))
  check('Ch13 two-sided p-value for z = 2.5 is 0.0124', near(pZ, 0.0124, 5e-5), `(${pZ.toFixed(6)})`)

  // 5. Power of the z test: n = 16, sigma = 2, delta = 1 gives about 0.516.
  const pow1 = zTestPower(1, 2, 16)
  check('Ch13 power at delta = 1 with n = 16, sigma = 2 is 0.516', near(pow1, 0.516, 5e-4), `(${pow1.toFixed(5)})`)
  check('Ch13 SE for n = 16, sigma = 2 is 0.5', near(2 / Math.sqrt(16), 0.5, 1e-12))

  // 6. Power at delta = 1.4 is about 0.80, so the minimum detectable effect is about 1.40.
  const pow14 = zTestPower(1.4, 2, 16)
  check('Ch13 power at delta = 1.4 with n = 16 is about 0.80', near(pow14, 0.8, 0.005), `(${pow14.toFixed(5)})`)
  const zBeta = zQuantile(0.8)
  const mde = (1.96 + zBeta) * 0.5
  check('Ch13 minimum detectable effect at 80% power, n = 16, sigma = 2, is about 1.40', near(mde, 1.4, 0.005), `(${mde.toFixed(5)})`)

  // 7. Sample size for 80% power at delta = 1, sigma = 2: smallest n is 32.
  const powN = (k) => zTestPower(1, 2, k)
  check('Ch13 n = 31 gives power below 0.80 (about 0.795)', powN(31) < 0.8 && near(powN(31), 0.795, 0.002), `(${powN(31).toFixed(4)})`)
  check('Ch13 n = 32 gives power at least 0.80 (about 0.807)', powN(32) >= 0.8 && near(powN(32), 0.807, 0.002), `(${powN(32).toFixed(4)})`)

  // 8. Statistical versus practical significance: effect 0.01, sd 1, n = 1,000,000.
  const zBig = 0.01 / (1 / Math.sqrt(1e6))
  check('Ch13 huge sample: z = 10 for an effect of 0.01 with sd 1 and n = 1e6', near(zBig, 10, 1e-9), `(${zBig})`)

  // 9. Coverage simulations, fixed seed, 10,000 replications, n = 25, true mu = 0, sigma = 1.
  const reps = 10000
  const rng = mulberry32(20261205)
  let covT = 0
  let covZ = 0
  for (let r = 0; r < reps; r++) {
    let sum = 0
    let sumSq = 0
    for (let i = 0; i < n; i++) {
      const x = normalDraw(rng)
      sum += x
      sumSq += x * x
    }
    const m = sum / n
    const sd = Math.sqrt((sumSq - n * m * m) / (n - 1))
    const half = (sd / Math.sqrt(n))
    if (Math.abs(m) <= tc * half) covT++
    if (Math.abs(m) <= 1.96 * half) covZ++
  }
  const coverT = covT / reps
  const coverZ = covZ / reps
  check('Ch13 t-interval coverage is 0.95 (simulation, tolerance 0.01)', near(coverT, 0.95, 0.01), `(${coverT.toFixed(4)})`)
  const exactZCover = 2 * tcdf(1.96, 24) - 1
  check('Ch13 exact coverage of the z-based interval with n = 25 is about 0.94', near(exactZCover, 0.94, 0.005), `(${exactZCover.toFixed(4)})`)
  check('Ch13 z-based interval coverage matches the exact value 0.938 (simulation, tolerance 0.012)', near(coverZ, exactZCover, 0.012), `(${coverZ.toFixed(4)})`)

  // 10. Optional stopping: 20 equally spaced looks (n = 5, 10, ..., 100), sigma = 1, nominal 5%.
  const reps2 = 10000
  const rng2 = mulberry32(777001)
  let anyRejects = 0
  let finalRejects = 0
  for (let r = 0; r < reps2; r++) {
    let sum = 0
    let rejected = false
    for (let k = 1; k <= 100; k++) {
      sum += normalDraw(rng2)
      if (k % 5 === 0) {
        const z = sum / Math.sqrt(k)
        if (Math.abs(z) > 1.96) rejected = true
      }
    }
    if (rejected) anyRejects++
    // The last look alone (n = 100) is the correctly applied single test.
    if (Math.abs(sum / 10) > 1.96) finalRejects++
  }
  const fpLooks = anyRejects / reps2
  const fpFinal = finalRejects / reps2
  check('Ch13 single pre-specified look: false positive rate is about 0.05', near(fpFinal, 0.05, 0.01), `(${fpFinal.toFixed(4)})`)
  check('Ch13 optional stopping with 20 looks: false positive rate is about 0.25 (between 0.20 and 0.30)', fpLooks >= 0.2 && fpLooks <= 0.3, `(${fpLooks.toFixed(4)})`)
  check('Ch13 optional stopping inflates the error rate well above 5%', fpLooks > 2 * 0.05)
}
