import type { QuizQuestion } from './types'
import * as ch1 from './parts/ch1'
import * as ch2 from './parts/ch2'
import * as ch3 from './parts/ch3'
import * as ch4 from './parts/ch4'
import * as ch5 from './parts/ch5'
import * as ch6 from './parts/ch6'
import * as ch7 from './parts/ch7'
import * as ch8 from './parts/ch8'
import * as ch9 from './parts/ch9'
import * as ch10 from './parts/ch10'

export type { QuizQuestion }

/** Quiz questions keyed by chapter id ('ch1' … 'ch10'). Merged from src/data/parts/chN.tsx. */
export const quizData: Record<string, QuizQuestion[]> = {
  ch1: ch1.quiz,
  ch2: ch2.quiz,
  ch3: ch3.quiz,
  ch4: ch4.quiz,
  ch5: ch5.quiz,
  ch6: ch6.quiz,
  ch7: ch7.quiz,
  ch8: ch8.quiz,
  ch9: ch9.quiz,
  ch10: ch10.quiz,
}
