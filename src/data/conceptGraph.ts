import { getAllConcepts } from './conceptDefinitions'

export interface ConceptNode {
  id: string
  prerequisites: string[]
  chapterOrigin: string
  category: string
}

/** Prerequisite graph derived from the concept definitions (single source of truth). */
export const conceptGraph: Record<string, ConceptNode> = Object.fromEntries(
  getAllConcepts().map(c => [
    c.id,
    { id: c.id, prerequisites: c.prerequisites, chapterOrigin: c.chapterOrigin, category: c.category },
  ]),
)

/** True when the prerequisite graph has no cycles and every prerequisite is defined. */
export function isDAG(): { ok: boolean; problems: string[] } {
  const problems: string[] = []
  for (const node of Object.values(conceptGraph)) {
    for (const p of node.prerequisites) {
      if (!conceptGraph[p]) problems.push(`"${node.id}" lists unknown prerequisite "${p}"`)
    }
  }
  const state: Record<string, 'visiting' | 'done'> = {}
  const visit = (id: string, path: string[]) => {
    if (state[id] === 'done') return
    if (state[id] === 'visiting') {
      problems.push(`cycle: ${[...path, id].join(' -> ')}`)
      return
    }
    state[id] = 'visiting'
    for (const p of conceptGraph[id]?.prerequisites ?? []) {
      if (conceptGraph[p]) visit(p, [...path, id])
    }
    state[id] = 'done'
  }
  for (const id of Object.keys(conceptGraph)) visit(id, [])
  return { ok: problems.length === 0, problems }
}
