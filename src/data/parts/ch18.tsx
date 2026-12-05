import type { QuizQuestion, Flashcard, ConceptDefinition, FormulaEntry, CaseStudy } from '../types'
import { MathBlock } from '../../components/content/MathBlock'

export const quiz: QuizQuestion[] = [
  {
    id: 'ch18-q1',
    question: 'In a sharp regression discontinuity design with the running variable X shifted so the cutoff is zero, how is the treatment indicator D defined?',
    options: [
      { id: 'a', text: 'D = 1 if X is at or above the cutoff, and 0 otherwise' },
      { id: 'b', text: 'D = 1 with probability one half for every unit' },
      { id: 'c', text: 'D equals X itself' },
      { id: 'd', text: 'D = 1 if X is below the cutoff, and 0 otherwise' },
    ],
    correctId: 'a',
    explanation: 'In a sharp design, treatment is a deterministic function of the running variable: every unit at or above the cutoff is treated. Option d reverses the direction, so the treated group would be the one below the threshold. Option b describes a randomized experiment, where assignment is not tied to a running variable.',
  },
  {
    id: 'ch18-q2',
    question: 'The sharp RD estimand is best described as:',
    options: [
      { id: 'a', text: 'The average treatment effect across all units in the sample' },
      { id: 'b', text: 'The difference between the one-sided limits of E[Y | X = x] as x approaches the cutoff from above and from below' },
      { id: 'c', text: 'The slope of Y on X fitted over the whole range of X' },
      { id: 'd', text: 'The ratio of the treated mean to the untreated mean' },
    ],
    correctId: 'b',
    explanation: 'The estimand is the jump in the conditional mean at the cutoff, written as a difference of one-sided limits. Under continuity it equals the effect for units exactly at the cutoff, so it is local. Option a describes a global average effect, which an RD design does not identify. Option c describes a global slope, which ignores the cutoff entirely.',
  },
  {
    id: 'ch18-q3',
    question: 'Students who retake an exam until they reach the scholarship cutoff are most directly a threat to which assumption?',
    options: [
      { id: 'a', text: 'Sharp assignment, because treatment is deterministic' },
      { id: 'b', text: 'No precise manipulation of the running variable' },
      { id: 'c', text: 'No interference between units (SUTVA)' },
      { id: 'd', text: 'Normality of the outcome errors' },
    ],
    correctId: 'b',
    explanation: 'When units can control the running variable well enough to sort across the cutoff, the units just above it differ systematically from those just below. Option a is about the treatment rule, which is not affected by retaking the test. Option d concerns the error distribution, which the local estimator does not require to be normal.',
  },
  {
    id: 'ch18-q4',
    question: 'In the hypothetical six-point worked example, the left-side intercept is 11.5 and the right-side intercept is 89/6, about 14.83. What is the estimated jump at the cutoff?',
    options: [
      { id: 'a', text: 'About 3.33, which is 10/3' },
      { id: 'b', text: 'Exactly 3.5' },
      { id: 'c', text: 'About 11.5, the left intercept' },
      { id: 'd', text: 'About 14.83, the right intercept' },
    ],
    correctId: 'a',
    explanation: 'The estimate is the right intercept minus the left intercept: 89/6 minus 23/2 equals 89/6 minus 69/6, which is 20/6 = 10/3 = 3.33. Option d forgets the subtraction and reports one side\'s limit, not the difference. Option c reports the left side alone, which is the other limit.',
  },
  {
    id: 'ch18-q5',
    question: 'Which statement about the bandwidth h in local linear RD is correct?',
    options: [
      { id: 'a', text: 'A narrower bandwidth lowers bias but raises variance, because fewer observations remain' },
      { id: 'b', text: 'A narrower bandwidth raises bias and lowers variance' },
      { id: 'c', text: 'Narrowing the bandwidth lowers both bias and variance' },
      { id: 'd', text: 'The bandwidth affects only the standard errors, never the point estimate' },
    ],
    correctId: 'a',
    explanation: 'Near the cutoff the curves are closer to linear, so a narrow window reduces the bias of the straight-line approximation, but fewer observations make the estimate noisier. In the chapter\'s cubic example, halving the bandwidth cuts the bias by a factor of eight. Option d is wrong because the bandwidth changes the point estimate itself.',
  },
]

