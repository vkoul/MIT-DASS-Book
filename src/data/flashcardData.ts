import type { Flashcard } from './types'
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

export type { Flashcard }

/** All flashcards in chapter order, merged from src/data/parts/chN.tsx. */
export const flashcardData: Flashcard[] = [
  ...ch1.flashcards,
  ...ch2.flashcards,
  ...ch3.flashcards,
  ...ch4.flashcards,
  ...ch5.flashcards,
  ...ch6.flashcards,
  ...ch7.flashcards,
  ...ch8.flashcards,
  ...ch9.flashcards,
  ...ch10.flashcards,
]
