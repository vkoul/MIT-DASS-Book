// Numeric checks for the Chapter 14 problems (src/data/problems/ch14.tsx) and the chapter's running cases.
// Plain Node, no dependencies. Running-dataset numbers are recomputed from public/data/reading_rct.csv; if that
// file is missing or empty, the rows are rebuilt with buildAll() from scripts/datasets/generate.mjs (same seeds).
// The randomization-inference running case uses a seeded generator (mulberry32).
import { readFileSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildAll } from '../datasets/generate.mjs'

const here = dirname(fileURLToPath(import.meta.url))
const root = resolve(here, '../..')

function erf(x) {
  const s = x < 0 ? -1 : 1
  const z = Math.abs(x)
  const t = 1 / (1 + 0.3275911 * z)
  const p = ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t
  return s * (1 - p * Math.exp(-z * z))
}
const Phi = (z) => 0.5 * (1 + erf(z / Math.SQRT2))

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

function rctRows() {
  let txt = ''
  try { txt = readFileSync(resolve(root, 'public/data/reading_rct.csv'), 'utf8').trim() } catch { txt = '' }
  if (txt) {
    const L = txt.split(/\r?\n/)
    const h = L[0].split(',')
    return L.slice(1).map((l) => {
      const v = l.split(',')
      const o = {}
      h.forEach((k, i) => { o[k] = v[i] === 'NA' || v[i] === '' ? null : +v[i] })
      return o
    })
  }
  return buildAll().data.rct.map((r) => ({ ...r, endline_observed: r.endline_observed ?? null }))
}
const mean = (a) => a.reduce((s, x) => s + x, 0) / a.length

function combinations(arr, k) {
  if (k === 0) return [[]]
  if (arr.length < k) return []
  const [h, ...t] = arr
  return [...combinations(t, k - 1).map((c) => [h, ...c]), ...combinations(t, k)]
}

