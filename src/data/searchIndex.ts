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
  { title: 'Ch 11: Sampling Distributions & the Central Limit Theorem', path: '/ch11', type: 'chapter', keywords: ['sampling distribution', 'central limit theorem', 'clt', 'standard error', 'law of large numbers', 'clustering', 'design effect'] },
  { title: 'Ch 12: Estimation — Estimands, Estimators, Properties', path: '/ch12', type: 'chapter', keywords: ['estimator', 'estimand', 'bias', 'variance', 'mse', 'consistency', 'method of moments', 'maximum likelihood'] },
  { title: 'Ch 13: Confidence Intervals, Hypothesis Tests, Power', path: '/ch13', type: 'chapter', keywords: ['confidence interval', 'hypothesis test', 'p-value', 'power', 'type i error', 'type ii error', 'optional stopping'] },
  { title: 'Ch 14: Causality & Randomized Experiments', path: '/ch14', type: 'chapter', keywords: ['causal', 'potential outcomes', 'ate', 'randomization', 'itt', 'noncompliance', 'attrition', 'spillover'] },
  { title: 'Ch 15: Nonparametric Regression', path: '/ch15', type: 'chapter', keywords: ['nonparametric', 'kernel', 'local linear', 'bandwidth', 'binning', 'smoother'] },
  { title: 'Ch 16: The Linear Model & Multiple Regression', path: '/ch16', type: 'chapter', keywords: ['ols', 'regression', 'multiple regression', 'residual', 'frisch waugh', 'partial association'] },
  { title: 'Ch 17: Regression Inference, Practical Issues & Omitted Variable Bias', path: '/ch17', type: 'chapter', keywords: ['omitted variable', 'fixed effects', 'robust standard errors', 'clustered', 'bad control', 'functional form'] },
  { title: 'Ch 18: Regression Discontinuity', path: '/ch18', type: 'chapter', keywords: ['regression discontinuity', 'rd', 'running variable', 'cutoff', 'local estimate', 'bandwidth', 'manipulation'] },
  { title: 'Ch 19: Endogeneity & Instrumental Variables', path: '/ch19', type: 'chapter', keywords: ['endogeneity', 'instrument', 'iv', '2sls', 'weak instrument', 'exclusion restriction', 'late'] },
  { title: 'Ch 20: Experimental Design', path: '/ch20', type: 'chapter', keywords: ['experimental design', 'power', 'mde', 'clustering', 'icc', 'stratification', 'pre-analysis plan'] },
  { title: 'Ch 21: Visualization & Communication', path: '/ch21', type: 'chapter', keywords: ['visualization', 'chart', 'scale', 'uncertainty', 'accessibility', 'misleading graph'] },
  { title: 'Ch 22: Machine Learning for Prediction (independently authored)', path: '/ch22', type: 'chapter', keywords: ['machine learning', 'prediction', 'cross validation', 'train test', 'regularization', 'leakage', 'overfitting'] },
  { title: 'Glossary', path: '/glossary', type: 'resource', keywords: ['terms', 'definitions', 'concepts'] },
  { title: 'Formula Sheet', path: '/formulas', type: 'resource', keywords: ['formulas', 'equations', 'math'] },
  { title: 'Flashcards', path: '/flashcards', type: 'resource', keywords: ['review', 'flashcards', 'study'] },
  { title: 'Case Studies', path: '/case-studies', type: 'resource', keywords: ['examples', 'cases', 'applications'] },
  { title: 'Concept Map', path: '/map', type: 'resource', keywords: ['prerequisites', 'graph', 'map'] },
  { title: 'Running Datasets', path: '/datasets', type: 'resource', keywords: ['dataset', 'data', 'codebook', 'csv', 'household', 'rct', 'wages'] },
  { title: 'Mock Final Exams', path: '/mock-exam', type: 'resource', keywords: ['exam', 'mock', 'practice', 'final', 'solutions'] },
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
