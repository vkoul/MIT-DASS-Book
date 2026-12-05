import type { QuizQuestion, Flashcard, ConceptDefinition, FormulaEntry, CaseStudy } from '../types'
import { MathBlock } from '../../components/content/MathBlock'

export const quiz: QuizQuestion[] = [
  {
    id: 'ch14-q1',
    question: 'For a unit i, the individual causal effect in the potential-outcomes framework is:',
    options: [
      { id: 'a', text: 'Y_i(1) − Y_i(0)' },
      { id: 'b', text: 'The mean of Y among treated units minus the mean of Y among control units' },
      { id: 'c', text: 'Y_i(1) divided by Y_i(0)' },
      { id: 'd', text: 'The regression coefficient on D_i in a model fitted to the observed data' },
    ],
    correctId: 'a',
    explanation: 'The individual effect is the difference between the outcome the unit would have with treatment and the outcome it would have without it. Option b is tempting because it is how the effect is usually estimated, but it is a difference of group means, which estimates the average effect under assumptions, not the unit-level effect itself. Option d is also an estimate, not a definition.',
  },
  {
    id: 'ch14-q2',
    question: 'Which statement correctly explains why random assignment supports a causal comparison?',
    options: [
      { id: 'a', text: 'Random assignment makes the treated and control groups the same size, so the comparison is exact' },
      { id: 'b', text: 'Random assignment makes treatment independent of the potential outcomes, so the difference in means is unbiased for the average effect in the sample' },
      { id: 'c', text: 'Random assignment guarantees that every covariate is balanced in every trial' },
      { id: 'd', text: 'Random assignment from a large population ensures that the effect found is causal for everyone' },
    ],
    correctId: 'b',
    explanation: 'Independence of assignment from potential outcomes is what removes selection, and it gives unbiasedness of the difference in means over the randomization. Option a is wrong because equal group sizes are not needed for causal identification. Option c is tempting but false: balance holds only in expectation, so single trials can be imbalanced. Option d confuses random sampling with random assignment; sampling affects generalization, not the causal comparison.',
  },
  {
    id: 'ch14-q3',
    question: 'In a trial with noncompliance, the intent-to-treat (ITT) effect is:',
    options: [
      { id: 'a', text: 'The mean outcome among people who actually received treatment minus the mean among those who did not' },
      { id: 'b', text: 'The difference in mean outcomes between the groups as assigned, whatever treatment they actually took' },
      { id: 'c', text: 'The average effect for compliers only' },
      { id: 'd', text: 'Always equal to the average treatment effect in the population' },
    ],
    correctId: 'b',
    explanation: 'The ITT compares groups by assignment, so it keeps randomization intact and measures the effect of offering treatment. Option a is tempting because it looks like the treatment effect, but it compares people chosen by their own behavior and breaks randomization. Option c describes the Wald or IV target under assumptions, not the ITT. Option d is false in general, because the ITT is diluted by noncompliance.',
  },
  {
    id: 'ch14-q4',
    question: 'In a trial with 100 units per arm, the treatment arm has a treatment take-up of 80% and the control arm has 10%. The ITT on the outcome is 2.0. The Wald ratio is:',
    options: [
      { id: 'a', text: '2.0' },
      { id: 'b', text: '0.7' },
      { id: 'c', text: '2.857 (the ITT divided by the first stage of 0.70)' },
      { id: 'd', text: '8.0 (the ITT divided by the take-up in the treatment arm)' },
    ],
    correctId: 'c',
    explanation: 'The first stage is 0.80 − 0.10 = 0.70, and the Wald ratio is 2.0 / 0.70 ≈ 2.857. Option a is the ITT itself, which is the effect of assignment, not the complier effect. Option d is tempting but divides by the wrong quantity: the first stage is the difference in take-up between arms, not the take-up in one arm.',
  },
  {
    id: 'ch14-q5',
    question: 'In randomization inference for the sharp null of no effect, the two-sided p-value is best described as:',
    options: [
      { id: 'a', text: 'The probability that a normal distribution with the sample variance exceeds the observed difference' },
      { id: 'b', text: 'The share of all possible treatment assignments that produce a difference in means at least as extreme in absolute value as the observed one, with outcomes held fixed' },
      { id: 'c', text: 'The fraction of units whose individual effect is positive' },
      { id: 'd', text: 'One minus the power of the test' },
    ],
    correctId: 'b',
    explanation: 'Under the sharp null, outcomes do not change with assignment, so we can recompute the difference for every assignment the design could have produced. The p-value is the share at least as extreme as the observed one. Option a is tempting because it is the usual textbook test, but it relies on a distributional model that randomization inference does not need. Option d confuses the p-value with power, which is a property of the test across possible true effects.',
  },
]

