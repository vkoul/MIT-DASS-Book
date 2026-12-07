import type { QuizQuestion, Flashcard, ConceptDefinition, FormulaEntry, CaseStudy } from '../types'
import { MathBlock } from '../../components/content/MathBlock'

export const quiz: QuizQuestion[] = [
  {
    id: 'ch15-q1',
    question: 'In nonparametric regression, the estimand g(x) = E[Y | X = x] is best described as:',
    options: [
      { id: 'a', text: 'The slope of the best-fitting straight line through the data' },
      { id: 'b', text: 'The average outcome among units whose regressor equals x' },
      { id: 'c', text: 'The single observed outcome closest to x' },
      { id: 'd', text: 'The variance of Y across all values of X' },
    ],
    correctId: 'b',
    explanation: 'The estimand is the conditional mean, the average of Y among units with X equal to x. Option a is wrong because a slope assumes a linear form, which nonparametric regression avoids. Option c confuses one observation with an average. Option d describes spread, not the level of the regression curve.',
  },
  {
    id: 'ch15-q2',
    question: 'Using binning with two bins on [0, 0.5) and [0.5, 1], the bin [0, 0.5) contains outcomes 1, 2, 2. What is the binned estimate on that bin?',
    options: [
      { id: 'a', text: '1.5' },
      { id: 'b', text: '5/3, approximately 1.667' },
      { id: 'c', text: '2' },
      { id: 'd', text: '5' },
    ],
    correctId: 'b',
    explanation: 'The binned estimate is the mean of the outcomes in the bin: (1 + 2 + 2) / 3 = 5/3. Option a is the median-like midpoint of 1 and 2, not the mean of all three values. Option c is the most common outcome, which is not the average. Option d is the sum of the outcomes, which forgets to divide by the count.',
  },
  {
    id: 'ch15-q3',
    question: 'With an Epanechnikov kernel K(u) = 0.75(1 − u²) and bandwidth h, an observation at distance u = 0.8 from x0 receives weight:',
    options: [
      { id: 'a', text: '0.27' },
      { id: 'b', text: '0.75' },
      { id: 'c', text: '0.64' },
      { id: 'd', text: '0' },
    ],
    correctId: 'a',
    explanation: 'Plug in u = 0.8: 0.75(1 − 0.64) = 0.75 × 0.36 = 0.27. Option b is the weight at the center, u = 0, which is the largest possible weight, not the weight at 0.8. Option d is the weight only for distances beyond one bandwidth, which is not the case at u = 0.8.',
  },
  {
    id: 'ch15-q4',
    question: 'Why does a local linear fit usually reduce bias at the edge of the data compared with a kernel average?',
    options: [
      { id: 'a', text: 'It uses a larger bandwidth, which always lowers bias' },
      { id: 'b', text: 'It fits a slope locally, so a sloped regression function is not pulled toward the interior of the window' },
      { id: 'c', text: 'It removes the need to choose a bandwidth' },
      { id: 'd', text: 'It ignores the observations near the boundary' },
    ],
    correctId: 'b',
    explanation: 'At a boundary the window is one-sided, so a kernel average of a sloped function is biased toward the interior. A local linear fit estimates the slope and uses it to correct the fitted value at the boundary. Option a is wrong because a larger bandwidth generally increases smoothing bias, not decreases it. Option c is wrong because the bandwidth still matters. Option d is wrong because the local linear fit uses all points in the window.',
  },
  {
    id: 'ch15-q5',
    question: 'A nonparametric curve looks very wiggly and passes close to every point in the sample. The most likely problem, and the best first response, is:',
    options: [
      { id: 'a', text: 'The bandwidth is too large; increase it further to remove the wiggles' },
      { id: 'b', text: 'The bandwidth is too small, so the estimate follows noise; choose it by cross-validation and check the curve against held-out data' },
      { id: 'c', text: 'The kernel is wrong; switch to a binning estimator with more bins' },
      { id: 'd', text: 'The regression function must be truly that wiggly; report it as is' },
    ],
    correctId: 'b',
    explanation: 'A wiggly curve that tracks every point usually means the window is too small and the estimate is fitting noise, which is high variance. Cross-validation predicts held-out observations and penalizes this overfitting. Option a is the opposite of the right move, since a larger window would smooth more but the wiggles come from too little smoothing. Option c is not a fix, since many bins produce jagged steps. Option d accepts the noise as signal, which is the error the method warns against.',
  },
]

