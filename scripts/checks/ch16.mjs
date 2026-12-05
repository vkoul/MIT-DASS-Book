// Numerical checks for Chapter 16 (The Linear Model and Multiple Regression).
// Plain Node ES module, no dependencies. Fully deterministic: a mulberry32 generator
// with fixed seeds, so every run gives the same numbers.
//
// Usage: runChecks(check, close) where check(name, ok, detail?) records a result.
// Run directly with: node scripts/checks/ch16.mjs

import { fileURLToPath } from 'node:url'

// ---------- deterministic random numbers ----------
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

function makeNormal(seed) {
  const u = mulberry32(seed)
  return function normal() {
    const u1 = Math.max(u(), 1e-12)
    const u2 = u()
    return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2)
  }
}

// ---------- small linear algebra ----------
// Solve A x = b by Gaussian elimination with partial pivoting. A is n x n (array of rows).
function solve(A, b) {
  const n = A.length
  const M = A.map((row, i) => [...row, b[i]])
  for (let col = 0; col < n; col++) {
    let piv = col
    for (let r = col + 1; r < n; r++) if (Math.abs(M[r][col]) > Math.abs(M[piv][col])) piv = r
    ;[M[col], M[piv]] = [M[piv], M[col]]
    for (let r = col + 1; r < n; r++) {
      const f = M[r][col] / M[col][col]
      for (let c = col; c <= n; c++) M[r][c] -= f * M[col][c]
    }
  }
  const x = new Array(n).fill(0)
  for (let r = n - 1; r >= 0; r--) {
    let s = M[r][n]
    for (let c = r + 1; c < n; c++) s -= M[r][c] * x[c]
    x[r] = s / M[r][r]
  }
  return x
}

function inverse(A) {
  const n = A.length
  const cols = []
  for (let j = 0; j < n; j++) {
    const e = new Array(n).fill(0)
    e[j] = 1
    cols.push(solve(A, e))
  }
  // cols[j] is column j of the inverse
  return A.map((_, i) => cols.map(c => c[i]))
}

// X is an array of rows; returns X'X and X'y
function normal(X, y) {
  const k = X[0].length
  const XtX = Array.from({ length: k }, () => new Array(k).fill(0))
  const Xty = new Array(k).fill(0)
  for (let i = 0; i < X.length; i++) {
    for (let a = 0; a < k; a++) {
      Xty[a] += X[i][a] * y[i]
      for (let b = 0; b < k; b++) XtX[a][b] += X[i][a] * X[i][b]
    }
  }
  return { XtX, Xty }
}

function ols(X, y) {
  const { XtX, Xty } = normal(X, y)
  const b = solve(XtX, Xty)
  const e = y.map((yi, i) => yi - X[i].reduce((s, xij, j) => s + xij * b[j], 0))
  const ssr = e.reduce((s, v) => s + v * v, 0)
  return { b, e, ssr, XtXinv: inverse(XtX) }
}

// ---------- Student t quantiles by numerical integration (no tables) ----------
// lgamma by the Lanczos approximation (g = 7, n = 9); arguments here are >= 0.5.
const LANCZOS = [
  0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313,
  -176.61503916999385, 12.507343278686905, -0.13857109526572012,
  9.9843695780195716e-6, 1.5056327351493116e-7,
]
function lgamma(z) {
  if (z < 0.5) return Math.log(Math.PI / Math.abs(Math.sin(Math.PI * z))) - lgamma(1 - z)
  const zz = z - 1
  let x = LANCZOS[0]
  for (let i = 1; i < 9; i++) x += LANCZOS[i] / (zz + i)
  const t = zz + 7.5
  return 0.5 * Math.log(2 * Math.PI) + (zz + 0.5) * Math.log(t) - t + Math.log(x)
}

function tPdf(t, v) {
  const logC = lgamma((v + 1) / 2) - lgamma(v / 2) - 0.5 * Math.log(v * Math.PI)
  return Math.exp(logC - ((v + 1) / 2) * Math.log(1 + (t * t) / v))
}

