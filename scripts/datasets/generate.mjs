// Running datasets for the DASS companion textbook.
//
// All three datasets are SYNTHETIC. Each is generated from a stated data-generating
// process (DGP) with a fixed seed, so every number quoted in the book can be recomputed
// and every "true" parameter is known exactly.
//
//   node scripts/datasets/generate.mjs          writes public/data/*.csv and src/data/datasets/stats.ts
//   import { buildAll } from './generate.mjs'   returns { data, stats } without writing (used by checks)

import { writeFileSync, mkdirSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

// ---------------------------------------------------------------- random numbers
function mulberry32(seed) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
function makeRng(seed) {
  const u = mulberry32(seed)
  let spare = null
  const normal = (mu = 0, sd = 1) => {
    if (spare !== null) { const z = spare; spare = null; return mu + sd * z }
    let x, y, s
    do { x = 2 * u() - 1; y = 2 * u() - 1; s = x * x + y * y } while (s === 0 || s >= 1)
    const m = Math.sqrt((-2 * Math.log(s)) / s)
    spare = y * m
    return mu + sd * x * m
  }
  const poisson = (lambda) => {
    const L = Math.exp(-lambda); let k = 0; let p = 1
    do { k++; p *= u() } while (p > L)
    return k - 1
  }
  const bernoulli = (p) => (u() < p ? 1 : 0)
  const shuffle = (arr) => { for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(u() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]] } return arr }
  return { u, normal, poisson, bernoulli, shuffle }
}

// ---------------------------------------------------------------- small stats helpers
const mean = (a) => a.reduce((s, v) => s + v, 0) / a.length
const variance = (a) => { const m = mean(a); return a.reduce((s, v) => s + (v - m) ** 2, 0) / (a.length - 1) }
const sd = (a) => Math.sqrt(variance(a))
const quantile = (a, q) => { const s = [...a].sort((x, y) => x - y); const h = (s.length - 1) * q; const lo = Math.floor(h); return s[lo] + (h - lo) * (s[Math.min(lo + 1, s.length - 1)] - s[lo]) }
const round = (v, d = 4) => Number(v.toFixed(d))

// OLS via normal equations. X rows include the intercept column. Returns coefficients,
// classical and HC1 robust standard errors, and (optionally) cluster-robust SEs.
function solve(A, b) {
  const n = A.length; const M = A.map((r, i) => [...r, b[i]])
  for (let c = 0; c < n; c++) {
    let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r
    ;[M[c], M[p]] = [M[p], M[c]]
    for (let r = 0; r < n; r++) if (r !== c) { const f = M[r][c] / M[c][c]; for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k] }
  }
  return M.map((r, i) => r[n] / r[i])
}
function invert(A) { const n = A.length; return Array.from({ length: n }, (_, j) => solve(A, A.map((_, i) => (i === j ? 1 : 0)))).map((col, j, cols) => cols.map(c => c[j])) }
function ols(X, y, clusters = null) {
  const n = X.length; const k = X[0].length
  const XtX = Array.from({ length: k }, (_, i) => Array.from({ length: k }, (_, j) => X.reduce((s, r) => s + r[i] * r[j], 0)))
  const Xty = Array.from({ length: k }, (_, i) => X.reduce((s, r, t) => s + r[i] * y[t], 0))
  const b = solve(XtX, Xty)
  const e = y.map((v, t) => v - X[t].reduce((s, x, i) => s + x * b[i], 0))
  const s2 = e.reduce((s, v) => s + v * v, 0) / (n - k)
  const Inv = invert(XtX)
  const se = Inv.map((r, i) => Math.sqrt(s2 * r[i]))
  // HC1 robust
  const meat = Array.from({ length: k }, () => Array(k).fill(0))
  X.forEach((r, t) => { for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) meat[i][j] += e[t] ** 2 * r[i] * r[j] })
  const sandwich = (Mt, scale) => Inv.map((_, i) => Math.sqrt(scale * Inv[i].reduce((s, a, p) => s + a * Mt[p].reduce((s2, m, q) => s2 + m * Inv[q][i], 0), 0)))
  const seRobust = sandwich(meat, n / (n - k))
  let seCluster = null
  if (clusters) {
    const G = new Map()
    X.forEach((r, t) => { const g = clusters[t]; if (!G.has(g)) G.set(g, Array(k).fill(0)); const v = G.get(g); for (let i = 0; i < k; i++) v[i] += r[i] * e[t] })
    const mc = Array.from({ length: k }, () => Array(k).fill(0))
    for (const v of G.values()) for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) mc[i][j] += v[i] * v[j]
    const g = G.size
    seCluster = sandwich(mc, (g / (g - 1)) * ((n - 1) / (n - k)))
  }
  const ybar = mean(y); const tss = y.reduce((s, v) => s + (v - ybar) ** 2, 0)
  const r2 = 1 - e.reduce((s, v) => s + v * v, 0) / tss
  return { b, se, seRobust, seCluster, r2, n, resid: e }
}

