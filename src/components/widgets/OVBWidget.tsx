import { useMemo, useState } from 'react'
import {
  ResponsiveContainer, ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine,
} from 'recharts'
import { WidgetFrame, mulberry32, normalFrom } from './WidgetFrame'

const N = 500
const TRUE_BETA = 0.08
const DEFAULT_SEED = 17
const DEFAULT_GAMMA = 0.2
const DEFAULT_DELTA = 1

export function OVBWidget() {
  const [gamma, setGamma] = useState(DEFAULT_GAMMA)
  const [delta, setDelta] = useState(DEFAULT_DELTA)
  const [seed, setSeed] = useState(DEFAULT_SEED)

  /** Shocks depend only on the seed; sliders reuse the same draws. */
  const shocks = useMemo(() => {
    const rng = mulberry32(seed)
    const z: number[] = [], u: number[] = [], e: number[] = []
    for (let i = 0; i < N; i++) {
      z.push(normalFrom(rng))
      u.push(normalFrom(rng))
      e.push(normalFrom(rng))
    }
    return { z, u, e }
  }, [seed])

  const fit = useMemo(() => {
    const { z, u, e } = shocks
    const x = z.map((zi, i) => delta * zi + u[i])
    const y = x.map((xi, i) => 1 + TRUE_BETA * xi + gamma * z[i] + e[i])
    const mean = (a: number[]) => a.reduce((s, v) => s + v, 0) / N
    const mx = mean(x), my = mean(y), mz = mean(z)
    let sxx = 0, sxy = 0, sxz = 0, szz = 0, szy = 0
    for (let i = 0; i < N; i++) {
      const a = x[i] - mx, b = y[i] - my, c = z[i] - mz
      sxx += a * a; sxy += a * b; sxz += a * c; szz += c * c; szy += c * b
    }
    const shortSlope = sxy / sxx
    const det = sxx * szz - sxz * sxz
    const longSlope = (sxy * szz - szy * sxz) / det
    const gammaHat = (szy * sxx - sxy * sxz) / det
    const zOnX = sxz / sxx
    const points = x.map((xi, i) => ({ x: xi, y: y[i] }))
    const xMin = Math.min(...x), xMax = Math.max(...x)
    return {
      points, mx, my, xMin, xMax, shortSlope, longSlope, gammaHat, zOnX,
      ovbTrueGamma: gamma * zOnX,
      ovbHatGamma: gammaHat * zOnX,
    }
  }, [shocks, gamma, delta])

  const lineAt = (slope: number, xv: number) => fit.my + slope * (xv - fit.mx)
  const fmt = (v: number) => v.toFixed(3)
  const reset = () => { setGamma(DEFAULT_GAMMA); setDelta(DEFAULT_DELTA); setSeed(DEFAULT_SEED) }

  return (
    <WidgetFrame
      title="Omitted variable bias"
      instructions={
        <>
          Wages y depend on education x and on unobserved ability z: y = 1 + 0.08 x + &gamma; z + e, and education
          depends on ability: x = &delta; z + u (a stylized version of the Labor Market Study, n = 500). Move &gamma; and
          &delta; and compare the short regression (y on x only) with the long regression (y on x and z).
        </>
      }
      predictionPrompt="If ability raises wages (γ > 0) and is positively related to education (δ > 0), is the short-regression slope above, below or equal to 0.08?"
      predictionOptions={['above 0.08', 'below 0.08', 'equal to 0.08']}
      predictionCorrectIndex={0}
      predictionExplanation={
        <>
          The short slope absorbs part of ability's effect: bias = &gamma; &times; (slope of z on x), and both factors are
          positive. At the current settings the short slope is {fmt(fit.shortSlope)} against the true 0.08.
        </>
      }
      textAlternative={`Scatter of 500 simulated wages against education with gamma ${gamma.toFixed(2)} and delta ${delta.toFixed(2)}. Short regression slope ${fmt(fit.shortSlope)}, long regression slope ${fmt(fit.longSlope)}, true slope 0.08. Short minus long equals ${fmt(fit.shortSlope - fit.longSlope)}, which equals gamma-hat ${fmt(fit.gammaHat)} times the slope of z on x ${fmt(fit.zOnX)}.`}
      onReset={reset}
    >
      <div className="flex flex-col gap-2 mb-3 text-sm text-gray-800 dark:text-gray-200">
        <label className="flex flex-wrap items-center gap-2">
          <span className="w-56">&gamma; (effect of ability on wages)</span>
          <input
            type="range" min={-0.3} max={0.3} step={0.01} value={gamma}
            onChange={(e) => setGamma(Number(e.target.value))}
            aria-label="gamma, effect of ability on wages"
          />
          <span className="tabular-nums w-12">{gamma.toFixed(2)}</span>
        </label>
        <label className="flex flex-wrap items-center gap-2">
          <span className="w-56">&delta; (ability to education link)</span>
          <input
            type="range" min={-1.5} max={1.5} step={0.05} value={delta}
            onChange={(e) => setDelta(Number(e.target.value))}
            aria-label="delta, link between ability and education"
          />
          <span className="tabular-nums w-12">{delta.toFixed(2)}</span>
        </label>
        <div>
          <button
            type="button"
            onClick={() => setSeed((s) => s + 1)}
            className="text-sm px-3 py-1.5 rounded border border-gray-300 dark:border-gray-600 text-gray-800 dark:text-gray-200"
          >
            New sample
          </button>
        </div>
      </div>

      <div className="w-full" style={{ height: 280 }}>
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 10, right: 12, bottom: 28, left: 4 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#9ca3af" strokeOpacity={0.3} />
            <XAxis
              type="number" dataKey="x" domain={['dataMin', 'dataMax']} tickFormatter={(v: number) => v.toFixed(1)}
              label={{ value: 'Education x (standardized units)', position: 'insideBottom', offset: -16 }}
            />
            <YAxis
              type="number" dataKey="y" domain={['auto', 'auto']} width={44} tickFormatter={(v: number) => v.toFixed(1)}
              label={{ value: 'Log wage y', angle: -90, position: 'insideLeft', offset: 10 }}
            />
            <Tooltip formatter={(v) => Number(v).toFixed(2)} />
            <Scatter name="Workers" data={fit.points} fill="#6b7280" fillOpacity={0.35} shape="circle" isAnimationActive={false} />
            <ReferenceLine
              segment={[{ x: fit.xMin, y: lineAt(fit.shortSlope, fit.xMin) }, { x: fit.xMax, y: lineAt(fit.shortSlope, fit.xMax) }]}
              stroke="#ea580c" strokeWidth={2.5} ifOverflow="hidden"
              label={{ value: 'short', position: 'insideTopRight', fontSize: 11, fill: '#ea580c' }}
            />
            <ReferenceLine
              segment={[{ x: fit.xMin, y: lineAt(fit.longSlope, fit.xMin) }, { x: fit.xMax, y: lineAt(fit.longSlope, fit.xMax) }]}
              stroke="#2563eb" strokeWidth={2.5} strokeDasharray="6 4" ifOverflow="hidden"
              label={{ value: 'long', position: 'insideBottomRight', fontSize: 11, fill: '#2563eb' }}
            />
          </ScatterChart>
        </ResponsiveContainer>
      </div>
      <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
        Solid orange line: short regression of y on x. Dashed blue line: long-regression slope on x (holding z fixed), drawn through the sample means.
      </p>

      <dl className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-sm text-gray-900 dark:text-gray-100" aria-live="polite">
        <div><dt className="inline">Short slope (y on x): </dt><dd className="inline font-semibold tabular-nums">{fmt(fit.shortSlope)}</dd></div>
        <div><dt className="inline">Long slope (y on x, z): </dt><dd className="inline font-semibold tabular-nums">{fmt(fit.longSlope)}</dd></div>
        <div><dt className="inline">True effect of x: </dt><dd className="inline tabular-nums">0.080</dd></div>
        <div><dt className="inline">Short &minus; long: </dt><dd className="inline tabular-nums">{fmt(fit.shortSlope - fit.longSlope)}</dd></div>
        <div><dt className="inline">&gamma;-hat &times; slope of z on x ({fmt(fit.gammaHat)} &times; {fmt(fit.zOnX)}): </dt><dd className="inline tabular-nums">{fmt(fit.ovbHatGamma)}</dd></div>
        <div><dt className="inline">OVB formula with true &gamma; (&gamma; &times; Cov(x,z)/Var(x)): </dt><dd className="inline tabular-nums">{fmt(fit.ovbTrueGamma)}</dd></div>
      </dl>
      <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
        In the sample, short &minus; long equals &gamma;-hat &times; (slope of z on x) exactly; the version with the true &gamma; matches it up to sampling noise.
      </p>
    </WidgetFrame>
  )
}
