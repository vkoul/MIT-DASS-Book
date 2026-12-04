import type { FormulaEntry } from './types'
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

export type { FormulaEntry }

/** Formula sheet entries in chapter order, merged from src/data/parts/chN.tsx. */
export const formulaData: FormulaEntry[] = [
  ...ch1.formulas,
  ...ch2.formulas,
  ...ch3.formulas,
  ...ch4.formulas,
  ...ch5.formulas,
  ...ch6.formulas,
  ...ch7.formulas,
  ...ch8.formulas,
  ...ch9.formulas,
  ...ch10.formulas,
]
