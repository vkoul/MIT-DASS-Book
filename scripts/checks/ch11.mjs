// Numeric checks for Chapter 11 (Sampling Distributions and the Central Limit Theorem).
// Plain Node ES module, no dependencies. Simulations use mulberry32 with fixed seeds,
// so every run is reproducible. Monte Carlo tolerances are justified in each check.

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

// Standard normal CDF via Abramowitz and Stegun 7.1.26 erf approximation (error < 1.5e-7).
function erf(x) {
  const sign = x < 0 ? -1 : 1
  const ax = Math.abs(x)
  const t = 1 / (1 + 0.3275911 * ax)
  const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-ax * ax)
  return sign * y
}
function normCdf(z) {
  return 0.5 * (1 + erf(z / Math.SQRT2))
}

function makeDraws(seed) {
  const u = mulberry32(seed)
  const normal = () => {
    let u1 = 0
    while (u1 === 0) u1 = u()
    const u2 = u()
    return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2)
  }
  const expo = (rate) => -Math.log(1 - u()) / rate
  return { normal, expo }
}

export function runChecks(check, close) {
  // ---- Exact arithmetic --------------------------------------------------
  const se25 = 10 / Math.sqrt(25)
  const se100 = 10 / Math.sqrt(100)
  check('SE of mean at n = 25 with sigma = 10 is 2', Math.abs(se25 - 2) < 1e-12, `got ${se25}`)
  check('SE of mean at n = 100 is 1', Math.abs(se100 - 1) < 1e-12, `got ${se100}`)
  check('Quadrupling n halves the SE', Math.abs(se100 / se25 - 0.5) < 1e-12)

  // Chapter reveal: 52 +/- 1.96 * 2 = [48.08, 55.92]
  const zlo = 52 - 1.96 * 2
  const zhi = 52 + 1.96 * 2
  check('z-interval for mean 52, SE 2 is [48.08, 55.92]',
    Math.abs(zlo - 48.08) < 1e-9 && Math.abs(zhi - 55.92) < 1e-9,
    `got [${zlo.toFixed(2)}, ${zhi.toFixed(2)}]`)

  // t quantiles (standard table values, 4 decimals): t(0.975, df)
  const t24 = 2.0639 // df = 24
  const t4 = 2.7764 // df = 4
  const t9 = 2.2622 // df = 9
  check('t(0.975, 24) rounds to 2.064 as stated', Math.abs(t24 - 2.064) < 0.0005, `${t24}`)
  check('t(0.975, 4) rounds to 2.776 as stated', Math.abs(t4 - 2.776) < 0.0005, `${t4}`)
  check('t(0.975, 9) rounds to 2.262 as stated', Math.abs(t9 - 2.262) < 0.0005, `${t9}`)
  const tlo = 52 - t24 * 2
  const thi = 52 + t24 * 2
  check('t-interval half-width is 4.13 and interval is [47.87, 56.13]',
    Math.abs(t24 * 2 - 4.13) < 0.005 && Math.abs(tlo - 47.87) < 0.005 && Math.abs(thi - 56.13) < 0.005,
    `got [${tlo.toFixed(3)}, ${thi.toFixed(3)}]`)

  // Skewness of the mean of n exponential draws: 2 / sqrt(n)
  const skew = (n) => 2 / Math.sqrt(n)
  check('skewness of mean of exponentials: n = 4 gives 1', Math.abs(skew(4) - 1) < 1e-12)
  check('skewness of mean of exponentials: n = 16 gives 0.5', Math.abs(skew(16) - 0.5) < 1e-12)
  check('skewness of mean of exponentials: n = 100 gives 0.2', Math.abs(skew(100) - 0.2) < 1e-12)

  // Design effect and effective sample size
  const m = 20
  const rho = 0.05
  const n = 400
  const deff = 1 + (m - 1) * rho
  check('design effect is 1.95', Math.abs(deff - 1.95) < 1e-12, `${deff}`)
  const neff = n / deff
  check('effective sample size is about 205', Math.round(neff) === 205, `got ${neff.toFixed(2)}`)
  const naiveSE = 10 / Math.sqrt(n)
  const trueSE = naiveSE * Math.sqrt(deff)
  check('naive SE is 0.500', Math.abs(naiveSE - 0.5) < 1e-12)
  check('corrected SE is about 0.698', Math.abs(trueSE - 0.698) < 0.0005, `got ${trueSE.toFixed(5)}`)
  check('ratio of naive to corrected SE is 1/sqrt(deff)',
    Math.abs(naiveSE / trueSE - 1 / Math.sqrt(deff)) < 1e-12)
  check('naive SE is about 72% of the corrected SE (about 28% too small)',
    Math.abs(naiveSE / trueSE - 0.72) < 0.01, `got ${(naiveSE / trueSE).toFixed(4)}`)

  // Analytic coverage of a naive 95% interval under the normal approximation:
  // P(|Z| < 1.96 / 1.396) = 2 * Phi(1.96 / sqrt(deff)) - 1
  const analyticCov = 2 * normCdf(1.96 / Math.sqrt(deff)) - 1
  check('analytic coverage of naive 95% interval is about 0.84',
    Math.abs(analyticCov - 0.84) < 0.005, `got ${analyticCov.toFixed(4)}`)

  // ---- Simulations (fixed seeds, tolerances justified by Monte Carlo error) -

  // Check: variance of clustered mean equals sigma^2 * deff / n.
  // Exact: a_j ~ N(0, rho), e ~ N(0, 1 - rho); Var(mean) = rho/20 + (1-rho)/400 = 0.004875.
  // Relative SE of a variance estimate from 20000 reps is sqrt(2/20000) = 1.0%; tolerance 5%.
  {
    const { normal } = makeDraws(20260611)
    const reps = 20000
    const means = new Float64Array(reps)
    const nClus = 20
    for (let r = 0; r < reps; r++) {
      const a = new Float64Array(nClus)
      for (let j = 0; j < nClus; j++) a[j] = Math.sqrt(rho) * normal()
      let sum = 0
      for (let j = 0; j < nClus; j++) {
        for (let i = 0; i < m; i++) {
          sum += a[j] + Math.sqrt(1 - rho) * normal()
        }
      }
      means[r] = sum / n
    }
    let mu = 0
    for (const v of means) mu += v
    mu /= reps
    let v = 0
    for (const x of means) v += (x - mu) * (x - mu)
    v /= reps - 1
    const ratio = v / (1 / n)
    check('simulated variance inflation under clustering is about deff = 1.95 (within 5%)',
      Math.abs(ratio / deff - 1) < 0.05, `ratio ${ratio.toFixed(4)}`)
  }

  // Check: z-interval coverage at n = 5 is below nominal; at n = 200 it is close to 0.95.
  // Exponential(1), true mean 1. MC SE at 20000 reps is sqrt(.95*.05/20000) = 0.0015.
  // Tolerance for n = 200 is +/- 0.01 (about 6 MC SE, plus a small skew bias).
  // The n = 5 claim is one-sided (< 0.945), which is far outside MC error if the true value is about 0.91.
  function zCoverage(nn, reps, seed) {
    const { expo } = makeDraws(seed)
    let hits = 0
    for (let r = 0; r < reps; r++) {
      let s = 0
      let s2 = 0
      for (let i = 0; i < nn; i++) {
        const y = expo(1)
        s += y
        s2 += y * y
      }
      const mean = s / nn
      const sd = Math.sqrt((s2 - nn * mean * mean) / (nn - 1))
      const half = 1.96 * sd / Math.sqrt(nn)
      if (Math.abs(mean - 1) <= half) hits++
    }
    return hits / reps
  }
  const cov5 = zCoverage(5, 20000, 11)
  const cov200 = zCoverage(200, 20000, 12)
  check('z-interval coverage at n = 5 is below nominal 0.95 for exponential data',
    cov5 < 0.945, `got ${cov5.toFixed(4)}`)
  check('z-interval coverage at n = 200 is close to 0.95 (within 0.01)',
    Math.abs(cov200 - 0.95) < 0.01, `got ${cov200.toFixed(4)}`)

  // Check: the t-interval is wider than the z-interval at n = 5 (deterministic ordering of quantiles).
  check('t(0.975, 4) = 2.776 exceeds 1.96, so t intervals are wider at n = 5',
    t4 > 1.96)

  // Check: skewness of the sample mean for n = 4 exponential draws is about 1.
  // Sample skewness of the mean is estimated from 200000 reps; tolerance 0.05 (well above MC error).
  {
    const { expo } = makeDraws(13)
    const reps = 200000
    const xs = new Float64Array(reps)
    for (let r = 0; r < reps; r++) {
      let s = 0
      for (let i = 0; i < 4; i++) s += expo(1)
      xs[r] = s / 4
    }
    let mu = 0
    for (const x of xs) mu += x
    mu /= reps
    let m2 = 0
    let m3 = 0
    for (const x of xs) {
      const d = x - mu
      m2 += d * d
      m3 += d * d * d
    }
    m2 /= reps
    m3 /= reps
    const sk = m3 / Math.pow(m2, 1.5)
    check('sample skewness of mean of 4 exponentials is about 1 (within 0.05)',
      Math.abs(sk - 1) < 0.05, `got ${sk.toFixed(4)}`)
  }

  // Check: naive interval coverage under clustering is about 0.84 (simulation, within 0.02).
  // Monte Carlo SE at 20000 reps is about 0.0026; tolerance 0.02 is conservative.
  {
    const { normal } = makeDraws(20260612)
    const reps = 20000
    let hits = 0
    const nClus = 20
    const N = nClus * m
    for (let r = 0; r < reps; r++) {
      const a = new Float64Array(nClus)
      for (let j = 0; j < nClus; j++) a[j] = Math.sqrt(rho) * normal()
      const ys = new Float64Array(N)
      let s = 0
      let s2 = 0
      for (let j = 0; j < nClus; j++) {
        for (let i = 0; i < m; i++) {
          const y = a[j] + Math.sqrt(1 - rho) * normal()
          ys[j * m + i] = y
          s += y
          s2 += y * y
        }
      }
      const mean = s / N
      const sd = Math.sqrt((s2 - N * mean * mean) / (N - 1))
      const half = 1.96 * sd / Math.sqrt(N)
      if (Math.abs(mean - 0) <= half) hits++
    }
    const covNaive = hits / reps
    check('simulated coverage of naive 95% interval under clustering is about 0.84 (within 0.02)',
      Math.abs(covNaive - 0.84) < 0.02, `got ${covNaive.toFixed(4)}`)
  }

  if (typeof close === 'function') close()
}
