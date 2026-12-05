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
import * as ch11 from './parts/ch11'
import * as ch12 from './parts/ch12'
import * as ch13 from './parts/ch13'
import * as ch14 from './parts/ch14'
import * as ch15 from './parts/ch15'
import * as ch16 from './parts/ch16'
import * as ch17 from './parts/ch17'
import * as ch18 from './parts/ch18'
import * as ch19 from './parts/ch19'
import * as ch20 from './parts/ch20'
import * as ch21 from './parts/ch21'
import * as ch22 from './parts/ch22'

export type { QuizQuestion }

/** Quiz questions keyed by chapter id ('ch1' … 'ch22'). Merged from src/data/parts/chN.tsx. */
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
  ch11: ch11.quiz,
  ch12: ch12.quiz,
  ch13: ch13.quiz,
  ch14: ch14.quiz,
  ch15: ch15.quiz,
  ch16: ch16.quiz,
  ch17: ch17.quiz,
  ch18: ch18.quiz,
  ch19: ch19.quiz,
  ch20: ch20.quiz,
  ch21: ch21.quiz,
  ch22: ch22.quiz,
}
