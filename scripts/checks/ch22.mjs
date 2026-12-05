// Numeric checks for Chapter 22 (Machine Learning for Prediction).
// Plain Node ES module, no dependencies. Deterministic via mulberry32.
// Independently authored. Aligned to the official course topic machine
// learning for prediction (Week 11 guest lecture). Not the guest lecture.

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

function makeNormal(rng) {
  return function normal() {
    let u = 0
    while (u === 0) u = rng()
    const v = rng()
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v)
  }
}

function mean(xs) {
  return xs.reduce((s, x) => s + x, 0) / xs.length
}

function corr(a, b) {
  const ma = mean(a)
  const mb = mean(b)
  let sab = 0
  let saa = 0
  let sbb = 0
  for (let i = 0; i < a.length; i++) {
    sab += (a[i] - ma) * (b[i] - mb)
    saa += (a[i] - ma) ** 2
    sbb += (b[i] - mb) ** 2
  }
  return sab / Math.sqrt(saa * sbb)
}

// Simple regression of y on x over the indices in tr; returns predictor.
function fitSimple(x, y, tr) {
  const xs = []
  const ys = []
  for (let i = 0; i < x.length; i++) if (tr[i]) { xs.push(x[i]); ys.push(y[i]) }
  const mx = mean(xs)
  const my = mean(ys)
  let sxy = 0
  let sxx = 0
  for (let i = 0; i < xs.length; i++) {
    sxy += (xs[i] - mx) * (ys[i] - my)
    sxx += (xs[i] - mx) ** 2
  }
  const slope = sxy / sxx
  const intercept = my - slope * mx
  return (v) => intercept + slope * v
}

// Out-of-fold R^2 for the leaky and honest pipelines, one simulated dataset.
function oofR2(Z, zy, nObs, pFeat, K, pickInside, rng) {
  const folds = new Array(nObs)
  for (let i = 0; i < nObs; i++) folds[i] = i % K
  // deterministic shuffle of fold assignment
  for (let i = nObs - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    const tmp = folds[i]
    folds[i] = folds[j]
    folds[j] = tmp
  }
  const cols = []
  for (let j = 0; j < pFeat; j++) cols.push(Z.map((row) => row[j]))
  const bestOn = (tr) => {
    let best = 0
    let bestAbs = -1
    for (let j = 0; j < pFeat; j++) {
      const a = Math.abs(corr(cols[j].filter((_, i) => tr[i]), zy.filter((_, i) => tr[i])))
      if (a > bestAbs) { bestAbs = a; best = j }
    }
    return best
  }
  const globalJ = bestOn(new Array(nObs).fill(true))
  const pred = new Array(nObs)
  for (let k = 0; k < K; k++) {
    const tr = folds.map((f) => f !== k)
    const j = pickInside ? bestOn(tr) : globalJ
    const f = fitSimple(cols[j], zy, tr)
    for (let i = 0; i < nObs; i++) if (!tr[i]) pred[i] = f(cols[j][i])
  }
  const my = mean(zy)
  let sse = 0
  let sst = 0
  for (let i = 0; i < nObs; i++) {
    sse += (zy[i] - pred[i]) ** 2
    sst += (zy[i] - my) ** 2
  }
  return 1 - sse / sst
}

