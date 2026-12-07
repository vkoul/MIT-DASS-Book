// Numeric checks for the Chapter 20 exam-style problems and running-case numbers.
// Plain Node ES module, exact arithmetic with standard normal quantiles.

const Z975 = 1.959963984540054
const Z80 = 0.8416212335729143
const K = Z975 + Z80

// Standard normal CDF via the Abramowitz-Stegun 7.1.26 erf approximation (error below 1.5e-7).
function phi(x) {
  const ax = Math.abs(x) / Math.SQRT2
  const t = 1 / (1 + 0.3275911 * ax)
  const poly = ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t
  const erf = 1 - poly * Math.exp(-ax * ax)
  return x >= 0 ? 0.5 * (1 + erf) : 0.5 * (1 - erf)
}

export function runChecks(check, close) {
  // p1: design effect in the reading RCT, 40 students per school, ICC 0.15.
  const de = 1 + 39 * 0.15
  check('ch20-p1 design effect 6.85', close(de, 6.85, 1e-12), `computed ${de}`)
  check('ch20-p1 effective sample 2400/6.85 = 350', close(2400 / de, 350.4, 0.05), `computed ${(2400 / de).toFixed(2)}`)

  // p2: ANCOVA with rho 0.7.
  check('ch20-p2 variance factor 0.51 and 408 students', close(1 - 0.49, 0.51, 1e-12) && close(800 * 0.51, 408, 1e-9))
  check('ch20-p2 SE factor sqrt(0.51) = 0.714', close(Math.sqrt(0.51), 0.714, 5e-4))

  // p3: reading RCT standard errors (stats.ts: ittSeNaive 0.408, ittSeCluster 1.063, ittWithBaselineSeCluster 0.409).
  check('ch20-p3 sqrt(DE) = 2.617', close(Math.sqrt(de), 2.617, 5e-4), `computed ${Math.sqrt(de).toFixed(4)}`)
  const ratio = 1.063 / 0.408
  check('ch20-p3 observed SE ratio 2.605, implied DE 6.79', close(ratio, 2.605, 5e-4) && close(ratio * ratio, 6.79, 0.005), `ratio ${ratio.toFixed(4)}, DE ${(ratio * ratio).toFixed(3)}`)
  check('ch20-p3 MDE clustered 2.802 x 1.063 = 2.98', close(K * 1.063, 2.98, 0.005), `computed ${(K * 1.063).toFixed(4)}`)
  check('ch20-p3 MDE with baseline 2.802 x 0.409 = 1.15', close(K * 0.409, 1.146, 0.001), `computed ${(K * 0.409).toFixed(4)}`)
  const itt = 5 * 0.6325
  const pow = phi(itt / 1.063 - Z975)
  check('ch20-p3 true ITT 3.16 and power about 0.85 unadjusted', close(itt, 3.1625, 1e-9) && close(pow, 0.845, 0.005), `power ${pow.toFixed(4)}`)
  const powB = phi(itt / 0.409 - Z975)
  check('ch20-p3 power with baseline adjustment above 0.999', powB > 0.999, `power ${powB.toFixed(6)}`)

  // p4: cluster sample size. delta 0.2 SD, m 20 or 10, ICC 0.1.
  const nInd = (2 * K * K) / 0.04
  check('ch20-p4 individual n per arm 392.4', close(nInd, 392.4, 0.05), `computed ${nInd.toFixed(3)}`)
  const n20 = nInd * 2.9
  check('ch20-p4 m=20: 1138 students, 57 clusters per arm', close(n20, 1138.1, 0.1) && Math.ceil(n20 / 20) === 57, `computed ${n20.toFixed(2)}`)
  const n10 = nInd * 1.9
  check('ch20-p4 m=10: 746 students, 75 clusters per arm', close(n10, 745.6, 0.1) && Math.ceil(n10 / 10) === 75, `computed ${n10.toFixed(2)}`)
  const mde60 = K * Math.sqrt((2 * 2.9) / 1200)
  check('ch20-p4 MDE with 60 clusters of 20 per arm is 0.195', close(mde60, 0.195, 0.001), `computed ${mde60.toFixed(4)}`)
  const floor = K * Math.sqrt((2 * 0.1) / 60)
  check('ch20-p4 MDE floor with 60 clusters per arm is 0.162', close(floor, 0.162, 0.001), `computed ${floor.toFixed(4)}`)

  // p5: displacement design.
  check('ch20-p5 within-area gap 0.08, displacement -0.02, effect vs super control 0.06',
    close(0.26 - 0.18, 0.08, 1e-12) && close(0.18 - 0.2, -0.02, 1e-12) && close(0.26 - 0.2, 0.06, 1e-12))
  check('ch20-p5 net area effect 0.22 - 0.20 = 0.02', close(0.5 * 0.26 + 0.5 * 0.18 - 0.2, 0.02, 1e-12))

  // p6: encouragement design power.
  const se6 = Math.sqrt(2 / 1000)
  const mdeItt = K * se6
  check('ch20-p6 ITT MDE 0.125 and treatment MDE 0.50', close(mdeItt, 0.1253, 5e-4) && close(mdeItt / 0.25, 0.501, 0.001), `ITT ${mdeItt.toFixed(4)}`)
  const n6 = (2 * K * K) / (0.05 * 0.05)
  check('ch20-p6 n per arm for ITT 0.05 is 6279.1 -> 6280', close(n6, 6279.1, 0.2) && Math.ceil(n6) === 6280, `computed ${n6.toFixed(2)}`)
  check('ch20-p6 ratio to full compliance is 16', close(n6 / nInd, 16, 1e-9))

  // p7: 2x2 factorial, N = 1600, sigma 1.
  const seMain = Math.sqrt(1 / 800 + 1 / 800)
  const seInt = Math.sqrt(4 / 400)
  check('ch20-p7 main-effect SE 0.05, interaction SE 0.10', close(seMain, 0.05, 1e-12) && close(seInt, 0.1, 1e-12))
  check('ch20-p7 MDE main 0.140, interaction 0.280', close(K * seMain, 0.140, 0.001) && close(K * seInt, 0.280, 0.001))
  check('ch20 lecture design: 2^4 = 16 cells, 378/16 = 23.6 villages per cell', 2 ** 4 === 16 && close(378 / 16, 23.6, 0.05))
  const pow2 = phi(2 / (10 * Math.sqrt(0.02)) - Z975)
  check('ch20 intuition box: power for a true 2-point effect at 100 per arm is about 0.29', close(pow2, 0.293, 0.005), `power ${pow2.toFixed(4)}`)
  check('ch20 intuition box: DE with m = 100, ICC 0.02 is 2.98', close(1 + 99 * 0.02, 2.98, 1e-12))
  check('ch20 lecture design: 235 offices in 47 groups of 5', 47 * 5 === 235)
}
