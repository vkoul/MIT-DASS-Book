import { useState, type ReactNode } from 'react'

interface WidgetFrameProps {
  title: string
  /** What to do and what to watch for */
  instructions: ReactNode
  /** A question the learner answers before the result is shown */
  predictionPrompt: string
  /** Possible answers to the prediction question */
  predictionOptions: string[]
  /** Index of the answer the simulation supports */
  predictionCorrectIndex: number
  /** Shown after the learner commits to a prediction */
  predictionExplanation: ReactNode
  /** The interactive content: controls, chart and numeric summary */
  children: ReactNode
  /** Plain-text description of what the chart shows, for screen readers */
  textAlternative: string
  onReset?: () => void
}

/**
 * Shared shell for interactive widgets: a prediction step, the interactive area,
 * a reset button and a text alternative. The interactive area stays visible; the
 * prediction answer is revealed only after the learner chooses.
 */
export function WidgetFrame({
  title, instructions, predictionPrompt, predictionOptions, predictionCorrectIndex,
  predictionExplanation, children, textAlternative, onReset,
}: WidgetFrameProps) {
  const [choice, setChoice] = useState<number | null>(null)
  return (
    <figure className="my-8 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-5 shadow-sm">
      <figcaption className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Interactive: {title}</figcaption>
      <div className="text-sm text-gray-600 dark:text-gray-300 mb-4">{instructions}</div>

      <fieldset className="mb-4 rounded border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-900/20 p-3">
        <legend className="text-sm font-semibold text-amber-800 dark:text-amber-200 px-1">Predict first</legend>
        <p className="text-sm text-amber-900 dark:text-amber-100 mb-2">{predictionPrompt}</p>
        <div className="flex flex-wrap gap-2">
          {predictionOptions.map((o, i) => (
            <button
              key={o}
              type="button"
              onClick={() => setChoice(i)}
              aria-pressed={choice === i}
              className={`text-sm px-3 py-1.5 rounded border ${
                choice === i ? 'border-amber-600 bg-amber-200 dark:bg-amber-800 text-amber-950 dark:text-amber-50' : 'border-amber-300 dark:border-amber-700 text-amber-900 dark:text-amber-100 hover:bg-amber-100 dark:hover:bg-amber-900/40'
              }`}
            >
              {o}
            </button>
          ))}
        </div>
        {choice !== null && (
          <p className="text-sm mt-2 text-amber-900 dark:text-amber-100" role="status">
            {choice === predictionCorrectIndex ? 'Your prediction matches. ' : 'Not quite: test it with the controls below. '}
            {predictionExplanation}
          </p>
        )}
      </fieldset>

      <div>{children}</div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        {onReset && (
          <button
            type="button"
            onClick={() => { onReset(); setChoice(null) }}
            className="text-sm px-3 py-1.5 rounded bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-100 hover:bg-gray-200 dark:hover:bg-gray-600"
          >
            Reset
          </button>
        )}
        <p className="sr-only">{textAlternative}</p>
      </div>
    </figure>
  )
}

/** Deterministic random numbers so every learner sees the same draws for a given seed. */
export function mulberry32(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Standard normal draw from a uniform generator (Box-Muller). */
export function normalFrom(u: () => number) {
  let x = 0
  while (x === 0) x = u()
  return Math.sqrt(-2 * Math.log(x)) * Math.cos(2 * Math.PI * u())
}