// ---------------------------------------------------------------- dataset A: household survey
// "Riverton Household Survey": 40 villages x 50 households. Villages 1-16 are urban.
function householdSurvey() {
  const r = makeRng(1401)
  const rows = []
  const villageEffect = Array.from({ length: 40 }, () => r.normal(0, 0.15))
  for (let v = 0; v < 40; v++) {
    const urban = v < 16 ? 1 : 0
    for (let h = 0; h < 50; h++) {
      const school = Math.max(0, Math.min(16, Math.round(urban ? r.normal(10, 3) : r.normal(6, 3))))
      const logInc = Math.log(600) + 0.4 * urban + 0.06 * (school - 8) + villageEffect[v] + r.normal(0, 0.45)
      const income = Math.exp(logInc)
      const hhSize = 1 + r.poisson(3.2)
      const consumption = Math.max(40, 150 + 0.7 * income - 0.00005 * income ** 2 + r.normal(0, 60))
      const visits = r.poisson(1.5 * Math.exp(r.normal(0, 0.6)))
      const savings = r.bernoulli(urban ? 0.45 : 0.25)
      rows.push({ id: rows.length + 1, village: v + 1, urban, school_head: school, hh_size: hhSize, income, consumption, clinic_visits: visits, savings_account: savings })
    }
  }
  // Missing income: richer households refuse more often (not missing at random).
  const p90 = quantile(rows.map(d => d.income), 0.9)
  for (const d of rows) { const pm = d.income > p90 ? 0.2 : 0.02; d.income_reported = r.u() < pm ? null : d.income }
  return rows
}

// ---------------------------------------------------------------- dataset B: school RCT
// "Reading Boost" trial: 60 schools x 40 students, randomized in pairs of schools.
export function readingRct(seed = 1456) {
  const r = makeRng(seed)
  const schoolSd = 10 * Math.sqrt(0.15); const indSd = 10 * Math.sqrt(0.85)
  const schools = Array.from({ length: 60 }, (_, s) => ({ school: s + 1, effect: r.normal(0, schoolSd) }))
  // Pair schools by their effect (a proxy for baseline school mean), randomize within pairs.
  const order = [...schools].sort((a, b) => a.effect - b.effect)
  for (let p = 0; p < 30; p++) { const pair = [order[2 * p], order[2 * p + 1]]; const t = r.u() < 0.5 ? 0 : 1; pair[t].treated = 1; pair[1 - t].treated = 0; pair[0].pair = p + 1; pair[1].pair = p + 1 }
  const rows = []
  for (const s of schools) {
    for (let i = 0; i < 40; i++) {
      const baseline = 50 + s.effect + r.normal(0, indSd)
      const pAttend = s.treated ? 1 / (1 + Math.exp(-(0.85 + 0.06 * (baseline - 50)))) : 0.05
      const attended = r.bernoulli(pAttend)
      const endline = 22 + 0.6 * baseline + 0.4 * s.effect + 5 * attended + r.normal(0, 6)
      // Attrition: 8% control, 12% treated, concentrated among low-baseline treated students.
      const pLeave = s.treated ? (baseline < 45 ? 0.22 : 0.07) : 0.08
      const attrited = r.bernoulli(pLeave)
      rows.push({ id: rows.length + 1, school: s.school, pair: s.pair, treated: s.treated, baseline, attended, endline_observed: attrited ? null : endline, endline_true: endline, attrited })
    }
  }
  return rows
}

