import type { QuizQuestion, Flashcard, ConceptDefinition, FormulaEntry, CaseStudy } from '../types'
import { MathBlock } from '../../components/content/MathBlock'

export const quiz: QuizQuestion[] = [
  {
    id: 'ch17-q1',
    question: 'In the long regression y = b0 + b1 x + b2 z + e, what does the short regression slope on x (omitting z) equal in population?',
    options: [
      { id: 'a', text: 'b1 + b2 times Cov(x, z) divided by Var(x)' },
      { id: 'b', text: 'b1 + b2 times Var(x) divided by Cov(x, z)' },
      { id: 'c', text: 'b1 exactly, because omitting a variable never changes the slope' },
      { id: 'd', text: 'b2 exactly, because the omitted variable replaces the regressor' },
    ],
    correctId: 'a',
    explanation: 'Substituting the long model into Cov(x, y) and dividing by Var(x) gives b1 + b2 times delta, where delta = Cov(x, z) / Var(x) is the slope from regressing z on x. Option b inverts delta, which turns the bias into a ratio of the wrong quantities. Option c is the common belief that a regression is unaffected by omitted variables, which is false whenever z is correlated with x and affects y.',
  },
  {
    id: 'ch17-q2',
    question: 'You want the total effect of a job training program on wages. Which variable should you NOT add as a control?',
    options: [
      { id: 'a', text: 'Prior earnings, measured before the program started' },
      { id: 'b', text: 'Age at the start of the program' },
      { id: 'c', text: 'Job title, measured after training and changed by it' },
      { id: 'd', text: 'Region of residence before the program' },
    ],
    correctId: 'c',
    explanation: 'A variable measured after treatment and affected by it is a mediator. Controlling for it removes part of the very effect you want, so the coefficient on training answers a narrower question. Prior earnings and age are pre-treatment confounders that should usually be included, and option d is also measured before treatment. Adding a pre-treatment variable would be a candidate control, not a bad one.',
  },
  {
    id: 'ch17-q3',
    question: 'Suppose Var(e given x) depends on x. What is true of OLS?',
    options: [
      { id: 'a', text: 'The slope is biased, so the model must be re-specified' },
      { id: 'b', text: 'The slope is still unbiased and consistent, but the classical standard error is wrong' },
      { id: 'c', text: 'The slope is always zero' },
      { id: 'd', text: 'Robust standard errors make the slope unbiased' },
    ],
    correctId: 'b',
    explanation: 'Heteroscedasticity does not affect unbiasedness or consistency of the OLS slope, which depends on the conditional mean of the error. It affects the variance formula, so the classical standard error is wrong and tests built from it are unreliable. Option d is tempting but wrong: robust standard errors correct inference, not the point estimate. Option a confuses heteroscedasticity with omitted variable bias.',
  },
  {
    id: 'ch17-q4',
    question: 'Observations come in clusters of m = 10 with intraclass correlation rho = 0.2, and the regressor is constant within a cluster. What is the design effect?',
    options: [
      { id: 'a', text: '1.2' },
      { id: 'b', text: '2.8' },
      { id: 'c', text: '10' },
      { id: 'd', text: '0.2' },
    ],
    correctId: 'b',
    explanation: 'The design effect is 1 + (m - 1) times rho, which is 1 + 9 times 0.2 = 2.8. Option a comes from forgetting the factor m - 1 and computing 1 + rho, which understates the inflation. Option c treats the cluster size itself as the inflation, which ignores the intraclass correlation. The standard error is inflated by the square root of 2.8, about 1.67.',
  },
  {
    id: 'ch17-q5',
    question: 'A panel regression includes unit fixed effects. Which omitted variables does this remove?',
    options: [
      { id: 'a', text: 'Unit characteristics that are constant over time and correlated with the regressor' },
      { id: 'b', text: 'Shocks that hit every unit in the same period, with no time effects included' },
      { id: 'c', text: 'Any omitted variable, whether or not it is correlated with the regressor' },
      { id: 'd', text: 'Measurement error in the outcome' },
    ],
    correctId: 'a',
    explanation: 'Unit dummies, or equivalently within-unit demeaning, absorb anything fixed for each unit over the sample period, including unobserved characteristics correlated with x. Option b is tempting but wrong: common period shocks need time effects. Option d is not addressed by fixed effects at all, because error in y is not a unit-constant difference.',
  },
]

