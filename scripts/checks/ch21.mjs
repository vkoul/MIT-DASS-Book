// Numerical checks for Chapter 21 (Visualization and Communication).
// Plain Node ES module, no dependencies. Run directly with: node scripts/checks/ch21.mjs
// Each check is either exact arithmetic or a seeded simulation with a stated tolerance.

// Deterministic generator (mulberry32) so simulations are reproducible.
function mulberry32(seed) {
  let a = seed >>> 0
  return function next() {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// Standard normal draw by the Box-Muller transform, using the seeded uniform generator.
function makeNormal(uniform) {
  return function normal() {
    let u1 = uniform()
    if (u1 <= 0) u1 = 1e-12
    const u2 = uniform()
    return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2)
  }
}

export function runChecks(check, close) {
  const TWO_SIDED_95 = 1.96

  // ---- Perceived ratio under a truncated baseline (chapter worked example) ----
  {
    const a = 100
    const b = 104
    const L = 98
    const perceived = (b - L) / (a - L)
    const truth = b / a
    check('Ch21 perceived ratio with baseline 98 equals 3', close(perceived, 3, 1e-12), `got ${perceived}`)
    check('Ch21 true ratio 104/100 equals 1.04', close(truth, 1.04, 1e-12), `got ${truth}`)
    check('Ch21 perceived ratio equals true ratio only when baseline is zero', close((b - 0) / (a - 0), truth, 1e-12))
  }

  // ---- Area scaling: doubling radius quadruples area; radius must scale by sqrt(2) to double area ----
  {
    const r = 1.7
    const areaRatioDoubleRadius = (Math.PI * (2 * r) ** 2) / (Math.PI * r ** 2)
    const areaRatioSqrt2 = (Math.PI * (Math.SQRT2 * r) ** 2) / (Math.PI * r ** 2)
    check('Ch21 doubling the radius quadruples the area', close(areaRatioDoubleRadius, 4, 1e-12), `got ${areaRatioDoubleRadius}`)
    check('Ch21 scaling the radius by sqrt(2) doubles the area', close(areaRatioSqrt2, 2, 1e-12), `got ${areaRatioSqrt2}`)
  }

  // ---- Interval for a difference in means (chapter worked example: means 10.3 and 10.0, SE 0.1 each) ----
  const diff = 10.3 - 10.0
  const seDiff = Math.sqrt(0.1 ** 2 + 0.1 ** 2)
  const halfWidth = TWO_SIDED_95 * seDiff
  const lower = diff - halfWidth
  const upper = diff + halfWidth
  check('Ch21 standard error of the difference equals sqrt(0.02), about 0.14142',
    close(seDiff, Math.sqrt(0.02), 1e-12) && close(seDiff, 0.14142, 5e-6), `got ${seDiff}`)
  check('Ch21 half-width is 1.96 times sqrt(0.02), about 0.277186', close(halfWidth, 1.96 * Math.sqrt(0.02), 1e-12), `got ${halfWidth}`)
  check('Ch21 difference interval lower bound is 0.0228 (to 4 d.p.)', close(lower, 0.0228, 5e-5), `got ${lower.toFixed(6)}`)
  check('Ch21 difference interval upper bound is 0.5772 (to 4 d.p.)', close(upper, 0.5772, 5e-5), `got ${upper.toFixed(6)}`)
  check('Ch21 difference interval excludes zero', lower > 0)

  // ---- Individual intervals overlap while the difference interval excludes zero ----
  {
    const hw = TWO_SIDED_95 * 0.1
    const controlLo = 10.0 - hw
    const controlHi = 10.0 + hw
    const programLo = 10.3 - hw
    const programHi = 10.3 + hw
    check('Ch21 control individual interval is (9.804, 10.196)',
      close(controlLo, 9.804, 1e-9) && close(controlHi, 10.196, 1e-9), `got (${controlLo}, ${controlHi})`)
    check('Ch21 program individual interval is (10.104, 10.496)',
      close(programLo, 10.104, 1e-9) && close(programHi, 10.496, 1e-9), `got (${programLo}, ${programHi})`)
    check('Ch21 individual intervals overlap', programLo < controlHi)
  }

  // ---- Overlap band: gap between means in (1.96*sqrt(2), 2*1.96) standard errors is the disagreement band ----
  {
    const gapInSE = 3 // gap of 0.3 with SE 0.1 in the worked example
    const clearThreshold = TWO_SIDED_95 * Math.SQRT2 // about 2.7719
    const overlapThreshold = 2 * TWO_SIDED_95 // about 3.92
    check('Ch21 clear-difference threshold is about 2.77 standard errors',
      close(clearThreshold, 2.77, 5e-3), `got ${clearThreshold}`)
    check('Ch21 overlap threshold is 3.92 standard errors', close(overlapThreshold, 3.92, 1e-12))
    check('Ch21 worked example lies in the band where the difference is clear but intervals overlap',
      gapInSE > clearThreshold && gapInSE < overlapThreshold)
  }

  // ---- Winner's curse: expected maximum of 20 standard normals, and the display claim ----
  {
    const uniform = mulberry32(20210)
    const normal = makeNormal(uniform)
    const reps = 20000
    const k = 20
    let sumMaxZ = 0
    for (let r = 0; r < reps; r++) {
      let mx = -Infinity
      for (let j = 0; j < k; j++) {
        const z = normal()
        if (z > mx) mx = z
      }
      sumMaxZ += mx
    }
    const meanMaxZ = sumMaxZ / reps
    // Tabulated expected maximum of 20 i.i.d. standard normals is about 1.8675.
    // Monte Carlo sd of the maximum is about 0.37, so the MC error is about 0.0026; tolerance 0.02 is generous.
    check('Ch21 simulated E[max of 20 standard normals] is near 1.8675 (tol 0.02)',
      Math.abs(meanMaxZ - 1.8675) < 0.02, `simulated ${meanMaxZ.toFixed(4)}`)

    // Chapter claim: with SE 0.2 and identical true means, the top estimate is about 0.37 above the truth.
    const expectedExcess = 0.2 * meanMaxZ
    check('Ch21 winners curse: top of 20 estimates with SE 0.2 sits about 0.37 above the common mean (tol 0.01)',
      Math.abs(expectedExcess - 0.37) < 0.01, `got ${expectedExcess.toFixed(4)}`)
  }

  // ---- Lab-related arithmetic: the lab's truncated baseline L = 9.8 with the same means is not checked here
  //      (the lab uses random data). The Task C algebra: solving (b - L)/(a - L) = 1.5 for L. ----
  {
    const a = 100
    const b = 104
    // (b - L) = 1.5 (a - L)  =>  b - L = 1.5a - 1.5L  =>  0.5 L = 1.5a - b  =>  L = 3a - 2b
    const L = 3 * a - 2 * b // = 300 - 208 = 92
    const perceived = (b - L) / (a - L)
    check('Ch21 solving (b - L)/(a - L) = 1.5 gives L = 3a - 2b, here 92', close(L, 92, 1e-12))
    check('Ch21 at L = 3a - 2b the perceived ratio is 1.5', close(perceived, 1.5, 1e-12), `got ${perceived}`)
  }
}

// Run directly: node scripts/checks/ch21.mjs
const isMain = process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/').split('/').pop())
if (isMain) {
  let failures = 0
  const check = (name, ok, detail = '') => {
    console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  ' + detail : ''}`)
    if (!ok) failures++
  }
  const close = (a, b, tol = 1e-12) => Math.abs(a - b) <= tol
  runChecks(check, close)
  console.log(failures === 0 ? 'All Ch21 checks passed.' : `${failures} Ch21 check(s) failed.`)
  process.exitCode = failures === 0 ? 0 : 1
}
