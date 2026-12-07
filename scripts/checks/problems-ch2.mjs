// Numeric checks for the Chapter 2 problems and running case. Plain Node ES module.
// Reading Boost Trial numbers are recomputed from public/data/reading_rct.csv (synthetic data).
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const dataDir = path.resolve(here, '../../public/data')

function readCsv(file) {
  const [head, ...rows] = fs.readFileSync(path.join(dataDir, file), 'utf8').trim().split(/\r?\n/)
  const keys = head.split(',')
  return rows.map(l => Object.fromEntries(l.split(',').map((v, i) => [keys[i], v === 'NA' ? null : Number(v)])))
}
const mean = a => a.reduce((s, x) => s + x, 0) / a.length
function choose(n, k) {
  let r = 1
  for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i
  return r
}
function chooseBig(n, k) {
  let r = 1n
  for (let i = 1n; i <= BigInt(k); i++) r = (r * (BigInt(n - k) + i)) / i
  return r
}

export function runChecks(check, close) {
  // p1
  const pAB = 0.5 + 0.4 - 0.7
  check('ch2-p1 P(AB) = 0.2 and independent', close(pAB, 0.2, 1e-12) && close(pAB, 0.5 * 0.4, 1e-12))
  // p2
  check('ch2-p2 8/C(10,3) = 1/15', choose(10, 3) === 120 && close(8 / 120, 1 / 15, 1e-12) && close((3 / 10) * (2 / 9), 1 / 15, 1e-12))

  // p3 and running case: matched pairs (structure from CSV)
  const R = readCsv('reading_rct.csv')
  const pairs = new Map()
  for (const r of R) {
    if (!pairs.has(r.pair)) pairs.set(r.pair, new Map())
    pairs.get(r.pair).set(r.school, r.treated)
  }
  const okPairs = pairs.size === 30 &&
    [...pairs.values()].every(p => p.size === 2 && [...p.values()].reduce((a, b) => a + b, 0) === 1)
  check('ch2-p3 30 pairs, exactly one treated school per pair', okPairs)
  check('ch2-p3 2^30 ≈ 1.07 billion', close(2 ** 30 / 1e9, 1.07, 0.005))
  check('ch2-p3 C(60,30) ≈ 1.18e17', close(Number(chooseBig(60, 30)) / 1e17, 1.18, 0.005), chooseBig(60, 30).toString())
  check('ch2-p3 complete randomization P(both) = 29/118 ≈ 0.2458',
    close((30 / 60) * (29 / 59), 29 / 118, 1e-12) && close(29 / 118, 0.2458, 0.00005))
  check('ch2-p3 counting check C(58,28)/C(60,30) = 29/118',
    close(Number(chooseBig(58, 28)) / Number(chooseBig(60, 30)), 29 / 118, 1e-12))

  // p4 and running case: Bayes with attendance (stats.ts values, then CSV)
  const aT = 0.6842
  const aC = 0.0517
  const pA = 0.5 * aT + 0.5 * aC
  check('ch2-p4 P(A) = 0.36795', close(pA, 0.36795, 1e-9))
  check('ch2-p4 P(T|A) ≈ 0.930', close((0.5 * aT) / pA, 0.930, 0.0005))
  check('ch2-p4 P(T|not A) ≈ 0.250',
    close(0.3158 / (0.3158 + 0.9483), 0.250, 0.0005) && close(1 - aT, 0.3158, 1e-9) && close(1 - aC, 0.9483, 1e-9))
  const T = R.filter(r => r.treated === 1)
  const C = R.filter(r => r.treated === 0)
  check('ch2-p4 half the students treated', T.length === 1200 && C.length === 1200)
  check('ch2-p4 attendance rates match stats.ts',
    close(mean(T.map(r => r.attended)), aT, 0.00005) && close(mean(C.map(r => r.attended)), aC, 0.00005))
  const att = R.filter(r => r.attended === 1)
  check('ch2-p4 883 attended', att.length === 883)
  check('ch2-p4 CSV share of attendees treated ≈ 0.930', close(mean(att.map(r => r.treated)), 0.930, 0.0005))
  const notAtt = R.filter(r => r.attended === 0)
  check('ch2-p4 CSV share of non-attendees treated ≈ 0.250', close(mean(notAtt.map(r => r.treated)), 0.250, 0.0005))

  // p5: screening
  const pPos = 0.9 * 0.04 + 0.1 * 0.96
  check('ch2-p5 P(+) = 0.132', close(pPos, 0.132, 1e-12))
  check('ch2-p5 P(D|+) ≈ 0.273', close(0.036 / pPos, 0.273, 0.0005))
  const two = (0.81 * 0.04) / (0.81 * 0.04 + 0.01 * 0.96)
  check('ch2-p5 P(D|++) ≈ 0.771', close(two, 0.771, 0.0005))
  const prior2 = 0.036 / pPos
  check('ch2-p5 sequential update agrees', close((0.9 * prior2) / (0.9 * prior2 + 0.1 * (1 - prior2)), two, 1e-12))

  // p6: hypergeometric vs with replacement
  check('ch2-p6 exactly 2 = 0.30', close((choose(4, 2) * choose(6, 1)) / choose(10, 3), 0.30, 1e-12))
  check('ch2-p6 at least one = 5/6', close(1 - choose(6, 3) / choose(10, 3), 5 / 6, 1e-12))
  check('ch2-p6 with replacement = 0.784', close(1 - 0.6 ** 3, 0.784, 1e-12))

  // p7(c): enumerate two coins
  const outs = ['HH', 'HT', 'TH', 'TT']
  const P = f => outs.filter(f).length / 4
  const a = o => o[0] === 'H'
  const b = o => o[1] === 'H'
  const c = o => o[0] === o[1]
  const pairwise = P(o => a(o) && b(o)) === 0.25 && P(o => a(o) && c(o)) === 0.25 && P(o => b(o) && c(o)) === 0.25
  check('ch2-p7 pairwise independent, not mutually',
    pairwise && P(a) === 0.5 && P(c) === 0.5 && P(o => a(o) && b(o) && c(o)) === 0.25 && P(a) * P(b) * P(c) === 0.125)

  // Chapter text: the lecture's office example, 2 x 39!/40! = 2/40 = 1/20
  check('ch2 text office adjacency = 0.05', close(2 / 40, 0.05, 1e-12))
}
