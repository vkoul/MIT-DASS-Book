import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

export type RunningDataset = 'household' | 'rct' | 'labor'

const names: Record<RunningDataset, string> = {
  household: 'Riverton Household Survey',
  rct: 'Reading Boost Trial',
  labor: 'Labor Market Study',
}

interface RunningCaseProps {
  dataset: RunningDataset
  /** Short title for this step, e.g. 'How skewed is income?' */
  title: string
  children: ReactNode
}

/** A step in one of the three synthetic datasets that run through the whole book. */
export function RunningCase({ dataset, title, children }: RunningCaseProps) {
  return (
    <div className="my-6 rounded-lg border-l-4 border-teal-500 bg-teal-50 dark:bg-teal-900/20 p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-teal-700 dark:text-teal-300">
        Running case · {names[dataset]} <span className="font-normal normal-case">(synthetic data, <Link to="/datasets" className="underline">see codebook</Link>)</span>
      </p>
      <p className="font-semibold text-teal-900 dark:text-teal-100 mt-1">{title}</p>
      <div className="text-sm text-teal-900 dark:text-teal-100 mt-2 space-y-2">{children}</div>
    </div>
  )
}
