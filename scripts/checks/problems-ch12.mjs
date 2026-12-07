// Numeric checks for the Chapter 12 problem set and running-case numbers.
// Exact arithmetic where possible; a seeded simulation checks the order-statistic moments;
// running-case values are recomputed from public/data/household_survey.csv.
import { readFileSync } from 'node:fs'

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

function loadRows() {
  const url = new URL('../../public/data/household_survey.csv', import.meta.url)
  const lines = readFileSync(url, 'utf8').trim().split(/\r?\n/)
  const head = lines[0].split(',')
  return lines.slice(1).map(l => {
    const v = l.split(',')
    const o = {}
    head.forEach((h, i) => { o[h] = v[i] })
    return o
  })
}

export function runChecks(check, close) {
  // p1
  check('ch12-p1 MSE(A) = 12, MSE(B) = 5 + 4 = 9', close(12 + 0, 12, 1e-12) && close(5 + 2 ** 2, 9, 1e-12))
  // p2
  check('ch12-p2 lambda-hat = 1/3', close(1 / ((2 + 4 + 1 + 5) / 4), 1 / 3, 1e-12))
  // p3 exact
  const n = 5
  const varMax = n / ((n + 1) ** 2 * (n + 2))
  const mseMax = varMax + 1 / (n + 1) ** 2
  check('ch12-p3 MSE(max) = 2/((n+1)(n+2)) = 0.0476 at n = 5', close(mseMax, 2 / ((n + 1) * (n + 2)), 1e-12) && close(mseMax, 0.0476, 0.00005))
  check('ch12-p3 MSE(2 Xbar) = 1/15 = 0.0667', close(1 / (3 * n), 0.0667, 0.00005))
  check('ch12-p3 Var(corrected max) = ((n+1)/n)^2 Var(max) = 1/(n(n+2)) = 0.0286',
    close(((n + 1) / n) ** 2 * varMax, 1 / (n * (n + 2)), 1e-12) && close(1 / 35, 0.0286, 0.00005))
  // p3 simulation: theta = 1, n = 5, 200000 replications.
  // SD of max is about 0.14, so the MC standard error of its mean is 0.14/sqrt(2e5) = 3e-4; tolerance 0.002.
  {
    const u = mulberry32(1212)
    const R = 200000
    let sm = 0, sm2 = 0
    for (let r = 0; r < R; r++) {
      let mx = 0
      for (let i = 0; i < n; i++) { const x = u(); if (x > mx) mx = x }
      sm += mx
      sm2 += (mx - 1) ** 2
    }
    check('ch12-p3 simulated E(max) = 5/6', close(sm / R, 5 / 6, 0.002), `got ${sm / R}`)
    check('ch12-p3 simulated MSE(max) = 2/42', close(sm2 / R, 2 / 42, 0.002), `got ${sm2 / R}`)
  }
  // p4 and running case 1
  const rows = loadRows()
  const inc = rows.filter(r => r.income_reported !== 'NA').map(r => Number(r.income_reported))
  const N = inc.length
  const mean = inc.reduce((a, b) => a + b, 0) / N
  const s = [...inc].sort((a, b) => a - b)
  const med = N % 2 ? s[(N - 1) / 2] : (s[N / 2 - 1] + s[N / 2]) / 2
  check('ch12-p4 72 missing of 2000', rows.length === 2000 && 2000 - N === 72)
  check('ch12-p4 observed mean 832.2', close(mean, 832.2, 0.05), `got ${mean}`)
  check('ch12-p4 observed median 694.0', close(med, 694.0, 0.05), `got ${med}`)
  check('ch12-p4 mean bias -17.6 = -2.1%', close(832.2 - 849.8, -17.6, 1e-9) && close(-17.6 / 849.8, -0.021, 0.0005))
  check('ch12-p4 median bias -4.2 = -0.6%', close(694.0 - 698.2, -4.2, 1e-9) && close(-4.2 / 698.2, -0.006, 0.0005))
  // Running case 2: lognormal MLE from the reported incomes
  const li = inc.map(Math.log)
  const muHat = li.reduce((a, b) => a + b, 0) / N
  const s2Hat = li.reduce((a, x) => a + (x - muHat) ** 2, 0) / N
  check('ch12 running case: mu-hat 6.545, sigma2-hat 0.357', close(muHat, 6.545, 0.0005) && close(s2Hat, 0.357, 0.0005))
  check('ch12 running case: exp(mu-hat) = 695.6', close(Math.exp(muHat), 695.6, 0.05))
  check('ch12 running case: exp(mu-hat + sigma2-hat/2) = 831.6', close(Math.exp(muHat + s2Hat / 2), 831.6, 0.05))
  // p5
  check('ch12-p5 lambda-hat = 2, e^-2 = 0.135', close((0 + 2 + 1 + 3 + 4) / 5, 2, 1e-12) && close(Math.exp(-2), 0.135, 0.0005))
  const visits = rows.map(r => Number(r.clinic_visits))
  const vm = visits.reduce((a, b) => a + b, 0) / visits.length
  const zero = visits.filter(v => v === 0).length / visits.length
  check('ch12-p5 clinic mean 1.73 and zero share 0.2545 from CSV', close(vm, 1.73, 0.005) && close(zero, 0.2545, 0.0005))
  check('ch12-p5 implied zero share e^-1.73 = 0.177', close(Math.exp(-1.73), 0.177, 0.0005))
  // p6
  const x = [2.3, 2.9, 2.6, 2.1]
  check('ch12-p6 MLE set [2.4, 2.6]', close(Math.max(...x) - 0.5, 2.4, 1e-9) && close(Math.min(...x) + 0.5, 2.6, 1e-9))
  check('ch12-p6 MoM 2.475 inside the set', close(x.reduce((a, b) => a + b, 0) / 4, 2.475, 1e-9))
  // p7 enumeration on {0, 4}, n = 2
  const samples = [[0, 0], [0, 4], [4, 0], [4, 4]]
  const S2 = samples.map(([a, b]) => { const m = (a + b) / 2; return ((a - m) ** 2 + (b - m) ** 2) / 1 })
  check('ch12-p7 E(S^2) = 4', close(S2.reduce((a, b) => a + b, 0) / 4, 4, 1e-12))
  check('ch12-p7 E(S) = sqrt(8)/2 = 1.414 < 2', close(S2.map(Math.sqrt).reduce((a, b) => a + b, 0) / 4, Math.sqrt(8) / 2, 1e-12) && close(Math.sqrt(8) / 2, 1.414, 0.0005))
}
