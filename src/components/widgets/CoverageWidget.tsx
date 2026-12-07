import { useMemo, useState } from 'react'
import {
  ResponsiveContainer, ScatterChart, Scatter, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ReferenceLine, LabelList,
} from 'recharts'
import { WidgetFrame, mulberry32, normalFrom } from './WidgetFrame'

type Mode = 'coverage' | 'stopping'
type Population = 'normal' | 'exponential'

const N_VALUES = [5, 10, 30, 100] as const
/** 97.5% t quantiles for df = n - 1 */
const T_QUANTILE: Record<number, number> = { 5: 2.776, 10: 2.262, 30: 2.045, 100: 1.984 }
const TRUE_MEAN = 10
const DEFAULT_SEED = 2024

function drawValue(rng: () => number, pop: Population): number {
  if (pop === 'normal') return TRUE_MEAN + 2 * normalFrom(rng)
  let u = 0
  while (u === 0) u = rng()
  return -TRUE_MEAN * Math.log(u)
}

function tInterval(rng: () => number, pop: Population, n: number) {
  const xs: number[] = []
  let sum = 0
  for (let i = 0; i < n; i++) {
    const x = drawValue(rng, pop)
    xs.push(x)
    sum += x
  }
  const mean = sum / n
  let ss = 0
  for (const x of xs) ss += (x - mean) ** 2
  const se = Math.sqrt(ss / (n - 1) / n)
  const half = T_QUANTILE[n] * se
  return { mean, lo: mean - half, hi: mean + half }
}

interface IntervalRow { idx: number; mean: number; lo: number; hi: number; miss: boolean }

