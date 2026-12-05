// Numeric checks for Chapter 17 (Practical Issues in Regression and Omitted Variable Bias).
// Plain Node ES module, no dependencies. Every check uses exact arithmetic or a seeded
// simulation with a deterministic generator (mulberry32), so results are reproducible.

// ---- deterministic generator -------------------------------------------------------
function mulberry32(seed) {
  let a = seed >>> 0
  return function () {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function makeNormal(uniform) {
  let cached = null
  return function normal() {
    if (cached !== null) {
      const v = cached
      cached = null
      return v
    }
    let u1 = uniform()
    if (u1 < 1e-12) u1 = 1e-12
    const u2 = uniform()
    const r = Math.sqrt(-2 * Math.log(u1))
    cached = r * Math.sin(2 * Math.PI * u2)
    return r * Math.cos(2 * Math.PI * u2)
  }
}

// ---- small linear algebra ----------------------------------------------------------
function invert(A) {
  const p = A.length
  const M = A.map((row, i) => [
    ...row,
    ...Array.from({ length: p }, (_, j) => (i === j ? 1 : 0)),
  ])
  for (let c = 0; c < p; c++) {
    let piv = c
    for (let r = c + 1; r < p; r++) {
      if (Math.abs(M[r][c]) > Math.abs(M[piv][c])) piv = r
    }
    ;[M[c], M[piv]] = [M[piv], M[c]]
    const d = M[c][c]
    for (let j = 0; j < 2 * p; j++) M[c][j] /= d
    for (let r = 0; r < p; r++) {
      if (r === c) continue
      const f = M[r][c]
      if (f !== 0) for (let j = 0; j < 2 * p; j++) M[r][j] -= f * M[c][j]
    }
  }
  return M.map((row) => row.slice(p))
}

// cols: array of numeric arrays (one per regressor, including a column of ones if wanted)
function ols(cols, y) {
  const p = cols.length
  const n = y.length
  const XtX = Array.from({ length: p }, () => new Array(p).fill(0))
  const Xty = new Array(p).fill(0)
  for (let a = 0; a < p; a++) {
    for (let b = 0; b < p; b++) {
      let s = 0
      for (let i = 0; i < n; i++) s += cols[a][i] * cols[b][i]
      XtX[a][b] = s
    }
    let s = 0
    for (let i = 0; i < n; i++) s += cols[a][i] * y[i]
    Xty[a] = s
  }
  const inv = invert(XtX)
  const beta = inv.map((row) => row.reduce((acc, v, j) => acc + v * Xty[j], 0))
  const resid = new Array(n)
  for (let i = 0; i < n; i++) {
    let fit = 0
    for (let a = 0; a < p; a++) fit += cols[a][i] * beta[a]
    resid[i] = y[i] - fit
  }
  return { beta, resid, inv }
}

// HC0 sandwich variance matrix for the regressors in cols
function hc0Variance(cols, resid, inv) {
  const p = cols.length
  const n = resid.length
  const meat = Array.from({ length: p }, () => new Array(p).fill(0))
  for (let i = 0; i < n; i++) {
    const w = resid[i] * resid[i]
    for (let a = 0; a < p; a++) {
      for (let b = 0; b < p; b++) meat[a][b] += cols[a][i] * cols[b][i] * w
    }
  }
  // V = inv * meat * inv
  const tmp = Array.from({ length: p }, (_, i) =>
    Array.from({ length: p }, (_, j) => {
      let s = 0
      for (let k = 0; k < p; k++) s += inv[i][k] * meat[k][j]
      return s
    })
  )
  return Array.from({ length: p }, (_, i) =>
    Array.from({ length: p }, (_, j) => {
      let s = 0
      for (let k = 0; k < p; k++) s += tmp[i][k] * inv[k][j]
      return s
    })
  )
}

function mean(xs) {
  return xs.reduce((s, v) => s + v, 0) / xs.length
}

function sampleSd(xs) {
  const m = mean(xs)
  return Math.sqrt(xs.reduce((s, v) => s + (v - m) * (v - m), 0) / (xs.length - 1))
}

// ---- checks -------------------------------------------------------------------------
export function runChecks(check, close) {
  // 1. Exact population arithmetic from the worked example (Section: OVB).
  {
    const beta1 = 2
    const beta2 = 3
    const varX = 1
    const covXZ = 0.5
    const delta = covXZ / varX
    const shortSlope = beta1 + beta2 * delta
    const covXY = beta1 * varX + beta2 * covXZ
    check(
      'OVB worked example: delta = 0.5',
      delta === 0.5,
      `delta = ${delta}`
    )
    check(
      'OVB worked example: bias beta2*delta = 1.5',
      beta2 * delta === 1.5,
      `bias = ${beta2 * delta}`
    )
    check(
      'OVB worked example: short slope = 3.5 and equals Cov(x,y)/Var(x)',
      shortSlope === 3.5 && covXY / varX === 3.5,
      `short = ${shortSlope}, Cov(x,y)/Var(x) = ${covXY / varX}`
    )
    // Sign rule: negative covariance with positive beta2 gives negative bias (Section: sign)
    const negBias = beta2 * (-0.5 / varX)
    check(
      'OVB sign: positive beta2 and negative Cov(x,z) give negative bias (-1.5)',
      negBias === -1.5 && negBias < 0,
      `bias = ${negBias}`
    )
  }

  // 2. Heteroscedasticity: asymptotic ratio sqrt(3) and the chapter's rounded statements.
  {
    const ratio = Math.sqrt(3)
    check(
      'Heteroscedastic DGP: sqrt(3) is about 1.73 (chapter states this rounding)',
      Math.abs(ratio - 1.73) < 0.01,
      `sqrt(3) = ${ratio.toFixed(5)}`
    )
    check(
      'Heteroscedastic DGP: 1/sqrt(3) is about 0.58 (classical SE relative to truth)',
      Math.abs(1 / ratio - 0.58) < 0.01,
      `1/sqrt(3) = ${(1 / ratio).toFixed(5)}`
    )
  }

  // 3. Clustering design effect arithmetic (Section: clustered errors).
  {
    const m = 10
    const rho = 0.2
    const deff = 1 + (m - 1) * rho
    check(
      'Design effect m=10, rho=0.2 equals 2.8',
      Math.abs(deff - 2.8) < 1e-12,
      `DEFF = ${deff}`
    )
    check(
      'Standard error inflation sqrt(2.8) is about 1.67 (chapter rounding)',
      Math.abs(Math.sqrt(deff) - 1.67) < 0.005,
      `sqrt(DEFF) = ${Math.sqrt(deff).toFixed(5)}`
    )
  }

  // 4. Simulation: OVB in a long population (n = 200,000, seed 2026).
  // DGP: x ~ N(0,1); z = 0.5 x + u with u ~ N(0, 0.75) so Var(z)=1, Cov(x,z)=0.5;
  //      y = 1 + 2x + 3z + e, e ~ N(0,1).
  // Population: delta = 0.5, short slope = 3.5, long slope on x = 2.
  // Monte Carlo SE of the short slope is about sqrt(7.75/200000) = 0.0062 and of the long slope
  // about 0.0026; a tolerance of 0.05 is about 8 times the larger SE, so a pass is not luck.
  {
    const uni = mulberry32(2026)
    const nrm = makeNormal(uni)
    const n = 200000
    const x = new Array(n)
    const z = new Array(n)
    const y = new Array(n)
    const ones = new Array(n).fill(1)
    for (let i = 0; i < n; i++) {
      const xi = nrm()
      const ui = nrm() * Math.sqrt(0.75)
      const zi = 0.5 * xi + ui
      const ei = nrm()
      x[i] = xi
      z[i] = zi
      y[i] = 1 + 2 * xi + 3 * zi + ei
    }
    const short = ols([ones, x], y)
    const long = ols([ones, x, z], y)
    const aux = ols([ones, x], z)
    const shortSlope = short.beta[1]
    const longSlope = long.beta[1]
    const delta = aux.beta[1]
    check(
      'OVB simulation: auxiliary slope delta is about 0.5',
      Math.abs(delta - 0.5) < 0.02,
      `delta_hat = ${delta.toFixed(4)}`
    )
    check(
      'OVB simulation: short-regression slope is about 3.5',
      Math.abs(shortSlope - 3.5) < 0.05,
      `short_hat = ${shortSlope.toFixed(4)}`
    )
    check(
      'OVB simulation: long-regression slope is about 2',
      Math.abs(longSlope - 2) < 0.05,
      `long_hat = ${longSlope.toFixed(4)}`
    )
  }

  // 5. Simulation: classical vs HC0 standard errors under Var(e|x) = x^2 (n = 200, 4000 reps).
  // Asymptotic truth: true SD of slope = sqrt(3/n); classical SE = sqrt(1/n); ratio 1/sqrt(3).
  // Monte Carlo error of an SD estimate over 4000 reps is about 1.1 percent, so a tolerance
  // of 0.04 on the classical ratio (about 7 percent) and 0.08 on the HC0 ratio is conservative.
  {
    const uni = mulberry32(777)
    const nrm = makeNormal(uni)
    const n = 200
    const reps = 4000
    const slopes = []
    const seClassic = []
    const seHc0 = []
    for (let r = 0; r < reps; r++) {
      const x = new Array(n)
      const y = new Array(n)
      for (let i = 0; i < n; i++) {
        const xi = nrm()
        const ei = xi * nrm()
        x[i] = xi
        y[i] = 1 + 2 * xi + ei
      }
      const ones = new Array(n).fill(1)
      const fit = ols([ones, x], y)
      const rss = fit.resid.reduce((s, v) => s + v * v, 0)
      const sigma2 = rss / (n - 2)
      slopes.push(fit.beta[1])
      seClassic.push(Math.sqrt(sigma2 * fit.inv[1][1]))
      const V = hc0Variance([ones, x], fit.resid, fit.inv)
      seHc0.push(Math.sqrt(V[1][1]))
    }
    const empSd = sampleSd(slopes)
    const classicRatio = mean(seClassic) / empSd
    const hc0Ratio = mean(seHc0) / empSd
    check(
      'Heteroscedastic simulation: classical SE is about 0.58 of the empirical SD',
      Math.abs(classicRatio - 0.58) < 0.04,
      `classical/empirical = ${classicRatio.toFixed(4)}`
    )
    check(
      'Heteroscedastic simulation: HC0 SE is within 8 percent of the empirical SD',
      Math.abs(hc0Ratio - 1) < 0.08,
      `HC0/empirical = ${hc0Ratio.toFixed(4)}`
    )
    check(
      'Heteroscedastic simulation: slope is centred on 2 (unbiasedness under heteroscedasticity)',
      Math.abs(mean(slopes) - 2) < 0.02,
      `mean slope = ${mean(slopes).toFixed(4)}`
    )
  }

  // 6. Failure case: a mediator control removes the total effect (n = 200,000, seed 4242).
  // DGP: m = x + v; y = 2m + e. Total effect of x = 2; direct effect of x = 0.
  {
    const uni = mulberry32(4242)
    const nrm = makeNormal(uni)
    const n = 200000
    const x = new Array(n)
    const m = new Array(n)
    const y = new Array(n)
    const ones = new Array(n).fill(1)
    for (let i = 0; i < n; i++) {
      const xi = nrm()
      const mi = xi + nrm()
      const yi = 2 * mi + nrm()
      x[i] = xi
      m[i] = mi
      y[i] = yi
    }
    const total = ols([ones, x], y).beta[1]
    const adjusted = ols([ones, x, m], y).beta[1]
    check(
      'Mediator simulation: total effect of x is about 2',
      Math.abs(total - 2) < 0.05,
      `total_hat = ${total.toFixed(4)}`
    )
    check(
      'Mediator simulation: after controlling for the mediator, the x coefficient is about 0',
      Math.abs(adjusted) < 0.05,
      `adjusted_hat = ${adjusted.toFixed(4)}`
    )
  }

  close()
}

// Run directly with: node scripts/checks/ch17.mjs
import { pathToFileURL } from 'node:url'
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  let failures = 0
  const started = Date.now()
  runChecks(
    (name, ok, detail) => {
      if (!ok) failures++
      console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? `  (${detail})` : ''}`)
    },
    () => {
      console.log(`Finished in ${Date.now() - started} ms; failures: ${failures}`)
      process.exitCode = failures > 0 ? 1 : 0
    }
  )
}
