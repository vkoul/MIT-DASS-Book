import type { QuizQuestion, Flashcard, ConceptDefinition, FormulaEntry, CaseStudy } from '../types'
import { MathBlock } from '../../components/content/MathBlock'

export const quiz: QuizQuestion[] = [
  {
    id: 'ch19-q1',
    question: 'Under endogeneity, where Cov(x,u) is not zero, what is the probability limit of the OLS slope?',
    options: [
      { id: 'a', text: 'beta_1, the causal slope' },
      { id: 'b', text: 'beta_1 + Cov(x,u)/Var(x)' },
      { id: 'c', text: 'beta_1 + Cov(z,u)/Cov(z,x)' },
      { id: 'd', text: 'Var(u)/Var(x)' },
    ],
    correctId: 'b',
    explanation: 'Substituting y = beta_0 + beta_1 x + u into the OLS formula gives beta_1 plus the sample covariance of x and u over the sample variance of x. Under the usual conditions this converges to beta_1 + Cov(x,u)/Var(x). The tempting wrong answer c is the bias term of an IV-type ratio with an instrument z. OLS does not use an instrument, so its bias depends only on the covariance between x and u.',
  },
  {
    id: 'ch19-q2',
    question: 'In a model with one instrument z, one endogenous regressor x, and an intercept, what does two-stage least squares equal?',
    options: [
      { id: 'a', text: 'The OLS slope of y on x' },
      { id: 'b', text: 'Cov(z,y) / Cov(z,x)' },
      { id: 'c', text: 'Cov(x,y) / Var(z)' },
      { id: 'd', text: 'mean(y) / mean(x)' },
    ],
    correctId: 'b',
    explanation: 'With one instrument, the first stage gives fitted values that are a linear function of z. The second-stage slope then reduces to the IV ratio Cov(z,y)/Cov(z,x). The tempting wrong answer a is the OLS slope, which is the estimator that 2SLS is designed to replace when x is endogenous. Using OLS on the fitted values is not the same as OLS on the original regressor.',
  },
  {
    id: 'ch19-q3',
    question: 'Which statement is the relevance condition for an instrument z?',
    options: [
      { id: 'a', text: 'Cov(z,x) is not zero' },
      { id: 'b', text: 'Cov(z,u) is zero' },
      { id: 'c', text: 'Var(z) equals one' },
      { id: 'd', text: 'Cov(x,u) is zero' },
    ],
    correctId: 'a',
    explanation: 'Relevance says the instrument must move the endogenous regressor, so Cov(z,x) must be nonzero. This can be checked in data through the first stage. The tempting wrong answer b is the exclusion restriction. It is untestable with one instrument and is a separate condition, so it does not define relevance.',
  },
  {
    id: 'ch19-q4',
    question: 'Hypothetically, E[Y|Z=1] - E[Y|Z=0] = 0.2 and E[D|Z=1] - E[D|Z=0] = 0.4 for a binary instrument Z and binary treatment D. What is the Wald (IV) estimate?',
    options: [
      { id: 'a', text: '0.2' },
      { id: 'b', text: '0.4' },
      { id: 'c', text: '0.5' },
      { id: 'd', text: '2.0' },
    ],
    correctId: 'c',
    explanation: 'The Wald ratio divides the outcome difference by the treatment difference: 0.2 / 0.4 = 0.5. It is an effect for the compliers under monotonicity, not for everyone. The tempting wrong answer a is the outcome difference alone, which forgets to rescale by the change in treatment take-up.',
  },
  {
    id: 'ch19-q5',
    question: 'A first-stage F statistic of 3 is reported. What is the most appropriate reading?',
    options: [
      { id: 'a', text: 'The instrument is strong, so the IV estimate can be trusted' },
      { id: 'b', text: 'The instrument is weak, so the IV estimate and its usual confidence interval are unreliable' },
      { id: 'c', text: 'The exclusion restriction has been shown to hold' },
      { id: 'd', text: 'OLS is unbiased, so IV is unnecessary' },
    ],
    correctId: 'b',
    explanation: 'An F of 3 is far below the rule-of-thumb value of about 10, so the instrument is weak. The IV estimator is then noisy and its sampling distribution may be far from normal. The tempting wrong answer c confuses relevance with exclusion: a strong first stage says nothing about whether the instrument affects the outcome only through x.',
  },
]

