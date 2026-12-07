// Numerical checks for the formulas stated in the textbook.
// Run with: npm run verify
// No dependencies: plain Node. Each check compares a computed value to an analytic target.

let failures = 0
const close = (a, b, tol = 1e-12) => Math.abs(a - b) <= tol

function check(name, ok, detail = '') {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  ' + detail : ''}`)
  if (!ok) failures++
}

// Histogram density: height_i = m_i / (n * h_i), area_i = height_i * h_i = m_i / n.

// Ch5 worked example: n = 9, width h = 10, counts 2,2,2,2,1.
{
  const n = 9
  const h = 10
  const counts = [2, 2, 2, 2, 1]
  const heights = counts.map(m => m / (n * h))
  const areas = heights.map(f => f * h)
  check('Ch5 density heights for first four bins equal 2/90', heights.slice(0, 4).every(f => close(f, 2 / 90)))
  check('Ch5 density height for last bin equals 1/90', close(heights[4], 1 / 90))
  check('Ch5 bin areas equal relative frequencies m_i/n', areas.every((a, i) => close(a, counts[i] / n)))
  check('Ch5 total area equals one', close(areas.reduce((s, a) => s + a, 0), 1))
}

// Ch5 unequal bins: [0,1) count 5 and [1,3) count 5, n = 10.
{
  const n = 10
  const bins = [
    { m: 5, h: 1 },
    { m: 5, h: 2 },
  ]
  const heights = bins.map(b => b.m / (n * b.h))
  const areas = bins.map((b, i) => heights[i] * b.h)
  check('Ch5 unequal bins: heights are 0.5 and 0.25', close(heights[0], 0.5) && close(heights[1], 0.25))
  check('Ch5 unequal bins: areas are equal at 0.5 each', areas.every(a => close(a, 0.5)))
  check('Ch5 unequal bins: total area is one', close(areas[0] + areas[1], 1))
}

// Ch6 example: f(x, y) = c * x^2 * y on -1 <= x <= 1, x^2 <= y <= 1.
// The unnormalized integral is 4/21, so c = 21/4. Check with midpoint quadrature.
{
  const N = 2000
  let total = 0
  for (let i = 0; i < N; i++) {
    const x = -1 + (i + 0.5) * (2 / N)
    const yLo = x * x
    const yHi = 1
    const M = 400
    let inner = 0
    for (let j = 0; j < M; j++) {
      const y = yLo + (j + 0.5) * ((yHi - yLo) / M)
      inner += x * x * y * ((yHi - yLo) / M)
    }
    total += inner * (2 / N)
  }
  check('Ch6 unnormalized integral of x^2 y over support is 4/21', Math.abs(total - 4 / 21) < 1e-4, `(numeric ${total.toFixed(6)}, target ${(4 / 21).toFixed(6)})`)
  check('Ch6 normalizing constant c = 21/4 makes the integral one', Math.abs(total * (21 / 4) - 1) < 1e-4)
}

// Ch6 extended checks: P(X > Y), marginal and conditional normalization, and a
// rectangular-support dependent counterexample.
{
  const M = 400
  // P(X > Y) = integral over 0<x<1 of integral_{x^2}^{x} (21/4) x^2 y dy dx; target 3/20.
  let p = 0
  const N = 2000
  for (let i = 0; i < N; i++) {
    const x = (i + 0.5) / N
    const lo = x * x
    const hi = x
    let inner = 0
    for (let j = 0; j < M; j++) {
      const y = lo + ((j + 0.5) * (hi - lo)) / M
      inner += (21 / 4) * x * x * y * ((hi - lo) / M)
    }
    p += inner / N
  }
  check('Ch6 P(X > Y) = 3/20', Math.abs(p - 3 / 20) < 1e-4, `(numeric ${p.toFixed(6)})`)

  // Marginal f_X(x) = (21/8) x^2 (1 - x^4) on [-1, 1] must integrate to one.
  let mx = 0
  for (let i = 0; i < N; i++) {
    const x = -1 + ((i + 0.5) * 2) / N
    mx += ((21 / 8) * x * x * (1 - x ** 4) * 2) / N
  }
  check('Ch6 marginal f_X integrates to one', Math.abs(mx - 1) < 1e-4)

  // Conditional f(y | x = 1/2) = 2y / (1 - x^4) on [1/4, 1] must integrate to one.
  const x0 = 0.5
  let cy = 0
  for (let j = 0; j < 4 * M; j++) {
    const y = 0.25 + ((j + 0.5) * 0.75) / (4 * M)
    cy += ((2 * y) / (1 - x0 ** 4)) * (0.75 / (4 * M))
  }
  check('Ch6 conditional f(y | 1/2) integrates to one', Math.abs(cy - 1) < 1e-6)
  check('Ch6 conditional f(y | 1/2) equals 32y/15', Math.abs((2 * 0.6) / (1 - x0 ** 4) - (32 / 15) * 0.6) < 1e-12)

  // Rectangular support, dependent: f(x, y) = x + y on [0,1]^2.
  const K = 500
  let tot = 0
  for (let i = 0; i < K; i++) for (let j = 0; j < K; j++) tot += ((i + 0.5) / K + (j + 0.5) / K) / (K * K)
  check('Ch6 f(x,y) = x + y integrates to one on the unit square', Math.abs(tot - 1) < 1e-6)
  const x1 = 0.1
  const y1 = 0.1
  check(
    'Ch6 x + y on the unit square does not factor at (0.1, 0.1)',
    Math.abs((x1 + y1) - (x1 + 0.5) * (y1 + 0.5)) > 0.1,
    `(joint 0.2 vs product 0.36)`,
  )
}

