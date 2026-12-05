import type { QuizQuestion, Flashcard, ConceptDefinition, FormulaEntry, CaseStudy } from '../types'
import { MathBlock } from '../../components/content/MathBlock'

export const quiz: QuizQuestion[] = [
  {
    id: 'ch20-q1',
    question: 'In an experiment, what is the estimand?',
    options: [
      { id: 'a', text: 'The difference in sample means between the two arms' },
      { id: 'b', text: 'The population quantity the study aims to learn about, such as the average treatment effect' },
      { id: 'c', text: 'The standard error of the difference in means' },
      { id: 'd', text: 'The p-value reported by the test' },
    ],
    correctId: 'b',
    explanation: 'The estimand is the target quantity defined before data collection, here the average treatment effect E[Y(1) - Y(0)]. Option a is an estimate produced by an estimator, not the target. A tempting wrong answer is option a, because it is the number most analyses report first; it describes the estimator, and the estimand has to be fixed before that choice.',
  },
  {
    id: 'ch20-q2',
    question: 'Two arms have 100 students each, sigma = 10, two-sided alpha = 0.05 and power 0.8. Which is closest to the MDE?',
    options: [
      { id: 'a', text: 'About 2.0 points' },
      { id: 'b', text: 'About 3.96 points' },
      { id: 'c', text: 'About 7.8 points' },
      { id: 'd', text: 'About 10 points' },
    ],
    correctId: 'b',
    explanation: 'The MDE is (2.802) times the standard error, where the standard error is 10 times the square root of 1/100 + 1/100, about 1.414. The product is about 3.96. Option a ignores the quantile sum. A tempting wrong answer is option c, which comes from doubling the MDE, a common slip when the standard error is confused with the difference between arms.',
  },
  {
    id: 'ch20-q3',
    question: 'A baseline covariate is strongly correlated with the outcome and is measured before treatment. What does adjusting for it do to the estimate?',
    options: [
      { id: 'a', text: 'It changes the estimand to a conditional effect' },
      { id: 'b', text: 'It reduces the variance of the estimated effect when the covariate is predictive of the outcome' },
      { id: 'c', text: 'It removes the need for randomization' },
      { id: 'd', text: 'It doubles the sample size automatically' },
    ],
    correctId: 'b',
    explanation: 'Predictable variation in the outcome is removed, shrinking the standard error by about the factor square root of 1 minus rho squared. The estimand is unchanged, and randomization is still needed for causal interpretation. A tempting wrong answer is option a: adjusting for a pre-treatment covariate sharpens the estimate without redefining the average effect.',
  },
  {
    id: 'ch20-q4',
    question: 'Clusters have 20 students and the ICC is 0.05. What is the design effect?',
    options: [
      { id: 'a', text: '1.05' },
      { id: 'b', text: '1.95' },
      { id: 'c', text: '20' },
      { id: 'd', text: '0.05' },
    ],
    correctId: 'b',
    explanation: 'The design effect is 1 + (m - 1) times the ICC, which is 1 + 19 times 0.05 = 1.95. This means the variance is nearly doubled. Option a uses m times the ICC incorrectly as 1 + ICC, which ignores most of the cluster size. A tempting wrong answer is option c, the cluster size itself, which is not the inflation factor.',
  },
  {
    id: 'ch20-q5',
    question: 'The reminder has no true effect, and the analyst ignores clustering by treating 1,000 students as independent. Which statement is correct?',
    options: [
      { id: 'a', text: 'The test is conservative, so it rejects less often than the nominal level' },
      { id: 'b', text: 'The test rejects more often than the nominal level, because the standard error is too small' },
      { id: 'c', text: 'The test is unaffected, because the null hypothesis is true' },
      { id: 'd', text: 'The test rejects exactly 5 percent of the time in every design' },
    ],
    correctId: 'b',
    explanation: 'When outcomes within a cluster are correlated, the naive standard error understates the true uncertainty by the square root of the design effect. With a design effect of 1.95, the nominal 5 percent test rejects about 16 percent of the time under the null. A tempting wrong answer is option c: the null being true does not protect the test, since the wrong standard error is what drives the error rate.',
  },
]