export const flashcards: Flashcard[] = [
  {
    front: 'What is the omitted variable bias formula for the short-regression slope?',
    back: 'Short slope alpha1 = beta1 + delta1 times beta2, where delta1 = Cov(X2, X1) / Var(X1) is the slope from regressing the omitted X2 on X1 (the auxiliary regression).',
    chapter: 'ch17',
  },
  {
    front: 'In Y = a + bD + gM + d(M x D), what is the treatment effect for men?',
    back: 'b + d. The main effect b is the treatment effect for the reference group (women); d is the difference between the effects for men and women.',
    chapter: 'ch17',
  },
  {
    front: 'How are the t test and the F test related for a single restriction?',
    back: 'F = t squared, and the F critical value is the squared t critical value, so the two-sided tests agree. One-sided tests need t, because squaring loses the sign.',
    chapter: 'ch17',
  },
  {
    front: 'What is the sign of OVB when beta2 > 0 and Cov(x, z) < 0?',
    back: 'Negative. The bias is beta2 times delta, and a positive effect times a negative delta gives a downward bias.',
    chapter: 'ch17',
  },
  {
    front: 'What is an estimand, in the context of omitted variable bias?',
    back: 'The population quantity you want, here the partial effect beta1 holding z fixed. It is defined before estimation.',
    chapter: 'ch17',
  },
  {
    front: 'What is a bad control?',
    back: 'A variable that is affected by the regressor or the treatment (a mediator), or that is caused by both the regressor and the outcome (a collider). Controlling for it changes the estimand.',
    chapter: 'ch17',
  },
  {
    front: 'What does heteroscedasticity do to the OLS slope?',
    back: 'Nothing to unbiasedness or consistency. It makes the classical standard error wrong, so inference needs robust (HC) or cluster-robust errors.',
    chapter: 'ch17',
  },
  {
    front: 'What is the HC0 sandwich variance in words?',
    back: 'Bread times meat times bread: (X\'X)^-1 times the sum of x_i x_i\' times squared residuals, times (X\'X)^-1. It estimates the variance observation by observation.',
    chapter: 'ch17',
  },
  {
    front: 'What is the design effect for clustered data with equal cluster size m and intraclass correlation rho?',
    back: '1 + (m - 1) rho. The standard error is inflated by its square root.',
    chapter: 'ch17',
  },
  {
    front: 'Why can adding more controls to a regression be a mistake even if R-squared rises?',
    back: 'R-squared rises mechanically with added variables. It cannot tell a confounder from a mediator or collider, so it does not guide which controls belong in the model.',
    chapter: 'ch17',
  },
  {
    front: 'What does a unit fixed effect remove?',
    back: 'Any unit characteristic that is constant over the sample period, whether observed or not, by absorbing it or by demeaning within unit.',
    chapter: 'ch17',
  },
  {
    front: 'Name two diagnostics for a regression before reporting a coefficient.',
    back: 'Residual plots against fitted values or regressors (to see heteroscedasticity or nonlinearity), and sensitivity of the estimate to adding plausible confounders or mediators; leverage and Cook\'s distance also help.',
    chapter: 'ch17',
  },
]