export const flashcards: Flashcard[] = [
  {
    front: 'What is the running variable in a regression discontinuity design?',
    back: 'The pre-treatment variable X whose value, relative to a fixed cutoff c, determines who receives treatment. For example, an entrance score that decides scholarship eligibility.',
    chapter: 'ch18',
  },
  {
    front: 'How is the sharp RD treatment indicator defined after shifting the cutoff to zero?',
    back: 'D = 1 if X is greater than or equal to 0, and D = 0 otherwise. Treatment is a deterministic function of the running variable.',
    chapter: 'ch18',
  },
  {
    front: 'What is the sharp RD estimand?',
    back: 'The jump in the conditional mean at the cutoff: the limit of E[Y | X = x] as x approaches zero from above, minus the limit as x approaches zero from below. Under continuity it equals E[Y(1) - Y(0) | X = 0].',
    chapter: 'ch18',
  },
  {
    front: 'What is the continuity assumption in RD?',
    back: 'The conditional mean curves of the potential outcomes, m_0(x) and m_1(x), are continuous at the cutoff. Nothing else changes discontinuously at the threshold except treatment.',
    chapter: 'ch18',
  },
  {
    front: 'Why is the RD effect local?',
    back: 'It identifies the effect for units with the running variable at the cutoff. Because estimation uses only observations near the cutoff, the result need not describe units far from it.',
    chapter: 'ch18',
  },
  {
    front: 'How is the local linear RD estimate computed?',
    back: 'Choose a bandwidth h, keep observations with |X| at most h, fit a weighted line on each side of the cutoff, and take the difference of the two intercepts at zero.',
    chapter: 'ch18',
  },
  {
    front: 'What is the bias-variance trade-off in the bandwidth?',
    back: 'A narrow bandwidth reduces bias from curvature inside the window but leaves fewer observations, so variance rises. A wide bandwidth lowers variance but the straight-line approximation can be biased.',
    chapter: 'ch18',
  },
  {
    front: 'What does a density test check in an RD design?',
    back: 'Whether the distribution of the running variable has a jump at the cutoff. A jump can signal manipulation, because units may have sorted to one side. McCrary (2008) proposed a standard test.',
    chapter: 'ch18',
  },
  {
    front: 'What is a placebo cutoff check?',
    back: 'Running the same estimator at a point where no treatment changes. The estimate should be close to zero. A large placebo estimate suggests the curves are not smooth or the design is misspecified.',
    chapter: 'ch18',
  },
  {
    front: 'Why are high-order global polynomials discouraged in RD?',
    back: 'They make the estimated jump depend heavily on the polynomial degree and use information far from the cutoff. Local linear regression within a bandwidth is the usual safer default, as Gelman and Imbens (2019) argue.',
    chapter: 'ch18',
  },
]

