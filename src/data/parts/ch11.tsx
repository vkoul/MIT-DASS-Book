import type { QuizQuestion, Flashcard, ConceptDefinition, FormulaEntry, CaseStudy } from '../types'
import { MathBlock } from '../../components/content/MathBlock'

export const quiz: QuizQuestion[] = [
  {
    id: 'ch11-q1',
    question: 'A sample of n = 36 has population standard deviation σ = 12. What is the standard error of the sample mean?',
    options: [
      { id: 'a', text: '12' },
      { id: 'b', text: '2' },
      { id: 'c', text: '0.33' },
      { id: 'd', text: '6' },
    ],
    correctId: 'b',
    explanation: 'The standard error is σ/√n = 12/√36 = 12/6 = 2. Option a forgets to divide by the sample size root, so it describes the spread of single observations. Option d is tempting because it divides by 2, but that treats √36 as 2 instead of 6.',
  },
  {
    id: 'ch11-q2',
    question: 'Which statement about the Central Limit Theorem is correct?',
    options: [
      { id: 'a', text: 'For large n, the population distribution becomes normal' },
      { id: 'b', text: 'For large n, the distribution of the sample mean is approximately normal, given independent draws with finite variance' },
      { id: 'c', text: 'The CLT applies to sample medians with the same standard error formula as means' },
      { id: 'd', text: 'The CLT guarantees that a sample of 30 always produces a mean within 1 unit of μ' },
    ],
    correctId: 'b',
    explanation: 'The CLT concerns the sampling distribution of the mean, which is approximately normal for large n under independence and finite variance. Option a is the common misreading: the population itself need not become normal. Option d confuses an asymptotic distributional statement with a guarantee about any single sample.',
  },
  {
    id: 'ch11-q3',
    question: 'A survey interviews 400 people in 20 clusters of 20, with intra-cluster correlation ρ = 0.05. What is the effective sample size, approximately?',
    options: [
      { id: 'a', text: '400' },
      { id: 'b', text: '205' },
      { id: 'c', text: '20' },
      { id: 'd', text: '1.95' },
    ],
    correctId: 'b',
    explanation: 'The design effect is 1 + (20 − 1) × 0.05 = 1.95, so the effective sample size is 400 / 1.95 ≈ 205. Option a ignores clustering entirely. Option d is the design effect itself, not the effective sample size; it is the factor by which the variance is inflated.',
  },
  {
    id: 'ch11-q4',
    question: 'A researcher has n = 10 observations from a roughly normal population with unknown σ. Which 95% interval is appropriate?',
    options: [
      { id: 'a', text: 'ȳ ± 1.96 × s/√10, using the normal quantile' },
      { id: 'b', text: 'ȳ ± 2.262 × s/√10, using the t quantile with 9 degrees of freedom' },
      { id: 'c', text: 'ȳ ± 1.96 × s, since the sample is small' },
      { id: 'd', text: 'ȳ ± 2.262 × s, since n is small' },
    ],
    correctId: 'b',
    explanation: 'With σ estimated from the sample and n = 10, the standardized mean follows a t distribution with 9 degrees of freedom, whose 97.5% quantile is 2.262. Option a is tempting because it is the familiar normal interval, but it is too narrow for this sample size. Options c and d omit the division by √n, so they describe the spread of observations rather than of the mean.',
  },
  {
    id: 'ch11-q5',
    question: 'Samples are drawn from a Cauchy distribution, which has no finite mean or variance. What happens to the sample mean as n grows?',
    options: [
      { id: 'a', text: 'It converges quickly to the population mean, as the Law of Large Numbers always promises' },
      { id: 'b', text: 'It becomes normal with standard error σ/√n' },
      { id: 'c', text: 'Its distribution stays Cauchy, so averaging does not reduce spread and the normal approximation fails' },
      { id: 'd', text: 'It converges to the sample median' },
    ],
    correctId: 'c',
    explanation: 'The mean of n Cauchy draws has the same Cauchy distribution as a single draw, so the CLT and the standard error formula do not apply. Option a is tempting because the Law of Large Numbers is often stated loosely, but it requires a finite mean. Option b assumes the finite variance the Cauchy lacks. Option d is unrelated to the failure.',
  },
]