export const flashcards: Flashcard[] = [
  {
    front: 'What is endogeneity?',
    back: 'A regressor is correlated with the structural error term, Cov(x,u) is not zero. OLS is then inconsistent for the causal slope.',
    chapter: 'ch19',
  },
  {
    front: 'What is the probability limit of the OLS slope under endogeneity?',
    back: 'beta_1 + Cov(x,u)/Var(x). The second term is the endogeneity bias.',
    chapter: 'ch19',
  },
  {
    front: 'What is the relevance condition for an instrument?',
    back: 'Cov(z,x) is not zero. The instrument must move the endogenous regressor. This is checkable in the first stage.',
    chapter: 'ch19',
  },
  {
    front: 'What is the exclusion restriction?',
    back: 'Cov(z,u) = 0. The instrument affects the outcome only through the regressor. It is an assumption, not a test result.',
    chapter: 'ch19',
  },
  {
    front: 'What is the IV estimator in population terms?',
    back: 'beta_1 = Cov(z,y) / Cov(z,x). The sample version replaces covariances with sums of cross-deviation products.',
    chapter: 'ch19',
  },
  {
    front: 'What are the two stages of 2SLS?',
    back: 'Stage 1: regress x on z and keep the fitted values. Stage 2: regress y on the fitted values. The slope is the 2SLS estimate.',
    chapter: 'ch19',
  },
  {
    front: 'Why are 2SLS standard errors not simply the second-stage output?',
    back: 'The second stage uses fitted x, so its residuals are wrong. Correct standard errors use residuals built from the actual x.',
    chapter: 'ch19',
  },
  {
    front: 'What does a first-stage F below about 10 suggest?',
    back: 'A weak instrument. IV estimates become noisy, and usual confidence intervals can be misleading.',
    chapter: 'ch19',
  },
  {
    front: 'What is the monotonicity assumption?',
    back: 'The instrument pushes treatment take-up in the same direction for everyone. Under it, IV identifies the effect for compliers.',
    chapter: 'ch19',
  },
  {
    front: 'What is a local average treatment effect (LATE)?',
    back: 'The average treatment effect for compliers, people whose treatment changes because of the instrument. It is not the effect for everyone.',
    chapter: 'ch19',
  },
]