export const flashcards: Flashcard[] = [
  {
    front: 'What is the difference between the estimand, the estimator and the estimate?',
    back: 'The estimand is the population quantity the study targets, such as the average treatment effect. The estimator is the rule applied to data, such as a difference in means. The estimate is the number the rule produces in one study.',
    chapter: 'ch20',
  },
  {
    front: 'What is the unit of assignment, and how does it differ from the unit of analysis?',
    back: 'The unit of assignment is the level at which treatment is randomized, such as a floor or school. The unit of analysis is the level at which outcomes are measured. They can differ, and when they do the design must account for the dependence.',
    chapter: 'ch20',
  },
  {
    front: 'What is statistical power?',
    back: 'Power is the probability that a test rejects the null hypothesis of no effect when a specified non-zero effect is true. It rises with the effect size and with the sample size, and it falls with a larger standard error.',
    chapter: 'ch20',
  },
  {
    front: 'What is the MDE for a two-arm comparison of means?',
    back: 'The MDE is (z for alpha/2 plus z for beta) times sigma times the square root of 1/n1 + 1/n0. It is the smallest effect the design detects with the chosen power and significance level.',
    chapter: 'ch20',
  },
  {
    front: 'Why does the MDE formula add two quantiles?',
    back: 'Under the alternative the test statistic is centered at delta over SE. Power equals the probability of exceeding the critical value, which means delta over SE minus the critical value equals the quantile for the desired power.',
    chapter: 'ch20',
  },
  {
    front: 'Roughly how many students per arm do you need for an effect of 2 with sigma 10, alpha 0.05 and power 0.8?',
    back: 'Using n = 2 sigma squared times the squared sum of quantiles, divided by delta squared: 2 times 100 times 7.849 divided by 4 is 392.4, so 393 per arm.',
    chapter: 'ch20',
  },
  {
    front: 'What is stratified randomization?',
    back: 'Students are first grouped by a pre-treatment variable, and randomization is carried out within each group. It balances the groups and can reduce variance when the stratifying variable predicts the outcome.',
    chapter: 'ch20',
  },
  {
    front: 'By how much does a baseline covariate with correlation rho reduce the variance of the estimated effect?',
    back: 'The variance is reduced by approximately the factor 1 minus rho squared. With rho 0.6 the factor is 0.64, so the standard error falls by about 20 percent.',
    chapter: 'ch20',
  },
  {
    front: 'What is the intra-cluster correlation and the design effect?',
    back: 'The ICC is the share of outcome variance lying between clusters. The design effect is 1 + (m - 1) ICC for clusters of size m, and it multiplies the variance relative to individual randomization of the same total size.',
    chapter: 'ch20',
  },
  {
    front: 'What does a pre-analysis plan fix in advance?',
    back: 'It fixes the estimand, one primary outcome, the estimator, the covariates, the handling of missing data, the clustering, the sample size and any planned subgroup analyses, before treatment. Secondary outcomes are labelled exploratory.',
    chapter: 'ch20',
  },
]

export const concepts: ConceptDefinition[] = [
  {
    id: 'des-unit-of-assignment',
    displayName: 'Unit of Assignment',
    shortDefinition: 'The level at which treatment is randomized, which may be the individual, a group, or a site, and which determines the correct standard errors.',
    content: (
      <div className="space-y-2">
        <p>Randomization happens at the unit of assignment. If the treatment is delivered to a whole floor or school, that group is the unit, even when outcomes are measured for each student.</p>
        <p>When the unit of assignment is coarser than the unit of analysis, observations are dependent and the design must allow for clustering.</p>
      </div>
    ),
    prerequisites: [],
    chapterOrigin: 'ch20',
    category: 'design',
  },
  {
    id: 'des-power',
    displayName: 'Statistical Power',
    shortDefinition: 'The probability that a hypothesis test rejects the null when a specified non-zero effect is true.',
    content: (
      <div className="space-y-2">
        <p>Power depends on the effect size, the significance level, the standard error and the test. It is a property of a design and a hypothesised effect, not of a finished study alone.</p>
        <MathBlock math="\text{Power}(\delta) = \Pr\!\left(|\hat\tau/\text{SE}| > z_{1-\alpha/2} \,\middle|\, \tau = \delta\right) \approx \Phi\!\left(\frac{\delta}{\text{SE}} - z_{1-\alpha/2}\right)" />
      </div>
    ),
    prerequisites: ['normal-distribution'],
    chapterOrigin: 'ch20',
    category: 'design',
  },
  {
    id: 'des-mde',
    displayName: 'Minimum Detectable Effect',
    shortDefinition: 'The smallest true effect a design detects with a given power and significance level.',
    content: (
      <div className="space-y-2">
        <p>The MDE is the threshold that a planned study can reliably clear. It is computed before data collection from the planned sample size and the outcome variance.</p>
        <MathBlock math="\text{MDE} = \left(z_{1-\alpha/2} + z_{1-\beta}\right)\,\text{SE}" />
      </div>
    ),
    prerequisites: ['des-power'],
    chapterOrigin: 'ch20',
    category: 'design',
  },
  {
    id: 'des-icc-clustering',
    displayName: 'Intra-Cluster Correlation and Design Effect',
    shortDefinition: 'The share of outcome variance between clusters, and the resulting variance inflation factor for cluster randomization.',
    content: (
      <div className="space-y-2">
        <p>Students in the same cluster share experiences, so their outcomes correlate. The design effect scales the variance of an estimate relative to individual randomization of the same total size.</p>
        <MathBlock math="\text{DE} = 1 + (m-1)\rho_{\text{ICC}}" />
      </div>
    ),
    prerequisites: ['des-unit-of-assignment'],
    chapterOrigin: 'ch20',
    category: 'design',
  },
  {
    id: 'des-stratification',
    displayName: 'Stratification and Baseline Adjustment',
    shortDefinition: 'Using pre-treatment information, through randomization within blocks or through covariate adjustment, to reduce the variance of the effect estimate.',
    content: (
      <div className="space-y-2">
        <p>Stratified randomization balances known predictors across arms. Covariate adjustment removes predictable outcome variation after the fact. Both need a covariate measured before treatment that is not itself affected by treatment.</p>
        <MathBlock math="\text{Var}_{\text{adj}} \approx (1-\rho^{2})\,\text{Var}_{\text{diff}}" />
      </div>
    ),
    prerequisites: [],
    chapterOrigin: 'ch20',
    category: 'design',
  },
  {
    id: 'des-pre-analysis-plan',
    displayName: 'Pre-Analysis Plan',
    shortDefinition: 'A written, dated statement of the estimand, primary outcome, estimator and analysis choices fixed before treatment is delivered.',
    content: (
      <div className="space-y-2">
        <p>A pre-analysis plan limits the researcher degrees of freedom that inflate false positives. It names one primary outcome and labels all other outcomes as exploratory, and it sets the sample size and the clustering structure in advance.</p>
      </div>
    ),
    prerequisites: ['des-mde'],
    chapterOrigin: 'ch20',
    category: 'design',
  },
]