export const concepts: ConceptDefinition[] = [
  {
    id: 'reg-omitted-variable-bias',
    displayName: 'Omitted variable bias',
    shortDefinition: 'The difference between the short-regression slope and the long-regression estimand, equal to beta2 times delta.',
    content: (
      <div>
        <p>
          When a relevant variable z is left out of a regression of y on x, the slope on x absorbs
          part of z&apos;s effect. The population slope equals <MathBlock inline math="\beta_1 + \beta_2 \delta" />,
          where <MathBlock inline math="\delta = \operatorname{Cov}(x,z)/\operatorname{Var}(x)" />. The bias
          is zero only if the omitted variable has no effect on y or is uncorrelated with x.
        </p>
      </div>
    ),
    prerequisites: ['reg-bad-control'],
    chapterOrigin: 'ch17',
    category: 'causal',
  },
  {
    id: 'reg-bad-control',
    displayName: 'Bad control',
    shortDefinition: 'A variable whose inclusion changes the estimand: a mediator affected by treatment, or a collider caused by both regressor and outcome.',
    content: (
      <div>
        <p>
          Adding a control is not always an improvement. A post-treatment variable (mediator) removes
          part of the total effect, and a collider opens a spurious path between the regressor and the
          outcome. The right controls follow from the causal structure of the question, not from R-squared.
        </p>
      </div>
    ),
    prerequisites: [],
    chapterOrigin: 'ch17',
    category: 'causal',
  },
  {
    id: 'reg-robust-se',
    displayName: 'Heteroscedasticity-robust standard errors',
    shortDefinition: 'Sandwich estimates of OLS variance that remain valid when the error variance depends on the regressors.',
    content: (
      <div>
        <p>
          Under heteroscedasticity OLS stays unbiased and consistent, but the classical variance formula
          is wrong. The HC sandwich estimator uses squared residuals observation by observation to estimate
          the true variance. In small samples, HC2 or HC3 and a t reference distribution are often preferred.
        </p>
      </div>
    ),
    prerequisites: [],
    chapterOrigin: 'ch17',
    category: 'regression',
  },
  {
    id: 'reg-clustered-se',
    displayName: 'Clustered standard errors',
    shortDefinition: 'Standard errors that allow errors to be correlated within groups, inflated by the design effect 1 + (m - 1) rho.',
    content: (
      <div>
        <p>
          When errors share group-level shocks, ignoring clustering understates the variance. For equal
          cluster size m and intraclass correlation rho, the design effect is <MathBlock inline math="1 + (m-1)\rho" />.
          Cluster-robust estimators need a reasonable number of clusters to be reliable.
        </p>
      </div>
    ),
    prerequisites: ['reg-robust-se'],
    chapterOrigin: 'ch17',
    category: 'regression',
  },
  {
    id: 'reg-fixed-effects',
    displayName: 'Fixed effects',
    shortDefinition: 'Unit-specific intercepts, implemented by dummies or within-unit demeaning, that absorb time-invariant differences between units.',
    content: (
      <div>
        <p>
          Fixed effects control for every stable characteristic of a unit, observed or not, provided the
          characteristic does not change over the sample period. They do not remove time-varying
          confounders, which require additional controls or time effects.
        </p>
      </div>
    ),
    prerequisites: [],
    chapterOrigin: 'ch17',
    category: 'regression',
  },
]

export const formulas: FormulaEntry[] = [
  {
    name: 'Omitted variable bias (short regression slope)',
    tex: String.raw`\text{OVB} = \alpha_1 - \beta_1 = \delta_1 \beta_2, \qquad \delta_1 = \frac{\operatorname{Cov}(X_2,X_1)}{\operatorname{Var}(X_1)}`,
    chapter: 'Ch 17',
    note: 'Lecture 20 notation: long model Y = b0 + b1 X1 + b2 X2 + E, short model slope alpha1, auxiliary regression of X2 on X1 with slope delta1. Holds exactly for OLS fits in any sample.',
  },
  {
    name: 't statistic for a linear restriction',
    tex: String.raw`T = \frac{R\hat\beta - c}{\sqrt{\hat\sigma^2 R (X^\top X)^{-1} R^\top}}`,
    chapter: 'Ch 17',
    note: 'For a single coefficient R picks one element. For one restriction F = T squared; one-sided tests need T.',
  },
  {
    name: 'HC0 sandwich variance of the OLS coefficients',
    tex: String.raw`\widehat{\operatorname{Var}}(\hat\beta) = (X^\top X)^{-1}\Big(\sum_i x_i x_i^\top \hat e_i^2\Big)(X^\top X)^{-1}`,
    chapter: 'Ch 17',
    note: 'Consistent under heteroscedasticity. HC1 to HC3 adjust residuals for degrees of freedom or leverage.',
  },
  {
    name: 'Design effect for clustered data',
    tex: String.raw`\mathrm{DEFF} = 1 + (m-1)\rho`,
    chapter: 'Ch 17',
    note: 'Variance inflation with equal cluster size m and intraclass correlation rho. Standard error inflation is sqrt(DEFF).',
  },
]

export const caseStudies: CaseStudy[] = [
  {
    title: 'Hypothetical: schooling, unobserved ability, and wages',
    chapter: 'Ch 17',
    summary: 'A labelled hypothetical. Ability raises both schooling and wages. A short regression of log wages on schooling attributes part of the ability premium to schooling, so its slope overstates the causal return. No real estimate is implied.',
    takeaway: 'Write down the signs of the omitted coefficient and of the covariance before running the short regression, and state which of the two estimands you want.',
  },
]