// Ch2 checks: Bayes and total probability, disjoint vs independent, counting.
{
  // Total probability: 0.4*0.25 + 0.3*0.2 + 0.2*0.6 + 0.1*0.4 = 0.32.
  check('Ch2 total probability equals 0.32', close(0.4 * 0.25 + 0.3 * 0.2 + 0.2 * 0.6 + 0.1 * 0.4, 0.32))

  // Zika screening: P(Z | +) = 0.99*0.001 / (0.99*0.001 + 0.05*0.999) ~ 0.019.
  const pPos = 0.99 * 0.001 + 0.05 * 0.999
  check('Ch2 posterior P(Z | +) is about 0.019', Math.abs((0.99 * 0.001) / pPos - 0.019) < 5e-4)

  // Fraud alert: prevalence 1/500, sensitivity 0.95, false positive rate 0.02.
  const prev = 1 / 500
  const postFraud = (0.95 * prev) / (0.95 * prev + 0.02 * (1 - prev))
  check('Ch2 fraud posterior P(fraud | alert) is about 9%', Math.abs(postFraud - 0.087) < 1e-3, `(${(postFraud * 100).toFixed(2)}%)`)

  // Disjoint events on a fair die: P(AB) = 0 but P(A)P(B) = 1/36, so not independent.
  check('Ch2 disjoint events {1} and {2} are not independent', 0 !== (1 / 6) * (1 / 6))

  // Basketball: 44% make rate gives a 0.56 miss chance.
  check('Ch2 miss probability is 0.56', close(1 - 0.44, 0.56))
}

// Ch3 checks: two dice (independent and copied), binomial B(6, 0.44), and the mixed CDF.
{
  // Independent fair dice: exactly 6 of 36 pairs sum to 7.
  let pairs = 0
  for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (a + b === 7) pairs++
  check('Ch3 independent dice: P(sum = 7) = 6/36 = 1/6', pairs === 6 && close(pairs / 36, 1 / 6))

  // Copied dice (second face = first face): the sum is always even, so P(sum = 7) = 0.
  let copied = 0
  for (let a = 1; a <= 6; a++) if (2 * a === 7) copied++
  check('Ch3 copied dice: P(sum = 7) = 0', copied === 0)

  // Binomial B(6, 0.44): exact PF sums to 1; rounded to two decimals, the table sums to 1.02.
  const p = 0.44
  const binom = (k) => {
    let c = 1
    for (let i = 1; i <= k; i++) c = (c * (6 - k + i)) / i
    return c * p ** k * (1 - p) ** (6 - k)
  }
  const exact = [0, 1, 2, 3, 4, 5, 6].map(binom)
  check('Ch3 binomial B(6, 0.44) PF sums to one', Math.abs(exact.reduce((s, v) => s + v, 0) - 1) < 1e-12)
  const table = [0.03, 0.15, 0.29, 0.3, 0.18, 0.06, 0.01]
  check(
    'Ch3 binomial table values round from B(6, 0.44)',
    exact.every((v, i) => Math.abs(v - table[i]) < 0.005),
  )
  check('Ch3 rounded binomial table sums to 1.02', Math.abs(table.reduce((s, v) => s + v, 0) - 1.02) < 1e-12)

  // Mixed CDF: X = 0 w.p. 1/2, otherwise uniform on [0, 1]. F(0) = 1/2 and F(x) = 1/2 + x/2 on (0, 1].
  const F = (x) => (x < 0 ? 0 : x < 1 ? 0.5 + x / 2 : 1)
  check('Ch3 mixed CDF jumps to 1/2 at zero', close(F(0), 0.5) && close(F(-1e-9), 0))
}

