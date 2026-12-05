import type { QuizQuestion, Flashcard, ConceptDefinition, FormulaEntry, CaseStudy } from '../types'
import { MathBlock } from '../../components/content/MathBlock'

// Independently authored. Aligned to the official course topic (lecture 13).
// The lecture slides are not reproduced here.

export const quiz: QuizQuestion[] = [
  {
    id: 'ch13-q1',
    question: 'A 95% confidence interval for a population mean is [9.162, 11.638]. Which statement is correct?',
    options: [
      { id: 'a', text: 'There is a 95% probability that the true mean lies between 9.162 and 11.638.' },
      { id: 'b', text: 'If the sampling procedure were repeated many times, about 95% of the intervals it produces would contain the true mean.' },
      { id: 'c', text: '95% of the individual packing times lie between 9.162 and 11.638.' },
      { id: 'd', text: 'The sample mean is 95% likely to equal the true mean.' },
    ],
    correctId: 'b',
    explanation: 'Option b is right because a confidence level describes the coverage of the procedure across repeated samples; the true mean is fixed and the interval endpoints are random. Option a is tempting but wrong: once the numbers are computed, the true mean is either inside or outside, so no probability statement about this single interval is licensed. Option c confuses the interval for the mean with the spread of the data.',
  },
  {
    id: 'ch13-q2',
    question: 'For a two-sided test of H0: mu = 10, the p-value is 0.51. What does this mean?',
    options: [
      { id: 'a', text: 'The probability that H0 is true is 0.51.' },
      { id: 'b', text: 'If H0 were true, a statistic at least as extreme as the one observed would occur about 51% of the time.' },
      { id: 'c', text: 'The true mean is 51% of the way between 9 and 11.' },
      { id: 'd', text: 'The effect is large, because the p-value is above one half.' },
    ],
    correctId: 'b',
    explanation: 'Option b is the definition: the p-value is computed assuming H0 is true, so it cannot also be the probability that H0 is true. Option a is the tempting misreading, and it is wrong because the p-value is not a posterior probability. Option d is wrong because a large p-value means the data are consistent with the null, not that the effect is large.',
  },
  {
    id: 'ch13-q3',
    question: 'Holding everything else fixed, which change increases the power of a two-sided z test?',
    options: [
      { id: 'a', text: 'Lowering the significance level alpha from 0.05 to 0.01' },
      { id: 'b', text: 'Increasing the sample size n' },
      { id: 'c', text: 'Increasing the noise sigma' },
      { id: 'd', text: 'Testing a smaller true effect' },
    ],
    correctId: 'b',
    explanation: 'Increasing n shrinks the standard error sigma/sqrt(n), which pushes the rejection boundary toward the null and makes a true effect easier to detect, so option b is right. Option a is tempting but wrong: a stricter alpha lowers power, because the rejection region is smaller. Option c is wrong because more noise lowers power, and option d is wrong because a smaller effect is harder to detect.',
  },
  {
    id: 'ch13-q4',
    question: 'An analyst checks a true-null experiment 20 times and stops at the first p below 0.05. Under a single pre-specified test, the false positive rate would be 0.05. Roughly what is the false positive rate with this stopping rule?',
    options: [
      { id: 'a', text: 'About 0.05, because each look still uses a 5% test' },
      { id: 'b', text: 'About 0.25, because the repeated looks give many chances to cross the threshold' },
      { id: 'c', text: 'About 0.00, because the data are noise and cannot cross the threshold' },
      { id: 'd', text: 'About 0.95, because the confidence level is 95%' },
    ],
    correctId: 'b',
    explanation: 'Option b is right: the 5% level applies to one planned look, and stopping at the first significant result among 20 looks inflates the overall error rate to roughly one in four in simulation. Option a is the tempting mistake of treating each look as a separate fixed test. Option d confuses the confidence level with the error rate of the stopping rule.',
  },
  {
    id: 'ch13-q5',
    question: 'With n = 1,000,000, a true difference of 0.01 standard deviations gives a z statistic of 10. Which conclusion is best supported?',
    options: [
      { id: 'a', text: 'The effect is large and important, because the p-value is tiny.' },
      { id: 'b', text: 'The effect is statistically detectable, but its size should be judged against a practical threshold, using the estimated effect and its interval.' },
      { id: 'c', text: 'The test is invalid, because such a large sample cannot be analysed.' },
      { id: 'd', text: 'The effect is zero, because a large sample always shows no difference.' },
    ],
    correctId: 'b',
    explanation: 'Option b is right: with a huge sample, even a trivially small effect is statistically significant, so significance alone says nothing about importance. Option a is the tempting error that equates a small p-value with a large effect. Option d is wrong because a large sample is precisely what makes small effects detectable, not undetectable.',
  },
]