export const concepts: ConceptDefinition[] = [
  {
    id: 'rd-running-variable',
    displayName: 'Running Variable',
    shortDefinition: 'A pre-treatment variable whose value relative to a cutoff determines treatment in a regression discontinuity design.',
    content: (
      <div className="space-y-2">
        <p>
          The running variable X is observed before treatment and is used to assign it. Examples include an entrance score,
          an age, or a vote margin. Subtracting the cutoff makes the threshold zero:
        </p>
        <MathBlock math="X_i^{*} = X_i - c, \qquad D_i = \mathbf{1}\{X_i^{*} \ge 0\}" />
        <p>
          Units far from the cutoff are generally not comparable with each other, so the design uses only the region near the cutoff.
        </p>
      </div>
    ),
    prerequisites: [],
    chapterOrigin: 'ch18',
    category: 'design',
  },
  {
    id: 'rd-cutoff',
    displayName: 'Cutoff',
    shortDefinition: 'The fixed threshold on the running variable at which treatment status changes.',
    content: (
      <div className="space-y-2">
        <p>
          The cutoff c is known to the analyst and fixed in advance. In a sharp design every unit at or above c receives
          treatment and no unit below c does. Shifting the running variable so that c = 0 simplifies notation without
          loss of generality.
        </p>
      </div>
    ),
    prerequisites: ['rd-running-variable'],
    chapterOrigin: 'ch18',
    category: 'design',
  },
  {
    id: 'rd-sharp-design',
    displayName: 'Sharp Regression Discontinuity',
    shortDefinition: 'An RD design in which crossing the cutoff changes treatment status for every unit, with no exceptions.',
    content: (
      <div className="space-y-2">
        <p>
          With sharp assignment the treatment indicator is a deterministic function of the running variable. The estimand is the jump
          in the conditional mean of the outcome at the cutoff:
        </p>
        <MathBlock math="\tau_{SRD} = \lim_{x \downarrow 0} E[Y \mid X = x] - \lim_{x \uparrow 0} E[Y \mid X = x]" />
        <p>
          The fuzzy design, where the cutoff changes only the probability of treatment, is a separate case that requires an
          instrumental-variables style ratio.
        </p>
      </div>
    ),
    prerequisites: ['rd-cutoff'],
    chapterOrigin: 'ch18',
    category: 'causal',
  },
  {
    id: 'rd-continuity-assumption',
    displayName: 'Continuity Assumption (RD)',
    shortDefinition: 'The assumption that the potential outcome mean curves are continuous at the cutoff, so the observed jump is the treatment effect at the cutoff.',
    content: (
      <div className="space-y-2">
        <p>
          Let m_0(x) and m_1(x) denote the conditional means of the potential outcomes given X = x. Continuity requires:
        </p>
        <MathBlock math="\lim_{x \uparrow 0} m_0(x) = m_0(0), \qquad \lim_{x \downarrow 0} m_1(x) = m_1(0)" />
        <p>
          This is an assumption about unobservables, so it cannot be tested directly. Predetermined covariates that jump at the
          cutoff are evidence against it, and so are manipulation patterns in the running variable.
        </p>
      </div>
    ),
    prerequisites: ['rd-sharp-design'],
    chapterOrigin: 'ch18',
    category: 'causal',
  },
  {
    id: 'rd-bandwidth',
    displayName: 'Bandwidth (RD)',
    shortDefinition: 'The window around the cutoff within which observations are used to fit local lines. It trades bias against variance.',
    content: (
      <div className="space-y-2">
        <p>
          A local linear estimator uses only observations with |X| at most h, often with kernel weights such as the triangular
          weight 1 - |X|/h. A smaller h reduces bias from curvature but leaves fewer points, which increases variance. Good
          practice is to report estimates across several bandwidths.
        </p>
      </div>
    ),
    prerequisites: ['rd-running-variable'],
    chapterOrigin: 'ch18',
    category: 'estimation',
  },
  {
    id: 'rd-manipulation-test',
    displayName: 'Manipulation Test (Density Check)',
    shortDefinition: 'A check for a jump in the density of the running variable at the cutoff, which can signal that units sorted to one side.',
    content: (
      <div className="space-y-2">
        <p>
          If units can influence the running variable, counts may bunch just above the cutoff. Plot a histogram of X around
          the cutoff, and apply a formal density discontinuity test such as McCrary (2008). A smooth density is necessary but
          not sufficient for a valid design, so pair it with covariate balance checks.
        </p>
      </div>
    ),
    prerequisites: ['rd-running-variable'],
    chapterOrigin: 'ch18',
    category: 'design',
  },
]

export const formulas: FormulaEntry[] = [
  {
    name: 'Sharp RD estimand',
    tex: '\\tau_{SRD} = \\lim_{x \\downarrow 0} E[Y \\mid X = x] - \\lim_{x \\uparrow 0} E[Y \\mid X = x]',
    chapter: 'Ch 18',
    note: 'Jump in the conditional mean at the cutoff; under continuity equals E[Y(1) - Y(0) | X = 0].',
  },
  {
    name: 'Local linear RD estimator',
    tex: '\\hat\\tau = \\hat a_{+} - \\hat a_{-}',
    chapter: 'Ch 18',
    note: 'Difference of the weighted intercepts of separate lines fitted within bandwidth h on each side of the cutoff.',
  },
  {
    name: 'Triangular kernel weight',
    tex: 'w_i = 1 - \\frac{|X_i|}{h} \\quad \\text{for } |X_i| \\le h',
    chapter: 'Ch 18',
    note: 'Gives the most weight to observations at the cutoff and zero weight at the edge of the window.',
  },
]

export const caseStudies: CaseStudy[] = [
  {
    title: 'Close U.S. House elections (Lee, 2008)',
    chapter: 'Ch 18',
    summary: 'David Lee used U.S. House elections in which the winning margin of the top two candidates was close to zero. The margin acts as a running variable with a cutoff at zero, which determines who wins. Lee argued that, near a zero margin, which candidate wins is close to as-if random. The chapter does not reproduce estimates from this study.',
    takeaway: 'Use a running variable that the agents cannot precisely control. The credibility of an RD design rests on that claim, and it should be argued, not assumed.',
  },
  {
    title: 'Hypothetical: a scholarship at a score of 70',
    chapter: 'Ch 18',
    summary: 'Hypothetical example, not real data. A university awards a scholarship to first-year students with an entrance score of at least 70. Analysts compare second-year grades for students scoring 65 to 75 and check that prior test history and high-school background change smoothly at the threshold.',
    takeaway: 'Local comparisons near the cutoff are persuasive only when balance and density checks support the continuity assumption. The result describes students near the threshold.',
  },
]
