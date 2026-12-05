// Numerical checks for Chapter 15 (Nonparametric Regression).
// Plain Node ES module, no dependencies. Every numeric claim in src/chapters/Ch15.tsx
// is either an exact-arithmetic check or a Monte Carlo check with a fixed seed and a
// tolerance justified by the Monte Carlo standard error.
//
// Usage: export runChecks(check, close). check(name, ok, detail?) records a result.
// close(a, b, tol) returns true when |a - b| <= tol. If close is not supplied, a local
// version is used. Run standalone with: node scripts/checks/ch15.mjs

// ---------- deterministic generator (mulberry32) and normal draws ----------
function mulberry32(seed) {
  let a = seed >>> 0
  return function next() {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function normalDraw(uniform) {
  let u1 = uniform()
  while (u1 <= 1e-12) u1 = uniform()
  const u2 = uniform()
  return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2)
}

// ---------- estimators ----------
const epan = (u) => (Math.abs(u) <= 1 ? 0.75 * (1 - u * u) : 0)

// Nadaraya-Watson at x0.
function nadarayaWatson(x0, xs, ys, h) {
  let sw = 0
  let swy = 0
  for (let i = 0; i < xs.length; i++) {
    const w = epan((xs[i] - x0) / h)
    sw += w
    swy += w * ys[i]
  }
  return sw === 0 ? NaN : swy / sw
}

// Local linear intercept at x0 (weighted least squares centred at x0).
function localLinear(x0, xs, ys, h) {
  let s0 = 0, s1 = 0, s2 = 0, t0 = 0, t1 = 0
  for (let i = 0; i < xs.length; i++) {
    const w = epan((xs[i] - x0) / h)
    const d = xs[i] - x0
    s0 += w
    s1 += w * d
    s2 += w * d * d
    t0 += w * ys[i]
    t1 += w * d * ys[i]
  }
  const det = s0 * s2 - s1 * s1
  if (Math.abs(det) < 1e-300) return NaN
  return (s2 * t0 - s1 * t1) / det
}

// Numerical integration on [a, b] with Simpson's rule.
function simpson(f, a, b, n = 20000) {
  const hstep = (b - a) / n
  let s = f(a) + f(b)
  for (let i = 1; i < n; i++) s += (i % 2 === 1 ? 4 : 2) * f(a + i * hstep)
  return (s * hstep) / 3
}

export function runChecks(check, close) {
  const near = typeof close === 'function' ? close : (a, b, tol = 1e-9) => Math.abs(a - b) <= tol

  // ---- A. Epanechnikov kernel constants ----
  check('kernel integrates to one', near(simpson(epan, -1, 1), 1, 1e-9))
  check('kappa_2 = integral of u^2 K(u) equals 0.2',
    near(simpson((u) => u * u * epan(u), -1, 1), 0.2, 1e-9))
  check('R(K) = integral of K(u)^2 equals 0.6',
    near(simpson((u) => epan(u) ** 2, -1, 1), 0.6, 1e-9))

  // ---- B. Binning worked example (exact) ----
  const xs6 = [0.1, 0.2, 0.4, 0.6, 0.8, 0.9]
  const ys6 = [1, 2, 2, 4, 5, 6]
  const mean = (arr) => arr.reduce((s, v) => s + v, 0) / arr.length
  check('bin [0,0.5) estimate equals 5/3', near(mean([1, 2, 2]), 5 / 3, 1e-12))
  check('bin [0.5,1] estimate equals 5', near(mean([4, 5, 6]), 5, 1e-12))
  check('cutoff 0.7: bin [0,0.7) mean equals 2.25', near(mean([1, 2, 2, 4]), 2.25, 1e-12))
  check('cutoff 0.7: bin [0.7,1] mean equals 5.5', near(mean([5, 6]), 5.5, 1e-12))

  // ---- C. Kernel worked example at x0 = 0.4, h = 0.25 (exact) ----
  const h1 = 0.25
  const w = (x) => epan((x - 0.4) / h1)
  check('weight at x = 0.2 equals 0.27', near(w(0.2), 0.27, 1e-12))
  check('weight at x = 0.4 equals 0.75', near(w(0.4), 0.75, 1e-12))
  check('weight at x = 0.6 equals 0.27', near(w(0.6), 0.27, 1e-12))
  check('weight at x = 0.1 is zero (outside window)', w(0.1) === 0)
  check('weight at x = 0.8 is zero (outside window)', w(0.8) === 0)
  check('weights sum to 1.29', near(w(0.2) + w(0.4) + w(0.6), 1.29, 1e-12))
  const nw04 = nadarayaWatson(0.4, xs6, ys6, h1)
  check('Nadaraya-Watson at 0.4 equals 104/43', near(nw04, 104 / 43, 1e-12),
    `value ${nw04.toFixed(6)}`)
  check('Nadaraya-Watson at 0.4 is approximately 2.419', near(nw04, 2.419, 5e-4))
  check('K(0.8) equals 0.27 (distance example in text)', near(epan(0.8), 0.27, 1e-12))

  // ---- D. Boundary worked example at x0 = 0.1, h = 0.25 (exact) ----
  const wb = (x) => epan((x - 0.1) / h1)
  check('weight at x = 0.1 equals 0.75', near(wb(0.1), 0.75, 1e-12))
  check('weight at x = 0.2 equals 0.63', near(wb(0.2), 0.63, 1e-12))
  check('weight at x = 0.4 is zero (outside window)', wb(0.4) === 0)
  const nw01 = nadarayaWatson(0.1, [0.1, 0.2], [1, 2], h1)
  check('kernel average at 0.1 equals 67/46', near(nw01, 67 / 46, 1e-12), `value ${nw01.toFixed(6)}`)
  const ll01 = localLinear(0.1, [0.1, 0.2], [1, 2], h1)
  check('local linear at 0.1 equals 1 (two points, exact line)', near(ll01, 1, 1e-9), `value ${ll01}`)
  check('local linear slope is 10 (two points)', near((2 - 1) / (0.2 - 0.1), 10, 1e-12))

  // ---- E. Interior bias and variance worked example (m = x^2, n = 200, sigma = 0.5, x0 = 0.5) ----
  // Leading order: bias = 0.2 h^2 ; variance = 0.25 * 0.6 / (200 h) = 0.00075 / h.
  const biasTheory = (hh) => 0.2 * hh * hh
  const varTheory = (hh) => (0.25 * 0.6) / (200 * hh)
  check('bias at h = 0.1 equals 0.002', near(biasTheory(0.1), 0.002, 1e-12))
  check('bias at h = 0.4 equals 0.032', near(biasTheory(0.4), 0.032, 1e-12))
  check('variance at h = 0.1 equals 0.0075', near(varTheory(0.1), 0.0075, 1e-12))
  check('variance at h = 0.4 equals 0.001875', near(varTheory(0.4), 0.001875, 1e-12))
  const mse01 = biasTheory(0.1) ** 2 + varTheory(0.1)
  const mse04 = biasTheory(0.4) ** 2 + varTheory(0.4)
  check('MSE at h = 0.1 is about 0.0075 (0.007504)', near(mse01, 0.007504, 1e-9))
  check('MSE at h = 0.4 is about 0.0029 (0.002899)', near(mse04, 0.002899, 1e-9))
  check('wider window has smaller MSE in this setting', mse04 < mse01)

  // ---- F. Monte Carlo: interior bias and variance (fixed seed) ----
  // Population: X ~ Uniform(0,1), m(x) = x^2, sigma = 0.5, n = 200, x0 = 0.5.
  // Under uniform design and window inside [0,1], the population NW bias is exactly 0.2 h^2.
  // Monte Carlo standard error of the mean bias: sd/sqrt(reps); sd ~ 0.043 at h = 0.4 and
  // ~0.061 at h = 0.2, so SE ~ 0.0007 and 0.0010 for reps = 4000.
  {
    const uniform = mulberry32(20260415)
    const reps = 4000
    const n = 200
    const hs = [0.2, 0.4]
    const sums = [0, 0]
    const sumsq = [0, 0]
    const sums2 = [0, 0]
    for (let r = 0; r < reps; r++) {
      const xs = new Array(n)
      const ys = new Array(n)
      for (let i = 0; i < n; i++) {
        xs[i] = uniform()
        ys[i] = xs[i] * xs[i] + 0.5 * normalDraw(uniform)
      }
      for (let k = 0; k < hs.length; k++) {
        const est = nadarayaWatson(0.5, xs, ys, hs[k])
        const dev = est - 0.25
        sums[k] += dev
        sumsq[k] += dev * dev
        sums2[k] += est
      }
    }
    const bias02 = sums[0] / reps
    const bias04 = sums[1] / reps
    const sd02 = Math.sqrt(sumsq[0] / reps - bias02 * bias02)
    const sd04 = Math.sqrt(sumsq[1] / reps - bias04 * bias04)
    check('MC bias at h = 0.4 is within 0.006 of 0.032', Math.abs(bias04 - 0.032) <= 0.006,
      `estimate ${bias04.toFixed(4)}`)
    check('MC bias at h = 0.2 is within 0.004 of 0.008', Math.abs(bias02 - 0.008) <= 0.004,
      `estimate ${bias02.toFixed(4)}`)
    check('MC bias grows with h (|bias| larger at wider window)', Math.abs(bias04) > Math.abs(bias02))
    const ratio = bias04 / bias02
    check('MC bias ratio (h = 0.4 vs h = 0.2) is between 2.5 and 6 (theory 4)', ratio >= 2.5 && ratio <= 6,
      `ratio ${ratio.toFixed(2)}`)
    check('MC sd at h = 0.2 is within 30% of sqrt(0.00075/0.2)', Math.abs(sd02 / Math.sqrt(varTheory(0.2)) - 1) <= 0.3,
      `sd ${sd02.toFixed(4)} theory ${Math.sqrt(varTheory(0.2)).toFixed(4)}`)
    check('MC sd at h = 0.4 is within 30% of sqrt(0.001875)', Math.abs(sd04 / Math.sqrt(varTheory(0.4)) - 1) <= 0.3,
      `sd ${sd04.toFixed(4)} theory ${Math.sqrt(varTheory(0.4)).toFixed(4)}`)
  }

  // ---- G. Monte Carlo: boundary bias of NW versus local linear at x0 = 0 ----
  // m(x) = 1 + 2x, X ~ Uniform(0,1), n = 1000, h = 0.2, x0 = 0.
  // Population NW limit: 1 + 2h * (int_0^1 t K(t) dt / int_0^1 K(t) dt) = 1 + 2h * 0.375 = 1 + 0.75 h = 1.15.
  // Local linear is unbiased for a linear regression function.
  {
    const uniform = mulberry32(7777)
    const reps = 1000
    const n = 1000
    const h = 0.2
    let sumNW = 0
    let sumLL = 0
    for (let r = 0; r < reps; r++) {
      const xs = new Array(n)
      const ys = new Array(n)
      for (let i = 0; i < n; i++) {
        xs[i] = uniform()
        ys[i] = 1 + 2 * xs[i] + 0.5 * normalDraw(uniform)
      }
      sumNW += nadarayaWatson(0, xs, ys, h)
      sumLL += localLinear(0, xs, ys, h)
    }
    const meanNW = sumNW / reps
    const meanLL = sumLL / reps
    check('boundary: exact NW limit 1 + 0.75h equals 1.15 at h = 0.2',
      near(1 + 0.75 * 0.2, 1.15, 1e-12))
    check('boundary: MC mean of NW at x0 = 0 is within 0.02 of 1.15',
      Math.abs(meanNW - 1.15) <= 0.02, `mean ${meanNW.toFixed(4)}`)
    check('boundary: MC mean of local linear at x0 = 0 is within 0.01 of the truth 1',
      Math.abs(meanLL - 1) <= 0.01, `mean ${meanLL.toFixed(4)}`)
    check('boundary: local linear is closer to truth than NW', Math.abs(meanLL - 1) < Math.abs(meanNW - 1))
  }

  // ---- H. Extrapolation: no observations in window returns NaN (exact) ----
  check('NW with no observation in window returns NaN',
    Number.isNaN(nadarayaWatson(1.2, [0.1, 0.5, 0.9], [1, 2, 3], 0.1)))
}

// Standalone run.
const isMain = process.argv[1] && process.argv[1].endsWith('ch15.mjs')
if (isMain) {
  let failures = 0
  let total = 0
  const check = (name, ok, detail = '') => {
    total++
    if (!ok) failures++
    console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  ' + detail : ''}`)
  }
  runChecks(check)
  console.log(`\n${total - failures}/${total} passed`)
  if (failures > 0) process.exitCode = 1
}