// ---------------------------------------------------------------- dataset C: labor market study
// "Labor Market Study": 3,000 workers. Ability is unobserved in practice but stored for teaching.
function laborStudy() {
  const r = makeRng(1403)
  const regionFe = [0, 0.05, -0.04, 0.12, -0.08]
  const rows = []
  for (let i = 0; i < 3000; i++) {
    const ability = r.normal(0, 1)
    const region = 1 + Math.floor(r.u() * 5)
    const female = r.bernoulli(0.5)
    const score = 60 + 8 * ability + r.normal(0, 6)
    const scholarship = score >= 70 ? 1 : 0
    const distance = r.u() * 40
    const educ = Math.max(8, Math.round(12 + 1.0 * ability - 0.05 * (distance - 20) + r.normal(0, 1.5))) + scholarship
    const exper = r.u() * 30
    const eps = r.normal(0, 0.25 + 0.01 * exper)
    const logWage = 1.5 + 0.08 * educ + 0.10 * ability + 0.03 * exper - 0.0005 * exper ** 2 - 0.12 * female + regionFe[region - 1] + 0.02 * scholarship + eps
    rows.push({ id: i + 1, region, female, ability, test_score: score, scholarship, distance_km: distance, educ, exper, log_wage: logWage })
  }
  // A leaky "feature" for the prediction chapter: the employer's pay band, built from the outcome.
  const cuts = [0.2, 0.4, 0.6, 0.8].map(q => quantile(rows.map(d => d.log_wage), q))
  for (const d of rows) d.employer_pay_band = 1 + cuts.filter(c => d.log_wage > c).length
  return rows
}