export const flashcards: Flashcard[] = [
  {
    front: 'What is the fundamental problem of causal inference?',
    back: 'For any unit, only one of the two potential outcomes, Y(1) or Y(0), is ever observed, so the individual effect Y(1) − Y(0) is never directly seen.',
    chapter: 'ch14',
  },
  {
    front: 'Define the average treatment effect (ATE) in a finite population.',
    back: 'ATE = (1/n) Σ [Y_i(1) − Y_i(0)] = Ȳ(1) − Ȳ(0): the average of the individual effects over all units.',
    chapter: 'ch14',
  },
  {
    front: 'Estimand, estimator, estimate: how do they differ?',
    back: 'The estimand is the target quantity defined in the population (for example the ATE). The estimator is the rule applied to data (for example the difference in means). The estimate is the number produced in one sample.',
    chapter: 'ch14',
  },
  {
    front: 'Why is random assignment, not random sampling, what supports a causal comparison?',
    back: 'Random assignment makes treatment independent of potential outcomes, which removes selection bias. Random sampling only helps generalize from the sample to the population.',
    chapter: 'ch14',
  },
  {
    front: 'Under complete randomization, what is the expectation of the difference in means?',
    back: 'Its expectation over the randomization equals the sample ATE, because each unit is treated with probability n1/n and the two terms each average to the mean of the corresponding potential outcome.',
    chapter: 'ch14',
  },
  {
    front: 'Is covariate balance guaranteed in a randomized trial?',
    back: 'No. Balance holds in expectation. In a single trial, a covariate can differ between arms by chance; with n = 100 split evenly, a covariate with SD 1 has a difference in means with SD about 0.2.',
    chapter: 'ch14',
  },
  {
    front: 'What is the intent-to-treat (ITT) effect?',
    back: 'The difference in mean outcomes between units assigned to treatment and units assigned to control, regardless of whether they took the treatment.',
    chapter: 'ch14',
  },
  {
    front: 'What is the Wald ratio?',
    back: 'ITT on the outcome divided by the first stage (the difference in take-up between assignment arms). Under exclusion and monotonicity, it estimates the average effect among compliers.',
    chapter: 'ch14',
  },
  {
    front: 'What does SUTVA require?',
    back: 'The stable unit treatment value assumption: a single version of each treatment, and no interference, so one unit’s outcome depends only on its own treatment status.',
    chapter: 'ch14',
  },
  {
    front: 'What is the sharp null hypothesis in randomization inference?',
    back: 'The treatment has no effect on any unit, so each unit’s observed outcome would be the same under any assignment. This lets us recompute the test statistic for every possible assignment.',
    chapter: 'ch14',
  },
]