export const formulas: FormulaEntry[] = [
  {
    name: 'Standard error of a two-arm difference in means',
    tex: '\\text{SE}(\\hat\\tau) = \\sigma \\sqrt{\\frac{1}{n_1} + \\frac{1}{n_0}}',
    chapter: 'Ch 20',
    note: 'Assumes independent units, equal variance across arms and a normal approximation.',
  },
  {
    name: 'Minimum detectable effect',
    tex: '\\text{MDE} = \\left(z_{1-\\alpha/2} + z_{1-\\beta}\\right)\\, \\sigma \\sqrt{\\frac{1}{n_1}+\\frac{1}{n_0}}',
    chapter: 'Ch 20',
    note: 'With sigma 10, n 100 per arm, alpha 0.05 and power 0.8, the MDE is about 3.96.',
  },
  {
    name: 'Design effect for cluster randomization',
    tex: '\\text{DE} = 1 + (m-1)\\,\\rho_{\\text{ICC}}',
    chapter: 'Ch 20',
    note: 'Variance inflation relative to individual randomization of the same total size; clusters of 20 with ICC 0.05 give 1.95.',
  },
  {
    name: 'Sample size per arm for a target effect',
    tex: 'n = \\frac{2\\,\\sigma^{2}\\,(z_{1-\\alpha/2}+z_{1-\\beta})^{2}}{\\delta^{2}}',
    chapter: 'Ch 20',
    note: 'Equal arms. Round up to the next whole student; the number grows with the inverse square of the target effect.',
  },
]

export const caseStudies: CaseStudy[] = [
  {
    title: 'Hypothetical: a reminder text across dormitory floors',
    chapter: 'Ch 20',
    summary: 'A hypothetical university randomizes 50 floors of 20 students to receive or not receive a survey reminder. The team assumes an ICC of 0.05 from a pilot. Individual-level power calculations without the design effect would overstate the precision of the study by about 1.4 times in standard error. The numbers are invented for illustration and do not describe any real institution.',
    takeaway: 'Plan the sample size with the design effect and the number of clusters, not with the number of individuals alone.',
  },
  {
    title: 'Hypothetical: a pre-registered outcome list',
    chapter: 'Ch 20',
    summary: 'A hypothetical team lists ten outcomes and tests each at the 5 percent level without a pre-analysis plan. Under independent tests with no true effects, the chance that at least one outcome is significant is about 40 percent. The team then names one primary outcome in a plan and reports the rest as exploratory.',
    takeaway: 'Multiple outcomes multiply the chance of a false finding. A pre-analysis plan with one primary outcome keeps the headline result honest.',
  },
]
