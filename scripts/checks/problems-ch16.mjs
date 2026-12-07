// Numeric checks for the Chapter 16 problems and running-case numbers.
// Plain Node ES module, no dependencies. Recomputes running-case numbers from
// public/data/labor_study.csv with a small OLS solver (normal equations, Gauss-Jordan).
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const here = path.dirname(fileURLToPath(import.meta.url))
const csvPath = path.join(here, '..', '..', 'public', 'data', 'labor_study.csv')

function loadLabor() {
  const lines = fs.readFileSync(csvPath, 'utf8').trim().split(/\r?\n/)
  const head = lines[0].split(',')
  return lines.slice(1).map(l => {
    const r = l.split(',')
    const o = {}
    head.forEach((k, i) => { o[k] = +r[i] })
    return o
  })
}
function solve(A, b) {
  const n = A.length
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
  const k = X[0].length
  const A = Array.from({ length: k }, () => Array(k).fill(0)), b = Array(k).fill(0)
  X.forEach((x, i) => { for (let a = 0; a < k; a++) { b[a] += x[a] * y[i]; for (let c = 0; c < k; c++) A[a][c] += x[a] * x[c] } })
  const beta = solve(A, b)
  const e = X.map((x, i) => y[i] - x.reduce((s, v, j) => s + v * beta[j], 0))
  const ssr = e.reduce((s, v) => s + v * v, 0)
  const ym = y.reduce((s, v) => s + v, 0) / y.length
  const sst = y.reduce((s, v) => s + (v - ym) ** 2, 0)
  return { b: beta, e, ssr, sst, r2: 1 - ssr / sst, XtX: A }
}
const mean = a => a.reduce((s, v) => s + v, 0) / a.length