export function runChecks(check, close) {
  // 1. Leave-one-out CV for the mean-only predictor on y = 2, 4, 6, 8 (x = 1..4).
  {
    const ys = [2, 4, 6, 8]
    const errs = ys.map((y, i) => {
      const rest = ys.filter((_, j) => j !== i)
      return (y - mean(rest)) ** 2
    })
    const cv = mean(errs)
    check('LOO CV for mean-only predictor equals 80/9', Math.abs(cv - 80 / 9) < 1e-12, `got ${cv}`)
    check('Sum of squared LOO errors equals 320/9', Math.abs(errs.reduce((s, e) => s + e, 0) - 320 / 9) < 1e-12)
  }

  // 2. LOO CV for the line y = 2x: each three-point fit recovers the line exactly.
  {
    const xs = [1, 2, 3, 4]
    const ys = [2, 4, 6, 8]
    const errs = xs.map((_, i) => {
      const tx = xs.filter((_, j) => j !== i)
      const ty = ys.filter((_, j) => j !== i)
      const mx = mean(tx)
      const my = mean(ty)
      let sxy = 0
      let sxx = 0
      for (let k = 0; k < tx.length; k++) {
        sxy += (tx[k] - mx) * (ty[k] - my)
        sxx += (tx[k] - mx) ** 2
      }
      const slope = sxy / sxx
      const intercept = my - slope * mx
      return (ys[i] - (intercept + slope * xs[i])) ** 2
    })
    const cv = mean(errs)
    check('LOO CV for least-squares line on toy data is 0', Math.abs(cv) < 1e-12, `got ${cv}`)
  }

  // 3. Each fold in K-fold CV is held out exactly once; fit uses (K-1)/K of data.
  {
    const K = 5
    const n = 20
    const counts = new Array(n).fill(0)
    for (let k = 0; k < K; k++) {
      for (let i = 0; i < n; i++) if (i % K === k) counts[i]++
    }
    const allOnce = counts.every((c) => c === 1)
    check('Each observation held out exactly once in 5-fold CV', allOnce)
    check('Training share with K = 5 equals 0.8', Math.abs((K - 1) / K - 0.8) < 1e-12)
  }

  // 4. Ridge shrinkage in the orthonormal case: beta_ridge = 2 / (1 + lambda).
  {
    const b = (lambda) => 2 / (1 + lambda)
    check('Ridge coefficient at lambda = 1 equals 1', Math.abs(b(1) - 1) < 1e-12, `got ${b(1)}`)
    check('Ridge coefficient at lambda = 3 equals 0.5', Math.abs(b(3) - 0.5) < 1e-12, `got ${b(3)}`)
    check('Ridge coefficient at lambda = 4 equals 0.4 (review question)', Math.abs(b(4) - 0.4) < 1e-12)
  }

  // 5. Rare-event baseline: always predict "no" with 1% prevalence.
  {
    const N = 10000
    const positives = 100
    const acc = (N - positives) / N
    const recall = 0 / positives
    check('Always-negative rule accuracy at 1% prevalence is 0.99', Math.abs(acc - 0.99) < 1e-12, `got ${acc}`)
    check('Always-negative rule recall is 0', recall === 0)
  }

  // 6. Overall error as a case-weighted average of subgroup errors.
  {
    const overall = (900 * 0.05 + 100 * 0.3) / 1000
    check('Overall subgroup-weighted error equals 0.075', Math.abs(overall - 0.075) < 1e-12, `got ${overall}`)
    check('Group B error is six times group A error', Math.abs(0.3 / 0.05 - 6) < 1e-12, `ratio ${0.3 / 0.05}`)
  }

  // 7. Leakage demonstration by simulation (pure-noise outcome and features).
  // Seeds and sizes are fixed so the result is reproducible. Thresholds are
  // generous: the leaky pipeline should be clearly positive, the honest one
  // near or below zero. These thresholds were reasoned, not run, when prepared.
  {
    const rng = mulberry32(505)
    const normal = makeNormal(rng)
    const reps = 200
    const nObs = 40
    const pFeat = 40
    const K = 5
    let leakySum = 0
    let honestSum = 0
    for (let r = 0; r < reps; r++) {
      const Z = []
      for (let i = 0; i < nObs; i++) {
        const row = []
        for (let j = 0; j < pFeat; j++) row.push(normal())
        Z.push(row)
      }
      const zy = []
      for (let i = 0; i < nObs; i++) zy.push(normal())
      // Use the same folds for both pipelines by reseeding a sub-generator.
      const subSeed = 1000 + r
      leakySum += oofR2(Z, zy, nObs, pFeat, K, false, mulberry32(subSeed))
      honestSum += oofR2(Z, zy, nObs, pFeat, K, true, mulberry32(subSeed))
    }
    const leakyMean = leakySum / reps
    const honestMean = honestSum / reps
    check('Leaky pipeline mean out-of-fold R^2 exceeds 0.02 on noise', leakyMean > 0.02,
      `got ${leakyMean.toFixed(4)}`)
    check('Honest pipeline mean out-of-fold R^2 is below 0.01 on noise', honestMean < 0.01,
      `got ${honestMean.toFixed(4)}`)
    check('Leaky score exceeds honest score by at least 0.02', leakyMean - honestMean > 0.02,
      `gap ${(leakyMean - honestMean).toFixed(4)}`)
  }

  close()
}