export const flashcards: Flashcard[] = [
  {
    front: 'What is the estimand in nonparametric regression?',
    back: 'The regression function g(x) = E[Y | X = x], the average outcome among units with regressor value x.',
    chapter: 'ch15',
  },
  {
    front: 'What is the difference between an estimand, an estimator, and an estimate?',
    back: 'The estimand is the target quantity, the estimator is the rule applied to data, and the estimate is the number the rule produces from one sample.',
    chapter: 'ch15',
  },
  {
    front: 'What does the binning estimator compute on each bin?',
    back: 'The mean of the outcomes whose regressor falls in that bin. The estimate is a step function that is constant within each bin.',
    chapter: 'ch15',
  },
  {
    front: 'What is the main weakness of the binning estimator?',
    back: 'Its estimates jump when bin edges move, so the answer depends on an arbitrary choice of cutoffs.',
    chapter: 'ch15',
  },
  {
    front: 'What is the Nadaraya-Watson estimator?',
    back: 'A kernel-weighted average of outcomes: the sum of K((X_i − x0)/h) Y_i divided by the sum of K((X_i − x0)/h).',
    chapter: 'ch15',
  },
  {
    front: 'What does the bandwidth h control?',
    back: 'The width of the window around x0 within which observations get positive weight. Small h means a narrow window, less bias, and more variance.',
    chapter: 'ch15',
  },
  {
    front: 'What is a local linear regression estimate?',
    back: 'The fitted intercept from a weighted least squares line centered at x0, where the weights are kernel weights. The intercept is the fitted value at x0.',
    chapter: 'ch15',
  },
  {
    front: 'Why is the Nadaraya-Watson estimator biased at the boundary?',
    back: 'Near the edge the window is one-sided, so a sloped regression function is averaged with points that lie toward the interior, pulling the estimate away from the true value.',
    chapter: 'ch15',
  },
  {
    front: 'Under the leading-order approximation, how does the interior bias of a kernel estimate scale with h?',
    back: 'Proportional to h squared, multiplied by a term that depends on the curvature of m and the density of X.',
    chapter: 'ch15',
  },
  {
    front: 'What is a practical way to choose the bandwidth?',
    back: 'Leave-one-out cross-validation: predict each observation from the others for each candidate bandwidth and choose the bandwidth with the smallest average squared prediction error.',
    chapter: 'ch15',
  },
]