// ---------------------------------------------------------------- summary statistics
function householdStats(rows) {
  const inc = rows.map(d => d.income)
  const obs = rows.filter(d => d.income_reported !== null).map(d => d.income_reported)
  const urban = rows.filter(d => d.urban).map(d => d.income)
  const rural = rows.filter(d => !d.urban).map(d => d.income)
  const visits = rows.map(d => d.clinic_visits)
  // Village-level decomposition of log income (law of total variance).
  const logInc = rows.map(d => Math.log(d.income))
  const byV = new Map(); rows.forEach((d, t) => { if (!byV.has(d.village)) byV.set(d.village, []); byV.get(d.village).push(logInc[t]) })
  const vMeans = [...byV.values()].map(mean); const grand = mean(logInc)
  const between = [...byV.values()].reduce((s, g) => s + g.length * (mean(g) - grand) ** 2, 0) / logInc.length
  const within = [...byV.values()].reduce((s, g) => s + g.reduce((s2, v) => s2 + (v - mean(g)) ** 2, 0), 0) / logInc.length
  const icc = between / (between + within)
  const m = 50
  return {
    n: rows.length, villages: 40, householdsPerVillage: 50, urbanVillages: 16,
    income: { mean: round(mean(inc), 1), median: round(quantile(inc, 0.5), 1), sd: round(sd(inc), 1), p10: round(quantile(inc, 0.1), 1), p90: round(quantile(inc, 0.9), 1) },
    incomeUrban: { mean: round(mean(urban), 1), median: round(quantile(urban, 0.5), 1), n: urban.length },
    incomeRural: { mean: round(mean(rural), 1), median: round(quantile(rural, 0.5), 1), n: rural.length },
    missingIncome: { count: rows.length - obs.length, share: round((rows.length - obs.length) / rows.length, 4), meanObserved: round(mean(obs), 1), meanAll: round(mean(inc), 1) },
    clinicVisits: { mean: round(mean(visits), 3), variance: round(variance(visits), 3), shareZero: round(visits.filter(v => v === 0).length / visits.length, 4) },
    savingsShare: round(mean(rows.map(d => d.savings_account)), 4),
    logIncomeVariance: { total: round(between + within, 4), betweenVillages: round(between, 4), withinVillages: round(within, 4), icc: round(icc, 4), designEffect: round(1 + (m - 1) * icc, 3) },
    villageMeanLogIncomeSd: round(sd(vMeans), 4),
    // Same decomposition after removing the urban/rural mean: what clustering costs once
    // the design stratifies by region.
    withinRegion: (() => {
      const regionMean = (u) => mean(logInc.filter((_, t) => rows[t].urban === u))
      const mu = [regionMean(0), regionMean(1)]
      const res = logInc.map((v, t) => v - mu[rows[t].urban])
      const g = new Map(); rows.forEach((d, t) => { if (!g.has(d.village)) g.set(d.village, []); g.get(d.village).push(res[t]) })
      const b = [...g.values()].reduce((s, x) => s + x.length * mean(x) ** 2, 0) / res.length
      const w = [...g.values()].reduce((s, x) => s + x.reduce((s2, v) => s2 + (v - mean(x)) ** 2, 0), 0) / res.length
      const ic = b / (b + w)
      return { icc: round(ic, 4), designEffect: round(1 + (m - 1) * ic, 3) }
    })(),
    trueDgp: { medianIncomeRuralSchool8: 600, urbanLogIncomeShift: 0.4, returnPerYearSchoolLog: 0.06, villageEffectSd: 0.15, householdSd: 0.45, clinicMeanBeforeHeterogeneity: 1.5 },
  }
}
export function rctStats(rows) {
  const T = rows.filter(d => d.treated); const C = rows.filter(d => !d.treated)
  const obsT = T.filter(d => !d.attrited); const obsC = C.filter(d => !d.attrited)
  const itt = mean(obsT.map(d => d.endline_observed)) - mean(obsC.map(d => d.endline_observed))
  const ittAll = mean(T.map(d => d.endline_true)) - mean(C.map(d => d.endline_true))
  const fs = mean(T.map(d => d.attended)) - mean(C.map(d => d.attended))
  const fsObs = mean(obsT.map(d => d.attended)) - mean(obsC.map(d => d.attended))
  const att = rows.filter(d => !d.attrited)
  const naive = mean(att.filter(d => d.attended).map(d => d.endline_observed)) - mean(att.filter(d => !d.attended).map(d => d.endline_observed))
  const X = att.map(d => [1, d.treated]); const y = att.map(d => d.endline_observed)
  const fit = ols(X, y, att.map(d => d.school))
  const Xb = att.map(d => [1, d.treated, d.baseline]); const fitB = ols(Xb, y, att.map(d => d.school))
  return {
    schools: 60, studentsPerSchool: 40, n: rows.length, treatedSchools: 30,
    baselineMean: { treated: round(mean(T.map(d => d.baseline)), 2), control: round(mean(C.map(d => d.baseline)), 2) },
    attendance: { treated: round(mean(T.map(d => d.attended)), 4), control: round(mean(C.map(d => d.attended)), 4) },
    attrition: { treated: round(mean(T.map(d => d.attrited)), 4), control: round(mean(C.map(d => d.attrited)), 4),
      baselineOfStayersTreated: round(mean(obsT.map(d => d.baseline)), 2), baselineOfStayersControl: round(mean(obsC.map(d => d.baseline)), 2) },
    ittObserved: round(itt, 3), ittNoAttrition: round(ittAll, 3),
    ittSeNaive: round(fit.se[1], 3), ittSeCluster: round(fit.seCluster[1], 3),
    ittWithBaseline: round(fitB.b[1], 3), ittWithBaselineSeCluster: round(fitB.seCluster[1], 3),
    firstStage: round(fs, 4), firstStageObserved: round(fsObs, 4),
    wald: round(itt / fsObs, 3), naiveAttendVsNot: round(naive, 3),
    trueDgp: { effectOfAttending: 5, icc: 0.15, totalSd: 10, attendControl: 0.05 },
  }
}
function laborStats(rows) {
  const y = rows.map(d => d.log_wage)
  const short = ols(rows.map(d => [1, d.educ]), y)
  const long = ols(rows.map(d => [1, d.educ, d.ability]), y)
  const full = ols(rows.map(d => [1, d.educ, d.exper, d.exper ** 2, d.female]), y)
  const aux = ols(rows.map(d => [1, d.educ]), rows.map(d => d.ability)) // ability on educ
  // IV: distance as instrument for educ (just-identified, Wald/2SLS with one regressor).
  const fsr = ols(rows.map(d => [1, d.distance_km]), rows.map(d => d.educ))
  const rf = ols(rows.map(d => [1, d.distance_km]), y)
  const ivSlope = rf.b[1] / fsr.b[1]
  const fStat = (fsr.b[1] / fsr.se[1]) ** 2
  // Sharp RD at test score 70: local linear on each side within bandwidth h.
  const rd = (h) => {
    const near = rows.filter(d => Math.abs(d.test_score - 70) <= h)
    const fit = ols(near.map(d => [1, d.scholarship, d.test_score - 70, d.scholarship * (d.test_score - 70)]), near.map(d => d.log_wage))
    return { jump: round(fit.b[1], 4), se: round(fit.seRobust[1], 4), n: near.length }
  }
  const ex = full
  return {
    n: rows.length,
    logWage: { mean: round(mean(y), 4), sd: round(sd(y), 4) },
    educ: { mean: round(mean(rows.map(d => d.educ)), 3), sd: round(sd(rows.map(d => d.educ)), 3) },
    shortRegression: { slope: round(short.b[1], 4), se: round(short.se[1], 4), r2: round(short.r2, 4) },
    longRegression: { slopeEduc: round(long.b[1], 4), slopeAbility: round(long.b[2], 4), se: round(long.se[1], 4) },
    abilityOnEduc: round(aux.b[1], 4),
    ovbIdentity: { shortMinusLong: round(short.b[1] - long.b[1], 4), gammaTimesDelta: round(long.b[2] * aux.b[1], 4) },
    mincer: { educ: round(ex.b[1], 4), exper: round(ex.b[2], 4), experSq: round(ex.b[3], 6), female: round(ex.b[4], 4), seEducClassical: round(ex.se[1], 5), seEducRobust: round(ex.seRobust[1], 5) },
    iv: { firstStageSlope: round(fsr.b[1], 4), firstStageF: round(fStat, 1), reducedForm: round(rf.b[1], 5), slope: round(ivSlope, 4) },
    rd: { h5: rd(5), h10: rd(10), h20: rd(20) },
    scholarshipShare: round(mean(rows.map(d => d.scholarship)), 4),
    trueDgp: { returnToSchooling: 0.08, abilityEffect: 0.10, femaleGap: -0.12, scholarshipTotalEffect: 0.10, scholarshipDirectEffect: 0.02, scholarshipExtraYears: 1, cutoff: 70, firstStagePerKm: -0.05 },
  }
}