// P(T <= t) = 0.5 + integral from 0 to t of the density (Simpson's rule, t >= 0)
function tCdf(t, v) {
  const N = 4000
  const h = t / N
  let s = tPdf(0, v) + tPdf(t, v)
  for (let i = 1; i < N; i++) s += tPdf(i * h, v) * (i % 2 === 1 ? 4 : 2)
  return 0.5 + (s * h) / 3
}

function tQuantile975(v) {
  let lo = 0
  let hi = 10
  for (let it = 0; it < 80; it++) {
    const mid = (lo + hi) / 2
    if (tCdf(mid, v) < 0.975) lo = mid
    else hi = mid
  }
  return (lo + hi) / 2
}

function near(a, b, tol) {
  return Math.abs(a - b) <= tol
}

// ---------- the checks ----------
export function runChecks(check, close) {
  // A. Simple regression: x = 1..5, y = 2, 4, 5, 4, 5 (chapter Worked Example 1)
  {
    const x = [1, 2, 3, 4, 5]
    const y = [2, 4, 5, 4, 5]
    const X = x.map(v => [1, v])
    const fit = ols(X, y)
    const [b0, b1] = fit.b
    check('simple: slope = 0.6', near(b1, 0.6, 1e-9), `b1=${b1}`)
    check('simple: intercept = 2.2', near(b0, 2.2, 1e-9), `b0=${b0}`)
    const e = fit.e
    check('simple: residuals match -0.8, 0.6, 1.0, -0.6, -0.2',
      [-0.8, 0.6, 1.0, -0.6, -0.2].every((v, i) => near(e[i], v, 1e-9)))
    check('simple: residuals sum to zero', near(e.reduce((s, v) => s + v, 0), 0, 1e-9))
    check('simple: SSR = 2.4', near(fit.ssr, 2.4, 1e-9), `ssr=${fit.ssr}`)
    const ybar = y.reduce((s, v) => s + v, 0) / y.length
    const sst = y.reduce((s, v) => s + (v - ybar) ** 2, 0)
    check('simple: SST = 6', near(sst, 6, 1e-9))
    check('simple: R2 = 0.6', near(1 - fit.ssr / sst, 0.6, 1e-9))
    const sigma2 = fit.ssr / (x.length - 2)
    check('simple: sigma2-hat = 0.8', near(sigma2, 0.8, 1e-9))
    const se1 = Math.sqrt(sigma2 * fit.XtXinv[1][1])
    check('simple: se(b1) = sqrt(0.08) = 0.28284', near(se1, Math.sqrt(0.08), 1e-9), `se=${se1}`)
    const t1 = b1 / se1
    check('simple: t statistic about 2.121', near(t1, 2.121, 5e-4), `t=${t1}`)
    const tq3 = tQuantile975(3)
    check('simple: t critical value for df=3 is about 3.182 (integration)', near(tq3, 3.182, 1e-3), `tq=${tq3}`)
    const lo = b1 - 3.182 * se1
    const hi = b1 + 3.182 * se1
    check('simple: 95% CI is about (-0.300, 1.500)', near(lo, -0.300, 1e-3) && near(hi, 1.500, 1e-3),
      `lo=${lo.toFixed(5)} hi=${hi.toFixed(5)}`)
  }

  // B. Multiple regression: x1 = 1..4, x2 = 1,0,1,0, y = 2,3,5,7 (chapter Worked Example 2)
  const x1 = [1, 2, 3, 4]
  const x2 = [1, 0, 1, 0]
  const y2 = [2, 3, 5, 7]
  const X2 = x1.map((v, i) => [1, v, x2[i]])
  const f2 = ols(X2, y2)
  {
    const [b0, b1, b2] = f2.b
    check('multi: b0 = -0.25', near(b0, -0.25, 1e-9), `b0=${b0}`)
    check('multi: b1 = 1.75', near(b1, 1.75, 1e-9), `b1=${b1}`)
    check('multi: b2 = 0.25', near(b2, 0.25, 1e-9), `b2=${b2}`)
    const e = f2.e
    check('multi: residuals are (0.25, -0.25, -0.25, 0.25)',
      [0.25, -0.25, -0.25, 0.25].every((v, i) => near(e[i], v, 1e-9)))
    const orth1 = e.reduce((s, v, i) => s + v * X2[i][0], 0)
    const orth2 = e.reduce((s, v, i) => s + v * X2[i][1], 0)
    const orth3 = e.reduce((s, v, i) => s + v * X2[i][2], 0)
    check('multi: X\'e = 0 for each column', [orth1, orth2, orth3].every(v => near(v, 0, 1e-9)),
      `${orth1},${orth2},${orth3}`)
    check('multi: SSR = 0.25', near(f2.ssr, 0.25, 1e-9), `ssr=${f2.ssr}`)
    const ybar = y2.reduce((s, v) => s + v, 0) / 4
    const sst = y2.reduce((s, v) => s + (v - ybar) ** 2, 0)
    check('multi: SST = 14.75 = 59/4', near(sst, 14.75, 1e-9), `sst=${sst}`)
    const r2 = 1 - f2.ssr / sst
    check('multi: R2 = 58/59', near(r2, 58 / 59, 1e-12), `r2=${r2}`)
    const sigma2 = f2.ssr / (4 - 2 - 1)
    check('multi: sigma2-hat = 0.25 (n-k-1 = 1)', near(sigma2, 0.25, 1e-9))
    const v1 = sigma2 * f2.XtXinv[1][1]
    const v2 = sigma2 * f2.XtXinv[2][2]
    check('multi: Var(b1) = 0.0625', near(v1, 0.0625, 1e-9), `v1=${v1}`)
    check('multi: Var(b2) = 0.3125', near(v2, 0.3125, 1e-9), `v2=${v2}`)
    check('multi: se(b2) about 0.559', near(Math.sqrt(v2), 0.559017, 1e-5))
    check('multi: t for b1 = 7', near(b1 / Math.sqrt(v1), 7, 1e-9))
    check('multi: t for b2 = 1/sqrt(5) about 0.447', near(b2 / Math.sqrt(v2), 1 / Math.sqrt(5), 1e-9))

    // C. Frisch-Waugh-Lovell
    const Xc = x1.map((_, i) => [1, x2[i]])
    const rx1 = ols(Xc, x1).e // residuals of x1 on (1, x2)
    const ry = ols(Xc, y2).e  // residuals of y on (1, x2)
    check('FWL: residuals of x1 on (1, x2) are (-1, -1, 1, 1)',
      [-1, -1, 1, 1].every((v, i) => near(rx1[i], v, 1e-9)), `${rx1}`)
    const rr = rx1.reduce((s, v) => s + v * v, 0)
    check('FWL: x1-tilde squared norm = 4 = S11 - S12^2/S22', near(rr, 4, 1e-9) && near(5 - 1 / 1, 4, 1e-12))
    const slope = rx1.reduce((s, v, i) => s + v * ry[i], 0) / rr
    check('FWL: slope from residual-on-residual = 1.75', near(slope, b1, 1e-9), `slope=${slope}`)
    check('FWL: x1-tilde dot y = 7', near(rx1.reduce((s, v, i) => s + v * y2[i], 0), 7, 1e-9))

    // D. Variance inflation factor
    const rx1sq = ols(Xc, x1).ssr
    const sxx1 = x1.reduce((s, v, i, arr) => s + (v - arr.reduce((a, b) => a + b, 0) / 4) ** 2, 0)
    const r2aux = 1 - rx1sq / sxx1
    check('VIF: R2 of x1 on x2 = 0.2', near(r2aux, 0.2, 1e-9), `r2=${r2aux}`)
    const vif = 1 / (1 - r2aux)
    check('VIF: VIF_1 = 1.25', near(vif, 1.25, 1e-9), `vif=${vif}`)
    check('VIF: sigma2 * VIF / Sxx = 0.0625', near(sigma2 * vif / sxx1, 0.0625, 1e-9))
  }

  // E. R-squared cannot fall when a regressor is added (nested models, intercept included)
  {
    const z = [0.3, -1.2, 0.8, 0.1]
    const r2Of = (X) => {
      const f = ols(X, y2)
      const ybar = y2.reduce((s, v) => s + v, 0) / y2.length
      return 1 - f.ssr / y2.reduce((s, v) => s + (v - ybar) ** 2, 0)
    }
    const base = r2Of(x1.map((v, i) => [1, v]))
    const bigger = r2Of(x1.map((v, i) => [1, v, z[i]]))
    check('R2: adding a junk regressor does not lower R2', bigger >= base - 1e-12, `${base} -> ${bigger}`)
    const withX2 = r2Of(X2)
    check('R2: adding x2 does not lower R2', withX2 >= base - 1e-12)
  }

  // F. Population check of the lab's simple-slope prediction: 2 + (-1)(0.6) = 1.4 (large sample)
  {
    const N = 200000
    const nrm = makeNormal(2026)
    let sx = 0
    let sy = 0
    let sxy = 0
    let sxx = 0
    for (let i = 0; i < N; i++) {
      const a = nrm()
      const b = 0.6 * a + nrm()
      const yv = 1 + 2 * a - 1 * b + nrm()
      sx += a
      sy += yv
      sxy += a * yv
      sxx += a * a
    }
    const mx = sx / N
    const my = sy / N
    const slope = (sxy / N - mx * my) / (sxx / N - mx * mx)
    check('simple slope on x1 is near 1.4 (large-sample simulation, tol 0.02)', near(slope, 1.4, 0.02),
      `slope=${slope.toFixed(4)}`)
  }

  // G. Monte Carlo coverage of the classical 95% t-interval for beta1 (n = 50, correct model)
  {
    const reps = 2000
    const n = 50
    const nrm = makeNormal(20260)
    const tq = tQuantile975(n - 3)
    check('MC: t critical value df = 47 is about 2.0117 (integration)', near(tq, 2.0117, 1e-3), `tq=${tq}`)
    let covered = 0
    let sumB1 = 0
    for (let r = 0; r < reps; r++) {
      const X = []
      const y = []
      for (let i = 0; i < n; i++) {
        const a = nrm()
        const b = 0.6 * a + nrm()
        const yv = 1 + 2 * a - 1 * b + nrm()
        X.push([1, a, b])
        y.push(yv)
      }
      const fit = ols(X, y)
      const sigma2 = fit.ssr / (n - 3)
      const se1 = Math.sqrt(sigma2 * fit.XtXinv[1][1])
      const b1 = fit.b[1]
      sumB1 += b1
      if (b1 - tq * se1 <= 2 && 2 <= b1 + tq * se1) covered++
    }
    const cov = covered / reps
    // Monte Carlo standard error of a proportion near 0.95 with 2000 reps is about 0.0049;
    // the tolerance 0.93 to 0.97 is about four such standard errors around 0.95.
    check('MC: coverage of nominal 95% t-interval is within [0.93, 0.97]', cov >= 0.93 && cov <= 0.97,
      `coverage=${cov}`)
    const meanB1 = sumB1 / reps
    // Sampling SD of b1 is about 0.165, so the mean over 2000 replications has SE about 0.0037;
    // 0.02 is about five such standard errors.
    check('MC: mean of b1 estimates is near 2 (tol 0.02)', near(meanB1, 2, 0.02), `mean=${meanB1.toFixed(4)}`)
  }

  if (typeof close === 'function') close()
}

// Stand-alone run: print a summary when executed directly.
const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]
if (isMain) {
  let passed = 0
  let failed = 0
  runChecks((name, ok, detail) => {
    if (ok) passed++
    else failed++
    console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== undefined ? `  (${detail})` : ''}`)
  }, () => {
    console.log(`\n${passed} passed, ${failed} failed`)
    if (failed > 0) process.exitCode = 1
  })
}
