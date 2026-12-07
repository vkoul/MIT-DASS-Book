import { useMemo, useState } from 'react'
import {
  ResponsiveContainer, ComposedChart, Scatter, Line, Area, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine, Legend, ZAxis,
} from 'recharts'
import { WidgetFrame } from './WidgetFrame'

const DEFAULT_X0 = 0.5
const fmt = (v: unknown) => (typeof v === 'number' ? v.toFixed(3) : String(v))

/** Grid of points inside the support x^2 <= y <= 1. */
function supportGrid() {
  const pts: { x: number; y: number }[] = []
  for (let i = 0; i <= 40; i++) {
    const x = -1 + i * 0.05
    for (let j = 0; j <= 20; j++) {
      const y = j * 0.05
      if (y >= x * x - 1e-9) pts.push({ x: Number(x.toFixed(2)), y: Number(y.toFixed(2)) })
    }
  }
  return pts
}

const GRID = supportGrid()
const LOWER = Array.from({ length: 81 }, (_, i) => {
  const x = -1 + i * 0.025
  return { x, y: x * x }
})

/** Simpson's rule on [a, b] with an even number of steps. */
function simpson(f: (t: number) => number, a: number, b: number, steps = 400) {
  if (b <= a) return 0
  const h = (b - a) / steps
  let s = f(a) + f(b)
  for (let k = 1; k < steps; k++) s += f(a + k * h) * (k % 2 === 1 ? 4 : 2)
  return (s * h) / 3
}

