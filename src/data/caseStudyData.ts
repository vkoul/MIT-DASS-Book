import type { CaseStudy } from './types'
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

export type { CaseStudy }

/** Case studies in chapter order, merged from src/data/parts/chN.tsx. */
export const caseStudyData: CaseStudy[] = [
  ...ch1.caseStudies,
  ...ch2.caseStudies,
  ...ch3.caseStudies,
  ...ch4.caseStudies,
  ...ch5.caseStudies,
  ...ch6.caseStudies,
  ...ch7.caseStudies,
  ...ch8.caseStudies,
  ...ch9.caseStudies,
  ...ch10.caseStudies,
  ...ch11.caseStudies,
  ...ch12.caseStudies,
  ...ch13.caseStudies,
  ...ch14.caseStudies,
  ...ch15.caseStudies,
  ...ch16.caseStudies,
  ...ch17.caseStudies,
  ...ch18.caseStudies,
  ...ch19.caseStudies,
  ...ch20.caseStudies,
  ...ch21.caseStudies,
  ...ch22.caseStudies,
]