export const concepts: ConceptDefinition[] = [
  {
    id: 'np-conditional-mean',
    displayName: 'Conditional Mean',
    shortDefinition: 'The regression function g(x) = E[Y | X = x], the average outcome among units that share the regressor value x.',
    content: (
      <div className="space-y-2">
        <p>
          The conditional mean summarizes how the average of an outcome changes with a regressor. It is the target of most regression methods, and nonparametric regression estimates it without assuming a particular functional form.
        </p>
        <p>
          The conditional mean is a property of the population, not of a sample. Any estimator is a rule that approximates it from data, so an estimate can be wrong for reasons unrelated to the quality of the estimand.
        </p>
        <MathBlock math="g(x) = E[Y \mid X = x]" />
      </div>
    ),
    prerequisites: [],
    chapterOrigin: 'ch15',
    category: 'regression',
  },
  {
    id: 'np-binning-estimator',
    displayName: 'Binning Estimator',
    shortDefinition: 'Estimate the conditional mean by averaging outcomes within bins of the regressor; the estimate is a step function.',
    content: (
      <div className="space-y-2">
        <p>
          The binning estimator divides the range of x into intervals and reports the mean outcome in each. It is transparent and cheap to compute. Its estimate changes discontinuously at the bin edges, so the answer depends on where the edges are placed.
        </p>
        <p>
          With bins [0, 0.5) and [0.5, 1] and outcomes 1, 2, 2 in the first bin, the estimate on that bin is (1 + 2 + 2)/3 = 5/3.
        </p>
      </div>
    ),
    prerequisites: ['np-conditional-mean'],
    chapterOrigin: 'ch15',
    category: 'regression',
  },
  {
    id: 'np-kernel-smoothing',
    displayName: 'Kernel Smoothing',
    shortDefinition: 'Estimate the conditional mean by a weighted average of outcomes, where weights decline smoothly with distance from the target point.',
    content: (
      <div className="space-y-2">
        <p>
          A kernel function assigns each observation a weight that depends on its scaled distance from the point of interest. The Nadaraya-Watson estimator divides the weighted sum of outcomes by the sum of weights. The result is smooth, and it has no artificial bin edges.
        </p>
        <p>
          The Epanechnikov kernel gives weight 0.75(1 − u²) to observations within one bandwidth and zero weight beyond. This kernel is a common default because its weight vanishes at the edge of the window.
        </p>
      </div>
    ),
    prerequisites: ['np-conditional-mean', 'np-binning-estimator'],
    chapterOrigin: 'ch15',
    category: 'regression',
  },
  {
    id: 'np-local-linear',
    displayName: 'Local Linear Regression',
    shortDefinition: 'Fit a weighted straight line near a point and report its intercept at that point; this corrects the kernel average for slope and reduces boundary bias.',
    content: (
      <div className="space-y-2">
        <p>
          A kernel average implicitly fits a constant near the target point. A local linear fit allows a slope inside the window, which removes the systematic error from a sloped regression function. The fitted intercept is the estimate at the target point.
        </p>
        <p>
          At the boundary the kernel average is pulled toward the interior of the data. The local linear fit corrects this, and with exactly two points in the window it simply interpolates them.
        </p>
      </div>
    ),
    prerequisites: ['np-kernel-smoothing'],
    chapterOrigin: 'ch15',
    category: 'regression',
  },
  {
    id: 'np-bandwidth-tradeoff',
    displayName: 'Bandwidth Bias-Variance Trade-off',
    shortDefinition: 'A wider window lowers variance but raises bias; a narrower window does the reverse. The bandwidth balances the two.',
    content: (
      <div className="space-y-2">
        <p>
          Under the usual smoothness and density conditions, the interior bias of a kernel estimate grows like h squared and the variance falls like one over nh. Mean squared error is their sum, so the best bandwidth depends on the curvature of the regression function, the noise level, and the sample size.
        </p>
        <p>
          These are leading-order approximations. They tell you the direction of each effect and the shape of the trade-off, not an exact error for a finite sample.
        </p>
      </div>
    ),
    prerequisites: ['np-kernel-smoothing'],
    chapterOrigin: 'ch15',
    category: 'regression',
  },
  {
    id: 'np-boundary-bias',
    displayName: 'Boundary Bias and Extrapolation',
    shortDefinition: 'Near the edge of the data the kernel average is biased toward the interior, and beyond the data there is nothing to average.',
    content: (
      <div className="space-y-2">
        <p>
          Near an edge, the window is one-sided and the kernel estimate carries a bias of first order in h that depends on the slope of the regression function. Beyond the range of the data, a window contains no observations, so the estimate is undefined or defaults to a value that carries no information.
        </p>
        <p>
          Diagnose the problem by counting the observations inside each window and by marking regions where that count is small. Do not interpret a curve outside the observed range.
        </p>
      </div>
    ),
    prerequisites: ['np-kernel-smoothing', 'np-local-linear'],
    chapterOrigin: 'ch15',
    category: 'regression',
  },
  {
    id: 'np-ks-test',
    displayName: 'Kolmogorov-Smirnov Test',
    shortDefinition: 'A test that two samples come from the same distribution, using the largest vertical gap between their empirical CDFs.',
    content: (
      <div className="space-y-2">
        <p>
          The two-sample statistic is the largest absolute gap between the two empirical CDFs. Under the null of equal
          distributions, the scaled statistic has a known distribution that does not depend on the unknown CDF, so one
          table of critical values works for every continuous distribution. The one-sided version drops the absolute
          value and is used to test for first-order stochastic dominance.
        </p>
        <MathBlock math="D_{nm} = \max_x |F_n(x) - G_m(x)|, \qquad \text{reject at 5\% if } D_{nm} > 1.36\sqrt{\tfrac{n+m}{nm}}" />
        <p>
          It compares whole distributions, not only means, so it can detect a change in spread that leaves the mean unchanged.
        </p>
      </div>
    ),
    prerequisites: ['empirical-cdf', 'stochastic-dominance'],
    chapterOrigin: 'ch15',
    category: 'inference',
  },
]