export const concepts: ConceptDefinition[] = [
  {
    id: 'iv-endogeneity',
    displayName: 'Endogeneity',
    shortDefinition: 'A regressor correlated with the structural error, so OLS is inconsistent for the causal effect.',
    content: (
      <div className="space-y-2 text-sm">
        <p>
          In the model y = beta_0 + beta_1 x + u, endogeneity means Cov(x,u) is not zero. The OLS
          probability limit is beta_1 + Cov(x,u)/Var(x), so the slope converges to the wrong value.
        </p>
        <MathBlock math="\operatorname{plim}\,\hat\beta_1 = \beta_1 + \frac{\operatorname{Cov}(x,u)}{\operatorname{Var}(x)}" />
      </div>
    ),
    prerequisites: [],
    chapterOrigin: 'ch19',
    category: 'causal',
  },
  {
    id: 'iv-relevance',
    displayName: 'Instrument Relevance',
    shortDefinition: 'The instrument must be correlated with the endogenous regressor: Cov(z,x) is not zero.',
    content: (
      <div className="space-y-2 text-sm">
        <p>
          Relevance is the requirement that the instrument moves the regressor. It is checked in
          data through the first-stage regression. A small first-stage F warns of a weak instrument.
        </p>
        <MathBlock inline math="\operatorname{Cov}(z,x) \neq 0" />
      </div>
    ),
    prerequisites: ['iv-endogeneity'],
    chapterOrigin: 'ch19',
    category: 'design',
  },
  {
    id: 'iv-exclusion-restriction',
    displayName: 'Exclusion Restriction',
    shortDefinition: 'The instrument affects the outcome only through the regressor: Cov(z,u) = 0.',
    content: (
      <div className="space-y-2 text-sm">
        <p>
          Exclusion is the substantive assumption that the instrument is unrelated to the structural
          error. With one instrument it cannot be tested, so it must be defended by argument and
          sensitivity analysis.
        </p>
        <MathBlock inline math="\operatorname{Cov}(z,u) = 0" />
      </div>
    ),
    prerequisites: ['iv-endogeneity'],
    chapterOrigin: 'ch19',
    category: 'causal',
  },
  {
    id: 'iv-two-stage-least-squares',
    displayName: 'Two-Stage Least Squares',
    shortDefinition: 'Regress the endogenous regressor on instruments, then regress the outcome on the fitted values.',
    content: (
      <div className="space-y-2 text-sm">
        <p>
          With one instrument and an intercept, 2SLS equals the IV ratio Cov(z,y)/Cov(z,x). The
          second-stage standard errors need a correction, so use a routine built for 2SLS.
        </p>
        <MathBlock math="\hat\beta_{IV} = \frac{S_{zy}}{S_{zx}}" />
      </div>
    ),
    prerequisites: ['iv-relevance', 'iv-exclusion-restriction'],
    chapterOrigin: 'ch19',
    category: 'regression',
  },
  {
    id: 'iv-weak-instrument',
    displayName: 'Weak Instrument',
    shortDefinition: 'An instrument with a small first-stage effect, making IV estimates noisy and inference unreliable.',
    content: (
      <div className="space-y-2 text-sm">
        <p>
          When the first stage is weak, the IV ratio has a denominator near zero. Its sampling
          distribution becomes wide and heavy-tailed, and normal confidence intervals understate the
          uncertainty. Report the first-stage F and consider weak-instrument-robust methods.
        </p>
      </div>
    ),
    prerequisites: ['iv-relevance', 'iv-two-stage-least-squares'],
    chapterOrigin: 'ch19',
    category: 'inference',
  },
  {
    id: 'iv-late',
    displayName: 'Local Average Treatment Effect',
    shortDefinition: 'Under monotonicity, IV identifies the average effect for compliers whose treatment depends on the instrument.',
    content: (
      <div className="space-y-2 text-sm">
        <p>
          When effects vary across people, the IV estimate with a binary instrument is the Wald
          ratio: the difference in outcomes divided by the difference in treatment rates. It is the
          effect for compliers, not for the whole population.
        </p>
        <MathBlock math="\frac{E[Y \mid Z=1]-E[Y \mid Z=0]}{E[D \mid Z=1]-E[D \mid Z=0]}" />
      </div>
    ),
    prerequisites: ['iv-exclusion-restriction'],
    chapterOrigin: 'ch19',
    category: 'causal',
  },
]

export const formulas: FormulaEntry[] = [
  {
    name: 'OLS probability limit under endogeneity',
    tex: '\\operatorname{plim}\\,\\hat\\beta_1 = \\beta_1 + \\frac{\\operatorname{Cov}(x,u)}{\\operatorname{Var}(x)}',
    chapter: 'Ch 19',
    note: 'The bias term is zero only when the regressor is uncorrelated with the error.',
  },
  {
    name: 'IV estimator',
    tex: '\\hat\\beta_{IV} = \\frac{S_{zy}}{S_{zx}}, \\qquad S_{zy}=\\sum_i (z_i-\\bar z)(y_i-\\bar y)',
    chapter: 'Ch 19',
    note: 'Valid under relevance (S_zx nonzero in population) and exclusion.',
  },
  {
    name: 'First stage and fitted values',
    tex: 'x_i = \\pi_0 + \\pi_1 z_i + v_i, \\qquad \\hat\\pi_1 = \\frac{S_{zx}}{S_{zz}}',
    chapter: 'Ch 19',
    note: 'The first-stage F with one instrument is the squared t-statistic on pi_1.',
  },
]

export const caseStudies: CaseStudy[] = [
  {
    title: 'Quarter of birth and schooling (Angrist and Krueger, 1991)',
    chapter: 'Ch 19',
    summary: 'The paper uses quarter of birth as an instrument for years of schooling, exploiting compulsory schooling laws that let students leave at different ages depending on when they were born.',
    takeaway: 'An instrument can be relevant and still face a contested exclusion restriction. Relevance and exclusion must be argued separately.',
  },
]
