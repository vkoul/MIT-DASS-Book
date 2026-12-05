// Numerical checks for Chapter 14 (Causality and Randomized Experiments).
//
// Usage: a runner imports this module and calls runChecks(check, close).
// check(name, ok, detail?) records one result. The runner decides what to do with
// close; runChecks does not call it.
//
// Exact checks use the four-household table and arithmetic from the chapter.
// Simulation checks use a fixed seed (mulberry32) so they are reproducible in plain Node.
// Tolerances are set from the Monte Carlo standard error of each simulated quantity.

function mulberry32(seed) {
  let a = seed >>> 0
  return function next() {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function normal(rng) {
  const u1 = Math.max(rng(), 1e-12)
  const u2 = rng()
  return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2)
}

function mean(xs) {
  return xs.reduce((s, x) => s + x, 0) / xs.length
}

function sd(xs) {
  const m = mean(xs)
  return Math.sqrt(xs.reduce((s, x) => s + (x - m) ** 2, 0) / (xs.length - 1))
}

function shuffleInPlace(arr, rng) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

// Four-household table from the chapter (units 1..4).
const Y0 = [2, 4, 1, 3]
const Y1 = [5, 4, 3, 6]

export function runChecks(check, close) {
  const near = (a, b, tol) => Math.abs(a - b) <= tol

  // --- Exact arithmetic -----------------------------------------------------
  // Individual effects and ATE.
  const tau = Y1.map((y, i) => y - Y0[i])
  check('individual effects are 3, 0, 2, 3', JSON.stringify(tau) === JSON.stringify([3, 0, 2, 3]), JSON.stringify(tau))
  const ate = mean(tau)
  check('ATE from the table is 8/4 = 2.0', ate === 2.0, `ATE = ${ate}`)

  // Prediction prompt arithmetic: 72% vs 65%.
  check('prediction prompt gap is 7 percentage points', Math.round((72 - 65) * 10) / 10 === 7)

  // Complete randomization: enumerate all C(4,2) = 6 assignments.
  const pairs = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]]
  check('C(4,2) = 6 assignments', pairs.length === 6)
  const dms = pairs.map(([a, b]) => {
    const treated = [a, b]
    const control = [0, 1, 2, 3].filter(i => !treated.includes(i))
    const yTreated = treated.map(i => Y1[i])
    const yControl = control.map(i => Y0[i])
    return mean(yTreated) - mean(yControl)
  })
  const expected = [2.5, 0.5, 3.0, 1.0, 3.5, 1.5]
  // Pairs order: {1,2}, {1,3}, {1,4}, {2,3}, {2,4}, {3,4} in 1-based labels.
  check(
    'six enumerated difference-in-means values match the chapter',
    dms.every((d, k) => near(d, expected[k], 1e-12)),
    JSON.stringify(dms)
  )
  const avgDM = mean(dms)
  check('average over all assignments equals the ATE (unbiasedness)', near(avgDM, ate, 1e-12), `avg = ${avgDM}`)
  check('enumerated sum is 12.0', near(dms.reduce((s, d) => s + d, 0), 12.0, 1e-12))

  // --- Sharp-null randomization inference on the table ---------------------
  // Observed outcomes under the actual assignment {1,4} treated: (5, 4, 1, 6).
  const obs = [5, 4, 1, 6]
  const observedDiff = mean([obs[0], obs[3]]) - mean([obs[1], obs[2]])
  check('observed difference under {1,4} treated is 3.0', observedDiff === 3.0, `obs = ${observedDiff}`)
  const permDiffs = pairs.map(([a, b]) => {
    const control = [0, 1, 2, 3].filter(i => i !== a && i !== b)
    return mean([obs[a], obs[b]]) - mean(control.map(i => obs[i]))
  })
  const expPerm = [1, -2, 3, -3, 2, -1]
  check(
    'permutation differences under the sharp null match the worked example',
    permDiffs.every((d, k) => near(d, expPerm[k], 1e-12)),
    JSON.stringify(permDiffs)
  )
  const oneSided = permDiffs.filter(d => d >= observedDiff).length / 6
  const twoSided = permDiffs.filter(d => Math.abs(d) >= Math.abs(observedDiff)).length / 6
  check('one-sided randomization p-value is 1/6', near(oneSided, 1 / 6, 1e-12), `p = ${oneSided}`)
  check('two-sided randomization p-value is 2/6 = 1/3', near(twoSided, 2 / 6, 1e-12), `p = ${twoSided}`)

  // --- Noncompliance arithmetic (exact) -----------------------------------
  const itt = 12.0 - 10.0
  const firstStage = 0.80 - 0.10
  check('ITT = 12.0 - 10.0 = 2.0', itt === 2.0)
  check('first stage = 0.80 - 0.10 = 0.70', near(firstStage, 0.70, 1e-12))
  const wald = itt / firstStage
  check('Wald ratio 2.0 / 0.70 is 2.857 to three decimals', near(wald, 2.857, 0.0005), `wald = ${wald}`)

  // --- Simulation: balance of a covariate by chance -----------------------
  // Covariate X ~ N(0,1), n = 100 with 50 per arm. Var(diff) = 1/50 + 1/50 = 0.04, SD = 0.2.
  const rng1 = mulberry32(20260)
  const reps = 4000
  const diffs = []
  for (let r = 0; r < reps; r++) {
    const xs = Array.from({ length: 100 }, () => normal(rng1))
    shuffleInPlace(xs, rng1)
    diffs.push(mean(xs.slice(0, 50)) - mean(xs.slice(50)))
  }
  const sdDiff = sd(diffs)
  // Monte Carlo SE of an SD estimate is about 0.2 / sqrt(2 * 4000) = 0.0022; tolerance 0.02 is ~9 SE.
  check('SD of covariate difference in means is about 0.2 (simulation, seed 20260)', near(sdDiff, 0.2, 0.02), `sd = ${sdDiff.toFixed(4)}`)
  check('analytic variance 1/50 + 1/50 = 0.04', near(1 / 50 + 1 / 50, 0.04, 1e-12))

  // --- Simulation: unbiasedness by random shuffling of the table ----------
  const rng2 = mulberry32(777)
  const draws = 20000
  let total = 0
  for (let r = 0; r < draws; r++) {
    const idx = shuffleInPlace([0, 1, 2, 3], rng2)
    const t = idx.slice(0, 2)
    const c = idx.slice(2)
    total += mean(t.map(i => Y1[i])) - mean(c.map(i => Y0[i]))
  }
  const simMean = total / draws
  // Each difference has SD about 1.3, so the SE of the mean over 20000 draws is about 0.01; tolerance 0.05.
  check('simulated mean difference over random assignments is near ATE = 2.0', near(simMean, 2.0, 0.05), `mean = ${simMean.toFixed(4)}`)

  // --- Simulation: noncompliance DGP (chapter's ITT and Wald claims) ------
  // Types: complier 0.70, always-taker 0.10, never-taker 0.20. Constant effect 3.
  // Chapter's stated claims: ITT = 0.7 * 3 = 2.1 and Wald = 3.
  const rng3 = mulberry32(4242)
  const n = 40000
  let s1 = 0, n1 = 0, s0 = 0, n0 = 0, d1 = 0, d0 = 0
  for (let i = 0; i < n; i++) {
    const Z = rng3() < 0.5 ? 1 : 0
    const u = rng3()
    const type = u < 0.10 ? 'always' : u < 0.80 ? 'complier' : 'never'
    const D = type === 'always' || (Z === 1 && type === 'complier') ? 1 : 0
    const y = 10 + normal(rng3) + 3 * D
    if (Z === 1) { s1 += y; n1++; d1 += D } else { s0 += y; n0++; d0 += D }
  }
  const simITT = s1 / n1 - s0 / n0
  const simFirst = d1 / n1 - d0 / n0
  const simWald = simITT / simFirst
  // SE of ITT is about sqrt(1/20000 + 1/20000) = 0.01; tolerance 0.1 is ~10 SE.
  check('simulated ITT is near 2.1', near(simITT, 2.1, 0.1), `ITT = ${simITT.toFixed(4)}`)
  // SE of first stage is about 0.0055 at these sizes; tolerance 0.02 is generous.
  check('simulated first stage is near 0.70', near(simFirst, 0.70, 0.02), `first = ${simFirst.toFixed(4)}`)
  // Wald SE is about 0.015; tolerance 0.15 is ten SE.
  check('simulated Wald ratio is near 3.0', near(simWald, 3.0, 0.15), `Wald = ${simWald.toFixed(4)}`)

  // Binomial coefficient claim in the chapter.
  check('the two-of-four enumeration count is 6 by the formula 4! / (2! 2!)', (24 / (2 * 2)) === 6)
}
