import { useMemo, useState } from 'react'
import {
  ResponsiveContainer, ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine, ReferenceArea,
} from 'recharts'
import { WidgetFrame, mulberry32, normalFrom } from './WidgetFrame'

const N = 1500
const CUTOFF = 70
const TRUE_JUMP = 0.1
const DEFAULT_SEED = 70
const DEFAULT_H = 10
const PLOT_MIN = 40
const PLOT_MAX = 100

/** Gauss-Jordan inverse of a small symmetric positive definite matrix. */
function invert(a: number[][]): number[][] {
  const k = a.length
  const m = a.map((row, i) => [...row, ...row.map((_, j) => (i === j ? 1 : 0))])
  for (let c = 0; c < k; c++) {
    let p = c
    for (let r = c + 1; r < k; r++) if (Math.abs(m[r][c]) > Math.abs(m[p][c])) p = r
    const tmp = m[c]; m[c] = m[p]; m[p] = tmp
    const piv = m[c][c]
    for (let j = 0; j < 2 * k; j++) m[c][j] /= piv
    for (let r = 0; r < k; r++) {
      if (r === c) continue
      const f = m[r][c]
      for (let j = 0; j < 2 * k; j++) m[r][j] -= f * m[c][j]
    }
  }
  return m.map((row) => row.slice(k))
}

/** OLS with a heteroskedasticity-robust (HC1) standard error for the intercept (first column). */
function ols(xRows: number[][], y: number[]) {
  const k = xRows[0].length
  const n = xRows.length
  const xtx = Array.from({ length: k }, () => new Array<number>(k).fill(0))
  const xty = new Array<number>(k).fill(0)
  for (let i = 0; i < n; i++) {
    const r = xRows[i]
    for (let a = 0; a < k; a++) {
      xty[a] += r[a] * y[i]
      for (let b = 0; b < k; b++) xtx[a][b] += r[a] * r[b]
    }
  }
  const inv = invert(xtx)
  const beta = inv.map((row) => row.reduce((s, v, j) => s + v * xty[j], 0))
  const meat = Array.from({ length: k }, () => new Array<number>(k).fill(0))
  for (let i = 0; i < n; i++) {
    const r = xRows[i]
    const fitted = r.reduce((s, v, j) => s + v * beta[j], 0)
    const e2 = (y[i] - fitted) ** 2
    for (let a = 0; a < k; a++) for (let b = 0; b < k; b++) meat[a][b] += r[a] * r[b] * e2
  }
  // Variance of the intercept: row 0 of inv * meat * inv, column 0
  const left = meat[0].map((_, j) => inv[0].reduce((s, v, l) => s + v * meat[l][j], 0))
  const v00 = left.reduce((s, v, l) => s + v * inv[l][0], 0) * (n / (n - k))
  return { beta, se0: Math.sqrt(v00) }
}

interface SideFit { beta: number[]; se0: number; n: number }

function fitSide(c: number[], y: number[], degree: number, scale: number): SideFit | null {
  const k = degree + 1
  if (c.length < k + 2) return null
  const rows = c.map((ci) => {
    const t = ci / scale
    const r = [1]
    for (let d = 1; d <= degree; d++) r.push(t ** d)
    return r
  })
  return { ...ols(rows, y), n: c.length }
}

function evalPoly(beta: number[], c: number, scale: number) {
  const t = c / scale
  return beta.reduce((s, b, d) => s + b * t ** d, 0)
}

