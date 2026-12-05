// Numeric checks for Chapter 20 (Experimental Design).
// Plain Node ES module, no dependencies. Every simulation uses a fixed seed
// through mulberry32 so results are reproducible. Tolerances are justified by
// Monte Carlo error, stated next to each check.
import { pathToFileURL } from 'node:url'

// ---------- deterministic generator ----------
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

function makeNormal(rand) {
  return function normal() {
    let u1 = rand()
    if (u1 < 1e-300) u1 = 1e-300
    const u2 = rand()
    return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2)
  }
}

// ---------- normal CDF (Abramowitz and Stegun 7.1.26, abs error < 1.5e-7) ----------
function erf(x) {
  const sign = x < 0 ? -1 : 1
  const ax = Math.abs(x)
  const t = 1 / (1 + 0.3275911 * ax)
  const y =
    1 -
    ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) *
      t *
      Math.exp(-ax * ax)
  return sign * y
}

function Phi(z) {
  return 0.5 * (1 + erf(z / Math.SQRT2))
}

const Z975 = 1.959964
const Z80 = 0.841621

// ---------- simulations ----------

// Power of a two-arm difference-in-means test with estimated SD.
// Critical value is the t quantile with 198 df (about 1.972).
function simPowerTwoArm(nPerArm, delta, sigma, reps, seed) {
  const rand = mulberry32(seed)
  const normal = makeNormal(rand)
  const crit = 1.972
  let hits = 0
  for (let r = 0; r < reps; r++) {
    let s1 = 0, s0 = 0, q1 = 0, q0 = 0
    for (let i = 0; i < nPerArm; i++) {
      const y1 = delta + sigma * normal()
      const y0 = sigma * normal()
      s1 += y1; q1 += y1 * y1
      s0 += y0; q0 += y0 * y0
    }
    const m1 = s1 / nPerArm, m0 = s0 / nPerArm
    const v1 = (q1 - nPerArm * m1 * m1) / (nPerArm - 1)
    const v0 = (q0 - nPerArm * m0 * m0) / (nPerArm - 1)
    const sp2 = (v1 + v0) / 2
    const t = (m1 - m0) / Math.sqrt(sp2 * (2 / nPerArm))
    if (Math.abs(t) > crit) hits++
  }
  return hits / reps
}

// Variance ratio: ANCOVA (pooled within-arm slope) over difference in means.
// DGP under the null: X ~ N(0,1), Y = 0.6 X + e, e ~ N(0, 0.8^2), so Var(Y) = 1 and corr = 0.6.
function simVarRatioAncova(nPerArm, reps, seed) {
  const rand = mulberry32(seed)
  const normal = makeNormal(rand)
  const diffs = []
  const adj = []
  for (let r = 0; r < reps; r++) {
    const x1 = new Array(nPerArm), y1 = new Array(nPerArm)
    const x0 = new Array(nPerArm), y0 = new Array(nPerArm)
    for (let i = 0; i < nPerArm; i++) {
      x1[i] = normal(); y1[i] = 0.6 * x1[i] + 0.8 * normal()
      x0[i] = normal(); y0[i] = 0.6 * x0[i] + 0.8 * normal()
    }
    const mean = (a) => a.reduce((s, v) => s + v, 0) / a.length
    const mx1 = mean(x1), mx0 = mean(x0), my1 = mean(y1), my0 = mean(y0)
    // pooled within-arm slope
    let sxy = 0, sxx = 0
    for (let i = 0; i < nPerArm; i++) {
      sxy += (x1[i] - mx1) * (y1[i] - my1) + (x0[i] - mx0) * (y0[i] - my0)
      sxx += (x1[i] - mx1) ** 2 + (x0[i] - mx0) ** 2
    }
    const b = sxy / sxx
    diffs.push(my1 - my0)
    adj.push(my1 - my0 - b * (mx1 - mx0))
  }
  const variance = (a) => {
    const m = a.reduce((s, v) => s + v, 0) / a.length
    return a.reduce((s, v) => s + (v - m) ** 2, 0) / (a.length - 1)
  }
  return variance(adj) / variance(diffs)
}

