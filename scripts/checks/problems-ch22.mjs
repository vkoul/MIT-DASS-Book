// Numeric checks for the Chapter 22 problem set and running cases.
// Plain Node ES module. The labor running-case numbers are recomputed from
// public/data/labor_study.csv (synthetic data): rows 1-2000 train, rows 2001-3000 test.
import fs from 'fs'

function loadLabor() {
  const p = new URL('../../public/data/labor_study.csv', import.meta.url)
  const lines = fs.readFileSync(p, 'utf8').trim().split(/\r?\n/)
  const h = lines[0].split(',')
  return lines.slice(1).map((l) => {
    const v = l.split(',')
    const o = {}
    h.forEach((k, i) => { o[k] = Number(v[i]) })
    return o
  })
}

function loadStats() {
  const p = new URL('../../src/data/datasets/stats.ts', import.meta.url)
  const t = fs.readFileSync(p, 'utf8')
  return JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1))
}

function solve(A, b) {
  const n = b.length
  const M = A.map((r, i) => [...r, b[i]])
  for (let c = 0; c < n; c++) {
    let p = c
    for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r
    ;[M[c], M[p]] = [M[p], M[c]]
    for (let r = 0; r < n; r++) {
      if (r === c) continue
      const f = M[r][c] / M[c][c]
      for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k]
    }
  }
  return M.map((r, i) => r[n] / r[i])
}

function ols(X, y) {
  const p = X[0].length
  const A = Array.from({ length: p }, () => new Array(p).fill(0))
  const b = new Array(p).fill(0)
  X.forEach((x, i) => {
    for (let j = 0; j < p; j++) {
      b[j] += x[j] * y[i]
      for (let k = 0; k < p; k++) A[j][k] += x[j] * x[k]
    }
  })
  return solve(A, b)
}

const dummies = (v, levels) => levels.map((l) => (v === l ? 1 : 0))
const FEATURES = {
  mean: () => [1],
  mincer: (r) => [1, r.educ, r.exper, r.exper ** 2, r.female],
  mincerRegion: (r) => [1, r.educ, r.exper, r.exper ** 2, r.female, ...dummies(r.region, [2, 3, 4, 5])],
  leaky: (r) => [1, r.educ, r.exper, r.exper ** 2, r.female, ...dummies(r.region, [2, 3, 4, 5]),
    ...dummies(r.employer_pay_band, [2, 3, 4, 5])],
}

function mse(beta, f, data) {
  let s = 0
  for (const r of data) {
    const x = f(r)
    let p = 0
    for (let i = 0; i < x.length; i++) p += x[i] * beta[i]
    s += (r.log_wage - p) ** 2
  }
  return s / data.length
}

