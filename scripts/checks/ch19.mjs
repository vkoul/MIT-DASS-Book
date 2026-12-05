// Numeric checks for Chapter 19: Endogeneity and Instrumental Variables.
// Plain Node ES module, no dependencies. Reproducible: every simulation uses a
// fixed seed fed to a mulberry32 generator with a Box-Muller normal transform.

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

function makeNormal(uniform) {
  let spare = null
  return function normal() {
    if (spare !== null) {
      const s = spare
      spare = null
      return s
    }
    let u1 = uniform()
    while (u1 <= 0) u1 = uniform()
    const u2 = uniform()
    const r = Math.sqrt(-2 * Math.log(u1))
    spare = r * Math.sin(2 * Math.PI * u2)
    return r * Math.cos(2 * Math.PI * u2)
  }
}

function mean(values) {
  let s = 0
  for (const v of values) s += v
  return s / values.length
}

function quantile(values, p) {
  const sorted = Array.from(values).sort((a, b) => a - b)
  const pos = p * (sorted.length - 1)
  const lo = Math.floor(pos)
  const hi = Math.ceil(pos)
  return sorted[lo] + (sorted[hi] - sorted[lo]) * (pos - lo)
}

// One draw from the chapter's DGP:
//   z ~ N(0,1), u ~ N(0,1), v ~ N(0,1)
//   x = pi*z + g*u + v,  y = beta*x + u
// Returns the IV ratio, the OLS slope, and the first-stage F statistic.
function simulateOnce(n, pi, g, beta, normal) {
  const z = new Float64Array(n)
  const x = new Float64Array(n)
  const y = new Float64Array(n)
  for (let i = 0; i < n; i++) {
    const zi = normal()
    const ui = normal()
    const vi = normal()
    z[i] = zi
    x[i] = pi * zi + g * ui + vi
    y[i] = beta * x[i] + ui
  }
  const mz = mean(z)
  const mx = mean(x)
  const my = mean(y)
  let Szz = 0, Sxz = 0, Szy = 0, Sxx = 0, Sxy = 0
  for (let i = 0; i < n; i++) {
    const dz = z[i] - mz
    const dx = x[i] - mx
    const dy = y[i] - my
    Szz += dz * dz
    Sxz += dz * dx
    Szy += dz * dy
    Sxx += dx * dx
    Sxy += dx * dy
  }
  const ssr = Sxx - (Sxz * Sxz) / Szz // first-stage residual sum of squares
  const F = ((Sxz * Sxz) / Szz) / (ssr / (n - 2))
  return { iv: Szy / Sxz, ols: Sxy / Sxx, F }
}

