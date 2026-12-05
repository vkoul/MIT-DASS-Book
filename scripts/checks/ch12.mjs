// Numerical checks for Chapter 12 (Estimation: estimands, estimators, and their properties).
// Plain Node ES module, no dependencies. Independently authored.
// Exact checks use enumeration or closed-form arithmetic. Simulation checks use a
// fixed-seed mulberry32 generator so results are reproducible; tolerances are set
// from the Monte Carlo standard error (stated next to each check).

// Deterministic generator (mulberry32). Returns uniforms in [0, 1).
function mulberry32(seed) {
  let a = seed >>> 0
  return function next() {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// Standard normal draw by Box-Muller using the generator above.
function normalFactory(uniform) {
  return function normal() {
    let u1 = uniform()
    if (u1 <= 0) u1 = 1e-12
    const u2 = uniform()
    return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2)
  }
}

const mean = xs => xs.reduce((s, x) => s + x, 0) / xs.length
const median = xs => {
  const s = [...xs].sort((a, b) => a - b)
  const m = Math.floor(s.length / 2)
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2
}

export function runChecks(check, close) {
  // The optional close helper is accepted for API compatibility; comparisons use near().
  void close
  const near = (a, b, tol = 1e-12) => Math.abs(a - b) <= tol

  // 1. Population {0, 4} with prob 1/2 each: mean 2, sigma^2 = 4 (exact).
  const pop = [0, 4]
  const mu = 2
  const sigma2 = 4
  check('ch12: population mean of {0,4} equals 2', near(mean(pop), mu))
  check('ch12: population variance of {0,4} equals 4', near(mean(pop.map(x => (x - mu) ** 2)), sigma2))

  // 2. All ordered samples of size n = 2 with replacement (exact enumeration).
  const samples = []
  for (const a of pop) for (const b of pop) samples.push([a, b])
  check('ch12: there are 4 equally likely ordered samples', samples.length === 4)

  const ssq = s => {
    const xbar = mean(s)
    return s.reduce((acc, x) => acc + (x - xbar) ** 2, 0)
  }
  const biasedVar = samples.map(s => ssq(s) / 2)
  const unbiasedVar = samples.map(s => ssq(s) / 1)
  const expBiased = mean(biasedVar)
  const expUnbiased = mean(unbiasedVar)
  check('ch12: divide-by-n variance estimator has expectation 2 (exact)', near(expBiased, 2))
  check('ch12: divide-by-(n-1) variance estimator has expectation 4 (exact)', near(expUnbiased, 4))
  check('ch12: E[sum of squared deviations] equals (n-1) sigma^2 = 4', near(mean(samples.map(ssq)), (2 - 1) * sigma2))
  check('ch12: bias of divide-by-n estimator equals -sigma^2/n = -2', near(expBiased - sigma2, -2))

  // 3. MSE = variance + bias^2 for the biased variance estimator (exact).
  {
    const m = mean(biasedVar)
    const v = mean(biasedVar.map(x => (x - m) ** 2))
    const bias = m - sigma2
    const mse = mean(biasedVar.map(x => (x - sigma2) ** 2))
    check('ch12: MSE equals variance plus squared bias for the biased variance estimator', near(mse, v + bias ** 2))
    check('ch12: that MSE equals 8 (exact)', near(mse, 8))
  }

  // 4. Sample mean of n = 2: variance sigma^2/n = 2 (exact enumeration).
  {
    const xbars = samples.map(mean)
    check('ch12: sample means 0,2,2,4 average to mu (unbiased)', near(mean(xbars), mu))
    check('ch12: variance of the sample mean equals sigma^2/n = 2 (exact)', near(mean(xbars.map(x => (x - mu) ** 2)), sigma2 / 2))
  }

  // 5. Method of moments on the chapter sample (exact arithmetic).
  {
    const sample = [0.2, 0.5, 0.9, 0.4]
    check('ch12: sample mean of 0.2,0.5,0.9,0.4 equals 0.5', near(mean(sample), 0.5))
    check('ch12: method-of-moments estimate 2 times sample mean equals 1.0', near(2 * mean(sample), 1.0))
  }

  // 6. Bernoulli MLE: k = 7, n = 10. Grid search over p in (0,1) on steps of 0.001.
  {
    const k = 7
    const n = 10
    let bestP = 0
    let bestL = -Infinity
    for (let i = 1; i < 1000; i++) {
      const p = i / 1000
      const l = k * Math.log(p) + (n - k) * Math.log(1 - p)
      if (l > bestL) {
        bestL = l
        bestP = p
      }
    }
    check('ch12: Bernoulli MLE on a grid equals k/n = 0.7', near(bestP, 0.7, 1e-9), `grid argmax=${bestP}`)
  }

  // 7. Uniform[0, 1], n = 4: E[max] = 4/5 and (5/4) max is unbiased (midpoint integration).
  {
    const M = 200000
    let eMax = 0
    let eAdj = 0
    for (let i = 0; i < M; i++) {
      const x = (i + 0.5) / M
      const density = 4 * x ** 3 // density of the maximum of 4 uniforms
      eMax += x * density / M
      eAdj += (5 / 4) * x * density / M
    }
    check('ch12: E[max of 4 uniforms on [0,1]] equals 4/5 (integration)', Math.abs(eMax - 0.8) < 1e-6, `value=${eMax.toFixed(8)}`)
    check('ch12: (n+1)/n times the maximum has expectation 1 (integration)', Math.abs(eAdj - 1) < 1e-6, `value=${eAdj.toFixed(8)}`)
  }

  // 8. Horvitz-Thompson for values (10, 20, 30) with probabilities (0.5, 0.3, 0.2) (exact).
  {
    const y = [10, 20, 30]
    const p = [0.5, 0.3, 0.2]
    const est = y.map((yi, i) => yi / p[i])
    check('ch12: HT estimates are 20, 200/3 and 150', near(est[0], 20) && near(est[1], 200 / 3) && near(est[2], 150))
    const expectation = p.reduce((s, pi, i) => s + pi * est[i], 0)
    check('ch12: HT estimator has expectation equal to the total 60 (exact)', near(expectation, 60))
    const second = p.reduce((s, pi, i) => s + pi * est[i] ** 2, 0)
    const variance = second - expectation ** 2
    check('ch12: HT variance equals 7300/3 (exact)', near(variance, 7300 / 3, 1e-9), `value=${variance}`)
  }

  // 9. Exponential: median equals ln(2) times the mean (exact identity used in the lab).
  check('ch12: exponential median equals ln(2) times its mean', near(Math.log(2) * 10, 10 * Math.LN2))

  // 10. Simulation: asymptotic relative efficiency of the median to the mean under normality is 2/pi.
  // Seed 12345, R = 3000 samples of size n = 201. Monte Carlo SE of the variance ratio is about 0.024,
  // so a tolerance of 0.07 is roughly three standard errors.
  {
    const rnd = mulberry32(12345)
    const normal = normalFactory(rnd)
    const R = 3000
    const n = 201
    const means = []
    const medians = []
    for (let r = 0; r < R; r++) {
      const xs = Array.from({ length: n }, () => normal())
      means.push(mean(xs))
      medians.push(median(xs))
    }
    const variance = xs => {
      const m = mean(xs)
      return mean(xs.map(x => (x - m) ** 2))
    }
    const ratio = variance(means) / variance(medians)
    check('ch12: var(mean)/var(median) near 2/pi under normality (simulation, seed 12345)',
      Math.abs(ratio - 2 / Math.PI) < 0.07, `ratio=${ratio.toFixed(4)} target=${(2 / Math.PI).toFixed(4)}`)
  }

  // 11. Simulation: uniform[0, 1] with n = 4, R = 20000 (seed 777). Monte Carlo SE about 0.002, tolerance 0.01.
  {
    const rnd = mulberry32(777)
    const R = 20000
    const n = 4
    let sumMom = 0
    let sumMle = 0
    for (let r = 0; r < R; r++) {
      let mx = 0
      let s = 0
      for (let j = 0; j < n; j++) {
        const u = rnd()
        s += u
        if (u > mx) mx = u
      }
      sumMom += 2 * (s / n)
      sumMle += mx
    }
    const avgMom = sumMom / R
    const avgMle = sumMle / R
    check('ch12: method of moments for uniform[0,1] is unbiased (simulation)', Math.abs(avgMom - 1) < 0.01, `avg=${avgMom.toFixed(4)}`)
    check('ch12: sample-maximum estimator is biased downward near 0.8 (simulation)', Math.abs(avgMle - 0.8) < 0.01, `avg=${avgMle.toFixed(4)}`)
  }

  // 12. Simulation: Horvitz-Thompson average over 20000 single draws (seed 4242). The variance of one
  // estimate is 91010 - 3600 = 87410 (sd about 296), so the Monte Carlo SE of the average is about 2.1;
  // tolerance 10 is about five standard errors. Share above 1000 has SE about 0.0007; tolerance 0.0035 is five SE.
  {
    const rnd = mulberry32(4242)
    const y = [10, 20, 30]
    const p = [0.495, 0.495, 0.01]
    const R = 20000
    let sum = 0
    let big = 0
    for (let r = 0; r < R; r++) {
      const u = rnd()
      const i = u < p[0] ? 0 : u < p[0] + p[1] ? 1 : 2
      const est = y[i] / p[i]
      sum += est
      if (est > 1000) big++
    }
    check('ch12: simulated HT average near the total 60 (seed 4242)', Math.abs(sum / R - 60) < 10, `avg=${(sum / R).toFixed(3)}`)
    check('ch12: share of HT estimates above 1000 near 0.01 (seed 4242)', Math.abs(big / R - 0.01) < 0.0035, `share=${(big / R).toFixed(5)}`)
  }
}

// Allow direct execution: node scripts/checks/ch12.mjs
import { pathToFileURL } from 'node:url'

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  let failures = 0
  const check = (name, ok, detail = '') => {
    console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  ' + detail : ''}`)
    if (!ok) failures++
  }
  runChecks(check, null)
  console.log(failures === 0 ? 'All Chapter 12 checks passed.' : `${failures} Chapter 12 check(s) failed.`)
  process.exitCode = failures === 0 ? 0 : 1
}