// Ch4 checks: query-cost formula from the lecture's (historical, 2023) pricing.
{
  const cost = (N) => Math.max(0, N - 2500) / 2000
  check('Ch4 quiz: 4,500 queries cost 1.00 USD', close(cost(4500), 1.0))
  check('Ch4 example: 93 routes x 72 queries = 6,696 per day', 93 * 72 === 6696)
  check('Ch4 example: 6,696 queries cost about 2.10 USD', Math.abs(cost(6696) - 2.1) < 0.01, `(${cost(6696).toFixed(3)})`)
}

// Ch7 checks: many-to-one branch sum, squaring CDF, clipping point mass, PIT for a continuous CDF.
{
  // Y = X^2, X ~ U[-1,1]: f_Y(y) = sum over branches f_X(x) / |h'(x)| = 2 * (1/2) / (2 sqrt y).
  for (const y of [0.04, 0.25, 0.81]) {
    const branchSum = (2 * (1 / 2)) / (2 * Math.sqrt(y))
    check(`Ch7 branch sum equals 1/(2 sqrt y) at y = ${y}`, close(branchSum, 1 / (2 * Math.sqrt(y))))
  }

  // Clipping: W = min(X, 1/2), X ~ U[0,1]. P(W = 1/2) = P(X >= 1/2) = 1/2.
  const N = 100000
  let atoms = 0
  for (let i = 0; i < N; i++) {
    const x = (i + 0.5) / N
    if (Math.min(x, 0.5) === 0.5) atoms++
  }
  check('Ch7 clipping: P(W = 1/2) = 1/2', Math.abs(atoms / N - 0.5) < 1e-4)

  // PIT with a continuous CDF: F_X(X) is uniform. Test with exponential X (rate 1).
  // Check P(F(X) <= u) = u on a grid, using X = -log(1 - U) so F(X) = U by construction.
  const F = (x) => 1 - Math.exp(-x)
  let worst = 0
  for (let i = 1; i < 100; i++) {
    const u = i / 100
    let count = 0
    for (let j = 0; j < N; j++) {
      const v = (j + 0.5) / N
      const x = -Math.log(1 - v)
      if (F(x) <= u) count++
    }
    worst = Math.max(worst, Math.abs(count / N - u))
  }
  check('Ch7 PIT: F(X) is uniform for a continuous X (max CDF error below 0.001)', worst < 0.001, `(${worst.toFixed(5)})`)
}