export const flashcards: Flashcard[] = [
  {
    front: 'What is the sampling distribution of an estimator?',
    back: 'The distribution of the estimator’s values over all samples that could have been drawn from the population. It describes how the estimator behaves, not how individual units behave.',
    chapter: 'ch11',
  },
  {
    front: 'What is the standard error of the sample mean under independence?',
    back: 'SE(ȳ) = σ/√n, the standard deviation of the sampling distribution of the mean. When σ is unknown, use s/√n.',
    chapter: 'ch11',
  },
  {
    front: 'Why does quadrupling the sample size only halve the standard error?',
    back: 'The standard error contains √n in the denominator. Multiplying n by 4 multiplies √n by 2, so σ/√n is halved.',
    chapter: 'ch11',
  },
  {
    front: 'What does the Central Limit Theorem say?',
    back: 'Under independent, identically distributed observations with finite variance, the standardized sample mean (ȳ − μ)/(σ/√n) converges in distribution to N(0, 1) as n grows. It concerns the mean, not the population.',
    chapter: 'ch11',
  },
  {
    front: 'What is the Law of Large Numbers?',
    back: 'For independent, identically distributed observations with finite mean, the sample mean converges to the population mean as n grows. It states consistency, not the size of the error at a given n.',
    chapter: 'ch11',
  },
  {
    front: 'When should a t quantile replace a normal quantile in a 95% interval?',
    back: 'When σ is estimated from the sample, which is nearly always. The t quantile with n − 1 degrees of freedom is larger, most noticeably for small n. For n = 25 it is 2.064 versus 1.96.',
    chapter: 'ch11',
  },
  {
    front: 'What is the skewness of the mean of n exponential draws?',
    back: 'The skewness of one exponential draw is 2. The mean of n draws has skewness 2/√n, so it is 1 at n = 4 and 0.2 at n = 100.',
    chapter: 'ch11',
  },
  {
    front: 'What is the design effect for clustered data?',
    back: 'deff = 1 + (m − 1)ρ, where m is the cluster size and ρ is the intra-cluster correlation. Variance is multiplied by deff, and the effective sample size is n/deff.',
    chapter: 'ch11',
  },
  {
    front: 'Why does a naive standard error understate uncertainty under clustering?',
    back: 'The naive formula assumes independent observations. Clustering makes observations within a group correlated, so the variance of the mean is larger by the design effect than the naive formula implies.',
    chapter: 'ch11',
  },
  {
    front: 'Why can the sample mean fail to converge for some distributions?',
    back: 'If the population has no finite mean or variance, as with the Cauchy distribution, the mean of n draws is not more concentrated than a single draw. The CLT does not apply.',
    chapter: 'ch11',
  },
]

