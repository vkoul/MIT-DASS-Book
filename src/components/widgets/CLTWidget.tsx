import { useMemo, useState } from 'react'
import {
  ResponsiveContainer, ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ReferenceLine,
} from 'recharts'
import { WidgetFrame, mulberry32, normalFrom } from './WidgetFrame'

const R = 2000
const DEFAULT_SEED = 20262
const N_VALUES = [1, 2, 5, 10, 30, 100]
const DEFAULT_N_INDEX = 2
const CLUSTER_SIZE = 5
const ICC = 0.3
const BIN_LO = -4
const BIN_W = 0.25
const BINS = 32
const fmt = (v: unknown) => (typeof v === 'number' ? v.toFixed(3) : String(v))

type Pop = 'uniform' | 'exponential' | 'bernoulli' | 'pareto'

const PARETO_ALPHA = 2.5
const PARETO_XM = 1

interface PopSpec {
  label: string
  mu: number
  sigma: number
  draw: (u: () => number) => number
}

const POPS: Record<Pop, PopSpec> = {
  uniform: { label: 'Uniform(0, 1)', mu: 0.5, sigma: Math.sqrt(1 / 12), draw: (u) => u() },
  exponential: { label: 'Exponential(1), skewed', mu: 1, sigma: 1, draw: (u) => -Math.log(1 - u()) },
  bernoulli: { label: 'Bernoulli(0.1)', mu: 0.1, sigma: Math.sqrt(0.1 * 0.9), draw: (u) => (u() < 0.1 ? 1 : 0) },
  pareto: {
    label: 'Pareto(α = 2.5), heavy tail',
    mu: (PARETO_ALPHA * PARETO_XM) / (PARETO_ALPHA - 1),
    sigma: Math.sqrt((PARETO_XM ** 2 * PARETO_ALPHA) / ((PARETO_ALPHA - 1) ** 2 * (PARETO_ALPHA - 2))),
    // inverse CDF; 1 - u() lies in (0, 1]
    draw: (u) => PARETO_XM * Math.pow(1 - u(), -1 / PARETO_ALPHA),
  },
}

const phi = (z: number) => Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI)