export function runChecks(check, close) {
  // ---- Exact arithmetic from the chapter ----

  // Endogeneity bias worked example: beta1 = 2, Var(x) = 4, Cov(x,u) = 1.
  const plimExample = 2 + 1 / 4
  check(
    'Endogeneity example: plim = 2 + 1/4 = 2.25',
    Math.abs(plimExample - 2.25) < 1e-12,
    `got ${plimExample}`,
  )

  // Classical measurement error: Var(x*) = 4, Var(e) = 1, beta1 = 2.
  const attenuation = (4 / (4 + 1)) * 2
  check(
    'Measurement error: plim = 2 * 4/5 = 1.6',
    Math.abs(attenuation - 1.6) < 1e-12,
    `got ${attenuation}`,
  )

  // Five hypothetical observations used in the chapter.
  const z = [1, 2, 3, 4, 5]
  const x = [2, 3, 5, 5, 7]
  const y = [3, 6, 6, 9, 11]
  const zbar = mean(z)
  const xbar = mean(x)
  const ybar = mean(y)
  check('Worked example: mean z = 3', zbar === 3, `got ${zbar}`)
  check('Worked example: mean x = 4.4', Math.abs(xbar - 4.4) < 1e-12, `got ${xbar}`)
  check('Worked example: mean y = 7', ybar === 7, `got ${ybar}`)

  let Szz = 0, Sxz = 0, Szy = 0, Sxx = 0, Sxy = 0
  for (let i = 0; i < 5; i++) {
    const dz = z[i] - zbar
    const dx = x[i] - xbar
    const dy = y[i] - ybar
    Szz += dz * dz
    Sxz += dz * dx
    Szy += dz * dy
    Sxx += dx * dx
    Sxy += dx * dy
  }
  check('Worked example: S_zz = 10', Math.abs(Szz - 10) < 1e-9, `got ${Szz}`)
  check('Worked example: S_zx = 12', Math.abs(Sxz - 12) < 1e-9, `got ${Sxz}`)
  check('Worked example: S_zy = 19', Math.abs(Szy - 19) < 1e-9, `got ${Szy}`)
  check('Worked example: S_xx = 15.2', Math.abs(Sxx - 15.2) < 1e-9, `got ${Sxx}`)
  check('Worked example: S_xy = 22', Math.abs(Sxy - 22) < 1e-9, `got ${Sxy}`)

  const ivToy = Szy / Sxz
  check(
    'Worked example: IV = 19/12, shown as 1.583',
    Math.abs(ivToy - 19 / 12) < 1e-12 && Math.abs(ivToy - 1.583) < 5e-4,
    `got ${ivToy}`,
  )
  const olsToy = Sxy / Sxx
  check(
    'Worked example: OLS = 22/15.2, shown as 1.447',
    Math.abs(olsToy - 22 / 15.2) < 1e-12 && Math.abs(olsToy - 1.447) < 5e-4,
    `got ${olsToy}`,
  )

  // First stage: slope S_zx/S_zz, intercept xbar - slope*zbar.
  const pi1 = Sxz / Szz
  const pi0 = xbar - pi1 * zbar
  check('First stage slope = 1.2', Math.abs(pi1 - 1.2) < 1e-12, `got ${pi1}`)
  check('First stage intercept = 0.8', Math.abs(pi0 - 0.8) < 1e-12, `got ${pi0}`)

  const expectedFitted = [2.0, 3.2, 4.4, 5.6, 6.8]
  const fitted = z.map((zi) => pi0 + pi1 * zi)
  const fittedOk = fitted.every((f, i) => Math.abs(f - expectedFitted[i]) < 1e-12)
  check(
    'Fitted values are 2.0, 3.2, 4.4, 5.6, 6.8',
    fittedOk,
    `got ${fitted.map((f) => f.toFixed(4)).join(', ')}`,
  )

  // Second stage on fitted values: should equal the IV ratio exactly.
  const fbar = mean(fitted)
  let Sff = 0, Sfy = 0
  for (let i = 0; i < 5; i++) {
    const df = fitted[i] - fbar
    Sff += df * df
    Sfy += df * (y[i] - ybar)
  }
  const twoSLS = Sfy / Sff
  check(
    '2SLS slope on fitted values equals IV ratio 19/12',
    Math.abs(twoSLS - 19 / 12) < 1e-12,
    `got ${twoSLS}`,
  )
  check(
    'Closed form: (1.2 * 19) / (1.2^2 * 10) = 19/12',
    Math.abs((1.2 * 19) / (1.2 * 1.2 * 10) - 19 / 12) < 1e-12,
  )

  // Wald ratio with binary instrument (hypothetical probabilities).
  const wald = (0.6 - 0.4) / (0.5 - 0.1)
  check('Wald ratio: (0.6-0.4)/(0.5-0.1) = 0.5', Math.abs(wald - 0.5) < 1e-12, `got ${wald}`)

  // ---- Simulation checks (fixed seeds, justified tolerances) ----

  // A. Consistency of IV and inconsistency of OLS under endogeneity.
  //    DGP: pi = 1, g = 0.8, beta = 0.5, n = 4000, 200 replications.
  //    IV sd per draw is about 1/sqrt(n) = 0.016, so the mean over 200 reps has
  //    Monte Carlo SE about 0.0011. Tolerance 0.02 is about 18 SEs.
  //    OLS limit = 0.5 + 0.8 / (1 + 0.64 + 1) = 0.80303; per-draw sd about 0.01,
  //    mean SE about 0.0007, tolerance 0.02 is about 28 SEs.
  {
    const normal = makeNormal(mulberry32(20190519))
    const reps = 200
    const ivs = []
    const olss = []
    for (let r = 0; r < reps; r++) {
      const out = simulateOnce(4000, 1.0, 0.8, 0.5, normal)
      ivs.push(out.iv)
      olss.push(out.ols)
    }
    const ivMean = mean(ivs)
    const olsMean = mean(olss)
    const olsLimit = 0.5 + 0.8 / 2.64
    check(
      'Simulation: mean IV is within 0.02 of beta1 = 0.5 (n=4000, 200 reps)',
      Math.abs(ivMean - 0.5) < 0.02,
      `mean IV = ${ivMean.toFixed(4)}`,
    )
    check(
      'Simulation: mean OLS is within 0.02 of plim 0.80303 (endogeneity bias)',
      Math.abs(olsMean - olsLimit) < 0.02,
      `mean OLS = ${olsMean.toFixed(4)}, limit = ${olsLimit.toFixed(5)}`,
    )
    check(
      'Simulation: OLS overstates the causal slope on average',
      olsMean > 0.5 + 0.2,
      `mean OLS = ${olsMean.toFixed(4)}`,
    )
  }

  // B. First-stage F approximately 1 + n * pi^2 * Var(z) / sigma_v^2.
  //    Here Var(z)=1 and sigma_v^2 = Var(x|z) = g^2 + 1 = 1.64. For n = 2000, pi = 1:
  //    expected F = 1 + 2000/1.64 = 1220.5. Per-draw sd about 70, so the mean over
  //    200 reps has SE about 5; tolerance 10 percent (122) is about 24 SEs.
  {
    const normal = makeNormal(mulberry32(1919))
    const Fs = []
    for (let r = 0; r < 200; r++) {
      Fs.push(simulateOnce(2000, 1.0, 0.8, 0.5, normal).F)
    }
    const expectedF = 1 + 2000 / 1.64
    const meanF = mean(Fs)
    check(
      'Simulation: mean first-stage F within 10% of 1 + n*pi^2/1.64 = 1220.5',
      Math.abs(meanF / expectedF - 1) < 0.10,
      `mean F = ${meanF.toFixed(1)}, expected approx ${expectedF.toFixed(1)}`,
    )
  }

  // C. Weak instrument: spread of IV estimates rises sharply as pi falls.
  //    n = 400, 1000 reps. Strong (pi = 1): IQR is roughly 0.07 (scale 1/(sqrt(n) pi)
  //    times about 1.35). Weak (pi = 0.1): the denominator S_zx is about 40 +/- 26,
  //    so the ratio is very dispersed. The chapter claims the weak IQR is at least
  //    5 times the strong IQR; a comfortable margin over the expected ratio.
  {
    const normalStrong = makeNormal(mulberry32(4242))
    const normalWeak = makeNormal(mulberry32(4343))
    const strongIV = []
    const weakIV = []
    for (let r = 0; r < 1000; r++) {
      strongIV.push(simulateOnce(400, 1.0, 0.8, 0.5, normalStrong).iv)
      weakIV.push(simulateOnce(400, 0.1, 0.8, 0.5, normalWeak).iv)
    }
    const iqrStrong = quantile(strongIV, 0.75) - quantile(strongIV, 0.25)
    const iqrWeak = quantile(weakIV, 0.75) - quantile(weakIV, 0.25)
    const ratio = iqrWeak / iqrStrong
    check(
      'Simulation: IQR of IV under weak instrument is at least 5 times the strong-instrument IQR',
      ratio >= 5,
      `IQR strong = ${iqrStrong.toFixed(4)}, IQR weak = ${iqrWeak.toFixed(4)}, ratio = ${ratio.toFixed(1)}`,
    )
    check(
      'Simulation: median IV under strong instrument is within 0.02 of 0.5',
      Math.abs(quantile(strongIV, 0.5) - 0.5) < 0.02,
      `median = ${quantile(strongIV, 0.5).toFixed(4)}`,
    )
  }

  if (typeof close === 'function') close()
}