export const concepts: ConceptDefinition[] = [
  {
    id: 'clt-sampling-distribution',
    displayName: 'Sampling Distribution',
    shortDefinition: 'The distribution of an estimator across all samples that could be drawn from the population.',
    content: (
      <div>
        <p>
          An estimator is a rule applied to data, so its value changes from sample to sample. The
          sampling distribution is the distribution of those values over hypothetical repeated
          samples. It is the object that measures the uncertainty of an estimate.
        </p>
        <p className="mt-2">
          For the sample mean, the sampling distribution has center <MathBlock inline math="\mu" /> and
          spread <MathBlock inline math="\sigma/\sqrt{n}" /> under independence.
        </p>
      </div>
    ),
    prerequisites: [],
    chapterOrigin: 'ch11',
    category: 'sampling',
  },
  {
    id: 'clt-standard-error',
    displayName: 'Standard Error',
    shortDefinition: 'The standard deviation of the sampling distribution of an estimator, here σ/√n for the mean.',
    content: (
      <div>
        <p>
          The standard error summarizes how far a typical estimate lies from the estimand. For the
          sample mean under independence and finite variance it is
        </p>
        <MathBlock math="\mathrm{SE}(\bar{y}) = \frac{\sigma}{\sqrt{n}}" />
        <p className="mt-2">
          Because of the square root, precision improves slowly: halving the standard error requires
          four times as many independent observations.
        </p>
      </div>
    ),
    prerequisites: ['clt-sampling-distribution'],
    chapterOrigin: 'ch11',
    category: 'sampling',
  },
  {
    id: 'clt-central-limit-theorem',
    displayName: 'Central Limit Theorem',
    shortDefinition: 'For large n with independent, identically distributed draws and finite variance, the standardized sample mean is approximately standard normal.',
    content: (
      <div>
        <p>
          The Central Limit Theorem describes the shape of the sampling distribution of a mean. Its
          assumptions are independence, identical distribution, and finite variance. It is an
          asymptotic result: the normal approximation improves with n and depends on how skewed the
          population is.
        </p>
        <MathBlock math="\frac{\bar{y}-\mu}{\sigma/\sqrt{n}} \xrightarrow{d} N(0,1)" />
      </div>
    ),
    prerequisites: ['clt-sampling-distribution', 'clt-standard-error'],
    chapterOrigin: 'ch11',
    category: 'sampling',
  },
  {
    id: 'clt-design-effect',
    displayName: 'Design Effect',
    shortDefinition: 'The factor 1 + (m − 1)ρ by which clustering inflates the variance of a mean, reducing the effective sample size.',
    content: (
      <div>
        <p>
          When observations are grouped into clusters of size m with intra-cluster correlation
          ρ, the variance of the sample mean is multiplied by
        </p>
        <MathBlock math="\mathrm{deff} = 1 + (m-1)\rho" />
        <p className="mt-2">
          The effective sample size is n / deff. Even a small ρ matters when clusters are large.
        </p>
      </div>
    ),
    prerequisites: ['clt-standard-error'],
    chapterOrigin: 'ch11',
    category: 'design',
  },
  {
    id: 'clt-law-of-large-numbers',
    displayName: 'Law of Large Numbers',
    shortDefinition: 'The sample mean of independent, identically distributed draws with finite mean converges to the population mean as n grows.',
    content: (
      <div>
        <p>
          The Law of Large Numbers is a consistency result. It says the estimator is pulled toward
          the estimand as the sample grows. It says nothing about how far a particular sample sits
          from the target at a given n; that is the job of the standard error and the CLT.
        </p>
      </div>
    ),
    prerequisites: ['clt-sampling-distribution'],
    chapterOrigin: 'ch11',
    category: 'sampling',
  },
]

export const formulas: FormulaEntry[] = [
  {
    name: 'Standard error of the sample mean',
    tex: '\\mathrm{SE}(\\bar{y}) = \\frac{\\sigma}{\\sqrt{n}}',
    chapter: 'Ch 11',
    note: 'Assumes independent observations with common variance σ². Replace σ by s when it is estimated.',
  },
  {
    name: 'Central Limit Theorem (sample mean)',
    tex: '\\frac{\\bar{y}-\\mu}{\\sigma/\\sqrt{n}} \\xrightarrow{d} N(0,1)',
    chapter: 'Ch 11',
    note: 'Asymptotic statement; requires finite variance. Approximation quality depends on skewness.',
  },
  {
    name: 'Design effect for clusters',
    tex: '\\mathrm{deff} = 1 + (m-1)\\rho, \\qquad n_{\\mathrm{eff}} = \\frac{n}{\\mathrm{deff}}',
    chapter: 'Ch 11',
    note: 'm is the cluster size and ρ the intra-cluster correlation. Variance is multiplied by deff.',
  },
]

export const caseStudies: CaseStudy[] = [
  {
    title: 'Hypothetical: A Neighborhood Commute Survey',
    chapter: 'Ch 11',
    summary: 'A hypothetical city survey interviews 20 residents in each of 20 neighborhoods. Residents in the same neighborhood share transport and schools, so their commute times are correlated. The team first computes the standard error as if all 400 residents were independent.',
    takeaway: 'With an assumed intra-cluster correlation of 0.05, the design effect is 1.95 and the effective sample size is about 205. The naive standard error is too small, so the honest interval is wider than the naive one.',
  },
]