export function CLTWidget() {
  const [pop, setPop] = useState<Pop>('exponential')
  const [nIndex, setNIndex] = useState(DEFAULT_N_INDEX)
  const [clustered, setClustered] = useState(false)
  const [seed, setSeed] = useState(DEFAULT_SEED)
  const n = N_VALUES[nIndex]
  const spec = POPS[pop]

  const r = useMemo(() => {
    const u = mulberry32(seed)
    const { mu, sigma, draw } = spec
    const se = sigma / Math.sqrt(n)
    const z: number[] = []
    for (let rep = 0; rep < R; rep++) {
      let sum = 0
      let shock = 0
      for (let i = 0; i < n; i++) {
        let x = draw(u)
        if (clustered) {
          // a shared shock per cluster of 5: keeps mean mu and variance sigma^2, within-cluster correlation ICC
          if (i % CLUSTER_SIZE === 0) shock = normalFrom(u)
          x = mu + sigma * (Math.sqrt(ICC) * shock + Math.sqrt(1 - ICC) * ((x - mu) / sigma))
        }
        sum += x
      }
      z.push((sum / n - mu) / se) // naive standardization, even when clustered
    }
    let upper = 0
    let lower = 0
    let outside = 0
    const counts = new Array<number>(BINS).fill(0)
    for (const v of z) {
      if (v > 1.96) upper++
      if (v < -1.96) lower++
      const b = Math.floor((v - BIN_LO) / BIN_W)
      if (b >= 0 && b < BINS) counts[b]++
      else outside++
    }
    const mean = z.reduce((s, v) => s + v, 0) / R
    let m2 = 0
    let m3 = 0
    for (const v of z) {
      m2 += (v - mean) ** 2
      m3 += (v - mean) ** 3
    }
    m2 /= R
    m3 /= R
    const hist = counts.map((c, i) => {
      const mid = BIN_LO + (i + 0.5) * BIN_W
      return { mid: Number(mid.toFixed(3)), simulated: c / (R * BIN_W), normal: phi(mid) }
    })
    // variance inflation of the mean under clustering, relative to sigma^2 / n
    const full = Math.floor(n / CLUSTER_SIZE)
    const rest = n % CLUSTER_SIZE
    const pairs = full * CLUSTER_SIZE * (CLUSTER_SIZE - 1) + rest * (rest - 1)
    const deff = clustered ? 1 + (ICC * pairs) / n : 1
    return {
      hist, upper: upper / R, lower: lower / R, tail: (upper + lower) / R, outside,
      skew: m3 / Math.pow(m2, 1.5), sd: Math.sqrt(m2), deff,
    }
  }, [spec, n, clustered, seed])

  const textAlternative =
    `Histogram of ${R} standardized sample means for ${spec.label}, n = ${n}${clustered ? ', clustered sampling' : ''}, ` +
    `on a density scale from -4 to 4, with the standard normal density as a dashed line. ` +
    `Share beyond plus or minus 1.96: ${r.tail.toFixed(3)} (upper ${r.upper.toFixed(3)}, lower ${r.lower.toFixed(3)}); ` +
    `skewness ${r.skew.toFixed(2)}; standard deviation ${r.sd.toFixed(2)}.`

  return (
    <WidgetFrame
      title="The central limit theorem, and when it misleads"
      instructions={
        <>
          Each repetition draws n observations from the population, computes the sample mean x&#772; and standardizes it as
          (x&#772; &minus; &mu;) / (&sigma; / &radic;n). The bars show {R} such values; the dashed line is the N(0, 1) density. If the
          normal approximation is good, about 5% of values fall beyond &plusmn;1.96. Try each population at several n, then switch on
          clustered sampling.
        </>
      }
      predictionPrompt="For the exponential population with n = 5, is the share of standardized means beyond ±1.96 above, below or about 5%?"
      predictionOptions={['Above 5%', 'Below 5%', 'About 5%, split evenly between the tails']}
      predictionCorrectIndex={1}
      predictionExplanation={
        <>
          The exact value (the sum of 5 exponentials is Gamma(5, 1)) is 4.4%: slightly below 5%. But the split is lopsided: about
          4.3% in the upper tail and 0.04% in the lower tail, against 2.5% each for a normal. The skewed population leaves a
          skewed sampling distribution (skewness 2/&radic;5 &asymp; 0.89) at n = 5. The default simulation shows 3.8%.
        </>
      }
      textAlternative={textAlternative}
      onReset={() => { setPop('exponential'); setNIndex(DEFAULT_N_INDEX); setClustered(false); setSeed(DEFAULT_SEED) }}
    >
      <div className="mb-3 flex flex-col gap-2 text-sm text-gray-800 dark:text-gray-100">
        <div className="flex flex-wrap items-center gap-3">
          <label htmlFor="clt-pop">Population</label>
          <select
            id="clt-pop"
            value={pop}
            onChange={(e) => setPop(e.target.value as Pop)}
            className="rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-2 py-1"
          >
            {(Object.keys(POPS) as Pop[]).map((k) => (
              <option key={k} value={k}>{POPS[k].label}</option>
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
        <div className="flex flex-wrap items-center gap-3">
          <label htmlFor="clt-n">Sample size n</label>
          <input
            id="clt-n"
            type="range"
            min={0}
            max={N_VALUES.length - 1}
            step={1}
            value={nIndex}
            onChange={(e) => setNIndex(Number(e.target.value))}
            aria-label="Sample size n"
            aria-valuetext={`n = ${n}`}
            className="w-48"
          />
          <span className="font-mono">n = {n}</span>
        </div>
        <div className="flex items-center gap-2">
          <input id="clt-clustered" type="checkbox" checked={clustered} onChange={(e) => setClustered(e.target.checked)} />
          <label htmlFor="clt-clustered">
            Clustered sampling (clusters of {CLUSTER_SIZE} share a common shock, ICC {ICC}; still standardized with &sigma; / &radic;n)
          </label>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={280}>
        <ComposedChart data={r.hist} margin={{ top: 10, right: 10, bottom: 30, left: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#9ca3af" opacity={0.3} />
          <XAxis
            type="number" dataKey="mid" domain={[-4, 4]} ticks={[-4, -3, -2, -1, 0, 1, 2, 3, 4]}
            label={{ value: 'standardized sample mean (x̄ − μ) / (σ / √n)', position: 'insideBottom', offset: -15 }}
          />
          <YAxis label={{ value: 'density', angle: -90, position: 'insideLeft' }} />
          <Tooltip formatter={fmt} />
          <Legend verticalAlign="top" height={24} wrapperStyle={{ fontSize: 11 }} />
          <Bar name="simulated (density scale)" dataKey="simulated" fill="#2563eb" fillOpacity={0.6} barSize={8} isAnimationActive={false} />
          <Line
            name="N(0, 1) density" dataKey="normal" type="monotone" stroke="#ea580c" strokeWidth={2}
            strokeDasharray="6 3" dot={false} isAnimationActive={false}
          />
          <ReferenceLine x={-1.96} stroke="#6b7280" strokeDasharray="2 2" label={{ value: '−1.96', position: 'top', fontSize: 11 }} />
          <ReferenceLine x={1.96} stroke="#6b7280" strokeDasharray="2 2" label={{ value: '1.96', position: 'top', fontSize: 11 }} />
        </ComposedChart>
      </ResponsiveContainer>

      <dl className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-sm text-gray-800 dark:text-gray-100 font-mono">
        <div>Share beyond ±1.96: {r.tail.toFixed(3)} (normal: 0.050)</div>
        <div>Upper / lower tail: {r.upper.toFixed(3)} / {r.lower.toFixed(3)} (normal: 0.025 each)</div>
        <div>Skewness of simulated means: {r.skew.toFixed(2)} (normal: 0)</div>
        <div>SD of standardized means: {r.sd.toFixed(2)} (normal: 1)</div>
        <div>Population μ = {spec.mu.toFixed(4)}, σ = {spec.sigma.toFixed(4)}</div>
        <div>{R} repetitions; {r.outside} values outside the plotted range [−4, 4]</div>
        {clustered && <div>Design effect 1 + ICC·(pairs)/n: {r.deff.toFixed(2)} (true SD of the standardized mean ≈ {Math.sqrt(r.deff).toFixed(2)})</div>}
      </dl>
      {clustered && (
        <p className="mt-2 text-sm text-gray-700 dark:text-gray-200">
          With clustering the observations are not independent, so &sigma; / &radic;n understates the real spread of x&#772;. The
          histogram is wider than N(0, 1) and the tail share rises well above 5%, however large n gets. (Under clustering the
          Bernoulli values are no longer 0/1; only their mean, variance and correlation are kept.)
        </p>
      )}
    </WidgetFrame>
  )
}