export const flashcards: Flashcard[] = [
  {
    front: 'What is the formula for a 95% t-based confidence interval for a mean?',
    back: 'Xbar plus or minus t(0.975, n-1) times S/sqrt(n). The t critical value is used because sigma is estimated by S.',
    chapter: 'ch13',
  },
  {
    front: 'What does 95% coverage mean?',
    back: 'A property of the procedure: across many repeated samples, about 95% of the intervals it produces contain the fixed true value. It is not a probability statement about one computed interval.',
    chapter: 'ch13',
  },
  {
    front: 'What is the estimand, estimator and estimate in a sample mean study?',
    back: 'Estimand: the population mean mu. Estimator: the rule Xbar and S computed from the sample. Estimate: the numbers obtained from one particular sample.',
    chapter: 'ch13',
  },
  {
    front: 'What is a p-value?',
    back: 'The probability, computed assuming the null hypothesis is true, of a test statistic at least as extreme as the observed one. It is not the probability that the null is true.',
    chapter: 'ch13',
  },
  {
    front: 'What is the duality between a 95% confidence interval and a two-sided 5% test?',
    back: 'A value mu0 lies inside the 95% interval exactly when the two-sided 5% test does not reject H0: mu = mu0.',
    chapter: 'ch13',
  },
  {
    front: 'What is a Type I error and what is a Type II error?',
    back: 'Type I: rejecting a true null, with probability alpha. Type II: failing to reject a false null, with probability beta.',
    chapter: 'ch13',
  },
  {
    front: 'What is power?',
    back: 'The probability of rejecting the null when a specified true effect exists, equal to 1 minus the Type II error probability. It depends on the effect, sigma, n and alpha.',
    chapter: 'ch13',
  },
  {
    front: 'Give the approximate minimum detectable effect for a two-sided z test at alpha = 0.05 and 80% power.',
    back: 'MDE is about (1.96 + 0.8416) times sigma/sqrt(n). For sigma = 2 and n = 16 this is about 1.40.',
    chapter: 'ch13',
  },
  {
    front: 'Why does using z = 1.96 instead of a t critical value understate uncertainty?',
    back: 'Because sigma is estimated, the t distribution has heavier tails. With n = 25, the z-based interval covers about 0.94 instead of 0.95.',
    chapter: 'ch13',
  },
  {
    front: 'What is optional stopping and why is it a problem?',
    back: 'Checking results repeatedly and stopping at the first significant p-value. Each look is another chance to cross the threshold, so with 20 looks the false positive rate is about 0.25 rather than 0.05.',
    chapter: 'ch13',
  },
]

