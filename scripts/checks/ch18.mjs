// Numeric checks for Module 18 (regression discontinuity).
// Plain Node ES module, no dependencies. Deterministic: mulberry32 with fixed seeds.
// Usage: node scripts/checks/ch18.mjs   (runs standalone), or import runChecks(check, close).

import { pathToFileURL } from 'node:url'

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

function makeNormal(rng) {
  return function () {
    let u = 0
    while (u === 0) u = rng()
    const v = rng()
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v)
  }
}

// Weighted least squares intercept of y on (1, x), closed form:
// a = (S2*T0 - S1*T1) / (S0*S2 - S1^2), with S_k = sum w x^k and T_k = sum w x^k y.
function wlsIntercept(x, y, w) {
  let S0 = 0, S1 = 0, S2 = 0, T0 = 0, T1 = 0
  for (let i = 0; i < x.length; i++) {
    const wi = w[i]
    S0 += wi
    S1 += wi * x[i]
    S2 += wi * x[i] * x[i]
    T0 += wi * y[i]
    T1 += wi * x[i] * y[i]
  }
  return (S2 * T0 - S1 * T1) / (S0 * S2 - S1 * S1)
}

// Weighted least squares slope of y on (1, x).
function wlsSlope(x, y, w) {
  let S0 = 0, S1 = 0, S2 = 0, T0 = 0, T1 = 0
  for (let i = 0; i < x.length; i++) {
    const wi = w[i]
    S0 += wi
    S1 += wi * x[i]
    S2 += wi * x[i] * x[i]
    T0 += wi * y[i]
    T1 += wi * x[i] * y[i]
  }
  return (S0 * T1 - S1 * T0) / (S0 * S2 - S1 * S1)
}

// Local linear RD estimate: intercept on the right minus intercept on the left,
// using only observations with |x| <= h (kernel 'triangular' or 'uniform').
function rdEstimate(X, Y, h, kernel) {
  const L = { x: [], y: [], w: [] }
  const R = { x: [], y: [], w: [] }
  for (let i = 0; i < X.length; i++) {
    const u = X[i]
    if (Math.abs(u) > h) continue
    const w = kernel === 'uniform' ? 1 : 1 - Math.abs(u) / h
    const side = u >= 0 ? R : L
    side.x.push(u)
    side.y.push(Y[i])
    side.w.push(w)
  }
  return wlsIntercept(R.x, R.y, R.w) - wlsIntercept(L.x, L.y, L.w)
}

// Synthetic sharp-RD data: X ~ Uniform(-1, 1), D = 1{X >= 0}, Y = m(X) + tau*D + 0.5*eps.
function simulate({ seed, reps, n, h, kernel, mFun, tau }) {
  const rng = mulberry32(seed)
  const normal = makeNormal(rng)
  const estimates = []
  const counts = []
  for (let r = 0; r < reps; r++) {
    const X = new Array(n)
    const Y = new Array(n)
    let cnt = 0
    for (let i = 0; i < n; i++) {
      const x = -1 + 2 * rng()
      const d = x >= 0 ? 1 : 0
      X[i] = x
      Y[i] = mFun(x) + tau * d + 0.5 * normal()
      if (x >= 0 && x <= h) cnt++
    }
    counts.push(cnt)
    estimates.push(rdEstimate(X, Y, h, kernel))
  }
  return { estimates, counts }
}

// Population (infinite-sample) WLS intercept at 0 of f on [lo, hi] with density weight
// wfun(x), approximated by a midpoint grid. Used for exact bias calculations.
function popIntercept(f, lo, hi, wfun, steps = 200000) {
  const xs = new Array(steps)
  const ys = new Array(steps)
  const ws = new Array(steps)
  for (let k = 0; k < steps; k++) {
    const x = lo + ((k + 0.5) * (hi - lo)) / steps
    xs[k] = x
    ys[k] = f(x)
    ws[k] = wfun(x)
  }
  return wlsIntercept(xs, ys, ws)
}

function mean(a) {
  let s = 0
  for (const v of a) s += v
  return s / a.length
}

