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
