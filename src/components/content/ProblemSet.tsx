import { useState } from 'react'
import type { Problem } from '../../data/types'
import { problemsByChapter } from '../../data/problems'

interface ProblemSetProps {
  /** Load the chapter's problems from src/data/problems/chN.tsx */
  chapterId?: string
  /** Or pass problems directly (used by the mock exams) */
  problems?: Problem[]
  /** Heading shown above the list; set to null to omit it */
  heading?: string | null
}

const levelStyle: Record<Problem['level'], string> = {
  core: 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-200',
  exam: 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-200',
  stretch: 'bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-200',
}
const levelLabel: Record<Problem['level'], string> = { core: 'Core', exam: 'Exam-style', stretch: 'Stretch' }

function ProblemCard({ p, index }: { p: Problem; index: number }) {
  const [open, setOpen] = useState(false)
  return (
    <li className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 bg-white dark:bg-gray-800">
      <div className="flex flex-wrap items-baseline gap-2 mb-2">
        <span className="font-semibold text-gray-900 dark:text-gray-100">Problem {index + 1}. {p.title}</span>
        <span className={`text-xs px-2 py-0.5 rounded ${levelStyle[p.level]}`}>{levelLabel[p.level]}</span>
        {p.points !== undefined && <span className="text-xs text-gray-500 dark:text-gray-400">{p.points} points</span>}
        <span className="text-xs text-gray-500 dark:text-gray-400 ml-auto">{p.topic}</span>
      </div>
      <div className="text-sm text-gray-800 dark:text-gray-200 space-y-2">{p.statement}</div>
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
        className="mt-3 text-sm font-medium px-3 py-1.5 rounded bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-100 hover:bg-gray-200 dark:hover:bg-gray-600"
      >
        {open ? 'Hide solution' : 'Try it first, then show the solution'}
      </button>
      {open && (
        <div className="mt-3 border-t border-gray-200 dark:border-gray-700 pt-3 text-sm text-gray-800 dark:text-gray-200 space-y-2">
          {p.answer && (
            <p className="font-semibold text-gray-900 dark:text-gray-100">Answer: {p.answer}</p>
          )}
          {p.solution}
        </div>
      )}
    </li>
  )
}

export function ProblemSet({ chapterId, problems, heading = 'Exam-Style Problems' }: ProblemSetProps) {
  const list = problems ?? (chapterId ? problemsByChapter[chapterId] ?? [] : [])
  if (list.length === 0) return null
  return (
    <section className="my-8">
      {heading && <h2>{heading}</h2>}
      {heading && (
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Work each problem on paper before opening the solution. Core problems check one idea;
          exam-style problems have several parts, like the course homework and final; stretch
          problems go further.
        </p>
      )}
      <ol className="space-y-4 mt-4 list-none p-0">
        {list.map((p, i) => <ProblemCard key={p.id} p={p} index={i} />)}
      </ol>
    </section>
  )
}