// Naive individual-level test with clustered assignment, true effect 0.
// 50 floors of 20 students; 25 floors treated; ICC 0.05; total outcome variance 1.
function simNaiveClusterRejection(reps, seed) {
  const rand = mulberry32(seed)
  const normal = makeNormal(rand)
  const nFloors = 50, m = 20, icc = 0.05
  const sdB = Math.sqrt(icc), sdW = Math.sqrt(1 - icc)
  let rejections = 0
  for (let r = 0; r < reps; r++) {
    let s1 = 0, s0 = 0, q1 = 0, q0 = 0
    const n = nFloors * m
    for (let f = 0; f < nFloors; f++) {
      const u = sdB * normal()
      const treated = f < nFloors / 2
      for (let i = 0; i < m; i++) {
        const y = u + sdW * normal()
        if (treated) { s1 += y; q1 += y * y } else { s0 += y; q0 += y * y }
      }
    }
    const half = n / 2
    const m1 = s1 / half, m0 = s0 / half
    const v1 = (q1 - half * m1 * m1) / (half - 1)
    const v0 = (q0 - half * m0 * m0) / (half - 1)
    const sp2 = (v1 + v0) / 2
    const t = (m1 - m0) / Math.sqrt(sp2 * (2 / half))
    if (Math.abs(t) > 1.96) rejections++
  }
  return rejections / reps
}