export function runChecks(check, close) {
  // ---- p1: 5-fold CV average ----
  {
    const folds = [0.2, 0.18, 0.22, 0.19, 0.21]
    const cv = folds.reduce((a, b) => a + b, 0) / 5
    check('ch22-p1 CV estimate is 0.20', close(cv, 0.2, 1e-12), `got ${cv}`)
    check('ch22-p1 each fit uses 80% of 500 = 400 points', close(500 * 4 / 5, 400, 1e-12))
  }

  // ---- p2: ridge orthonormal shrinkage ----
  {
    const b = (ols0, lam) => ols0 / (1 + lam)
    check('ch22-p2 ridge 3/(1+0.5) = 2', close(b(3, 0.5), 2, 1e-12))
    check('ch22-p2 lambda for coefficient 1 is 2', close(3 / 1 - 1, 2, 1e-12))
  }

  // ---- p3 and running cases: labor train/test comparison from the CSV ----
  {
    const rows = loadLabor()
    check('ch22 labor CSV has 3000 rows', rows.length === 3000)
    const tr = rows.slice(0, 2000)
    const te = rows.slice(2000)
    const res = {}
    for (const [k, f] of Object.entries(FEATURES)) {
      const beta = ols(tr.map(f), tr.map((r) => r.log_wage))
      res[k] = { train: mse(beta, f, tr), test: mse(beta, f, te), beta }
    }
    const mTe = te.reduce((s, r) => s + r.log_wage, 0) / te.length
    const varTe = te.reduce((s, r) => s + (r.log_wage - mTe) ** 2, 0) / te.length
    const r2 = (m) => 1 - m / varTe
    check('ch22 test variance of log_wage is 0.2666', close(varTe, 0.2666, 5e-5), `got ${varTe}`)
    check('ch22 mean-only train MSE 0.2368', close(res.mean.train, 0.2368, 5e-5), `got ${res.mean.train}`)
    check('ch22 mean-only test MSE 0.2668', close(res.mean.test, 0.2668, 5e-5), `got ${res.mean.test}`)
    check('ch22 Mincer train MSE 0.1670', close(res.mincer.train, 0.167, 5e-5), `got ${res.mincer.train}`)
    check('ch22 Mincer test MSE 0.1914', close(res.mincer.test, 0.1914, 5e-5), `got ${res.mincer.test}`)
    check('ch22 Mincer+region test MSE 0.1838', close(res.mincerRegion.test, 0.1838, 5e-5), `got ${res.mincerRegion.test}`)
    check('ch22 leaky (with pay band) test MSE 0.0311', close(res.leaky.test, 0.0311, 5e-5), `got ${res.leaky.test}`)
    check('ch22 leaky train MSE 0.0252', close(res.leaky.train, 0.0252, 5e-5), `got ${res.leaky.train}`)
    check('ch22 Mincer test R2 0.282', close(r2(res.mincer.test), 0.282, 5e-4), `got ${r2(res.mincer.test)}`)
    check('ch22 Mincer+region test R2 0.311', close(r2(res.mincerRegion.test), 0.311, 5e-4), `got ${r2(res.mincerRegion.test)}`)
    check('ch22 leaky test R2 0.883', close(r2(res.leaky.test), 0.883, 5e-4), `got ${r2(res.leaky.test)}`)
    check('ch22 mean-only test R2 is about zero (-0.001)', close(r2(res.mean.test), -0.001, 5e-4), `got ${r2(res.mean.test)}`)
    check('ch22 Mincer educ coefficient on the training half 0.109', close(res.mincer.beta[1], 0.109, 5e-4),
      `got ${res.mincer.beta[1]}`)
    // Optimism of a 5-parameter OLS fit: about 2 p sigma^2 / n
    const optimism = (2 * 5 * res.mincer.train) / 2000
    check('ch22 expected optimism for Mincer fit is about 0.0008', close(optimism, 0.0008, 0.0001), `got ${optimism}`)
    check('ch22 Mincer test minus train gap about 0.024', close(res.mincer.test - res.mincer.train, 0.024, 0.001))
    check('ch22 mean-only test minus train gap about 0.030', close(res.mean.test - res.mean.train, 0.030, 0.001))

    // 5-fold CV of the Mincer model on the training half (folds: index mod 5)
    const cvFolds = []
    for (let k = 0; k < 5; k++) {
      const t = tr.filter((_, i) => i % 5 !== k)
      const v = tr.filter((_, i) => i % 5 === k)
      const beta = ols(t.map(FEATURES.mincer), t.map((r) => r.log_wage))
      cvFolds.push(mse(beta, FEATURES.mincer, v))
    }
    const cv = cvFolds.reduce((a, b) => a + b, 0) / 5
    check('ch22 5-fold CV MSE for Mincer on training half is 0.168', close(cv, 0.1681, 5e-5), `got ${cv}`)
    check('ch22 CV fold MSEs range 0.151 to 0.184',
      close(Math.min(...cvFolds), 0.1507, 5e-5) && close(Math.max(...cvFolds), 0.1837, 5e-5),
      cvFolds.map((x) => x.toFixed(4)).join(' '))

    // Pay band is built from log_wage: band means rise steeply, 600 workers per band
    const bandMean = [1, 2, 3, 4, 5].map((b) => {
      const s = rows.filter((r) => r.employer_pay_band === b)
      return [s.length, s.reduce((a, r) => a + r.log_wage, 0) / s.length]
    })
    check('ch22 each pay band holds 600 workers', bandMean.every(([n]) => n === 600))
    check('ch22 pay band 1 mean log wage 2.046 and band 5 mean 3.430',
      close(bandMean[0][1], 2.046, 5e-4) && close(bandMean[4][1], 3.43, 5e-4))
  }

  // ---- p4: LOO CV for the mean-only predictor on y = 2, 4, 4, 6 ----
  {
    const ys = [2, 4, 4, 6]
    const n = ys.length
    const ybar = ys.reduce((a, b) => a + b, 0) / n
    const loo = ys.map((y, i) => {
      const rest = ys.filter((_, j) => j !== i)
      return (y - rest.reduce((a, b) => a + b, 0) / rest.length) ** 2
    })
    const cv = loo.reduce((a, b) => a + b, 0) / n
    const train = ys.reduce((s, y) => s + (y - ybar) ** 2, 0) / n
    check('ch22-p4 LOO CV equals 32/9', close(cv, 32 / 9, 1e-12), `got ${cv}`)
    check('ch22-p4 training MSE equals 2', close(train, 2, 1e-12))
    check('ch22-p4 ratio equals (n/(n-1))^2 = 16/9', close(cv / train, 16 / 9, 1e-12))
    check('ch22-p4 n = 100 inflation factor about 1.0203', close((100 / 99) ** 2, 1.0203, 5e-5))
  }

  // ---- p5: confusion matrix and subgroup recall ----
  {
    const N = 1000
    const P = 50
    const flagged = 80
    const TP = 40
    const FP = flagged - TP
    const FN = P - TP
    const TN = N - P - FP
    const acc = (TP + TN) / N
    check('ch22-p5 accuracy 0.95', close(acc, 0.95, 1e-12), `got ${acc}`)
    check('ch22-p5 always-negative accuracy 0.95', close((N - P) / N, 0.95, 1e-12))
    check('ch22-p5 recall 0.8', close(TP / P, 0.8, 1e-12))
    check('ch22-p5 precision 0.5', close(TP / flagged, 0.5, 1e-12))
    check('ch22-p5 FPR 40/950', close(FP / (N - P), 40 / 950, 1e-12))
    check('ch22-p5 group A recall 38/40 = 0.95, group B 2/10 = 0.2',
      close(38 / 40, 0.95, 1e-12) && close(2 / 10, 0.2, 1e-12))
    check('ch22-p5 subgroup TPs add to 40 and positives to 50', 38 + 2 === TP && 40 + 10 === P)
  }

  // ---- p6: prediction coefficient vs causal effect, from stats.ts ----
  {
    const T = loadStats()
    check('ch22-p6 short slope 0.11, long slope 0.079, true 0.08',
      T.labor.shortRegression.slope === 0.11 && T.labor.longRegression.slopeEduc === 0.079 &&
      T.labor.trueDgp.returnToSchooling === 0.08)
    check('ch22-p6 Mincer educ coefficient 0.1104', T.labor.mincer.educ === 0.1104)
    check('ch22-p6 OVB gap 0.031 = 0.1111 x 0.2789',
      close(T.labor.longRegression.slopeAbility * T.labor.abilityOnEduc, 0.031, 0.0005))
    check('ch22-p6 four extra years: predicted 0.44 vs causal 0.32',
      close(4 * T.labor.shortRegression.slope, 0.44, 1e-9) && close(4 * 0.08, 0.32, 1e-12))
  }

  // ---- p7: ridge MSE in the orthonormal case ----
  {
    const beta = 1
    const s2 = 0.5
    const mseR = (lam) => (lam ** 2 * beta ** 2 + s2) / (1 + lam) ** 2
    const lamStar = s2 / beta ** 2
    check('ch22-p7 optimal lambda = sigma^2 / beta^2 = 0.5', close(lamStar, 0.5, 1e-12))
    check('ch22-p7 MSE at lambda* is 1/3', close(mseR(lamStar), 1 / 3, 1e-12), `got ${mseR(lamStar)}`)
    check('ch22-p7 MSE at lambda* equals sigma^2 beta^2/(beta^2+sigma^2)',
      close(mseR(lamStar), (s2 * beta ** 2) / (beta ** 2 + s2), 1e-12))
    check('ch22-p7 OLS MSE is 0.5', close(mseR(0), 0.5, 1e-12))
    // grid search confirms the minimum
    let best = 0
    for (let l = 0; l <= 5; l += 0.001) if (mseR(l) < mseR(best)) best = l
    check('ch22-p7 grid minimum near 0.5', Math.abs(best - 0.5) < 0.002, `got ${best}`)
    // Deep dive: lasso in the orthonormal case soft-thresholds at lambda/2.
    const lassoObj = (b, bols, lam) => (b - bols) ** 2 + lam * Math.abs(b)
    const argmin = (bols, lam) => {
      let best = -10
      for (let b = -10; b <= 10; b += 0.0005) if (lassoObj(b, bols, lam) < lassoObj(best, bols, lam)) best = b
      return best
    }
    check('ch22 lasso: OLS 3, lambda 2 gives 2 (= 3 - 1)', Math.abs(argmin(3, 2) - 2) < 0.001)
    check('ch22 lasso: OLS 0.8, lambda 2 gives 0', Math.abs(argmin(0.8, 2)) < 0.001)
    check('ch22-p7 bias at lambda* is -1/3 and variance 2/9',
      close(-lamStar * beta / (1 + lamStar), -1 / 3, 1e-12) && close(s2 / (1 + lamStar) ** 2, 2 / 9, 1e-12))
  }
}

const isMain = process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/').split('/').pop())
if (isMain) {
  let failures = 0
  const check = (name, ok, detail = '') => {
    console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  ' + detail : ''}`)
    if (!ok) failures++
  }
  const close = (a, b, tol = 1e-12) => Math.abs(a - b) <= tol
  runChecks(check, close)
  console.log(failures === 0 ? 'All ch22 problem checks passed.' : `${failures} failed.`)
  process.exitCode = failures === 0 ? 0 : 1
}
