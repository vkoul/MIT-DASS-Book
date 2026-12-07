import type { ReactNode } from 'react'

export interface QuizQuestion {
  id: string
  question: string
  options: { id: string; text: string }[]
  correctId: string
  explanation: string
}

export interface Flashcard {
  front: string
  back: string
  chapter: string
}

export interface ConceptDefinition {
  id: string
  displayName: string
  shortDefinition: string
  content: ReactNode
  prerequisites: string[]
  chapterOrigin: string
  category: string
}

export interface FormulaEntry {
  name: string
  tex: string
  chapter: string
  note?: string
}

export interface CaseStudy {
  title: string
  chapter: string
  summary: string
  takeaway: string
}

/** An exam-style problem with a worked solution (src/data/problems/chN.tsx). */
export interface Problem {
  id: string
  title: string
  /** core: one-step practice; exam: multi-part exam-style; stretch: harder or proof-based */
  level: 'core' | 'exam' | 'stretch'
  /** Official course topic the problem practices, e.g. 'Joint and marginal densities' */
  topic: string
  statement: ReactNode
  solution: ReactNode
  /** Short final answer shown when the solution is revealed, e.g. 'c = 21/4' */
  answer?: string
  /** Suggested points if used on a mock exam */
  points?: number
}

/** Shape every src/data/parts/chN.tsx file must export (named exports). */
export interface ChapterPart {
  quiz: QuizQuestion[]
  flashcards: Flashcard[]
  concepts: ConceptDefinition[]
  formulas: FormulaEntry[]
  caseStudies: CaseStudy[]
}
