// Numeric checks for the Chapter 21 problem set and running cases.
// Plain Node ES module. Dataset values are copied from src/data/datasets/stats.ts
// (synthetic running datasets); everything else is exact arithmetic or a seeded simulation.

function mulberry32(seed) {
  let a = seed >>> 0
  return function next() {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// Values from stats.ts used by the problems and running cases.
const S = {
  incomeUrbanMean: 1208.7,
  incomeRuralMean: 610.6,
  incomeMean: 849.8,
  incomeMedian: 698.2,
  ittObserved: 3.678,
  ittSeNaive: 0.408,
  ittSeCluster: 1.063,
  ittWithBaseline: 3.37,
  ittWithBaselineSeCluster: 0.409,
  rd: { h5: [0.0724, 0.0717], h10: [0.1446, 0.0537], h20: [0.1175, 0.0414] },
  rdTrue: 0.1,
}

import fs from 'fs'

function loadStats() {
  const p = new URL('../../src/data/datasets/stats.ts', import.meta.url)
  const t = fs.readFileSync(p, 'utf8')
  return JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1))
}

export function runChecks(check, close) {
  const z = 1.96

  // The copied values must match stats.ts exactly.
  {
    const T = loadStats()
    const same =
      T.household.incomeUrban.mean === S.incomeUrbanMean &&
      T.household.incomeRural.mean === S.incomeRuralMean &&
      T.household.income.mean === S.incomeMean &&
      T.household.income.median === S.incomeMedian &&
      T.rct.ittObserved === S.ittObserved &&
      T.rct.ittSeNaive === S.ittSeNaive &&
      T.rct.ittSeCluster === S.ittSeCluster &&
      T.rct.ittWithBaseline === S.ittWithBaseline &&
      T.rct.ittWithBaselineSeCluster === S.ittWithBaselineSeCluster &&
      ['h5', 'h10', 'h20'].every((k) => T.labor.rd[k].jump === S.rd[k][0] && T.labor.rd[k].se === S.rd[k][1])
    check('ch21 problem inputs match stats.ts', same)
  }

  // Chapter intuition boxes
  check('ch21 intuition: 184 vs 180 cropped at 170 looks 1.4 times as tall', close((184 - 170) / (180 - 170), 1.4, 1e-12))
  check('ch21 intuition: adding SEs gives 0.3 +/- 0.392, which includes zero',
    close(1.96 * 0.2, 0.392, 1e-12) && 0.3 - 0.392 < 0)
  check('ch21 intuition: sqrt(0.02) about 0.141', close(Math.sqrt(0.02), 0.141, 0.0005))
  check('ch21 deep dive: ln 2 about 0.69', close(Math.log(2), 0.69, 0.005))
  check('ch21 running case: bar lengths 708.7 and 110.6', close(S.incomeUrbanMean - 500, 708.7, 1e-9) && close(S.incomeRuralMean - 500, 110.6, 1e-9))

  // p1: values 40 and 50 on an axis from 30
  check('ch21-p1 perceived ratio (50-30)/(40-30) = 2', close((50 - 30) / (40 - 30), 2, 1e-12))
  check('ch21-p1 true ratio 50/40 = 1.25', close(50 / 40, 1.25, 1e-12))

  // p2: means 72 and 75, SEs 1.2 and 1.6
  {
    const se = Math.sqrt(1.2 ** 2 + 1.6 ** 2)
    check('ch21-p2 SE of difference = 2', close(se, 2, 1e-12), `got ${se}`)
    check('ch21-p2 interval (-0.92, 6.92)', close(3 - z * se, -0.92, 1e-9) && close(3 + z * se, 6.92, 1e-9))
    check('ch21-p2 interval contains zero', 3 - z * se < 0)
    check('ch21-p2 naive sum of SEs 2.8 is larger than 2', 1.2 + 1.6 > se)
  }

  // p3 and running case: household urban vs rural mean income on an axis from 500
  {
    const a = S.incomeRuralMean
    const b = S.incomeUrbanMean
    const perceived = (b - 500) / (a - 500)
    check('ch21-p3 perceived ratio about 6.41', close(perceived, 6.41, 0.005), `got ${perceived}`)
    check('ch21-p3 true ratio about 1.98', close(b / a, 1.98, 0.005), `got ${b / a}`)
    const L3 = (3 * a - b) / 2
    check('ch21-p3 baseline giving perceived ratio 3 is 311.55', close(L3, 311.55, 1e-6), `got ${L3}`)
    check('ch21-p3 at L = 311.55 perceived ratio is 3', close((b - L3) / (a - L3), 3, 1e-9))
    check('ch21-p3 mean exceeds median (right skew)', S.incomeMean > S.incomeMedian)
    check('ch21-p3 mean/median about 1.22', close(S.incomeMean / S.incomeMedian, 1.22, 0.005))
  }

  // p4 and running case: RCT ITT with naive and clustered SE
  {
    const lo1 = S.ittObserved - z * S.ittSeNaive
    const hi1 = S.ittObserved + z * S.ittSeNaive
    const lo2 = S.ittObserved - z * S.ittSeCluster
    const hi2 = S.ittObserved + z * S.ittSeCluster
    check('ch21-p4 naive interval (2.88, 4.48)', close(lo1, 2.88, 0.005) && close(hi1, 4.48, 0.005), `(${lo1}, ${hi1})`)
    check('ch21-p4 clustered interval (1.59, 5.76)', close(lo2, 1.59, 0.006) && close(hi2, 5.76, 0.005), `(${lo2}, ${hi2})`)
    check('ch21-p4 both exclude zero', lo1 > 0 && lo2 > 0)
    const ratio = S.ittSeNaive / S.ittSeCluster
    check('ch21-p4 naive bar is about 38% of the honest width', close(ratio, 0.384, 0.001), `got ${ratio}`)
    const deff = (S.ittSeCluster / S.ittSeNaive) ** 2
    check('ch21-p4 implied variance ratio about 6.79', close(deff, 6.79, 0.005), `got ${deff}`)
    const lo3 = S.ittWithBaseline - z * S.ittWithBaselineSeCluster
    const hi3 = S.ittWithBaseline + z * S.ittWithBaselineSeCluster
    check('ch21 running case baseline-adjusted clustered interval (2.57, 4.17)',
      close(lo3, 2.57, 0.005) && close(hi3, 4.17, 0.005), `(${lo3}, ${hi3})`)
  }

  // p5: means 20 and 23, SE 0.8 each
  {
    const hw = z * 0.8
    check('ch21-p5 individual half-width 1.568', close(hw, 1.568, 1e-12))
    check('ch21-p5 individual intervals overlap', 23 - hw < 20 + hw)
    const seD = Math.sqrt(2 * 0.64)
    const lo = 3 - z * seD
    const hi = 3 + z * seD
    check('ch21-p5 difference interval (0.78, 5.22)', close(lo, 0.78, 0.005) && close(hi, 5.22, 0.005), `(${lo}, ${hi})`)
    check('ch21-p5 overlap threshold 3.136', close(2 * hw, 3.136, 1e-12))
    check('ch21-p5 clear-difference threshold 2.217', close(z * seD, 2.2175, 0.0001))
  }

  // p6 and running case: RD estimates at three bandwidths
  {
    const iv = Object.fromEntries(Object.entries(S.rd).map(([k, [j, s]]) => [k, [j - z * s, j + z * s]]))
    check('ch21-p6 h5 interval (-0.068, 0.213)', close(iv.h5[0], -0.068, 0.0005) && close(iv.h5[1], 0.213, 0.0005))
    check('ch21-p6 h10 interval (0.039, 0.250)', close(iv.h10[0], 0.039, 0.0005) && close(iv.h10[1], 0.250, 0.0005))
    check('ch21-p6 h20 interval (0.036, 0.199)', close(iv.h20[0], 0.036, 0.0005) && close(iv.h20[1], 0.199, 0.0005))
    check('ch21-p6 all three intervals contain the true 0.10',
      Object.values(iv).every(([l, h]) => l < S.rdTrue && h > S.rdTrue))
    check('ch21-p6 only h5 contains zero', iv.h5[0] < 0 && iv.h10[0] > 0 && iv.h20[0] > 0)
    check('ch21-p6 exp(0.1446) - 1 is about 0.156', close(Math.exp(S.rd.h10[0]) - 1, 0.156, 0.0005))
    check('ch21-p6 h10 is the largest of the three estimates',
      S.rd.h10[0] > S.rd.h5[0] && S.rd.h10[0] > S.rd.h20[0])
  }

  // p7: E[max of two iid standard normals] = 1/sqrt(pi)
  {
    const exact = 1 / Math.sqrt(Math.PI)
    check('ch21-p7 1/sqrt(pi) about 0.5642', close(exact, 0.5642, 5e-5))
    check('ch21-p7 with SE 0.3 the top estimate sits about 0.169 above', close(0.3 * exact, 0.1693, 5e-5))
    // E|N(0,2)|/2 = sqrt(2)*sqrt(2/pi)/2
    check('ch21-p7 E|Z1 - Z2|/2 equals 1/sqrt(pi)', close(Math.SQRT2 * Math.sqrt(2 / Math.PI) / 2, exact, 1e-12))
    const u = mulberry32(2121)
    const n = () => {
      let a = u()
      if (a <= 0) a = 1e-12
      return Math.sqrt(-2 * Math.log(a)) * Math.cos(2 * Math.PI * u())
    }
    const reps = 200000
    let s = 0
    for (let i = 0; i < reps; i++) s += Math.max(n(), n())
    // sd of max of two standard normals is about 0.83, so MC error about 0.0019; tolerance 0.01.
    check('ch21-p7 simulated E[max] near 0.5642 (tol 0.01)', Math.abs(s / reps - exact) < 0.01, `sim ${(s / reps).toFixed(4)}`)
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
  console.log(failures === 0 ? 'All ch21 problem checks passed.' : `${failures} failed.`)
  process.exitCode = failures === 0 ? 0 : 1
}
