// Numeric checks for the Chapter 8 problems and running case (transformations, moments, auctions).
// Plain Node ES module. Exact arithmetic where possible; simulations use mulberry32 with a fixed seed.
import fs from 'node:fs'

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

// Inverse standard normal CDF (Acklam's rational approximation, relative error < 1.2e-9).
function normInv(p) {
  const a = [-3.969683028665376e1, 2.209460984245205e2, -2.759285104469687e2, 1.38357751867269e2, -3.066479806614716e1, 2.506628277459239]
  const b = [-5.447609879822406e1, 1.615858368580409e2, -1.556989798598866e2, 6.680131188771972e1, -1.328068155288572e1]
  const c = [-7.784894002430293e-3, -3.223964580411365e-1, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783]
  const d = [7.784695709041462e-3, 3.224671290700398e-1, 2.445134137142996, 3.754408661907416]
  const pl = 0.02425
  if (p < pl) {
    const q = Math.sqrt(-2 * Math.log(p))
    return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1)
  }
  if (p > 1 - pl) return -normInv(1 - p)
  const q = p - 0.5
  const r = q * q
  return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1)
}

function readCsv(rel) {
  const text = fs.readFileSync(new URL(rel, import.meta.url), 'utf8').trim()
  const lines = text.split(/\r?\n/)
  const head = lines[0].split(',')
  return lines.slice(1).map((l) => {
    const v = l.split(',')
    const o = {}
    head.forEach((k, i) => { o[k] = v[i] })
    return o
  })
}
const mean = (a) => a.reduce((s, x) => s + x, 0) / a.length
const sd = (a) => { const m = mean(a); return Math.sqrt(a.reduce((s, x) => s + (x - m) ** 2, 0) / (a.length - 1)) }
// Type-7 (R default) quantile
const quantile = (a, p) => { const b = [...a].sort((x, y) => x - y); const h = (b.length - 1) * p; const lo = Math.floor(h); return b[lo] + (h - lo) * ((b[lo + 1] ?? b[lo]) - b[lo]) }

function integrate(f, a, b, n = 20000) {
  const h = (b - a) / n
  let s = f(a) + f(b)
  for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2)
  return (s * h) / 3
}