export function runChecks(check, close) {
  // 1. Worked example (six hand-computed points, uniform weights, window h = 2).
  const wx = [-2, -1, -0.5]
  const wy = [6, 9, 10]
  const w3 = [1, 1, 1]
  const aLeft = wlsIntercept(wx, wy, w3)
  const bLeft = wlsSlope(wx, wy, w3)
  check('worked example: left intercept = 23/2', Math.abs(aLeft - 11.5) < 1e-12, `got ${aLeft}`)
  check('worked example: left slope = 19/7', Math.abs(bLeft - 19 / 7) < 1e-12, `got ${bLeft}`)

  const rx = [0, 0.5, 1]
  const ry = [15, 16, 18]
  const aRight = wlsIntercept(rx, ry, w3)
  const bRight = wlsSlope(rx, ry, w3)
  check('worked example: right intercept = 89/6', Math.abs(aRight - 89 / 6) < 1e-12, `got ${aRight}`)
  check('worked example: right slope = 3', Math.abs(bRight - 3) < 1e-12, `got ${bRight}`)

  const X6 = [-2, -1, -0.5, 0, 0.5, 1]
  const Y6 = [6, 9, 10, 15, 16, 18]
  const tauHand = rdEstimate(X6, Y6, 2, 'uniform')
  check('worked example: jump = 10/3', Math.abs(tauHand - 10 / 3) < 1e-12, `got ${tauHand}`)

  // Residuals of each side's line sum to zero (least-squares property).
  const resL = wx.map((x, i) => wy[i] - (aLeft + bLeft * x))
  const resR = rx.map((x, i) => ry[i] - (aRight + bRight * x))
  const sumL = resL.reduce((s, v) => s + v, 0)
  const sumR = resR.reduce((s, v) => s + v, 0)
  check('worked example: residuals sum to zero on each side', Math.abs(sumL) < 1e-12 && Math.abs(sumR) < 1e-12, `sums ${sumL}, ${sumR}`)

  // 2. Truth of the synthetic DGP used in the chapter and lab: m(x) = 1 + 0.5x + 0.8x^2, tau = 1.5.
  const mChap = (x) => 1 + 0.5 * x + 0.8 * x * x
  const m0 = mChap(0)
  const m1 = mChap(0) + 1.5
  check('DGP truth: E[Y|X=0-] = 1 and E[Y|X=0+] = 2.5', m0 === 1 && m1 === 2.5, `m0=${m0}, m1=${m1}`)

  // 3. Exact population bias for the cubic failure case (uniform kernel, X uniform on [-1,1]).
  // Curve m(x) = 1 + 0.5x + 2x^3. Over [0,h] the intercept of the fitted line to 2x^3 is -0.4h^3,
  // and over [-h,0] it is +0.4h^3 (oddness). So the jump bias is -0.8h^3.
  const cubic = (x) => 2 * x * x * x
  const uni = () => 1
  for (const h of [0.5, 0.25]) {
    const r = popIntercept(cubic, 0, h, uni)
    const l = popIntercept(cubic, -h, 0, uni)
    const jumpBias = r - l
    const expected = -0.8 * h * h * h
    check(
      `population jump bias for 2x^3 at h=${h} equals -0.8 h^3`,
      Math.abs(jumpBias - expected) < 1e-6,
      `got ${jumpBias.toFixed(8)}, expected ${expected}`,
    )
  }
  const b05 = popIntercept(cubic, 0, 0.5, uni) - popIntercept(cubic, -0.5, 0, uni)
  const b025 = popIntercept(cubic, 0, 0.25, uni) - popIntercept(cubic, -0.25, 0, uni)
  check('jump bias is -0.1 at h = 0.5 and -0.0125 at h = 0.25', Math.abs(b05 + 0.1) < 1e-6 && Math.abs(b025 + 0.0125) < 1e-6, `got ${b05.toFixed(6)}, ${b025.toFixed(6)}`)
  check('halving h divides the bias by 8 (scale property, triangular kernel too)', (() => {
    const tri = (h) => (x) => 1 - Math.abs(x) / h
    const t05 = popIntercept(cubic, 0, 0.5, tri(0.5)) - popIntercept(cubic, -0.5, 0, tri(0.5))
    const t025 = popIntercept(cubic, 0, 0.25, tri(0.25)) - popIntercept(cubic, -0.25, 0, tri(0.25))
    return Math.abs(t05 / t025 - 8) < 1e-4
  })(), 'ratio of biases for triangular kernel')

  // 4. Simulation checks (fixed seeds, Monte Carlo error justified below).
  // Window h = 0.5 with X ~ U(-1,1): P(0 <= X <= 0.5) = 0.25, so about 500 of n = 2000 per side.
  // Sd of the count is sqrt(2000*0.25*0.75) = 19.4; mean over 200 reps has SE about 1.4. Tolerance 5 (>3 SE).
  const sim1 = simulate({ seed: 1818, reps: 200, n: 2000, h: 0.5, kernel: 'triangular', mFun: mChap, tau: 1.5 })
  const meanCount = mean(sim1.counts)
  check('about 500 observations per side in the h = 0.5 window (n = 2000)', Math.abs(meanCount - 500) < 5, `mean count ${meanCount.toFixed(2)}`)

  // The quadratic term is symmetric in x, so its contribution to the jump cancels in population
  // (triangular weights are symmetric too). Sampling SE of the mean over 200 reps is about 0.005
  // (per-estimate sd about 0.065); tolerance 0.02 is about 4 SE.
  const meanEst1 = mean(sim1.estimates)
  check('simulated mean of triangular RD estimates is near 1.5 (n = 2000, h = 0.5)', Math.abs(meanEst1 - 1.5) < 0.02, `mean ${meanEst1.toFixed(4)}`)

  // Cubic failure case by simulation: n = 10000, uniform kernel, h = 0.5. Population bias -0.1.
  // Per-estimate sd about 0.03, so the mean over 200 reps has SE about 0.002; tolerance 0.02.
  const cubicChap = (x) => 1 + 0.5 * x + 2 * x * x * x
  const sim2 = simulate({ seed: 1819, reps: 200, n: 10000, h: 0.5, kernel: 'uniform', mFun: cubicChap, tau: 1.5 })
  const biasSim = mean(sim2.estimates) - 1.5
  check('simulated bias for the cubic case at h = 0.5 is about -0.10', Math.abs(biasSim + 0.1) < 0.02, `bias ${biasSim.toFixed(4)}`)

  if (typeof close === 'function') close()
}

// Standalone run: print every result and exit non-zero on failure.
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  let failed = 0
  let total = 0
  runChecks(
    (name, ok, detail) => {
      total++
      if (!ok) failed++
      console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? `  (${detail})` : ''}`)
    },
    () => {
      console.log(`\n${total - failed}/${total} checks passed`)
      if (failed > 0) process.exitCode = 1
    },
  )
}