export const concepts: ConceptDefinition[] = [
  {
    id: 'exp-potential-outcomes',
    displayName: 'Potential outcomes',
    shortDefinition: 'The two outcomes a unit would have with and without treatment, of which only one is observed.',
    content: (
      <>
        <p>
          For unit <MathBlock inline math="i" />, <MathBlock inline math="Y_i(1)" /> and <MathBlock inline math="Y_i(0)" /> are
          the outcomes under treatment and control. The individual effect is <MathBlock inline math="Y_i(1) - Y_i(0)" />.
          The observed outcome is <MathBlock inline math="D_i Y_i(1) + (1 - D_i) Y_i(0)" />, so one of the two is always missing.
        </p>
      </>
    ),
    prerequisites: [],
    chapterOrigin: 'ch14',
    category: 'causal',
  },
  {
    id: 'exp-ate',
    displayName: 'Average treatment effect (ATE)',
    shortDefinition: 'The mean of the individual causal effects over a population: Ȳ(1) − Ȳ(0).',
    content: (
      <>
        <p>
          The ATE is the estimand for the question &ldquo;on average, what does the treatment do?&rdquo; It is defined for
          the population before any data are collected. It averages individual effects, and it can be non-zero even when
          some units gain nothing.
        </p>
        <MathBlock math="\tau_{\text{ATE}} = \frac{1}{n}\sum_{i=1}^{n}[Y_i(1) - Y_i(0)]" />
      </>
    ),
    prerequisites: ['exp-potential-outcomes'],
    chapterOrigin: 'ch14',
    category: 'causal',
  },
  {
    id: 'exp-random-assignment',
    displayName: 'Random assignment',
    shortDefinition: 'Choosing treatment by a known random device, independent of potential outcomes; it supports causal comparisons.',
    content: (
      <>
        <p>
          Under complete randomization, exactly <MathBlock inline math="n_1" /> units are treated, each subset of that size is equally
          likely, and <MathBlock inline math="P(D_i = 1) = n_1 / n" />. The difference in means is then unbiased for the sample ATE over
          the randomization. Random assignment is distinct from random sampling, which governs generalization.
        </p>
      </>
    ),
    prerequisites: ['exp-potential-outcomes', 'exp-ate'],
    chapterOrigin: 'ch14',
    category: 'design',
  },
  {
    id: 'exp-itt',
    displayName: 'Intent-to-treat (ITT) effect',
    shortDefinition: 'The effect of assignment: the outcome difference between assigned groups, whatever treatment was received.',
    content: (
      <>
        <p>
          The ITT keeps the randomized comparison intact. When take-up is incomplete, the ITT on the outcome is diluted by the first
          stage, <MathBlock inline math="P(D=1 \mid Z=1) - P(D=1 \mid Z=0)" />. Dividing the ITT by that first stage gives the Wald ratio,
          which is the complier effect under exclusion and monotonicity.
        </p>
      </>
    ),
    prerequisites: ['exp-random-assignment'],
    chapterOrigin: 'ch14',
    category: 'causal',
  },
  {
    id: 'exp-sutva',
    displayName: 'SUTVA',
    shortDefinition: 'The stable unit treatment value assumption: one version of treatment and no interference between units.',
    content: (
      <>
        <p>
          SUTVA says that a unit&apos;s potential outcomes depend only on its own treatment. Violations include spillovers to neighbors,
          herd effects, and general-equilibrium changes. When SUTVA fails, the estimand must be redefined at the level where interference
          is contained, such as a cluster.
        </p>
      </>
    ),
    prerequisites: ['exp-potential-outcomes'],
    chapterOrigin: 'ch14',
    category: 'design',
  },
  {
    id: 'exp-randomization-inference',
    displayName: 'Randomization inference',
    shortDefinition: 'Testing the sharp null of no effect by recomputing the statistic over all possible assignments.',
    content: (
      <>
        <p>
          Under the sharp null, the observed outcomes are fixed and only the assignment varies. The p-value is the share of assignments
          whose difference in means is at least as extreme as the observed one. With four units and two treated, the six assignments give
          a smallest possible two-sided p-value of 2/6. The method needs only the randomization, not a model for the outcomes.
        </p>
      </>
    ),
    prerequisites: ['exp-random-assignment'],
    chapterOrigin: 'ch14',
    category: 'inference',
  },
]

export const formulas: FormulaEntry[] = [
  {
    name: 'Average treatment effect',
    tex: '\\tau_{\\text{ATE}} = E[Y_i(1) - Y_i(0)]',
    chapter: 'Ch 14',
    note: 'The estimand for a population; defined before estimation.',
  },
  {
    name: 'Difference in means under complete randomization',
    tex: '\\widehat{\\tau} = \\bar Y_{\\text{treated}} - \\bar Y_{\\text{control}}, \\qquad E[\\widehat{\\tau}] = \\tau_{\\text{ATE}}',
    chapter: 'Ch 14',
    note: 'Unbiased over the randomization, with potential outcomes held fixed.',
  },
  {
    name: 'Wald ratio with noncompliance',
    tex: '\\text{Wald} = \\frac{E[Y \\mid Z=1] - E[Y \\mid Z=0]}{P(D=1 \\mid Z=1) - P(D=1 \\mid Z=0)}',
    chapter: 'Ch 14',
    note: 'Identifies the complier effect under exclusion and monotonicity.',
  },
]

export const caseStudies: CaseStudy[] = [
  {
    title: 'Random lottery for public health insurance (Oregon Health Insurance Experiment)',
    chapter: 'Ch 14',
    summary: 'The State of Oregon allocated a limited number of places in its Medicaid expansion by a lottery, which created randomly assigned groups. Not everyone who won a place enrolled, which is a real instance of noncompliance and of the difference between intent-to-treat and treatment effects on enrollees.',
    takeaway: 'Use the randomized offer as the basis of comparison, and treat enrollment as a choice that needs a separate, assumption-based analysis.',
  },
  {
    title: 'Hypothetical: rent assistance offered by lottery (labelled hypothetical)',
    chapter: 'Ch 14',
    summary: 'A hypothetical housing agency randomly offers assistance to half of its applicants, with 60% of those offered completing the process. This scenario is invented for teaching and does not describe any real program or result.',
    takeaway: 'When a decision concerns offering a program, report the randomized offer effect first and the compliance rate alongside it.',
  },
]