export function runChecks(check, close) {
  // P1: selection decomposition
  check('P1 observed 7 - 3 = 4 = (7 - 5) + (5 - 3)', 7 - 3 === 4 && (7 - 5) + (5 - 3) === 4)

  // P2: Neyman SE and test
  const se2 = Math.sqrt(64 / 50 + 36 / 50)
  check('P2 SE = sqrt(2) = 1.414', close(se2, 1.414, 5e-4))
  check('P2 interval [0.228, 5.772]', close(3 - 1.96 * se2, 0.228, 5e-4) && close(3 + 1.96 * se2, 5.772, 5e-4))
  const t2 = 3 / se2
  check('P2 t = 2.12, p about 0.034', close(t2, 2.12, 0.005) && close(2 * (1 - Phi(t2)), 0.034, 5e-4), (2 * (1 - Phi(t2))).toFixed(4))

  // P3: Fisher exact test, six units
  const y = [6, 8, 7, 3, 5, 4]
  const assigns = combinations([0, 1, 2, 3, 4, 5], 3)
  check('P3 C(6,3) = 20 assignments', assigns.length === 20)
  const stat = (T) => mean(T.map((i) => y[i])) - mean([0, 1, 2, 3, 4, 5].filter((i) => !T.includes(i)).map((i) => y[i]))
  const obs = stat([0, 1, 2])
  check('P3 observed difference 3', close(obs, 3, 1e-12))
  const p3 = assigns.filter((T) => Math.abs(stat(T)) >= Math.abs(obs) - 1e-12).length / 20
  check('P3 two-sided p = 2/20 = 0.10', close(p3, 0.1, 1e-12), String(p3))
  check('P3 one-sided p = 1/20', close(assigns.filter((T) => stat(T) >= obs - 1e-12).length / 20, 0.05, 1e-12))
  // Smallest possible two-sided p over many random datasets is 2/20.
  const rng0 = mulberry32(6020)
  let minP = 1
  for (let r = 0; r < 2000; r++) {
    const z = Array.from({ length: 6 }, () => rng0())
    const s = (T) => mean(T.map((i) => z[i])) - mean([0, 1, 2, 3, 4, 5].filter((i) => !T.includes(i)).map((i) => z[i]))
    const o = s([0, 1, 2])
    minP = Math.min(minP, assigns.filter((T) => Math.abs(s(T)) >= Math.abs(o) - 1e-12).length / 20)
  }
  check('P3 the smallest two-sided p-value with 6 units, 3 treated, is 0.10', close(minP, 0.1, 1e-12), String(minP))

  // P4 and running cases: Reading Boost Trial
  const R = rctRows()
  const st = R.filter((r) => r.endline_observed !== null)
  const byArm = (rows, t) => rows.filter((r) => r.treated === t)
  const itt = mean(byArm(st, 1).map((r) => r.endline_observed)) - mean(byArm(st, 0).map((r) => r.endline_observed))
  check('P4 ITT among stayers 3.678', close(itt, 3.678, 5e-4), itt.toFixed(4))
  const att = st.filter((r) => r.attended === 1).map((r) => r.endline_observed)
  const nat = st.filter((r) => r.attended === 0).map((r) => r.endline_observed)
  const naive = mean(att) - mean(nat)
  check('P4 attended-vs-not gap 7.219', close(naive, 7.219, 5e-4), naive.toFixed(4))
  const y0 = (r) => r.endline_observed - 5 * r.attended
  const sel = mean(st.filter((r) => r.attended === 1).map(y0)) - mean(st.filter((r) => r.attended === 0).map(y0))
  check('P4 selection bias (Y(0) gap, true effect 5) is 2.219', close(sel, 2.219, 5e-4) && close(naive - 5, sel, 1e-9), sel.toFixed(4))
  const aT = mean(byArm(st, 1).map((r) => r.attended)), aC = mean(byArm(st, 0).map((r) => r.attended))
  check('P4 observed attendance 69.85% and 5.02%', close(aT, 0.6985, 5e-5) && close(aC, 0.0502, 5e-5), `${aT.toFixed(4)} ${aC.toFixed(4)}`)
  check('P4 first stage 0.6483, Wald 5.67', close(aT - aC, 0.6483, 5e-5) && close(3.678 / 0.6483, 5.67, 0.005))
  const attrT = mean(byArm(R, 1).map((r) => r.attrited)), attrC = mean(byArm(R, 0).map((r) => r.attrited))
  check('P4 attrition 11.8% vs 8.7%', close(attrT, 0.118, 5e-4) && close(attrC, 0.087, 5e-4), `${attrT.toFixed(4)} ${attrC.toFixed(4)}`)
  const lowT = byArm(R, 1).filter((r) => r.baseline < 45), highT = byArm(R, 1).filter((r) => r.baseline >= 45)
  check('P4 attrition in offer schools 20.6% (baseline < 45) vs 8.1%', close(mean(lowT.map((r) => r.attrited)), 0.206, 5e-4) && close(mean(highT.map((r) => r.attrited)), 0.081, 5e-4))
  check('P4 baseline of stayers 50.64 vs 50.20', close(mean(byArm(st, 1).map((r) => r.baseline)), 50.64, 0.005) && close(mean(byArm(st, 0).map((r) => r.baseline)), 50.2, 0.005))
  const fullEnd = buildAll().data.rct
  const ittAll = mean(fullEnd.filter((r) => r.treated === 1).map((r) => r.endline_true)) - mean(fullEnd.filter((r) => r.treated === 0).map((r) => r.endline_true))
  const fsAll = mean(fullEnd.filter((r) => r.treated === 1).map((r) => r.attended)) - mean(fullEnd.filter((r) => r.treated === 0).map((r) => r.attended))
  check('P4 clean Wald with all true endlines is 5.00', close(ittAll / fsAll, 5.0, 0.005), (ittAll / fsAll).toFixed(4))
  // Balance: baseline difference by arm
  const bdiff = mean(byArm(R, 1).map((r) => r.baseline)) - mean(byArm(R, 0).map((r) => r.baseline))
  check('Running case: baseline difference -0.07', close(bdiff, -0.07, 0.005), bdiff.toFixed(4))
  // Attenders' baseline in offer schools
  const bAtt = mean(byArm(R, 1).filter((r) => r.attended === 1).map((r) => r.baseline))
  const bNot = mean(byArm(R, 1).filter((r) => r.attended === 0).map((r) => r.baseline))
  check('Running case: in offer schools attenders start at 52.3, non-attenders 45.6', close(bAtt, 52.3, 0.05) && close(bNot, 45.6, 0.05), `${bAtt.toFixed(2)} ${bNot.toFixed(2)}`)

  // Running case: randomization inference within matched pairs (flip which school of each pair is treated).
  const sch = {}
  for (const r of st) (sch[r.school] ??= { pair: r.pair, t: r.treated, y: [] }).y.push(r.endline_observed)
  const pairs = {}
  for (const s of Object.values(sch)) (pairs[s.pair] ??= {})[s.t] = mean(s.y)
  const d = Object.values(pairs).map((p) => p[1] - p[0])
  const obsPair = mean(d)
  check('Running case: 30 pairs, mean within-pair difference 3.59', d.length === 30 && close(obsPair, 3.59, 0.005), obsPair.toFixed(4))
  check('Running case: 29 of 30 pair differences are positive', d.filter((x) => x > 0).length === 29)
  const rng = mulberry32(14015)
  const B = 100000
  let count = 0
  for (let b = 0; b < B; b++) {
    let s = 0
    for (const x of d) s += rng() < 0.5 ? x : -x
    if (Math.abs(s / 30) >= Math.abs(obsPair) - 1e-12) count++
  }
  // The exact p-value is at least 2 / 2^30 (about 2e-9); 0 hits in 100,000 draws bounds it below about 3e-5 (95%).
  check('Running case: no re-randomization out of 100,000 reaches the observed difference', count === 0, String(count))

  // Running case: baseline gap with schools as the unit
  const bsm = { 1: [], 0: [] }
  for (let s = 1; s <= 60; s++) {
    const a = R.filter((r) => r.school === s)
    bsm[a[0].treated].push(mean(a.map((r) => r.baseline)))
  }
  const v = (a) => { const m = mean(a); return a.reduce((s, x) => s + (x - m) ** 2, 0) / (a.length - 1) }
  const seB = Math.sqrt(v(bsm[1]) / 30 + v(bsm[0]) / 30)
  check('Running case: school-level SE of the baseline gap is about 1.06', close(seB, 1.06, 0.005), seB.toFixed(4))
  // Chapter text: honey example (values transcribed from the lecture's randomization table) gives 16/20 = 0.8
  const honey = [-1, -3.67, -1, -1.67, -0.33, 2.33, 1.67, -0.33, -1, 1.67, -1.67, 1, 0.33, -1.67, -2.33, 0.33, 1.67, 1, 3.67, 1]
  check('Text: honey example, 16 of 20 assignments with |stat| >= 1, p = 0.8', honey.filter((x) => Math.abs(x) >= 1).length === 16)
  check('Text: Monte Carlo SE of p = 0.04 is 0.006 (B = 1,000) and 0.002 (B = 10,000)', close(Math.sqrt(0.04 * 0.96 / 1000), 0.006, 5e-4) && close(Math.sqrt(0.04 * 0.96 / 10000), 0.002, 5e-5))
  check('Text: zero hits in 100,000 draws gives a 95% upper bound of about 3e-5', close(3 / 100000, 0.00003, 1e-12))
  check('Text: lecture-style count of 6 comparisons among 4 potential outcomes', (4 * 3) / 2 === 6)

  // P5: table reading
  check('P5a interval [0.0206, 0.0794]', close(0.05 - 1.96 * 0.015, 0.0206, 5e-5) && close(0.05 + 1.96 * 0.015, 0.0794, 5e-5))
  check('P5b z = -1.33, |z| < 1.645', close(-0.4 / 0.3, -1.33, 0.005) && Math.abs(-0.4 / 0.3) < 1.645)
  check('P5c treated mean 0.45, P5d 0.05/0.25 = 0.20', close(0.4 + 0.05, 0.45, 1e-12) && close(0.05 / 0.25, 0.2, 1e-12))

  // P6: counting
  check('P6a 2^3 = 8 and C(8,2) = 28', 2 ** 3 === 8 && (8 * 7) / 2 === 28)
  check('P6c 0.15, 0.10, -0.05', close(0.5 - 0.35, 0.15, 1e-12) && close(0.5 - 0.4, 0.1, 1e-12) && close(0.35 - 0.4, -0.05, 1e-12))

  // P7: stratified estimator
  const tM = (80 * 12 + 20 * 5) / 100, cM = (20 * 10 + 80 * 4) / 100
  check('P7a simple difference 10.6 - 5.2 = 5.4', close(tM, 10.6, 1e-12) && close(cM, 5.2, 1e-12) && close(tM - cM, 5.4, 1e-12))
  const est = 0.5 * 2 + 0.5 * 1
  const V = 0.25 * (16 / 80 + 16 / 20) + 0.25 * (4 / 20 + 4 / 80)
  check('P7b estimate 1.5, variance 0.3125, SE 0.559', close(est, 1.5, 1e-12) && close(V, 0.3125, 1e-12) && close(Math.sqrt(V), 0.559, 5e-4))
}
