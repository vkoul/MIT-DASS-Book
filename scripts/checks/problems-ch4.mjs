// Numeric checks for the Chapter 4 problems and running-case numbers.
// Plain Node ES module. Dataset numbers are recomputed from public/data/household_survey.csv where the CSV
// holds them; true (pre-missingness) incomes are not in the CSV, so those use the stats.ts values.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
function readCsv(name) {
  const lines = fs.readFileSync(path.join(root, 'public', 'data', name), 'utf8').trim().split(/\r?\n/)
  const head = lines[0].split(',')
  return lines.slice(1).map(l => { const v = l.split(','); const o = {}; head.forEach((k, i) => { o[k] = v[i] }); return o })
}
const cost = q => Math.max(0, q - 2500) / 2000

export function runChecks(check, close) {
  // p1
  check('ch4 p1 queries', 50 * (1440 / 15) === 4800)
  check('ch4 p1 cost', close(cost(4800), 1.15, 1e-12))

  // p3 (and the chapter worked example)
  const q3 = 93 * (1440 / 20)
  check('ch4 p3 queries 6696', q3 === 6696)
  check('ch4 p3 daily cost', close(cost(q3), 2.098, 1e-12))
  check('ch4 p3 yearly cost', close(365 * cost(q3), 765.77, 1e-9))
  const q40 = 93 * (1440 / 40)
  check('ch4 p3 every 40 min', q40 === 3348 && close(cost(q40), 0.424, 1e-12))
  check('ch4 p3 cut ~80%', close(1 - cost(q40) / cost(q3), 0.798, 5e-4))
  check('ch4 p3 max free routes', Math.floor(2500 / 72) === 34 && 34 * 72 <= 2500 && 35 * 72 > 2500)

  // p2 and running case: missing incomes from the CSV
  const hh = readCsv('household_survey.csv')
  const miss = hh.filter(r => r.income_reported === 'NA')
  check('ch4 p2 missing 72', miss.length === 72)
  check('ch4 p2 share 0.036', close(miss.length / hh.length, 0.036, 1e-12))
  const obs = hh.filter(r => r.income_reported !== 'NA').map(r => +r.income_reported)
  const obsMean = obs.reduce((a, b) => a + b, 0) / obs.length
  check('ch4 p2 observed mean 832.2', close(obsMean, 832.2, 0.05), String(obsMean))
  const meanAll = 849.8 // stats.ts household.missingIncome.meanAll (true incomes, not in the CSV)
  check('ch4 p2 bias -17.6', close(832.2 - meanAll, -17.6, 1e-9))
  check('ch4 p2 bias pct -2.1%', close((832.2 - meanAll) / meanAll, -0.0207, 5e-4))
  const missU = miss.filter(r => r.urban === '1').length
  const missR = miss.filter(r => r.urban === '0').length
  check('ch4 missing urban 39 / rural 33', missU === 39 && missR === 33)
  check('ch4 missing rates 4.9% / 2.75%', close(missU / 800, 0.04875, 1e-12) && close(missR / 1200, 0.0275, 1e-12))

  // p4: frame coverage (group means from stats.ts incomeUrban / incomeRural)
  const mu = 1208.7, mr = 610.6
  check('ch4 p4 urban count in CSV 800', hh.filter(r => r.urban === '1').length === 800)
  check('ch4 p4 weighted mean', close(0.4 * mu + 0.6 * mr, 849.84, 1e-9))
  check('ch4 p4 urban-only bias', close(mu - 849.8, 358.9, 1e-9))
  const half = (400 * mu + 1200 * mr) / 1600
  check('ch4 p4 half-urban frame 760.1', close(half, 760.1, 0.05))
  check('ch4 p4 half-urban bias -89.7', close(half - 849.8, -89.7, 0.05))

  // p5 and p7: stylized nonresponse
  const trueMean = (90 * 600 + 10 * 3000) / 100
  check('ch4 p5 true mean 840', trueMean === 840)
  const nLow = 90 * 0.98, nHigh = 10 * 0.8
  const rep = (nLow * 600 + nHigh * 3000) / (nLow + nHigh)
  check('ch4 p5 respondents 96.2', close(nLow + nHigh, 96.2, 1e-9))
  check('ch4 p5 reported mean 799.6', close(rep, 799.58, 0.01))
  check('ch4 p5 equal refusal no bias', close((90 * 0.95 * 600 + 10 * 0.95 * 3000) / (100 * 0.95), 840, 1e-9))
  check('ch4 p5 missing share 3.8%', close(1 - (nLow + nHigh) / 100, 0.038, 1e-12))
  check('ch4 p5 bias 4.8%', close((trueMean - rep) / trueMean, 0.0481, 5e-4))
  const Er = 0.9 * 0.98 + 0.1 * 0.8
  const ErY = 0.9 * 0.98 * 600 + 0.1 * 0.8 * 3000
  const cov = ErY - Er * trueMean
  check('ch4 p7 E[rho] 0.962', close(Er, 0.962, 1e-12))
  check('ch4 p7 E[rho Y] 769.2', close(ErY, 769.2, 1e-9))
  check('ch4 p7 cov -38.88', close(cov, -38.88, 1e-9))
  check('ch4 p7 formula matches direct bias', close(cov / Er, rep - trueMean, 1e-9) && close(cov / Er, -40.42, 0.01))

  // p6: scraper
  check('ch4 p6 rows', 400 * 104 === 41600)
  check('ch4 p6 run time', close(400 * 2 / 60, 13.33, 0.01))
  check('ch4 p6 expected rows', close(0.95 * 41600, 39520, 1e-9))
}
