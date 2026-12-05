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
  ...ch11.formulas,
  ...ch12.formulas,
  ...ch13.formulas,
  ...ch14.formulas,
  ...ch15.formulas,
  ...ch16.formulas,
  ...ch17.formulas,
  ...ch18.formulas,
  ...ch19.formulas,
  ...ch20.formulas,
  ...ch21.formulas,
  ...ch22.formulas,
]