export const formulas: FormulaEntry[] = [
  {
    name: 'Two-sample Kolmogorov-Smirnov statistic',
    tex: 'D_{nm} = \\max_x |F_n(x) - G_m(x)|, \\qquad \\text{reject if } \\sqrt{\\tfrac{nm}{n+m}}\\,D_{nm} > c(\\alpha)',
    chapter: 'Ch 15',
    note: 'c(0.05) is about 1.36 and c(0.01) about 1.63. The one-sided statistic drops the absolute value.',
  },
  {
    name: 'Nadaraya-Watson kernel estimator',
    tex: '\\hat g_h(x_0) = \\frac{\\sum_{i=1}^{n} K\\!\\left(\\frac{X_i - x_0}{h}\\right) Y_i}{\\sum_{i=1}^{n} K\\!\\left(\\frac{X_i - x_0}{h}\\right)}',
    chapter: 'Ch 15',
    note: 'A kernel-weighted average of outcomes. The bandwidth h sets the window width.',
  },
  {
    name: 'Epanechnikov kernel',
    tex: 'K(u) = 0.75\\,(1 - u^2) \\text{ for } |u| \\le 1, \\text{ and } 0 \\text{ otherwise}',
    chapter: 'Ch 15',
    note: 'Constants used in this chapter: the second moment kappa_2 equals 0.2 and the integral of K squared, R(K), equals 0.6.',
  },
  {
    name: 'Leading-order bias and variance of the kernel estimate (interior point)',
    tex: '\\text{Bias} \\approx h^2 \\kappa_2 \\left[\\tfrac{1}{2} g\'\'(x_0) + \\frac{g\'(x_0) f\'(x_0)}{f(x_0)}\\right], \\qquad \\text{Var} \\approx \\frac{\\sigma^2 R(K)}{n h f(x_0)}',
    chapter: 'Ch 15',
    note: 'Leading-order approximations under smoothness, interior-point, and nh going to infinity conditions. Not exact for finite samples.',
  },
]

export const caseStudies: CaseStudy[] = [
  {
    title: 'Hypothetical: Energy Use and Outdoor Temperature',
    chapter: 'Ch 15',
    summary: 'A hypothetical city dataset shows daily energy use that is high in cold and hot weather and lowest near mild temperatures. A straight line reports a near-zero slope and hides the curve. A nonparametric fit reveals the U shape.',
    takeaway: 'When a relationship can bend, a nonparametric curve shows the shape, and the bandwidth decides how much of that shape is trusted.',
  },
  {
    title: 'Hypothetical: Session Length by Age',
    chapter: 'Ch 15',
    summary: 'A hypothetical product dataset with thin samples at the youngest and oldest ages. Kernel averages near those ages are pulled toward the interior, and a local linear smoother with an interval and flagged sparse regions gives a more honest report.',
    takeaway: 'Boundary and sparse-data problems are reported most honestly by showing where the estimate is thin, not by smoothing it into a confident line.',
  },
]