// Ch8 checks: generalized quantile, exponential-from-uniform, auction revenue and posted-price optimum.
{
  // Bernoulli(0.3): F(0) = 0.7, F(1) = 1. Q(u) = 0 for u <= 0.7 and 1 for u > 0.7.
  const Q = (u) => (u <= 0.7 ? 0 : 1)
  const N = 100000
  let ones = 0
  for (let i = 0; i < N; i++) ones += Q((i + 0.5) / N)
  check('Ch8 generalized quantile of Bernoulli(0.3) gives P(Q(U) = 1) = 0.3', Math.abs(ones / N - 0.3) < 1e-4)

  // Exponential by inversion: -log(U)/lambda has mean 1/lambda. Check the integral of -log(u) on (0,1) is 1.
  let meanLog = 0
  for (let i = 0; i < N; i++) meanLog += -Math.log((i + 0.5) / N) / N
  check('Ch8 mean of -log(U) is 1 (so -log(U)/lambda has mean 1/lambda)', Math.abs(meanLog - 1) < 1e-4)

  // Endpoint form: -log1p(-U) and -log(1-U) agree away from the endpoints.
  check('Ch8 -log1p(-U) equals -log(1-U) at U = 0.3', close(-Math.log1p(-0.3), -Math.log(1 - 0.3)))

  // English auction revenue (second-highest of N uniform valuations) = (N-1)/(N+1).
  for (const n of [2, 3, 4]) {
    let rev = 0
    const M = 2000
    for (let i = 0; i < M; i++) {
      const x = (i + 0.5) / M
      rev += n * (n - 1) * (1 - x) * x ** (n - 2) * x * (1 / M)
    }
    check(`Ch8 English auction revenue with N = ${n} is (N-1)/(N+1)`, Math.abs(rev - (n - 1) / (n + 1)) < 1e-4)
  }

  // Posted price: optimum p* = (N+1)^(-1/N), profit p*(1 - p*^N). N = 2: 0.577 * 2/3 ~ 0.385; N = 3: 0.630 * 3/4 ~ 0.472.
  const profit = (n) => {
    const p = (n + 1) ** (-1 / n)
    return p * (1 - p ** n)
  }
  check('Ch8 posted-price profit at N = 2 is about 0.385', Math.abs(profit(2) - 0.385) < 5e-4, `(${profit(2).toFixed(4)})`)
  check('Ch8 posted-price profit at N = 3 is about 0.472', Math.abs(profit(3) - 0.472) < 5e-4, `(${profit(3).toFixed(4)})`)
}

// Ch9 checks: incubator moments and total variance, zero covariance without independence,
// truncated second moment of a Pareto with alpha = 1.5 grows without bound.
{
  // Incubator: N has E(N) = 2, Var(N) = 2; S | N ~ Binomial(N, 0.2).
  const p = 0.2
  const EN = 2
  const VarN = 2
  check('Ch9 incubator: Var(S) = 0.08 + 0.32 = 0.40', close(p * p * VarN, 0.08) && close(p * (1 - p) * EN, 0.32) && close(p * p * VarN + p * (1 - p) * EN, 0.4))
  check('Ch9 incubator: P(S = 3 | N = 5) is about 0.05', Math.abs(10 * p ** 3 * (1 - p) ** 2 - 0.0512) < 1e-10)

  // Markov and Chebyshev bounds for N (E = 2, Var = 2).
  check('Ch9 Markov bound P(N >= 4) <= 0.5', close(2 / 4, 0.5))
  check('Ch9 Chebyshev bound P(|N - 2| >= 2) <= 0.5', close(2 / 4, 0.5))

  // X uniform on {-1, 0, 1}, Y = X^2: Cov = 0 but P(X=0,Y=0) != P(X=0)P(Y=0).
  const xs = [-1, 0, 1]
  const EX = xs.reduce((s, x) => s + x / 3, 0)
  const EXY = xs.reduce((s, x) => s + (x * x * x) / 3, 0)
  // Cov(X, Y) = E(XY) - E(X)E(Y), with Y = X^2.
  const EY = xs.reduce((s, x) => s + (x * x) / 3, 0)
  check('Ch9 X uniform on {-1,0,1}, Y = X^2: Cov(X, Y) = E(XY) - E(X)E(Y) = 0', close(EXY - EX * EY, 0))
  // Dependence: P(X = 0, Y = 0) = 1/3, but P(X = 0) P(Y = 0) = (1/3)(1/3) = 1/9.
  const pJoint = 1 / 3
  const pProduct = (1 / 3) * (1 / 3)
  check('Ch9 X = 0 and Y = 0 are dependent: P(joint) = 1/3 differs from product 1/9', Math.abs(pJoint - pProduct) > 0.2)

  // Pareto alpha = 1.5 (x >= 1): truncated second moment alpha (M^{2-alpha} - 1)/(2 - alpha) grows without bound.
  const alpha = 1.5
  const trunc = (M) => (alpha * (M ** (2 - alpha) - 1)) / (2 - alpha)
  check('Ch9 Pareto(1.5) truncated second moment grows: value at M = 1e4 exceeds 10x value at M = 1e2', trunc(1e4) > 10 * trunc(1e2), `(${trunc(1e2).toFixed(1)} -> ${trunc(1e4).toFixed(1)})`)
}

