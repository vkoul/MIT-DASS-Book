export interface SearchEntry {
  title: string
  path: string
  keywords: string[]
  type: 'chapter' | 'resource'
}

export const searchIndex: SearchEntry[] = [
  { title: 'Ch 1: Data Is Plentiful, Beautiful, Insightful, Powerful', path: '/ch1', type: 'chapter', keywords: ['data', 'examples', 'policy', 'audit', 'pollution', 'big data'] },
  { title: 'Ch 2: Probability — Sample Spaces, Events, Axioms', path: '/ch2', type: 'chapter', keywords: ['probability', 'sample space', 'event', 'axioms', 'outcomes'] },
  { title: 'Ch 3: Random Variables & Joint Distributions', path: '/ch3', type: 'chapter', keywords: ['random variable', 'distribution', 'pdf', 'cdf', 'joint', 'marginal'] },
  { title: "Ch 4: Let's Get Data — Sources & Collecting Data", path: '/ch4', type: 'chapter', keywords: ['data sources', 'survey', 'sampling', 'randomized', 'collect data', 'selection bias'] },
  { title: 'Ch 5: Exploratory Data Analysis', path: '/ch5', type: 'chapter', keywords: ['eda', 'exploratory', 'summary statistics', 'histogram', 'mean', 'median'] },
  { title: 'Ch 6: Probability — Example with a Joint PDF', path: '/ch6', type: 'chapter', keywords: ['joint pdf', 'marginal', 'conditional', 'integration', 'example'] },
  { title: 'Ch 7: Probability — Functions of Random Variables', path: '/ch7', type: 'chapter', keywords: ['function of random variable', 'cdf method', 'transformation', 'distribution of function'] },
  { title: 'Ch 8: Probability — Transformations & the Probability Integral', path: '/ch8', type: 'chapter', keywords: ['probability integral transform', 'inverse cdf', 'uniform', 'simulation'] },
  { title: 'Ch 9: Probability — Moments of a Distribution', path: '/ch9', type: 'chapter', keywords: ['expectation', 'variance', 'moments', 'mean', 'covariance'] },
  { title: 'Ch 10: Special Distributions', path: '/ch10', type: 'chapter', keywords: ['bernoulli', 'binomial', 'normal', 'poisson', 'uniform', 'special distributions'] },
  { title: 'Glossary', path: '/glossary', type: 'resource', keywords: ['terms', 'definitions', 'concepts'] },
  { title: 'Formula Sheet', path: '/formulas', type: 'resource', keywords: ['formulas', 'equations', 'math'] },
  { title: 'Flashcards', path: '/flashcards', type: 'resource', keywords: ['review', 'flashcards', 'study'] },
  { title: 'Case Studies', path: '/case-studies', type: 'resource', keywords: ['examples', 'cases', 'applications'] },
  { title: 'Concept Map', path: '/map', type: 'resource', keywords: ['prerequisites', 'graph', 'map'] },
]

export function search(query: string): SearchEntry[] {
  const q = query.toLowerCase().trim()
  if (!q) return []

  return searchIndex
    .map(entry => {
      let score = 0
      if (entry.title.toLowerCase().includes(q)) score += 10
      for (const kw of entry.keywords) {
        if (kw.includes(q)) score += 5
        if (q.includes(kw)) score += 3
      }
      return { entry, score }
    })
    .filter(r => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(r => r.entry)
}
