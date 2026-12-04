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

/** Shape every src/data/parts/chN.tsx file must export (named exports). */
export interface ChapterPart {
  quiz: QuizQuestion[]
  flashcards: Flashcard[]
  concepts: ConceptDefinition[]
  formulas: FormulaEntry[]
  caseStudies: CaseStudy[]
}
