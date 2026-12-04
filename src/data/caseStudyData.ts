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
]