export function buildAll() {
  const hh = householdSurvey(); const rct = readingRct(); const lab = laborStudy()
  return { data: { hh, rct, lab }, stats: { household: householdStats(hh), rct: rctStats(rct), labor: laborStats(lab) } }
}

function toCsv(rows, cols) {
  const fmt = (v) => (v === null ? 'NA' : typeof v === 'number' && !Number.isInteger(v) ? v.toFixed(4) : String(v))
  return [cols.join(','), ...rows.map(r => cols.map(c => fmt(r[c])).join(','))].join('\n') + '\n'
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..')
  const { data, stats } = buildAll()
  mkdirSync(resolve(root, 'public/data'), { recursive: true })
  mkdirSync(resolve(root, 'src/data/datasets'), { recursive: true })
  writeFileSync(resolve(root, 'public/data/household_survey.csv'), toCsv(data.hh, ['id', 'village', 'urban', 'school_head', 'hh_size', 'income_reported', 'consumption', 'clinic_visits', 'savings_account']))
  writeFileSync(resolve(root, 'public/data/reading_rct.csv'), toCsv(data.rct, ['id', 'school', 'pair', 'treated', 'baseline', 'attended', 'endline_observed', 'attrited']))
  writeFileSync(resolve(root, 'public/data/labor_study.csv'), toCsv(data.lab, ['id', 'region', 'female', 'test_score', 'scholarship', 'distance_km', 'educ', 'exper', 'log_wage', 'employer_pay_band', 'ability']))
  writeFileSync(resolve(root, 'src/data/datasets/stats.ts'), `// GENERATED by scripts/datasets/generate.mjs. Do not edit by hand.\n// All values come from synthetic data with a known data-generating process.\nexport const datasetStats = ${JSON.stringify(stats, null, 2)} as const\n`)
  console.log(JSON.stringify(stats, null, 2))
}