export function CoverageWidget() {
  const [mode, setMode] = useState<Mode>('coverage')
  const [pop, setPop] = useState<Population>('normal')
  const [nIndex, setNIndex] = useState(1)
  const [seed, setSeed] = useState(DEFAULT_SEED)
  const n = N_VALUES[nIndex]

  const intervals = useMemo<IntervalRow[]>(() => {
    const rng = mulberry32(seed)
    const rows: IntervalRow[] = []
    for (let k = 0; k < 100; k++) {
      const { mean, lo, hi } = tInterval(rng, pop, n)
      rows.push({ idx: k + 1, mean, lo, hi, miss: !(lo <= TRUE_MEAN && TRUE_MEAN <= hi) })
    }
    return rows
  }, [seed, pop, n])

  const longRunCoverage = useMemo(() => {
    const rng = mulberry32(seed + 7)
    let covered = 0
    const reps = 2000
    for (let k = 0; k < reps; k++) {
      const { lo, hi } = tInterval(rng, pop, n)
      if (lo <= TRUE_MEAN && TRUE_MEAN <= hi) covered++
    }
    return covered / reps
  }, [seed, pop, n])

  const stopping = useMemo(() => {
    const rng = mulberry32(seed)
    const researchers = 1000
    let one = 0, five = 0, twenty = 0
    for (let k = 0; k < researchers; k++) {
      let sum = 0
      let hit1 = false, hit5 = false, hit20 = false
      for (let i = 1; i <= 200; i++) {
        sum += normalFrom(rng)
        if (i % 10 === 0) {
          const reject = Math.abs(sum / Math.sqrt(i)) > 1.96
          if (reject) hit20 = true
          if (reject && i % 40 === 0) hit5 = true
          if (reject && i === 200) hit1 = true
        }
      }
      if (hit1) one++
      if (hit5) five++
      if (hit20) twenty++
    }
    return [
      { label: '1 look (n = 200)', rate: one / researchers },
      { label: '5 looks (every 40)', rate: five / researchers },
      { label: '20 looks (every 10)', rate: twenty / researchers },
    ]
  }, [seed])

  const misses = intervals.filter((r) => r.miss)
  const hits = intervals.filter((r) => !r.miss)
  const xMin = Math.min(...intervals.map((r) => r.lo))
  const xMax = Math.max(...intervals.map((r) => r.hi))
  const pad = (xMax - xMin) * 0.03
  const xDomain: [number, number] = [Math.floor((xMin - pad) * 10) / 10, Math.ceil((xMax + pad) * 10) / 10]

  const reset = () => { setMode('coverage'); setPop('normal'); setNIndex(1); setSeed(DEFAULT_SEED) }

  const textAlternative = mode === 'coverage'
    ? `100 95% t-intervals from a ${pop} population with mean 10 and n = ${n}. ${misses.length} of 100 miss the true mean. Long-run coverage over 2000 samples is ${(longRunCoverage * 100).toFixed(1)}%.`
    : `Optional stopping under a true null, 1000 simulated researchers. False-positive rate with 1 look ${stopping[0].rate.toFixed(3)}, with 5 looks ${stopping[1].rate.toFixed(3)}, with 20 looks ${stopping[2].rate.toFixed(3)}, against a nominal 0.05.`

  return (
    <WidgetFrame
      title="Confidence interval coverage and optional stopping"
      instructions={
        <>
          In <strong>coverage</strong> mode, each horizontal segment is one 95% t-interval from a fresh sample. Change the
          population and n and watch how many intervals miss the true mean of 10. In <strong>optional stopping</strong> mode,
          the null hypothesis is true, but a researcher tests after every batch of observations and stops at the first p &lt; 0.05.
        </>
      }
      predictionPrompt="If you check after every 10 observations up to 200 and stop at the first p < 0.05, the false-positive rate is:"
      predictionOptions={['about 5%', 'about 10%', 'above 20%']}
      predictionCorrectIndex={2}
      predictionExplanation={
        <>
          Each extra look is another chance for a noisy path to cross the 1.96 line. With 20 looks the simulated rate is{' '}
          {(stopping[2].rate * 100).toFixed(1)}%, about five times the nominal 5%. Switch to optional stopping mode to see it.
        </>
      }
      textAlternative={textAlternative}
      onReset={reset}
    >
      <div className="flex flex-wrap gap-2 mb-3" role="group" aria-label="Mode">
        {(['coverage', 'stopping'] as Mode[]).map((m) => (
          <button
            key={m}
            type="button"
            aria-pressed={mode === m}
            onClick={() => setMode(m)}
            className={`text-sm px-3 py-1.5 rounded border ${mode === m ? 'border-blue-600 bg-blue-100 dark:bg-blue-900/50 text-blue-900 dark:text-blue-100' : 'border-gray-300 dark:border-gray-600 text-gray-800 dark:text-gray-200'}`}
          >
            {m === 'coverage' ? 'Coverage' : 'Optional stopping'}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setSeed((s) => s + 1)}
          className="text-sm px-3 py-1.5 rounded border border-gray-300 dark:border-gray-600 text-gray-800 dark:text-gray-200"
        >
          New sample
        </button>
      </div>

      {mode === 'coverage' ? (
        <>
          <div className="flex flex-wrap gap-4 mb-3 text-sm text-gray-800 dark:text-gray-200">
            <label className="flex items-center gap-2">
              Population
              <select
                value={pop}
                onChange={(e) => setPop(e.target.value as Population)}
                className="rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-2 py-1"
              >
                <option value="normal">Normal(10, 2)</option>
                <option value="exponential">Exponential, mean 10 (skewed)</option>
              </select>
            </label>
            <label className="flex items-center gap-2">
              Sample size n
              <input
                type="range" min={0} max={N_VALUES.length - 1} step={1} value={nIndex}
                onChange={(e) => setNIndex(Number(e.target.value))}
                aria-label="Sample size n"
                aria-valuetext={`n = ${n}`}
              />
              <span className="tabular-nums w-10">{n}</span>
            </label>
          </div>
          <div className="w-full" style={{ height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 10, right: 12, bottom: 28, left: 4 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#9ca3af" strokeOpacity={0.3} />
                <XAxis
                  type="number" dataKey="mean" domain={xDomain} tickCount={6}
                  tickFormatter={(v: number) => v.toFixed(1)}
                  label={{ value: 'Interval for the mean (units of X)', position: 'insideBottom', offset: -16 }}
                />
                <YAxis
                  type="number" dataKey="idx" domain={[0, 101]} ticks={[1, 25, 50, 75, 100]} width={44}
                  label={{ value: 'Sample number', angle: -90, position: 'insideLeft', offset: 10 }}
                />
                <Tooltip
                  formatter={(v) => Number(v).toFixed(2)}
                  cursor={{ strokeDasharray: '3 3' }}
                />
                {intervals.map((r) => (
                  <ReferenceLine
                    key={r.idx}
                    segment={[{ x: r.lo, y: r.idx }, { x: r.hi, y: r.idx }]}
                    stroke={r.miss ? '#ea580c' : '#2563eb'}
                    strokeWidth={r.miss ? 2 : 1.2}
                    strokeDasharray={r.miss ? '4 2' : undefined}
                    ifOverflow="hidden"
                  />
                ))}
                <ReferenceLine
                  x={TRUE_MEAN} stroke="#6b7280" strokeWidth={2}
                  label={{ value: 'true mean 10', position: 'top', fontSize: 11 }}
                />
                <Scatter name="Covers the mean" data={hits} fill="#2563eb" shape="circle" isAnimationActive={false} />
                <Scatter name="Misses the mean" data={misses} fill="#ea580c" shape="cross" isAnimationActive={false} />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
          <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
            Solid blue segments with dots cover the true mean; dashed orange segments with crosses miss it. The grey vertical line is the true mean.
          </p>
          <p className="text-sm mt-2 text-gray-900 dark:text-gray-100" aria-live="polite">
            <strong>{misses.length} of 100</strong> intervals miss the true mean (shown coverage {100 - misses.length}%).
            Long-run coverage over 2000 samples: <strong>{(longRunCoverage * 100).toFixed(1)}%</strong> (nominal 95%).
            t-quantile used: {T_QUANTILE[n]} (df {n - 1}).
          </p>
        </>
      ) : (
        <>
          <div className="w-full" style={{ height: 280 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stopping} margin={{ top: 20, right: 12, bottom: 28, left: 4 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#9ca3af" strokeOpacity={0.3} />
                <XAxis
                  dataKey="label" interval={0} tick={{ fontSize: 11 }}
                  label={{ value: 'How often the researcher tests', position: 'insideBottom', offset: -16 }}
                />
                <YAxis
                  domain={[0, 0.35]} tickFormatter={(v: number) => `${Math.round(v * 100)}%`} width={48}
                  label={{ value: 'False-positive rate', angle: -90, position: 'insideLeft', offset: 8 }}
                />
                <Tooltip formatter={(v) => `${(Number(v) * 100).toFixed(1)}%`} />
                <ReferenceLine
                  y={0.05} stroke="#6b7280" strokeDasharray="6 3"
                  label={{ value: 'nominal 5%', position: 'insideTopRight', fontSize: 11 }}
                />
                <Bar dataKey="rate" name="False-positive rate" fill="#2563eb" isAnimationActive={false}>
                  <LabelList dataKey="rate" position="top" formatter={(v: unknown) => `${(Number(v) * 100).toFixed(1)}%`} />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-sm mt-2 text-gray-900 dark:text-gray-100" aria-live="polite">
            1000 researchers, true mean 0, sd 1, two-sided z-test at the 5% level, up to 200 observations.
            False-positive rate: 1 look <strong>{stopping[0].rate.toFixed(3)}</strong>, 5 looks{' '}
            <strong>{stopping[1].rate.toFixed(3)}</strong>, 20 looks <strong>{stopping[2].rate.toFixed(3)}</strong>; nominal 0.050.
          </p>
        </>
      )}
    </WidgetFrame>
  )
}