export function RDBandwidthWidget() {
  const [h, setH] = useState(DEFAULT_H)
  const [globalFit, setGlobalFit] = useState(false)
  const [seed, setSeed] = useState(DEFAULT_SEED)

  const data = useMemo(() => {
    const rng = mulberry32(seed)
    const score: number[] = [], y: number[] = []
    for (let i = 0; i < N; i++) {
      const a = normalFrom(rng)
      const s = 60 + 8 * a + 6 * normalFrom(rng)
      const c = s - CUTOFF
      const d = s >= CUTOFF ? 1 : 0
      score.push(s)
      y.push(2.0 + 0.012 * c + TRUE_JUMP * d + 0.0004 * c * c + 0.3 * normalFrom(rng))
    }
    const bins = new Map<number, { sum: number; count: number }>()
    for (let i = 0; i < N; i++) {
      const b = Math.floor(score[i])
      if (b < PLOT_MIN || b >= PLOT_MAX) continue
      const cur = bins.get(b) ?? { sum: 0, count: 0 }
      cur.sum += y[i]; cur.count += 1
      bins.set(b, cur)
    }
    const binned = [...bins.entries()]
      .filter(([, v]) => v.count >= 2)
      .map(([b, v]) => ({ x: b + 0.5, y: v.sum / v.count, count: v.count, side: b >= CUTOFF ? 'right' : 'left' }))
      .sort((p, q) => p.x - q.x)
    return { score, y, binned }
  }, [seed])

  const result = useMemo(() => {
    const cl: number[] = [], yl: number[] = [], cr: number[] = [], yr: number[] = []
    for (let i = 0; i < N; i++) {
      const c = data.score[i] - CUTOFF
      if (!globalFit && Math.abs(c) > h) continue
      if (c < 0) { cl.push(c); yl.push(data.y[i]) } else { cr.push(c); yr.push(data.y[i]) }
    }
    const degree = globalFit ? 3 : 1
    const scale = globalFit ? 10 : 1
    const left = fitSide(cl, yl, degree, scale)
    const right = fitSide(cr, yr, degree, scale)
    if (!left || !right) return { ok: false as const, nLeft: cl.length, nRight: cr.length }
    const jump = right.beta[0] - left.beta[0]
    const se = Math.hypot(left.se0, right.se0)
    const leftFrom = globalFit ? PLOT_MIN - CUTOFF : -h
    const rightTo = globalFit ? PLOT_MAX - CUTOFF : h
    const steps = globalFit ? 24 : 1
    const segs = (fit: SideFit, from: number, to: number) => {
      const out: { x1: number; y1: number; x2: number; y2: number }[] = []
      for (let s = 0; s < steps; s++) {
        const a = from + ((to - from) * s) / steps
        const b = from + ((to - from) * (s + 1)) / steps
        out.push({ x1: a + CUTOFF, y1: evalPoly(fit.beta, a, scale), x2: b + CUTOFF, y2: evalPoly(fit.beta, b, scale) })
      }
      return out
    }
    return {
      ok: true as const, jump, se, nLeft: left.n, nRight: right.n,
      leftSegs: segs(left, leftFrom, 0), rightSegs: segs(right, 0, rightTo),
    }
  }, [data, h, globalFit])

  const reset = () => { setH(DEFAULT_H); setGlobalFit(false); setSeed(DEFAULT_SEED) }
  const methodLabel = globalFit ? 'global cubic on each side (all data)' : `local linear, bandwidth ${h}`

  return (
    <WidgetFrame
      title="Regression discontinuity: choosing the bandwidth"
      instructions={
        <>
          A simulated sharp RD like the Labor Market Study: workers with score &ge; 70 are treated, and the true jump in the
          outcome at 70 is 0.10. Dots are mean outcomes in score bins of width 1. Move the bandwidth h to change how much data
          near the cutoff each side's line uses, and try the global polynomial instead.
        </>
      }
      predictionPrompt="As the bandwidth gets very small, what happens to the estimate?"
      predictionOptions={['it gets more precise', 'it gets noisier', 'it does not change']}
      predictionCorrectIndex={1}
      predictionExplanation={
        <>
          A small bandwidth reduces bias from curvature but leaves few observations near the cutoff, so the standard error
          grows. Compare h = 2 with h = 10: watch the number of observations and the robust SE.
        </>
      }
      textAlternative={
        result.ok
          ? `Binned outcome means against the score with a cutoff at 70. Method: ${methodLabel}. Estimated jump ${result.jump.toFixed(3)}, robust SE ${result.se.toFixed(3)}, using ${result.nLeft + result.nRight} observations; true jump 0.10.`
          : `Too few observations within bandwidth ${h} to fit both sides.`
      }
      onReset={reset}
    >
      <div className="flex flex-wrap items-center gap-4 mb-3 text-sm text-gray-800 dark:text-gray-200">
        <label className="flex items-center gap-2">
          Bandwidth h
          <input
            type="range" min={2} max={30} step={1} value={h}
            onChange={(e) => setH(Number(e.target.value))}
            aria-label="Bandwidth h in score points"
            disabled={globalFit}
          />
          <span className="tabular-nums w-16">{h} points</span>
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={globalFit} onChange={(e) => setGlobalFit(e.target.checked)} />
          Global polynomial (cubic, all data)
        </label>
        <button
          type="button"
          onClick={() => setSeed((s) => s + 1)}
          className="text-sm px-3 py-1.5 rounded border border-gray-300 dark:border-gray-600 text-gray-800 dark:text-gray-200"
        >
          New sample
        </button>
      </div>

      <div className="w-full" style={{ height: 280 }}>
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 10, right: 12, bottom: 28, left: 4 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#9ca3af" strokeOpacity={0.3} />
            <XAxis
              type="number" dataKey="x" domain={[PLOT_MIN, PLOT_MAX]} ticks={[40, 50, 60, 70, 80, 90, 100]}
              label={{ value: 'Score (points)', position: 'insideBottom', offset: -16 }}
            />
            <YAxis
              type="number" dataKey="y" domain={['auto', 'auto']} width={48} tickFormatter={(v: number) => v.toFixed(2)}
              label={{ value: 'Mean outcome y', angle: -90, position: 'insideLeft', offset: 8 }}
            />
            <Tooltip formatter={(v) => Number(v).toFixed(3)} />
            {!globalFit && (
              <ReferenceArea x1={CUTOFF - h} x2={CUTOFF + h} fill="#2563eb" fillOpacity={0.08} ifOverflow="hidden" />
            )}
            <Scatter
              name="Untreated bins (score < 70)" data={data.binned.filter((b) => b.side === 'left')}
              fill="#6b7280" shape="circle" isAnimationActive={false}
            />
            <Scatter
              name="Treated bins (score ≥ 70)" data={data.binned.filter((b) => b.side === 'right')}
              fill="#6b7280" shape="triangle" isAnimationActive={false}
            />
            <ReferenceLine
              x={CUTOFF} stroke="#6b7280" strokeDasharray="4 3"
              label={{ value: 'cutoff 70', position: 'top', fontSize: 11 }}
            />
            {result.ok && result.leftSegs.map((s, i) => (
              <ReferenceLine
                key={`l${i}`} segment={[{ x: s.x1, y: s.y1 }, { x: s.x2, y: s.y2 }]}
                stroke="#2563eb" strokeWidth={2.5} ifOverflow="hidden"
              />
            ))}
            {result.ok && result.rightSegs.map((s, i) => (
              <ReferenceLine
                key={`r${i}`} segment={[{ x: s.x1, y: s.y1 }, { x: s.x2, y: s.y2 }]}
                stroke="#ea580c" strokeWidth={2.5} strokeDasharray="6 3" ifOverflow="hidden"
              />
            ))}
          </ScatterChart>
        </ResponsiveContainer>
      </div>
      <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
        Circles: untreated bins; triangles: treated bins. Solid blue line: fit below the cutoff; dashed orange line: fit above it.
        {!globalFit && ' The shaded band is the bandwidth window.'}
      </p>

      <p className="text-sm mt-2 text-gray-900 dark:text-gray-100" aria-live="polite">
        {result.ok ? (
          <>
            Method: {methodLabel}. Estimated jump <strong className="tabular-nums">{result.jump.toFixed(3)}</strong>, robust SE{' '}
            <strong className="tabular-nums">{result.se.toFixed(3)}</strong> (95% CI {(result.jump - 1.96 * result.se).toFixed(3)} to{' '}
            {(result.jump + 1.96 * result.se).toFixed(3)}). Observations used: {result.nLeft + result.nRight} ({result.nLeft} below,{' '}
            {result.nRight} above). True jump 0.100.
          </>
        ) : (
          <>Too few observations within h = {h} ({result.nLeft} below, {result.nRight} above) to fit both sides. Widen the bandwidth.</>
        )}
      </p>
    </WidgetFrame>
  )
}