// ---------- checks ----------
export function runChecks(check, close) {
  // 1. MDE with 100 per arm, sigma 10, alpha 0.05 two-sided, power 0.8.
  // Exact arithmetic: (1.959964 + 0.841621) * 10 * sqrt(0.02) = 3.9626.
  const se100 = 10 * Math.sqrt(1 / 100 + 1 / 100)
  const mde100 = (Z975 + Z80) * se100
  check(
    'MDE at 100 per arm (sigma 10, 80% power) is 3.96',
    Math.abs(mde100 - 3.96) < 0.005,
    `computed ${mde100.toFixed(4)}`,
  )

  // 2. Sum of quantiles used in the chapter is 2.802.
  check(
    'Sum of quantiles z(0.975) + z(0.80) rounds to 2.802',
    Math.abs(Z975 + Z80 - 2.802) < 0.001,
    `computed ${(Z975 + Z80).toFixed(4)}`,
  )

  // 3. Sample size for effect 2: 2 * 100 * 2.802^2 / 4 = 392.4, rounded up to 393.
  const nRaw = (2 * 100 * (Z975 + Z80) ** 2) / 4
  check(
    'Sample size per arm for effect 2 is 392.4, rounding up to 393',
    Math.abs(nRaw - 392.4) < 0.1 && Math.ceil(nRaw) === 393,
    `computed ${nRaw.toFixed(3)}`,
  )

  // 4. Analytic power at delta 4 with 100 per arm is 0.807.
  // Phi(4 / 1.414214 - 1.959964) = Phi(0.868463), about 0.8074.
  const powerAnalytic = Phi(4 / se100 - Z975)
  check(
    'Analytic power at effect 4, 100 per arm, is 0.807',
    Math.abs(powerAnalytic - 0.807) < 0.001,
    `computed ${powerAnalytic.toFixed(4)}`,
  )

  // 5. Simulated power at delta 4 matches analytic power. 2000 reps, Monte Carlo SE about 0.009;
  // tolerance 0.03 is over three standard errors.
  const simPow = simPowerTwoArm(100, 4, 10, 2000, 20260)
  check(
    'Simulated power at effect 4 agrees with analytic power within 0.03',
    Math.abs(simPow - powerAnalytic) < 0.03,
    `simulated ${simPow.toFixed(3)} vs analytic ${powerAnalytic.toFixed(3)}`,
  )

  // 6. At the MDE (3.96), simulated power is about 0.80. Monte Carlo SE about 0.009; tolerance 0.03.
  const simPowMde = simPowerTwoArm(100, mde100, 10, 2000, 777)
  check(
    'Simulated power at the MDE is about 0.80 (within 0.03)',
    Math.abs(simPowMde - 0.8) < 0.03,
    `simulated ${simPowMde.toFixed(3)}`,
  )

  // 7. Design effect with clusters of 20 and ICC 0.05 is 1.95.
  const de = 1 + (20 - 1) * 0.05
  check('Design effect 1 + 19 * 0.05 equals 1.95', Math.abs(de - 1.95) < 1e-12, `computed ${de}`)

  // 8. Effective sample size 1000 / 1.95 is about 513.
  const nEff = 1000 / 1.95
  check(
    'Effective sample size for 1,000 students at DE 1.95 is about 513',
    Math.round(nEff) === 513,
    `computed ${nEff.toFixed(2)}`,
  )

  // 9. Probability of at least one significant result over 10 independent tests at 5% is about 0.40.
  const pAny = 1 - 0.95 ** 10
  check(
    'Chance of at least one false positive in 10 tests at 5% is about 0.40',
    Math.abs(pAny - 0.40) < 0.005,
    `computed ${pAny.toFixed(4)}`,
  )

  // 10. Variance and SD ratios for rho = 0.6: 1 - 0.36 = 0.64, SD factor 0.80.
  const varFactor = 1 - 0.6 ** 2
  check(
    'Baseline adjustment with rho 0.6 gives variance factor 0.64 and SD factor 0.80',
    Math.abs(varFactor - 0.64) < 1e-12 && Math.abs(Math.sqrt(varFactor) - 0.8) < 1e-12,
    `variance ${varFactor}, SD ${Math.sqrt(varFactor).toFixed(4)}`,
  )

  // 11. Simulated ANCOVA variance ratio at n = 100 per arm, 4000 reps, seed fixed.
  // Monte Carlo relative SE is about 0.02 on the ratio; tolerance 0.06 is about three standard errors.
  const ratio = simVarRatioAncova(100, 4000, 4242)
  check(
    'Simulated ANCOVA variance ratio is about 0.64 (within 0.06)',
    Math.abs(ratio - 0.64) < 0.06,
    `simulated ${ratio.toFixed(3)}`,
  )

  // 12. Naive test rejection rate under clustering with true effect 0.
  // Theory: P(|Z| > 1.96 / sqrt(1.95)) = 2 (1 - Phi(1.4037)) = 0.160.
  const theory = 2 * (1 - Phi(1.96 / Math.sqrt(1.95)))
  check(
    'Theoretical naive false-positive rate under clustering is 0.160',
    Math.abs(theory - 0.160) < 0.002,
    `computed ${theory.toFixed(4)}`,
  )

  // 13. Simulated naive rejection rate: 4000 reps, Monte Carlo SE about 0.006; tolerance 0.02.
  const simNaive = simNaiveClusterRejection(4000, 99)
  check(
    'Simulated naive false-positive rate under clustering is about 0.16 (within 0.02)',
    Math.abs(simNaive - theory) < 0.02,
    `simulated ${simNaive.toFixed(3)} vs theory ${theory.toFixed(3)}`,
  )

  if (typeof close === 'function') close()
}

// Run directly with: node scripts/checks/ch20.mjs
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  let failed = 0
  const check = (name, ok, detail) => {
    if (!ok) failed++
    console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? `  (${detail})` : ''}`)
  }
  runChecks(check, () => {
    console.log(failed === 0 ? 'All Chapter 20 checks passed.' : `${failed} check(s) failed.`)
    process.exitCode = failed === 0 ? 0 : 1
  })
}
