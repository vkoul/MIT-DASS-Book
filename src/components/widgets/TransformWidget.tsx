import { useMemo, useState } from 'react'
import {
  ResponsiveContainer, ComposedChart, BarChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from 'recharts'
import { WidgetFrame, mulberry32 } from './WidgetFrame'

const N = 4000
const DEFAULT_SEED = 20261
const fmt = (v: unknown) => (typeof v === 'number' ? v.toFixed(3) : String(v))

type Kind = 'square' | 'abs' | 'clip' | 'indicator'

interface Spec {
  label: string
  f: (x: number) => number
  exactMean: number
  /** Continuous part: histogram range, number of bins and analytic density (absent for the indicator) */
  hist?: { lo: number; hi: number; bins: number; density: (y: number) => number }
  /** Point masses: value and exact probability */
  masses: { at: number; p: number }[]
  densityText: string
}

const SPECS: Record<Kind, Spec> = {
  square: {
    label: 'Y = X²',
    f: (x) => x * x,
    exactMean: 1 / 3,
    hist: { lo: 0, hi: 1, bins: 20, density: (y) => 1 / (2 * Math.sqrt(y)) },
    masses: [],
    densityText: 'f(y) = 1 / (2√y) on (0, 1]',
  },
  abs: {
    label: 'Y = |2X| + 3',
    f: (x) => Math.abs(2 * x) + 3,
    exactMean: 4,
    hist: { lo: 3, hi: 5, bins: 20, density: () => 0.5 },
    masses: [],
    densityText: 'f(y) = 1/2 on [3, 5]',
  },
  clip: {
    label: 'Y = min(X, 0.5)',
    f: (x) => Math.min(x, 0.5),
    // integral_{-1}^{0.5} x/2 dx + 0.5 * 0.25
    exactMean: (0.25 - 1) / 4 + 0.5 * 0.25,
    hist: { lo: -1, hi: 0.5, bins: 15, density: () => 0.5 },
    masses: [{ at: 0.5, p: 0.25 }],
    densityText: 'f(y) = 1/2 on [-1, 0.5), plus a point mass of 0.25 at y = 0.5',
  },
  indicator: {
    label: 'Y = 1{X > 0.5}',
    f: (x) => (x > 0.5 ? 1 : 0),
    exactMean: 0.25,
    masses: [{ at: 0, p: 0.75 }, { at: 1, p: 0.25 }],
    densityText: 'no density: P(Y = 0) = 0.75 and P(Y = 1) = 0.25',
  },
}

export function TransformWidget() {
  const [kind, setKind] = useState<Kind>('square')
  const [seed, setSeed] = useState(DEFAULT_SEED)
  const spec = SPECS[kind]

  const xs = useMemo(() => {
    const u = mulberry32(seed)
    return Array.from({ length: N }, () => -1 + 2 * u())
  }, [seed])

  const r = useMemo(() => {
    const ys = xs.map(spec.f)
    const mean = ys.reduce((s, y) => s + y, 0) / N
    const massRows = spec.masses.map((m) => ({
      at: m.at,
      label: `Y = ${m.at}`,
      sample: ys.filter((y) => y === m.at).length / N,
      exact: m.p,
    }))
    let hist: { mid: string; sample: number; analytic: number }[] = []
    if (spec.hist) {
      const { lo, hi, bins, density } = spec.hist
      const w = (hi - lo) / bins
      const counts = new Array<number>(bins).fill(0)
      for (const y of ys) {
        if (spec.masses.some((m) => m.at === y)) continue // point masses are not part of the density
        if (y < lo || y > hi) continue
        counts[Math.min(bins - 1, Math.floor((y - lo) / w))]++
      }
      hist = counts.map((c, i) => {
        const mid = lo + (i + 0.5) * w
        return { mid: mid.toFixed(3), sample: c / (N * w), analytic: density(mid) }
      })
    }
    return { mean, massRows, hist }
  }, [xs, spec])

  const massSummary = r.massRows.map((m) => `P(Y = ${m.at}): sample ${m.sample.toFixed(4)}, exact ${m.exact.toFixed(2)}`).join('; ')
  const textAlternative =
    `${spec.label} for X uniform on [-1, 1], ${N} simulated draws. ` +
    (spec.hist ? `Density-scale histogram with the analytic density, ${spec.densityText}, drawn as a dashed line. ` : '') +
    (r.massRows.length ? `Point masses: ${massSummary}. ` : '') +
    `Sample mean ${r.mean.toFixed(4)}, exact E[Y] ${spec.exactMean.toFixed(4)}.`

  return (
    <WidgetFrame
      title="Functions of a uniform random variable"
      instructions={
        <>
          X is uniform on [&minus;1, 1]. Pick a transformation Y = g(X). The bars are a density-scale histogram of {N} simulated
          values of Y (bar height = count / (n &times; bin width)); the dashed line is the density derived in the chapter.
          Watch for values of Y that carry positive probability on their own.
        </>
      }
      predictionPrompt="Does Y = min(X, 0.5) have a density everywhere?"
      predictionOptions={['Yes', 'No']}
      predictionCorrectIndex={1}
      predictionExplanation={
        <>
          Every X above 0.5 is sent to exactly 0.5, so P(Y = 0.5) = P(X &gt; 0.5) = 0.25. A single point with positive
          probability is a point mass; it has no density height, so Y is a mix of a density (1/2 on [&minus;1, 0.5)) and a point mass.
        </>
      }
      textAlternative={textAlternative}
      onReset={() => { setKind('square'); setSeed(DEFAULT_SEED) }}
    >
      <div className="mb-3 flex flex-wrap items-center gap-3 text-sm text-gray-800 dark:text-gray-100">
        <label htmlFor="tw-kind">Transformation</label>
        <select
          id="tw-kind"
          value={kind}
          onChange={(e) => setKind(e.target.value as Kind)}
          className="rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-2 py-1"
        >
          {(Object.keys(SPECS) as Kind[]).map((k) => (
            <option key={k} value={k}>{SPECS[k].label}</option>
          ))}
        </select>
        <button
          type="button"
          onClick={() => setSeed((s) => s + 1)}
          className="px-3 py-1 rounded border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700"
        >
          New sample
        </button>
        <span className="text-xs text-gray-500 dark:text-gray-400">seed {seed}</span>
      </div>

      {spec.hist && (
        <div>
          <p className="text-xs font-semibold text-gray-700 dark:text-gray-200 mb-1">Continuous part: {spec.densityText.split(', plus')[0]}</p>
          <ResponsiveContainer width="100%" height={260}>
            <ComposedChart data={r.hist} margin={{ top: 10, right: 10, bottom: 30, left: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#9ca3af" opacity={0.3} />
              <XAxis dataKey="mid" interval="preserveStartEnd" label={{ value: 'y (bin midpoint)', position: 'insideBottom', offset: -15 }} />
              <YAxis label={{ value: 'density', angle: -90, position: 'insideLeft' }} />
              <Tooltip formatter={fmt} />
              <Legend verticalAlign="top" height={24} wrapperStyle={{ fontSize: 11 }} />
              <Bar name="simulated (density scale)" dataKey="sample" fill="#2563eb" fillOpacity={0.6} isAnimationActive={false} />
              <Line
                name="analytic density" dataKey="analytic" type="monotone" stroke="#ea580c" strokeWidth={2}
                strokeDasharray="6 3" dot={{ r: 2 }} isAnimationActive={false}
              />
            </ComposedChart>
          </ResponsiveContainer>
          {kind === 'square' && (
            <p className="text-xs text-gray-600 dark:text-gray-300">
              The analytic density is evaluated at bin midpoints; it grows without bound as y approaches 0, so the first bar
              (an average over the bin) sits above the line.
            </p>
          )}
        </div>
      )}

      {r.massRows.length > 0 && (
        <div className="mt-3">
          <p className="text-xs font-semibold text-gray-700 dark:text-gray-200 mb-1">
            Point masses (probabilities, not densities): a point mass has no density height
          </p>
          <ResponsiveContainer width="100%" height={kind === 'indicator' ? 240 : 180}>
            <BarChart data={r.massRows} margin={{ top: 10, right: 10, bottom: 30, left: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#9ca3af" opacity={0.3} />
              <XAxis dataKey="label" label={{ value: 'value of Y', position: 'insideBottom', offset: -15 }} />
              <YAxis domain={[0, 1]} label={{ value: 'probability', angle: -90, position: 'insideLeft' }} />
              <Tooltip formatter={fmt} />
              <Legend verticalAlign="top" height={24} wrapperStyle={{ fontSize: 11 }} />
              <Bar name="simulated share" dataKey="sample" fill="#2563eb" fillOpacity={0.6} isAnimationActive={false} />
              <Bar
                name="exact probability (dashed outline)" dataKey="exact" fill="#ea580c" fillOpacity={0.25}
                stroke="#ea580c" strokeDasharray="4 3" strokeWidth={2} isAnimationActive={false}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      <dl className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-sm text-gray-800 dark:text-gray-100 font-mono">
        <div>Sample mean of Y: {r.mean.toFixed(4)}</div>
        <div>Exact E[Y]: {spec.exactMean.toFixed(4)}</div>
        <div>Difference: {(r.mean - spec.exactMean).toFixed(4)} (n = {N})</div>
        <div>Distribution: {spec.densityText}</div>
        {r.massRows.map((m) => (
          <div key={m.at}>P(Y = {m.at}): sample {m.sample.toFixed(4)}, exact {m.exact.toFixed(2)}</div>
        ))}
      </dl>
    </WidgetFrame>
  )
}
