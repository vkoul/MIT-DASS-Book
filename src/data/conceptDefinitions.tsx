import type { ConceptDefinition } from './types'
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

export type { ConceptDefinition }

const allConcepts: ConceptDefinition[] = [
  ...ch1.concepts,
  ...ch2.concepts,
  ...ch3.concepts,
  ...ch4.concepts,
  ...ch5.concepts,
  ...ch6.concepts,
  ...ch7.concepts,
  ...ch8.concepts,
  ...ch9.concepts,
  ...ch10.concepts,
  ...ch11.concepts,
  ...ch12.concepts,
  ...ch13.concepts,
  ...ch14.concepts,
  ...ch15.concepts,
  ...ch16.concepts,
  ...ch17.concepts,
  ...ch18.concepts,
  ...ch19.concepts,
  ...ch20.concepts,
  ...ch21.concepts,
  ...ch22.concepts,
]

const concepts: Record<string, ConceptDefinition> = {}
for (const c of allConcepts) {
  if (concepts[c.id]) {
    // Duplicate ids across chapters: first definition wins. Fix the source part to avoid this.
    console.warn(`[conceptDefinitions] duplicate concept id "${c.id}" (kept ${concepts[c.id].chapterOrigin}, dropped ${c.chapterOrigin})`)
    continue
  }
  concepts[c.id] = c
}

/** Look up one concept by id. */
export function getConcept(id: string): ConceptDefinition | undefined {
  return concepts[id]
}

/** All concepts, in chapter order. */
export function getAllConcepts(): ConceptDefinition[] {
  return Object.values(concepts)
}