export function runChecks(check, close) {
  // p1: x = (0,1,2,3), y = (1,3,2,6)
  {
    const x = [0, 1, 2, 3], y = [1, 3, 2, 6]
    const f = ols(x.map(v => [1, v]), y)
    check('ch16-p1 b1 = 1.4, b0 = 0.9', close(f.b[1], 1.4, 1e-12) && close(f.b[0], 0.9, 1e-12))
    check('ch16-p1 residuals 0.1, 0.7, -1.7, 0.9', [0.1, 0.7, -1.7, 0.9].every((v, i) => close(f.e[i], v, 1e-12)))
    check('ch16-p1 SSR = 4.2, SST = 14, R2 = 0.7', close(f.ssr, 4.2, 1e-12) && close(f.sst, 14, 1e-12) && close(f.r2, 0.7, 1e-12))
    const r = 7 / Math.sqrt(5 * 14)
    check('ch16-p1 R2 equals squared correlation', close(r * r, 0.7, 1e-12))
  }
  // p3: bivariate inference from summaries: n = 27, Sxx = 50, xbar = 2, b1 = 0.6, SSR = 100
  {
    const n = 27, Sxx = 50, xbar = 2, b1 = 0.6, SSR = 100
    const s2 = SSR / (n - 2)
    const se1 = Math.sqrt(s2 / Sxx)
    check('ch16-p3a sigma2 hat = 4, se = 0.2828, t = 2.121', close(s2, 4, 1e-12) && close(se1, 0.2828, 5e-5) && close(b1 / se1, 2.121, 5e-4))
    const sumx2 = Sxx + n * xbar * xbar
    check('ch16-p3b sum x^2 = 158, Var(b0) = 0.468', sumx2 === 158 && close(s2 * sumx2 / (n * Sxx), 0.468, 5e-4))
    check('ch16-p3c Cov(b0,b1) = -0.16', close(-xbar * s2 / Sxx, -0.16, 1e-12))
    const SSM = b1 * b1 * Sxx, SST = SSM + SSR
    const R2 = SSM / SST
    check('ch16-p3d SSM = 18, SST = 118, R2 = 0.1525', close(SSM, 18, 1e-12) && close(SST, 118, 1e-12) && close(R2, 0.1525, 5e-5))
    check('ch16-p3d F = (n-2)R2/(1-R2) = 4.5 = t^2', close((n - 2) * R2 / (1 - R2), 4.5, 1e-9) && close((b1 / se1) ** 2, 4.5, 1e-9))
  }
  // p6: matrix OLS, x = (0,0,1,1), y = (2,4,5,9)
  {
    const X = [[1, 0], [1, 0], [1, 1], [1, 1]], y = [2, 4, 5, 9]
    const f = ols(X, y)
    check('ch16-p6 XtX = [[4,2],[2,2]]', f.XtX[0][0] === 4 && f.XtX[0][1] === 2 && f.XtX[1][1] === 2)
    check('ch16-p6 beta = (3, 4)', close(f.b[0], 3, 1e-12) && close(f.b[1], 4, 1e-12))
    check('ch16-p6 SSR = 10, sigma2 hat = 5', close(f.ssr, 10, 1e-12) && close(f.ssr / 2, 5, 1e-12))
    const inv = [[0.5, -0.5], [-0.5, 1]]
    const prod = [[4 * inv[0][0] + 2 * inv[1][0], 4 * inv[0][1] + 2 * inv[1][1]], [2 * inv[0][0] + 2 * inv[1][0], 2 * inv[0][1] + 2 * inv[1][1]]]
    check('ch16-p6 inverse is correct', close(prod[0][0], 1, 1e-12) && close(prod[0][1], 0, 1e-12) && close(prod[1][0], 0, 1e-12) && close(prod[1][1], 1, 1e-12))
    check('ch16-p6 se(b1) = sqrt(5) = 2.236, se(b0) = sqrt(2.5) = 1.581', close(Math.sqrt(5 * 1), 2.236, 5e-4) && close(Math.sqrt(5 * 0.5), 1.581, 5e-4))
    // add z = 1 - x: X'X becomes singular
    const Z = X.map(r => [r[0], r[1], 1 - r[1]])
    const A = [0, 1, 2].map(a => [0, 1, 2].map(c => Z.reduce((s, r) => s + r[a] * r[c], 0)))
    const det = A[0][0] * (A[1][1] * A[2][2] - A[1][2] * A[2][1]) - A[0][1] * (A[1][0] * A[2][2] - A[1][2] * A[2][0]) + A[0][2] * (A[1][0] * A[2][1] - A[1][1] * A[2][0])
    check('ch16-p6d dummy trap: det(XtX) = 0', close(det, 0, 1e-12))
  }
  // p7: [(X'X)^{-1}]_22 = 1/Sxx, numeric instance x = (0,1,2,3)
  {
    const x = [0, 1, 2, 3], n = 4
    const sx = x.reduce((s, v) => s + v, 0), sxx = x.reduce((s, v) => s + v * v, 0)
    const Sxx = sxx - sx * sx / n
    check('ch16-p7 n/(n sum x^2 - (sum x)^2) = 1/Sxx', close(n / (n * sxx - sx * sx), 1 / Sxx, 1e-12))
    check('ch16-p7 [(XtX)^-1]_11 = sum x^2/(n Sxx)', close(sxx / (n * sxx - sx * sx), sxx / (n * Sxx), 1e-12))
  }

  // Running case, p2, p4, p5: labor study
  const D = loadLabor()
  const y = D.map(d => d.log_wage)
  check('ch16 RC n = 3000', D.length === 3000)
  const full = ols(D.map(d => [1, d.educ, d.exper, d.exper ** 2, d.female]), y)
  check('ch16 RC Mincer coefficients 0.1104, 0.0293, -0.00044, -0.1128', close(full.b[1], 0.1104, 5e-5) && close(full.b[2], 0.0293, 5e-5) && close(full.b[3], -0.00044, 5e-6) && close(full.b[4], -0.1128, 5e-5))
  check('ch16 RC Mincer R2 = 0.290, SSR = 525.24', close(full.r2, 0.290, 5e-4) && close(full.ssr, 525.24, 0.005))
  const sigma = Math.sqrt(full.ssr / (3000 - 5))
  check('ch16 RC sigma hat = 0.419', close(sigma, 0.419, 5e-4))
  // FWL for educ
  const others = D.map(d => [1, d.exper, d.exper ** 2, d.female])
  const aux = ols(others, D.map(d => d.educ))
  const yres = ols(others, y)
  const num = aux.e.reduce((s, v, i) => s + v * yres.e[i], 0), den = aux.e.reduce((s, v) => s + v * v, 0)
  check('ch16 RC FWL slope equals Mincer educ coefficient', close(num / den, full.b[1], 1e-9))
  check('ch16 RC FWL using y (not residualised) gives the same slope', close(aux.e.reduce((s, v, i) => s + v * y[i], 0) / den, full.b[1], 1e-9))
  check('ch16 RC auxiliary R2 of educ on the others = 0.0002', close(aux.r2, 0.0002, 5e-5))
  check('ch16 RC classical se(educ) = sigma / sqrt(residual SS of educ) = 0.00382', close(sigma / Math.sqrt(den), 0.00382, 5e-6))
  const short = ols(D.map(d => [1, d.educ]), y)
  check('ch16 RC short slope 0.110', close(short.b[1], 0.110, 5e-4))
  // p2: female dummy alone
  const fem = ols(D.map(d => [1, d.female]), y)
  const mMen = mean(D.filter(d => d.female === 0).map(d => d.log_wage)), mWomen = mean(D.filter(d => d.female === 1).map(d => d.log_wage))
  check('ch16-p2 men mean 2.7821, women mean 2.6600', close(mMen, 2.7821, 5e-5) && close(mWomen, 2.6600, 5e-5))
  check('ch16-p2 dummy coefficient = difference in means = -0.1221', close(fem.b[1], mWomen - mMen, 1e-9) && close(fem.b[1], -0.1221, 5e-5) && close(fem.b[0], mMen, 1e-9))
  // p4
  check('ch16-p4a exp(0.1104) - 1 = 0.1167', close(Math.exp(0.1104) - 1, 0.1167, 5e-5))
  check('ch16-p4b marginal return to experience at 10 years = 0.0205', close(0.0293 + 2 * (-0.00044) * 10, 0.0205, 5e-5))
  check('ch16-p4b peak at 33.3 years', close(0.0293 / (2 * 0.00044), 33.3, 0.05))
  check('ch16-p4b max experience in data <= 30', Math.max(...D.map(d => d.exper)) <= 30)
  check('ch16-p4c 95% CI (0.1029, 0.1179)', close(0.1104 - 1.96 * 0.00382, 0.1029, 5e-5) && close(0.1104 + 1.96 * 0.00382, 0.1179, 5e-5))
  // p5: F test of exper and exper^2
  const restr = ols(D.map(d => [1, d.educ, d.female]), y)
  check('ch16-p5 restricted SSR = 584.77', close(restr.ssr, 584.77, 0.005))
  const F = ((restr.ssr - full.ssr) / 2) / (full.ssr / 2995)
  check('ch16-p5 F = 169.7', close(F, 169.7, 0.05))
  check('ch16-p5 F from rounded table = 169.7', close(((584.77 - 525.24) / 2) / (525.24 / 2995), 169.7, 0.05))
  check('ch16-p5 5% critical value approx 3.00 (chi-square(2)/2 limit = 2.996)', close(-2 * Math.log(0.05) / 2, 2.996, 5e-4))
  check('ch16 RC overall F = 306.5', close((full.r2 / 4) / ((1 - full.r2) / 2995), 306.5, 0.1))
}