export const concepts: ConceptDefinition[] = [
  {
    id: 'inf-confidence-interval',
    displayName: 'Confidence Interval',
    shortDefinition: 'A pair of sample-based endpoints built by a procedure that captures the fixed true value with a stated long-run frequency.',
    content: (
      <div>
        <p>
          A 95% confidence interval for a mean is <MathBlock inline math="\bar{X} \pm t_{0.975,\,n-1}\,S/\sqrt{n}" />.
          The endpoints are random because they depend on the sample; the true mean is not. The 95% describes the
          procedure&apos;s coverage across repeated samples under the stated assumptions.
        </p>
      </div>
    ),
    prerequisites: [],
    chapterOrigin: 'ch13',
    category: 'inference',
  },
  {
    id: 'inf-coverage',
    displayName: 'Coverage',
    shortDefinition: 'The long-run fraction of intervals from a procedure that contain the true parameter value.',
    content: (
      <div>
        <p>
          Coverage is a property of a procedure, not of a single interval. A procedure with 95% coverage produces
          intervals that contain the truth in 95% of repeated samples. Coverage can fall below its nominal level when
          the assumptions fail or when the critical value ignores estimated variance; with n = 25 and a z critical
          value, normal-model coverage is about 0.94.
        </p>
      </div>
    ),
    prerequisites: ['inf-confidence-interval'],
    chapterOrigin: 'ch13',
    category: 'inference',
  },
  {
    id: 'inf-hypothesis-test',
    displayName: 'Hypothesis Test',
    shortDefinition: 'A rule that compares a fixed null value with data, using a test statistic and its null distribution.',
    content: (
      <div>
        <p>
          A test fixes a null hypothesis <MathBlock inline math="H_0" /> and an alternative{' '}
          <MathBlock inline math="H_1" /> before looking at the data, then computes a statistic such as{' '}
          <MathBlock inline math="t = (\bar{x} - \mu_0)/(s/\sqrt{n})" />. Rejection means the data are unlikely under{' '}
          <MathBlock inline math="H_0" />; failure to reject means the data do not rule it out.
        </p>
      </div>
    ),
    prerequisites: ['inf-confidence-interval'],
    chapterOrigin: 'ch13',
    category: 'inference',
  },
  {
    id: 'inf-p-value',
    displayName: 'P-Value',
    shortDefinition: 'The probability, assuming the null is true, of a test statistic at least as extreme as the observed one.',
    content: (
      <div>
        <p>
          For a two-sided test, <MathBlock inline math="p = \Pr(|T| \ge |t_{\text{obs}}| \mid H_0)" />. A small p-value
          says the data are surprising under the null. It is not the probability that the null is true, and it does
          not measure the size of an effect.
        </p>
      </div>
    ),
    prerequisites: ['inf-hypothesis-test'],
    chapterOrigin: 'ch13',
    category: 'inference',
  },
  {
    id: 'inf-power',
    displayName: 'Power',
    shortDefinition: 'The probability that a test rejects the null when a specified true effect is present.',
    content: (
      <div>
        <p>
          Power is <MathBlock inline math="1 - \beta" />, one minus the Type II error probability, evaluated at a given
          true effect. For a z test with known sigma and a true difference delta, power rises with delta, with the
          sample size n, and with a looser significance level alpha. A worked case: with sigma = 2, n = 16 and
          delta = 1, power is about 0.516.
        </p>
      </div>
    ),
    prerequisites: ['inf-hypothesis-test'],
    chapterOrigin: 'ch13',
    category: 'design',
  },
  {
    id: 'inf-optional-stopping',
    displayName: 'Optional Stopping',
    shortDefinition: 'Repeatedly checking a test and stopping at the first significant result, which inflates the false positive rate.',
    content: (
      <div>
        <p>
          A test planned for one look has a 5% false positive rate. Checking 20 equally spaced times and stopping at the
          first p below 0.05 gives a false positive rate of roughly 0.25 in simulation. Remedies are a fixed sample size,
          a pre-registered plan, or a sequential method that spends the error rate across looks.
        </p>
      </div>
    ),
    prerequisites: ['inf-p-value'],
    chapterOrigin: 'ch13',
    category: 'design',
  },
  {
    id: 'inf-practical-significance',
    displayName: 'Practical Significance',
    shortDefinition: 'Whether an estimated effect is large enough to matter for a decision, which is a separate question from statistical significance.',
    content: (
      <div>
        <p>
          With a sample of one million and a true difference of 0.01 standard deviations, the z statistic is 10 and the
          test is overwhelmingly significant, yet the effect may be negligible. Report the estimate and its interval,
          and judge them against a threshold set in advance.
        </p>
      </div>
    ),
    prerequisites: ['inf-p-value'],
    chapterOrigin: 'ch13',
    category: 'inference',
  },
]

export const formulas: FormulaEntry[] = [
  {
    name: 'Two-sided t confidence interval for a mean',
    tex: '\\bar{X} \\pm t_{1-\\alpha/2,\\,n-1}\\,\\frac{S}{\\sqrt{n}}',
    chapter: 'Ch 13',
    note: 'Assumes i.i.d. observations and approximately normal data; the t critical value accounts for estimating sigma.',
  },
  {
    name: 'One-sample t statistic',
    tex: 't = \\frac{\\bar{x} - \\mu_0}{s/\\sqrt{n}}',
    chapter: 'Ch 13',
    note: 'Compared with a t distribution with n - 1 degrees of freedom under H0.',
  },
  {
    name: 'Approximate power of a two-sided z test',
    tex: '\\text{Power}(\\delta) \\approx \\Phi\\!\\left(\\frac{\\delta}{\\sigma/\\sqrt{n}} - z_{1-\\alpha/2}\\right)',
    chapter: 'Ch 13',
    note: 'One-tail approximation; the exact value adds the lower rejection region, which is negligible when delta is positive.',
  },
]

export const caseStudies: CaseStudy[] = [
  {
    title: 'Hypothetical: a warehouse packing-time audit (synthetic numbers)',
    chapter: 'Ch 13',
    summary: 'A manager samples 25 packing jobs, finds a sample mean of 10.4 minutes and a sample standard deviation of 3.0 minutes, and builds a 95% interval of [9.162, 11.638] minutes. The two-sided p-value for the 10-minute benchmark is about 0.51. This case is hypothetical and the numbers were chosen for teaching.',
    takeaway: 'The interval and the test agree: 10 minutes is plausible. Neither result shows the benchmark is right, and the manager should report the interval rather than a bare verdict.',
  },
]