// Ch10 checks: negative binomial in trials and failures conventions, geometric mean, Poisson mean and variance.
{
  const r = 3
  const p = 0.4
  const q = 1 - p
  const choose = (n, k) => {
    let c = 1
    for (let i = 1; i <= k; i++) c = (c * (n - k + i)) / i
    return c
  }
  // Trials X >= r: P(X = x) = C(x-1, r-1) p^r q^(x-r).
  let sumT = 0
  let meanT = 0
  for (let x = r; x <= 2000; x++) {
    const pr = choose(x - 1, r - 1) * p ** r * q ** (x - r)
    sumT += pr
    meanT += x * pr
  }
  check('Ch10 negative binomial (trials) pmf sums to one', Math.abs(sumT - 1) < 1e-9)
  check('Ch10 negative binomial (trials) mean is r/p, not rq/p', Math.abs(meanT - r / p) < 1e-6, `(${meanT.toFixed(6)} vs r/p = ${(r / p).toFixed(6)})`)
  check('Ch10 negative binomial (trials) mean differs from rq/p', Math.abs(meanT - (r * q) / p) > 1)

  // Failures Y = X - r: mean rq/p (the convention used by R's dnbinom).
  let meanF = 0
  for (let y = 0; y <= 2000; y++) meanF += y * choose(y + r - 1, y) * p ** r * q ** y
  check('Ch10 negative binomial (failures) mean is rq/p', Math.abs(meanF - (r * q) / p) < 1e-6, `(${meanF.toFixed(6)})`)

  // Geometric in failures: P(Y = y) = p q^y, mean q/p.
  let meanG = 0
  let sumG = 0
  for (let y = 0; y <= 2000; y++) {
    sumG += p * q ** y
    meanG += y * p * q ** y
  }
  check('Ch10 geometric (failures) pmf sums to one with mean q/p', Math.abs(sumG - 1) < 1e-9 && Math.abs(meanG - q / p) < 1e-6)

  // Poisson(mu): mean and variance both equal mu.
  const mu = 4
  let m1 = 0
  let m2 = 0
  let pk = Math.exp(-mu)
  for (let k = 0; k <= 200; k++) {
    if (k > 0) pk *= mu / k
    m1 += k * pk
    m2 += k * k * pk
  }
  check('Ch10 Poisson(4): mean and variance both equal 4', Math.abs(m1 - mu) < 1e-9 && Math.abs(m2 - m1 * m1 - mu) < 1e-9)
}

// Chapters 11-22 (P2 modules): each scripts/checks/chN.mjs exports runChecks(check, close).
// close(a, b, tol) returns true when |a - b| <= tol.
const closeTol = (a, b, tol = 1e-9) => Math.abs(a - b) <= tol
for (let n = 11; n <= 22; n++) {
  const mod = await import(`./checks/ch${n}.mjs`)
  console.log(`--- Ch${n} module checks`)
  mod.runChecks(check, closeTol)
}

// Exam-style problems (scripts/checks/problems-chN.mjs) and the mock final exams.
{
  const { existsSync, readFileSync } = await import('node:fs')
  const { fileURLToPath } = await import('node:url')
  const here = (p) => fileURLToPath(new URL(p, import.meta.url))
  for (let n = 1; n <= 22; n++) {
    const rel = `./checks/problems-ch${n}.mjs`
    if (!existsSync(here(rel))) { check(`Ch${n} problem checks file exists`, false); continue }
    console.log(`--- Ch${n} problem checks`)
    ;(await import(rel)).runChecks(check, closeTol)
  }
  if (existsSync(here('./checks/mock-exams.mjs'))) {
    console.log('--- Mock exam checks')
    ;(await import('./checks/mock-exams.mjs')).runChecks(check, closeTol)
  } else check('Mock exam checks file exists', false)

  // Running datasets: regenerating from the seeds must reproduce the committed statistics exactly.
  console.log('--- Running datasets')
  const { buildAll } = await import('./datasets/generate.mjs')
  const committed = readFileSync(here('../src/data/datasets/stats.ts'), 'utf8')
  const json = committed.slice(committed.indexOf('{'), committed.lastIndexOf('}') + 1)
  check('Running datasets: regenerated statistics match src/data/datasets/stats.ts', JSON.stringify(buildAll().stats) === JSON.stringify(JSON.parse(json)))
}

if (failures > 0) {
  console.log(`\n${failures} check(s) failed.`)
  process.exit(1)
}
console.log('\nAll numerical checks passed.')
