// Numeric checks for the Chapter 7 problems and running case (functions of random variables).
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
const median = (a) => { const b = [...a].sort((x, y) => x - y); const n = b.length; return n % 2 ? b[(n - 1) / 2] : (b[n / 2 - 1] + b[n / 2]) / 2 }

// Simpson integration on [a, b]
function integrate(f, a, b, n = 20000) {
  const h = (b - a) / n
  let s = f(a) + f(b)
  for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2)
  return (s * h) / 3
}

export function runChecks(check, close) {
  // p1: Y = 3X - 1, X ~ U[0,2]: density 1/6 on [-1, 5]
  check('ch7-p1 support endpoints', 3 * 0 - 1 === -1 && 3 * 2 - 1 === 5)
  check('ch7-p1 density 1/6 integrates to 1', close((1 / 3) * (1 / 2) * 6, 1, 1e-12))

  // p2: max of 4 uniforms <= 0.5
  check('ch7-p2 P(max<=0.5)=1/16', close(0.5 ** 4, 0.0625, 1e-12))

  // p3: f_X = 2x, Y = X^2 -> uniform; wrong density 2 sqrt(y) integrates to 4/3
  check('ch7-p3 F_Y(y)=y at y=0.3', close(Math.sqrt(0.3) ** 2, 0.3, 1e-12))
  check('ch7-p3 wrong density integrates to 4/3', close(integrate((y) => 2 * Math.sqrt(y), 0, 1), 4 / 3, 1e-4))
  {
    // simulation: X = sqrt(U) has density 2x; X^2 should be uniform. Mean of X^2 ~ 0.5, P(X^2<=0.3) ~ 0.3.
    // n = 200000: Monte Carlo sd of a proportion <= 0.5/sqrt(n) = 0.0011, so tol 0.005 is > 4 sd.
    const u = mulberry32(707)
    const n = 200000
    let below = 0, s = 0
    for (let i = 0; i < n; i++) { const x = Math.sqrt(u()); const y = x * x; s += y; if (y <= 0.3) below++ }
    check('ch7-p3 sim P(Y<=0.3)~0.3', close(below / n, 0.3, 0.005), `${below / n}`)
    check('ch7-p3 sim E[Y]~0.5', close(s / n, 0.5, 0.005), `${s / n}`)
  }

  // p4: sum of two uniforms
  check('ch7-p4 P(Z<=0.5)=0.125', close(integrate((z) => z, 0, 0.5), 0.125, 1e-9))
  check('ch7-p4 P(Z<=1.5)=0.875', close(integrate((z) => z, 0, 1) + integrate((z) => 2 - z, 1, 1.5), 0.875, 1e-9))
  check('ch7-p4 triangle integrates to 1', close(integrate((z) => (z <= 1 ? z : 2 - z), 0, 2, 20000), 1, 1e-6))
  {
    // n = 200000, sd of proportion near 0.125 is 0.00074; tol 0.004 > 5 sd
    const u = mulberry32(4242)
    const n = 200000
    let a = 0, b = 0
    for (let i = 0; i < n; i++) { const z = u() + u(); if (z <= 0.5) a++; if (z <= 1.5) b++ }
    check('ch7-p4 sim P(Z<=0.5)', close(a / n, 0.125, 0.004), `${a / n}`)
    check('ch7-p4 sim P(Z<=1.5)', close(b / n, 0.875, 0.004), `${b / n}`)
  }

  // p5 and running case: labor log wage -> wage, recomputed from the CSV
  const lab = readCsv('../../public/data/labor_study.csv')
  const lw = lab.map((r) => Number(r.log_wage))
  const w = lw.map(Math.exp)
  check('ch7-p5 mean log wage 2.7211', close(mean(lw), 2.7211, 5e-5), `${mean(lw)}`)
  check('ch7-p5 sd log wage 0.4968', close(sd(lw), 0.4968, 5e-5), `${sd(lw)}`)
  check('ch7-p5 median log wage 2.698', close(median(lw), 2.698, 5e-4), `${median(lw)}`)
  check('ch7-p5 median wage = exp(median log wage) ~ 14.85', close(median(w), 14.85, 0.005) && close(Math.exp(median(lw)), median(w), 1e-3), `${median(w)}`)
  check('ch7-p5 exp(mean log) ~ 15.20', close(Math.exp(2.721), 15.20, 0.005))
  check('ch7-p5 sample mean wage ~ 17.27', close(mean(w), 17.27, 0.005), `${mean(w)}`)
  check('ch7-p5 Jensen: mean wage > exp(mean log)', mean(w) > Math.exp(mean(lw)))
  check('ch7-p5 lognormal mean exp(2.7211+0.4968^2/2) ~ 17.19', close(Math.exp(2.7211 + 0.4968 ** 2 / 2), 17.19, 0.005))
  check('ch7-p5 exponent 2.8445', close(2.7211 + 0.4968 ** 2 / 2, 2.8445, 5e-5))
  check('ch7-p5 correction ~13%', close(Math.exp(0.4968 ** 2 / 2) - 1, 0.13, 0.005))
  check('ch7-p5 cents shift 4.605 -> 7.326', close(Math.log(100), 4.605, 5e-4) && close(2.7211 + Math.log(100), 7.326, 5e-4))
  {
    const lc = w.map((x) => Math.log(100 * x))
    check('ch7-p5 sd unchanged by cents', close(sd(lc), sd(lw), 1e-9))
  }
  // running case: share of workers whose wage is above the mean wage
  const shareAboveMean = w.filter((x) => x > mean(w)).length / w.length
  check('ch7 case share above mean wage ~0.384', close(shareAboveMean, 0.384, 0.0005), `${shareAboveMean}`)

  // p6: three exponential(1) lifetimes
  check('ch7-p6 E[min]=1/3', close(integrate((y) => y * 3 * Math.exp(-3 * y), 0, 40), 1 / 3, 1e-6))
  check('ch7-p6 P(max<=1) ~ 0.253', close((1 - Math.exp(-1)) ** 3, 0.2526, 5e-4))
  check('ch7-p6 max density integrates to 1', close(integrate((y) => 3 * (1 - Math.exp(-y)) ** 2 * Math.exp(-y), 0, 40), 1, 1e-6))
  check('ch7-p6 1-e^-1 ~ 0.632', close(1 - Math.exp(-1), 0.632, 5e-4))

  // p7: Bernoulli(1/2): F(X) in {1/2, 1}
  const Fb = (x) => (x < 0 ? 0 : x < 1 ? 0.5 : 1)
  check('ch7-p7 F(0)=1/2, F(1)=1', Fb(0) === 0.5 && Fb(1) === 1)
  check('ch7-p7 P(F(X)<=0.4)=0 not 0.4', [0, 1].filter((x) => Fb(x) <= 0.4).length === 0)

  // chapter text: mean of max of 5 uniforms = 5/6
  check('ch7 text E[max of 5 U] = 5/6', close(integrate((y) => 5 * y ** 5, 0, 1), 5 / 6, 1e-9))

  // intuition boxes
  check('ch7 box 0.8^5 ~ 0.33', close(0.8 ** 5, 0.33, 0.005))
  check('ch7 box min of 5 U at 0.5: 0.969 vs 0.031', close(1 - 0.5 ** 5, 0.969, 5e-4) && close(0.5 ** 5, 0.031, 5e-4))
  check('ch7 box Y=2X wrong density area 2, right 1', close(1 * 2, 2, 0) && close(0.5 * 2, 1, 0))
}