export function runChecks(check, close) {
  // p1
  check('ch8-p1 P(Y>1)=e^-3', close(Math.exp(-3), 0.0498, 5e-5))
  {
    // sd of proportion ~0.0498: sqrt(.0498*.95/200000)=0.00049; tol 0.002 > 4 sd
    const u = mulberry32(81)
    const n = 200000
    let k = 0
    for (let i = 0; i < n; i++) if (-Math.log(1 - u()) / 3 > 1) k++
    check('ch8-p1 sim', close(k / n, Math.exp(-3), 0.002), `${k / n}`)
  }

  // p2: f = 3x^2
  check('ch8-p2 median 2^(-1/3) ~ 0.794', close(Math.cbrt(0.5), 0.794, 5e-4))
  check('ch8-p2 mean 3/4', close(integrate((x) => 3 * x ** 3, 0, 1), 0.75, 1e-9))

  // p3: Pareto alpha = 2
  const Q = (u) => (1 - u) ** -0.5
  check('ch8-p3 Q(0.19) ~ 1.111', close(Q(0.19), 1.111, 5e-4))
  check('ch8-p3 Q(0.75) = 2', close(Q(0.75), 2, 1e-12))
  check('ch8-p3 Q(0.96) = 5', close(Q(0.96), 5, 1e-9))
  check('ch8-p3 median sqrt2', close(Q(0.5), Math.SQRT2, 1e-12))
  // mean: int_1^inf 2 x^-2 dx = 2; substitute x = 1/t: int_0^1 2 dt = 2
  check('ch8-p3 mean 2', close(integrate((t) => 2, 0, 1), 2, 1e-9))

  // p4 and running case: household reported income, recomputed from the CSV
  const hh = readCsv('../../public/data/household_survey.csv').filter((r) => r.income_reported !== 'NA' && r.income_reported !== '')
  const inc = hh.map((r) => Number(r.income_reported))
  const li = inc.map(Math.log)
  check('ch8-p4 n reported 1928', inc.length === 1928, `${inc.length}`)
  check('ch8-p4 mean log income 6.545', close(mean(li), 6.545, 5e-4), `${mean(li)}`)
  check('ch8-p4 sd log income 0.598', close(sd(li), 0.598, 5e-4), `${sd(li)}`)
  check('ch8-p4 observed median 694.0', close(quantile(inc, 0.5), 694.0, 0.05), `${quantile(inc, 0.5)}`)
  check('ch8-p4 observed p90 ~1507', close(quantile(inc, 0.9), 1507, 1), `${quantile(inc, 0.9)}`)
  check('ch8-p4 observed mean 832.2', close(mean(inc), 832.2, 0.05), `${mean(inc)}`)
  check('ch8-p4 Phi^-1(0.9) = 1.2816', close(normInv(0.9), 1.2816, 5e-5))
  check('ch8-p4 Q(0.5) ~ 695.8', close(Math.exp(6.545), 695.8, 0.05))
  check('ch8-p4 exponent 7.311', close(6.545 + 0.598 * 1.2816, 7.311, 5e-4))
  check('ch8-p4 Q(0.9) ~ 1497', close(Math.exp(6.545 + 0.598 * 1.2816), 1497, 1))
  check('ch8-p4 exponent 6.724', close(6.545 + 0.598 ** 2 / 2, 6.724, 5e-4))
  check('ch8-p4 model mean ~ 832.0', close(Math.exp(6.545 + 0.598 ** 2 / 2), 832.0, 0.05))
  check('ch8-p4 mean/median ~ 1.20', close(Math.exp(0.598 ** 2 / 2), 1.196, 5e-4))
  check('ch8-p4 model mean below population mean 849.8', Math.exp(6.545 + 0.598 ** 2 / 2) < 849.8)
  {
    // Inverse-CDF simulation of 100000 incomes. The log has sd 0.598, so the sd of the simulated mean log is
    // 0.0019; median within 1% (tol 7) is > 3.5 sd. The mean of a lognormal has sd ~ 832*0.65/sqrt(1e5) = 1.7; tol 7 > 4 sd.
    const u = mulberry32(2023)
    const n = 100000
    const sims = []
    for (let i = 0; i < n; i++) sims.push(Math.exp(6.545 + 0.598 * normInv(u())))
    const m = quantile(sims, 0.5)
    check('ch8 case sim median ~ 695.8', close(m, 695.8, 7), `${m}`)
    check('ch8 case sim mean ~ 832.0', close(mean(sims), 832.0, 7), `${mean(sims)}`)
    check('ch8 case sim p90 ~ 1497', close(quantile(sims, 0.9), 1497, 20), `${quantile(sims, 0.9)}`)
  }

  // p5: N = 4 auction
  const N = 4
  const p = (N + 1) ** (-1 / N)
  check('ch8-p5 p* ~ 0.669', close(p, 0.669, 5e-4))
  check('ch8-p5 profit ~ 0.535', close(p * (1 - p ** N), 0.535, 5e-4))
  check('ch8-p5 profit = 0.8 p*', close(p * (1 - p ** N), 0.8 * p, 1e-12))
  check('ch8-p5 English 0.6', close((N - 1) / (N + 1), 0.6, 1e-12))
  check('ch8-p5 E[max] 0.8', close(integrate((x) => x * N * x ** (N - 1), 0, 1), 0.8, 1e-9))
  {
    // simulate second-highest of 4 uniforms; sd of each draw < 0.2, n = 100000 -> sd of mean < 0.0007; tol 0.004
    const u = mulberry32(44)
    const n = 100000
    let s = 0
    for (let i = 0; i < n; i++) { const v = [u(), u(), u(), u()].sort((a, b) => a - b); s += v[2] }
    check('ch8-p5 sim price 0.6', close(s / n, 0.6, 0.004), `${s / n}`)
  }

  // p6: exponential rate 0.5
  check('ch8-p6 mean 2', close(integrate((y) => y * 0.5 * Math.exp(-0.5 * y), 0, 120), 2, 1e-6))
  check('ch8-p6 median 1.386', close(2 * Math.log(2), 1.386, 5e-4))
  check('ch8-p6 P(Y>2) 0.368', close(Math.exp(-1), 0.368, 5e-4))
  check('ch8-p6 u for mean 0.632', close(1 - Math.exp(-1), 0.632, 5e-4) && close(-Math.log(Math.exp(-1)) / 0.5, 2, 1e-12))

  // p7: second-highest CDF and mean
  const G = (x, n) => x ** n + n * x ** (n - 1) * (1 - x)
  const g = (x, n) => n * (n - 1) * (1 - x) * x ** (n - 2)
  check('ch8-p7 G derivative = g at x=0.6, N=5', close((G(0.6 + 1e-6, 5) - G(0.6 - 1e-6, 5)) / 2e-6, g(0.6, 5), 1e-6))
  check('ch8-p7 E = 2/3 for N=5', close(integrate((x) => x * g(x, 5), 0, 1), 2 / 3, 1e-9))

  // chapter text: N=2 and N=3 comparisons
  const prof = (n) => { const q = (n + 1) ** (-1 / n); return q * n / (n + 1) }
  check('ch8 text N=2 posted 0.385 > auction 1/3', close(prof(2), 0.385, 5e-4) && prof(2) > 1 / 3)
  check('ch8 text N=3 posted 0.472 < auction 0.5', close(prof(3), 0.472, 5e-4) && prof(3) < 0.5)
  check('ch8 text lambda=2 median ln2/2 ~ 0.347', close(Math.log(2) / 2, 0.347, 5e-4))

  // intuition boxes
  check('ch8 box e^-1 ~ 0.37 and e^-3 ~ 0.05', close(Math.exp(-1), 0.37, 0.005) && close(Math.exp(-3), 0.05, 0.001))
  check('ch8 box N=3 highest 3/4 vs price 1/2', close(3 / 4, 0.75, 0) && close((3 - 1) / (3 + 1), 0.5, 0))
  check('ch8 case reported n = 2000 - 72', 2000 - 72 === 1928)
}