export function JointSupportWidget() {
  const [x0, setX0] = useState(DEFAULT_X0)

  const r = useMemo(() => {
    const lo = x0 * x0
    const denom = 1 - x0 ** 4
    const cond = (y: number) => (y >= lo && y <= 1 ? (2 * y) / denom : 0)
    const integral = simpson(cond, lo, 1)
    const pAbove = simpson(cond, Math.max(0.75, lo), 1)
    const exactAbove = (1 - Math.max(0.75, lo) ** 2) / denom
    const marginal = (21 / 8) * x0 * x0 * denom
    const curve = Array.from({ length: 101 }, (_, i) => {
      const y = i / 100
      const d = y >= lo ? cond(y) : null
      return { y, density: d, tail: y >= 0.75 && d !== null ? d : null }
    })
    return { lo, integral, pAbove, exactAbove, marginal, curve, peak: 2 / denom }
  }, [x0])

  const textAlternative =
    `Left chart: the support of f(x, y) = (21/4) x squared y, the region between the parabola y = x squared and the line y = 1, ` +
    `with a vertical slice at x0 = ${x0.toFixed(2)} running from y = ${r.lo.toFixed(3)} to 1. ` +
    `Right chart: the conditional density f(y | x0) = 2y / (1 - x0^4) on that interval, rising linearly to ${r.peak.toFixed(3)} at y = 1. ` +
    `Its numerical integral is ${r.integral.toFixed(4)}, P(Y > 0.75 | x0) = ${r.pAbove.toFixed(4)}, and the marginal f_X(x0) = ${r.marginal.toFixed(4)}.`

  return (
    <WidgetFrame
      title="Slicing a joint density"
      instructions={
        <>
          The joint density f(x, y) = (21/4) x<sup>2</sup> y lives on the region x<sup>2</sup> &le; y &le; 1. Move the slice
          x<sub>0</sub> and watch how long the slice is and how the conditional density of Y on that slice changes.
        </>
      }
      predictionPrompt="As x0 moves from 0 toward 0.95, what happens to the range of possible Y values?"
      predictionOptions={['It widens', 'It shrinks', 'It stays the same']}
      predictionCorrectIndex={1}
      predictionExplanation={
        <>
          Given X = x<sub>0</sub>, Y runs from x<sub>0</sub><sup>2</sup> to 1, so the slice shrinks from length 1 at x<sub>0</sub> = 0
          to 1 &minus; 0.9025 = 0.0975 at x<sub>0</sub> = 0.95. The conditional density gets taller to keep its area equal to 1.
        </>
      }
      textAlternative={textAlternative}
      onReset={() => setX0(DEFAULT_X0)}
    >
      <div className="mb-3 flex flex-wrap items-center gap-3 text-sm text-gray-800 dark:text-gray-100">
        <label htmlFor="jsw-x0">Slice at x<sub>0</sub></label>
        <input
          id="jsw-x0"
          type="range"
          min={-0.95}
          max={0.95}
          step={0.05}
          value={x0}
          onChange={(e) => setX0(Number(e.target.value))}
          aria-label="Slice position x0"
          className="w-48"
        />
        <span className="font-mono">{x0.toFixed(2)}</span>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <p className="text-xs font-semibold text-gray-700 dark:text-gray-200 mb-1">Support and the slice at x<sub>0</sub></p>
          <ResponsiveContainer width="100%" height={260}>
            <ComposedChart margin={{ top: 10, right: 10, bottom: 30, left: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#9ca3af" opacity={0.3} />
              <XAxis
                type="number" dataKey="x" domain={[-1, 1]} ticks={[-1, -0.5, 0, 0.5, 1]}
                label={{ value: 'x', position: 'insideBottom', offset: -15 }}
              />
              <YAxis
                type="number" dataKey="y" domain={[0, 1.05]} ticks={[0, 0.25, 0.5, 0.75, 1]}
                label={{ value: 'y', angle: -90, position: 'insideLeft' }}
              />
              <Tooltip formatter={fmt} />
              <ZAxis range={[12, 12]} />
              <Scatter name="grid points in support" data={GRID} fill="#6b7280" shape="circle" isAnimationActive={false} />
              <Line
                name="lower edge y = x²" data={LOWER} dataKey="y" type="monotone" stroke="#2563eb" strokeWidth={2}
                dot={false} isAnimationActive={false}
              />
              <ReferenceLine y={1} stroke="#2563eb" strokeWidth={2} label={{ value: 'y = 1', position: 'insideTopLeft', fontSize: 11 }} />
              <ReferenceLine
                segment={[{ x: x0, y: r.lo }, { x: x0, y: 1 }]}
                stroke="#ea580c" strokeWidth={3} strokeDasharray="6 3"
                label={{ value: `slice x0 = ${x0.toFixed(2)}`, position: 'top', fontSize: 11 }}
              />
              <Legend verticalAlign="top" height={24} wrapperStyle={{ fontSize: 11 }} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        <div>
          <p className="text-xs font-semibold text-gray-700 dark:text-gray-200 mb-1">Conditional density f(y | x<sub>0</sub>)</p>
          <ResponsiveContainer width="100%" height={260}>
            <ComposedChart data={r.curve} margin={{ top: 10, right: 10, bottom: 30, left: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#9ca3af" opacity={0.3} />
              <XAxis
                type="number" dataKey="y" domain={[0, 1]} ticks={[0, 0.25, 0.5, 0.75, 1]}
                label={{ value: 'y', position: 'insideBottom', offset: -15 }}
              />
              <YAxis label={{ value: 'density', angle: -90, position: 'insideLeft' }} />
              <Tooltip formatter={fmt} />
              <Area
                name="P(Y > 0.75 | x0) region" dataKey="tail" type="linear" fill="#ea580c" fillOpacity={0.3}
                stroke="#ea580c" strokeDasharray="4 3" connectNulls={false} isAnimationActive={false}
              />
              <Line
                name="f(y | x0) = 2y / (1 − x0⁴)" dataKey="density" type="linear" stroke="#2563eb" strokeWidth={2}
                dot={false} connectNulls={false} isAnimationActive={false}
              />
              <ReferenceLine x={0.75} stroke="#6b7280" strokeDasharray="2 2" label={{ value: 'y = 0.75', position: 'insideTopLeft', fontSize: 11 }} />
              <Legend verticalAlign="top" height={36} wrapperStyle={{ fontSize: 11 }} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      <dl className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-sm text-gray-800 dark:text-gray-100 font-mono">
        <div>Y range given x0: [{r.lo.toFixed(4)}, 1], length {(1 - r.lo).toFixed(4)}</div>
        <div>Integral of f(y | x0) (Simpson): {r.integral.toFixed(4)}</div>
        <div>P(Y &gt; 0.75 | x0) numerical: {r.pAbove.toFixed(4)} (exact {r.exactAbove.toFixed(4)})</div>
        <div>Marginal f_X(x0) = (21/8) x0² (1 − x0⁴): {r.marginal.toFixed(4)}</div>
      </dl>

      {Math.abs(x0) < 0.025 && (
        <p className="mt-2 text-sm text-gray-700 dark:text-gray-200">
          At x<sub>0</sub> = 0 the formula still gives f(y | 0) = 2y on [0, 1], but the marginal f<sub>X</sub>(0) is 0, so the ratio
          f(0, y) / f<sub>X</sub>(0) is 0/0. The conditional density here is defined as a limit of slices near 0, not by dividing.
        </p>
      )}
      {Math.abs(x0) >= 0.85 && (
        <p className="mt-2 text-sm text-gray-700 dark:text-gray-200">
          Near |x<sub>0</sub>| = 1 the slice is short ({(1 - r.lo).toFixed(3)} long), so the conditional density is tall
          (peak {r.peak.toFixed(2)}) and almost all its mass sits near y = 1.
        </p>
      )}
    </WidgetFrame>
  )
}
