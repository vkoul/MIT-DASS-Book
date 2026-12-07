import { ChapterLayout } from '../components/content/ChapterLayout'
import { MathBlock } from '../components/content/MathBlock'
import { ExpandableReading } from '../components/content/ExpandableReading'
import { KeyTakeaways } from '../components/content/KeyTakeaways'
import { DecisionScenario } from '../components/content/DecisionScenario'
import { QuizSection } from '../components/content/QuizSection'
import { ConceptLink } from '../components/tooltip/ConceptLink'
import { ProblemSet } from '../components/content/ProblemSet'
import { ChapterBridge } from '../components/content/ChapterBridge'
import { RunningCase } from '../components/content/RunningCase'
import { datasetStats as S } from '../data/datasets/stats'

const box = 'bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4 text-sm'
const boxTitle = 'font-semibold text-sky-900 dark:text-sky-100'

export default function Ch12() {
  return (
    <ChapterLayout title="Estimation: Estimands, Estimators, and Their Properties" subtitle="Module 12">

      {/* ── Independence notice ── */}
      <div className="bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 p-4 rounded-r-lg text-sm">
        <p className="text-amber-900 dark:text-amber-100">
          <strong>Independently authored.</strong> This chapter follows the topics and notation of the official
          course&apos;s lecture 12 (<em>criteria for assessing estimators and frameworks for deriving them</em>), written in
          our own words; the lecture slides are not reproduced here, and this book is not endorsed by MIT. Any numbers are
          exact arithmetic on small made-up examples, results from a simulation with a stated seed, or values from the
          book&apos;s synthetic running datasets; none is a real empirical finding.
        </p>
      </div>

      {/* ── Learning Objectives ── */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-r-lg mt-6">
        <h3 className="font-semibold text-blue-800 dark:text-blue-200">Learning Objectives</h3>
        <ul className="list-disc list-inside text-sm text-blue-700 dark:text-blue-300 mt-2 space-y-1">
          <li>Name the estimand, the estimator and the estimate for a given research question, and say which one is random</li>
          <li>Compute the bias, variance and mean squared error of a small estimator by listing every possible sample</li>
          <li>Show that the mean squared error equals variance plus squared bias</li>
          <li>Explain consistency and use Chebyshev&apos;s inequality to connect mean squared error to consistency</li>
          <li>Derive the bias of the sample maximum for a uniform distribution directly from its PDF</li>
          <li>Construct a method-of-moments estimator and a maximum likelihood estimator for a simple model, including one whose likelihood is flat on an interval</li>
          <li>Compare two unbiased estimators by their variances and state what efficiency means</li>
          <li>List the strengths and weaknesses of maximum likelihood estimators</li>
          <li>Compute a Horvitz-Thompson estimate of a population total under unequal selection probabilities</li>
        </ul>
      </div>

      <ChapterBridge
        builtOn={[
          { to: '/ch9', label: 'Ch 9: Moments', why: 'Bias, variance and MSE are all expectations, and the consistency argument uses Chebyshev’s inequality.' },
          { to: '/ch11', label: 'Ch 11: Sample mean and CLT', why: 'Chapter 11 introduced estimators, unbiasedness and the uniform example that this chapter finishes.' },
        ]}
        leadsTo={[
          { to: '/ch13', label: 'Ch 13: Inference', why: 'Once an estimator is chosen, its sampling distribution turns into confidence intervals and tests.' },
          { to: '/ch16', label: 'Ch 16: The linear model', why: 'OLS is an estimator like any other, judged by the same criteria of bias, variance and consistency.' },
        ]}
      />

      {/* ── Prerequisites ── */}
      <h2>Prerequisites</h2>

      <p>
        This chapter relies on expectation and <ConceptLink conceptId="moment-variance">variance</ConceptLink> rules,
        the binomial model from Chapter 10 (you may recall the{' '}
        <ConceptLink conceptId="bernoulli-distribution">Bernoulli</ConceptLink> distribution), and
        basic facts about the normal distribution. Chapter 11 is the natural companion: it showed that an estimator
        has a <ConceptLink conceptId="clt-sampling-distribution">sampling distribution</ConceptLink>, and this chapter
        tells you how to judge an estimator by that distribution. You will also use the{' '}
        <ConceptLink conceptId="order-statistic">order statistics</ConceptLink> <MathBlock inline math="X_{(1)}" />{' '}
        (the smallest value) and <MathBlock inline math="X_{(n)}" /> (the largest).
      </p>

      <h3>Notation</h3>
      <p>
        As in the lecture, θ is a parameter, Θ is the set of values it can take, and{' '}
        <MathBlock inline math="\hat\theta" /> is an estimator (and also its value on the data). The random sample is{' '}
        <MathBlock inline math="X_1, \ldots, X_n" />, with realizations <MathBlock inline math="x = (x_1, \ldots, x_n)" />,
        and <MathBlock inline math="f(x \mid \theta)" /> is the density or probability function of one observation. Some
        books write <MathBlock inline math="f(x; \theta)" /> or <MathBlock inline math="f_\theta(x)" /> for the same thing.
      </p>

      {/* ── Research question ── */}
      <h2>A Research Question</h2>

      <p>
        A city transport office wants to know the average number of minutes a resident waits for a bus on a
        typical weekday. It cannot ask everyone, so it surveys a random sample of residents. Two things need to
        be settled before any arithmetic: what quantity the office is trying to learn, and how it will turn the
        survey into a number. The first is the <em>estimand</em>. The second is the <em>estimator</em>. Keeping
        them apart is the most useful habit in this chapter.
      </p>

      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-2">Prediction prompt (answer before reading on)</p>
        <p className="text-sm">
          Suppose the office computes the sample mean of waiting times from 30 residents and reports 11.4
          minutes. Which of the following is random before the survey is run: the true population average, the
          sample mean as a rule, or the number 11.4? Write down your answer and a one-sentence reason.
        </p>
      </div>

      {/* ── Three objects ── */}
      <h2>Estimand, Estimator, Estimate</h2>

      <p>
        Intuition first. The <strong>estimand</strong> is the target: a fixed feature of the population that we
        want to learn about, such as the true average waiting time. It is not random, but it is unknown. The{' '}
        <strong>estimator</strong> is a rule, a function of the data, that we will apply to the sample. Before the
        survey it is random, because it depends on which residents happen to be picked. The{' '}
        <strong>estimate</strong> is the number the rule produces from the data we actually saw, such as 11.4.
      </p>

      <p>
        Formally, let <MathBlock inline math="\theta" /> denote the estimand, a population parameter. Let{' '}
        <MathBlock inline math="X_1, \ldots, X_n" /> be the random sample, and let{' '}
        <MathBlock inline math="\hat\theta = g(X_1, \ldots, X_n)" /> be an estimator. An estimate is any realised
        value <MathBlock inline math="\hat\theta(x_1, \ldots, x_n)" />. Order matters: we first choose the estimand,
        then choose an estimator for it, and only then compute an estimate. Judging an estimator is a statement
        about the whole rule across all possible samples, not about the one number we happen to get.
      </p>

      <p>
        Standing assumptions for this chapter, unless stated otherwise: the observations are independent and
        identically distributed (i.i.d.) draws from a population with mean <MathBlock inline math="\mu" /> and
        variance <MathBlock inline math="\sigma^2" />, and the sampling mechanism is known.
      </p>

      {/* ── Properties ── */}
      <h2>Bias, Variance, and Mean Squared Error</h2>

      <p>
        Intuition: a good estimator should be right on average (small bias) and should not swing wildly from
        sample to sample (small variance). Formally, the bias of <MathBlock inline math="\hat\theta" /> is{' '}
        <MathBlock inline math="\text{Bias}(\hat\theta) = E[\hat\theta] - \theta" />. The estimator is{' '}
        <strong>unbiased</strong> for θ if <MathBlock inline math="E(\hat\theta) = \theta" /> for all θ in Θ, so the bias
        is zero whatever the true value is. The variance is{' '}
        <MathBlock inline math="\text{Var}(\hat\theta) = E[(\hat\theta - E\hat\theta)^2]" />.
      </p>

      <div className={box}>
        <p className={boxTitle}>Intuition: bias is where you aim; variance is how much your shots scatter.</p>
        <p className="mt-2"><strong>Picture.</strong> Think of many survey teams each computing the estimator on their own sample. Unbiased means the cloud of their answers is centred on the truth; biased means the whole cloud is shifted to one side.</p>
        <p className="mt-1"><strong>Why it matters.</strong> Bias is a property of the estimator&apos;s distribution, computed with E over all possible samples, so it can be checked by a derivation or a simulation from a known θ, never from one data set.</p>
        <p className="mt-1"><strong>Common mistake.</strong> Treating &quot;unbiased&quot; as &quot;close&quot;. Counterexample: the estimator X₁ (use only the first observation) is unbiased for μ, but its variance σ² never shrinks with n.</p>
      </div>

      <h3>The lecture&apos;s uniform example, finished</h3>
      <p>
        Chapter 11 left two estimators of θ for an i.i.d. sample from{' '}
        <ConceptLink conceptId="uniform-distribution-ab">U[0, θ]</ConceptLink>. For{' '}
        <MathBlock inline math="\hat\theta = 2\bar X_n" />, the properties of expectation do all the work:{' '}
        <MathBlock inline math="E(2\bar X_n) = 2 \cdot \theta/2 = \theta" />, so it is unbiased. For{' '}
        <MathBlock inline math="\hat\theta = X_{(n)}" />, the maximum is not a linear function of the X&apos;s, so the
        lecture computes the expectation directly from the PDF of the maximum. The result is
      </p>
      <MathBlock math="E[X_{(n)}] = \frac{n}{n+1}\,\theta, \qquad \text{Bias}[X_{(n)}] = -\frac{\theta}{n+1}," />
      <p>
        so the maximum is biased downward. That is not surprising: the estimator is always at most θ and equals it with
        probability zero. The deep dive below gives the derivation.
      </p>

      <ExpandableReading title="Deep dive: the PDF and expectation of the sample maximum">
        <p>
          The maximum is at most x exactly when every observation is at most x. By independence,
        </p>
        <MathBlock math="F_{(n)}(x) = P(X_{(n)} \le x) = \prod_{i=1}^n P(X_i \le x) = \Big(\frac{x}{\theta}\Big)^n, \quad 0 \le x \le \theta ." />
        <p>Differentiate to get the PDF, then integrate:</p>
        <MathBlock math="f_{(n)}(x) = \frac{n\,x^{n-1}}{\theta^n}, \qquad E[X_{(n)}] = \int_0^\theta x\,\frac{n\,x^{n-1}}{\theta^n}\,dx = \frac{n}{n+1}\theta ." />
        <p>
          The same route gives <MathBlock inline math="E[X_{(n)}^2] = \frac{n}{n+2}\theta^2" /> and hence{' '}
          <MathBlock inline math="\mathrm{Var}[X_{(n)}] = \frac{n\theta^2}{(n+1)^2(n+2)}" />. The corrected estimator{' '}
          <MathBlock inline math="\frac{n+1}{n}X_{(n)}" /> is unbiased with variance{' '}
          <MathBlock inline math="\frac{\theta^2}{n(n+2)}" />, which falls like 1/n², much faster than the{' '}
          <MathBlock inline math="\theta^2/(3n)" /> of <MathBlock inline math="2\bar X_n" />. Problem 3 below uses these
          formulas.
        </p>
      </ExpandableReading>

      <h3>Two unbiasedness theorems</h3>
      <p>
        <strong>Theorem 1.</strong> For an i.i.d. sample, the sample mean is unbiased for the population mean. The proof
        is the calculation of <MathBlock inline math="E(\bar X_n)" /> in Chapter 11, which used only linearity.
      </p>
      <p>
        <strong>Theorem 2.</strong> For an i.i.d. sample, the sample variance
      </p>
      <MathBlock math="S^2 = \frac{1}{n-1}\sum_{i=1}^n (X_i - \bar X_n)^2" />
      <p>
        is unbiased for the population variance σ². The divisor n − 1, not n, is what makes this true; the worked example
        below shows the failure of dividing by n on a tiny population, and Problem 7 gives the general proof.
      </p>

      <p>
        Combining both ideas, the mean squared error is <MathBlock inline math="\text{MSE}(\hat\theta) = E[(\hat\theta - \theta)^2]" />.
        Its key decomposition follows from adding and subtracting <MathBlock inline math="E\hat\theta" />:
      </p>

      <MathBlock math="\begin{aligned} E[(\hat\theta-\theta)^2] &= E\big[(\hat\theta - E\hat\theta) + (E\hat\theta - \theta)\big]^2 \\ &= E[(\hat\theta-E\hat\theta)^2] + 2(E\hat\theta-\theta)\,E[\hat\theta-E\hat\theta] + (E\hat\theta-\theta)^2 \\ &= \text{Var}(\hat\theta) + \text{Bias}(\hat\theta)^2 \end{aligned}" />

      <p>
        The cross term vanishes because <MathBlock inline math="E[\hat\theta - E\hat\theta] = 0" />, and the last term
        is a constant, so its expectation is itself. The assumption used here is only that the expectations exist.
        For an unbiased estimator the squared-bias term is zero and the MSE is just the variance. The lecture&apos;s point
        is that choosing the estimator with the smallest MSE is an explicit way to trade bias against variance: we may
        accept a little bias for a much lower variance. It is not the only way, but it is a sensible one.
      </p>

      <div className={box}>
        <p className={boxTitle}>Intuition: MSE is the average squared miss, and misses come from both aim and scatter.</p>
        <p className="mt-2"><strong>Picture.</strong> A tight cloud of answers slightly off-centre can sit closer to the truth, on average, than a wide cloud centred exactly on it.</p>
        <p className="mt-1"><strong>Why it works.</strong> Splitting each miss into &quot;distance from the estimator&apos;s own mean&quot; plus &quot;distance from that mean to θ&quot; makes the cross term average to zero, leaving variance plus squared bias.</p>
        <p className="mt-1"><strong>Common mistake.</strong> Always preferring the unbiased estimator. Counterexample: for U[0, θ] with n = 5, the biased maximum has MSE 0.048θ², below the 0.067θ² of the unbiased 2X̄ (Problem 3).</p>
      </div>

      <h3>Worked example: dividing by n versus n minus 1</h3>

      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-2">Worked example (small made-up population)</p>
        <p className="text-sm">
          Let the population take the values 0 and 4, each with probability one half. Then{' '}
          <MathBlock inline math="\mu = 2" /> and <MathBlock inline math="\sigma^2 = \tfrac12(0-2)^2 + \tfrac12(4-2)^2 = 4" />.
          Draw a sample of size <MathBlock inline math="n = 2" /> with replacement. The four equally likely ordered
          samples are (0,0), (0,4), (4,0) and (4,4). Consider two variance estimators:
        </p>
        <MathBlock math="\hat\sigma^2_{\text{biased}} = \frac{1}{n}\sum_i (X_i - \bar X)^2, \qquad \hat\sigma^2_{\text{unbiased}} = \frac{1}{n-1}\sum_i (X_i - \bar X)^2" />
        <p className="text-sm mt-2">
          For (0,0): <MathBlock inline math="\bar X = 0" />, the sum of squares is 0, so both estimates are 0.
          For (0,4): <MathBlock inline math="\bar X = 2" />, the sum of squares is <MathBlock inline math="4 + 4 = 8" />,
          so the biased estimate is <MathBlock inline math="8/2 = 4" /> and the unbiased one is{' '}
          <MathBlock inline math="8/1 = 8" />. The sample (4,0) gives the same numbers, and (4,4) gives 0 again.
        </p>
        <p className="text-sm mt-2">
          Averaging over the four samples: the biased estimator has expectation{' '}
          <MathBlock inline math="(0 + 4 + 4 + 0)/4 = 2" />, which is <MathBlock inline math="\tfrac{1}{2}\sigma^2" />.
          The unbiased estimator has expectation <MathBlock inline math="(0 + 8 + 8 + 0)/4 = 4 = \sigma^2" />.
          This matches the general result <MathBlock inline math="E\big[\sum_i (X_i-\bar X)^2\big] = (n-1)\sigma^2" />,
          so dividing by <MathBlock inline math="n-1" /> removes the bias. The numbers are invented for illustration.
        </p>
      </div>

      <h3>Worked example: the variance of the sample mean</h3>

      <p>
        Using the same population and <MathBlock inline math="n = 2" />, the four sample means are 0, 2, 2 and 4, each
        with probability one quarter. The mean of these is <MathBlock inline math="(0+2+2+4)/4 = 2 = \mu" />, so the
        sample mean is unbiased. Its variance is{' '}
        <MathBlock inline math="\frac{1}{4}\big[(0-2)^2 + (2-2)^2 + (2-2)^2 + (4-2)^2\big] = \frac{1}{4}(4+0+0+4) = 2" />.
        This agrees with the general formula <MathBlock inline math="\text{Var}(\bar X) = \sigma^2/n = 4/2 = 2" />.
      </p>

      <p>
        Notice the order of operations: the sample mean is the estimator, and the value 2 in this sample is an
        estimate that happens to equal the estimand. The variance is a property of the rule across samples.
      </p>

      {/* ── Consistency ── */}
      <h2>Consistency</h2>

      <p>
        Intuition: as the sample grows, a consistent estimator gets arbitrarily close to the estimand. Formally,{' '}
        <MathBlock inline math="\hat\theta_n" /> is consistent for <MathBlock inline math="\theta" /> if, for every{' '}
        <MathBlock inline math="\varepsilon > 0" />, <MathBlock inline math="\Pr(|\hat\theta_n - \theta| > \varepsilon) \to 0" />
        as <MathBlock inline math="n \to \infty" />. This is often written{' '}
        <MathBlock inline math="\operatorname{plim}_{n\to\infty} \hat\theta_n = \theta" /> or{' '}
        <MathBlock inline math="\hat\theta_n \xrightarrow{p} \theta" />. Roughly, the estimator&apos;s whole distribution
        collapses onto the single point θ as n grows. The{' '}
        <ConceptLink conceptId="clt-law-of-large-numbers">Law of Large Numbers</ConceptLink> is exactly the statement
        that the sample mean is consistent for μ.
      </p>

      <div className={box}>
        <p className={boxTitle}>Intuition: with enough data, a consistent estimator cannot stay wrong.</p>
        <p className="mt-2"><strong>Picture.</strong> Plot the sampling distribution for n = 10, 100, 1,000: for the sample maximum of a U[0, θ], the histogram squeezes against θ from below, ever narrower.</p>
        <p className="mt-1"><strong>Why it works.</strong> If both the bias and the variance go to zero, Chebyshev&apos;s inequality (below) forces the probability of any fixed-size miss to zero.</p>
        <p className="mt-1"><strong>Common mistake.</strong> Confusing consistency with unbiasedness. Counterexample: X₁ alone is unbiased but not consistent; the maximum is biased for every n but consistent.</p>
      </div>

      <p>
        A sufficient condition links consistency to the mean squared error. For any <MathBlock inline math="\varepsilon > 0" />,
        Chebyshev&apos;s inequality applied to <MathBlock inline math="\hat\theta_n - \theta" /> gives
      </p>

      <MathBlock math="\Pr(|\hat\theta_n - \theta| \ge \varepsilon) \le \frac{E[(\hat\theta_n - \theta)^2]}{\varepsilon^2} = \frac{\text{MSE}(\hat\theta_n)}{\varepsilon^2}" />

      <p>
        So if <MathBlock inline math="\text{MSE}(\hat\theta_n) \to 0" />, the estimator is consistent. Since MSE is variance
        plus squared bias, it is enough that both the bias and the variance shrink to zero. The sample mean satisfies this
        with <MathBlock inline math="\text{Var}(\bar X) = \sigma^2/n \to 0" /> and no bias, which is the weak law of large
        numbers in disguise. The converse does not hold: an estimator can be consistent while having a bias that
        disappears only slowly, and MSE can be infinite while consistency still holds.
      </p>

      {/* ── Efficiency ── */}
      <h2>Comparing Unbiased Estimators: Efficiency</h2>

      <p>
        The lecture&apos;s definition: given two unbiased estimators <MathBlock inline math="\hat\theta_1" /> and{' '}
        <MathBlock inline math="\hat\theta_2" />, <MathBlock inline math="\hat\theta_1" /> is <strong>more efficient</strong>{' '}
        than <MathBlock inline math="\hat\theta_2" /> if, for a given sample size,{' '}
        <MathBlock inline math="\mathrm{Var}(\hat\theta_1) < \mathrm{Var}(\hat\theta_2)" />. Picture two sampling
        distributions centred on the same θ, one tall and narrow (efficient), one low and wide (inefficient). The
        definition is stated only for unbiased estimators; efficiency can be extended to broader classes, usually by
        comparing MSEs, but we do not need a formal version. In the uniform example, the corrected maximum{' '}
        <MathBlock inline math="\frac{n+1}{n}X_{(n)}" /> is more efficient than <MathBlock inline math="2\bar X_n" /> for
        every n &gt; 1, because <MathBlock inline math="\frac{1}{n(n+2)} < \frac{1}{3n}" />.
      </p>

      <p>
        Another example: for a normal population
        with known variance, the sample mean and the sample median are both unbiased for the centre of symmetry, but
        the mean has smaller variance. The asymptotic relative efficiency of the median relative to the mean is{' '}
        <MathBlock inline math="\tfrac{2}{\pi} \approx 0.637" />, so the median needs roughly 1.57 times as many observations
        to match the mean. This is a standard result; a simulation with a fixed seed in the chapter&apos;s check script reproduces it.
      </p>

      <p>
        The Cramér-Rao bound sets a floor: under regularity conditions, any unbiased estimator of{' '}
        <MathBlock inline math="\theta" /> from <MathBlock inline math="n" /> i.i.d. draws has variance at least{' '}
        <MathBlock inline math="1/(n\,I(\theta))" />, where <MathBlock inline math="I(\theta)" /> is the Fisher information of one
        observation. We state the bound and do not derive it here.
      </p>

      <h3>Other criteria: cost and robustness</h3>
      <p>
        Bias, efficiency, MSE and consistency are the main reasons to prefer one estimator to another, but the lecture
        adds practical ones: how easy the estimator is to compute, and how robust it is to the assumptions we made, that
        is, whether it still does a decent job if we assumed the wrong distribution. For instance, the lecture notes
        that if the model has the middle of the distribution right but misstates the tail probabilities, twice the
        sample median has less bias than twice the sample mean: the median depends only on where the middle of the data
        sits, while the mean is pulled by every value in the tails. The running case below shows the same robustness of
        the median to missing high incomes.
      </p>

      <RunningCase dataset="household" title="Estimating typical income when the richest households refuse">
        <p>
          In the synthetic Riverton survey, {S.household.missingIncome.count} of {S.household.n} households{' '}
          ({(S.household.missingIncome.share * 100).toFixed(1)}%) did not report income, and refusals are concentrated in the top 10%.
          Because the data are synthetic we also know the full truth. Two estimands, two estimators:
        </p>
        <ul className="list-disc list-inside ml-2">
          <li>
            Mean income: true {S.household.missingIncome.meanAll}; the mean of reported incomes is{' '}
            {S.household.missingIncome.meanObserved}, a bias of about &minus;17.6 (&minus;2.1%).
          </li>
          <li>
            Median income: true {S.household.income.median}; the median of reported incomes (computed from the CSV) is
            694.0, a bias of about &minus;4.2 (&minus;0.6%).
          </li>
        </ul>
        <p>
          What this shows: the sample mean&apos;s unbiasedness theorem assumes an i.i.d. sample from the population of
          interest, and non-random refusal breaks that assumption. The median, which only cares about the middle, is
          hurt much less (0.6% versus 2.1%). A bigger survey would not help: the observed mean is
          consistent for the mean of <em>reporters</em>, the wrong target. What it cannot show: the size of refusal
          bias in any real survey, which depends on who refuses and why.
        </p>
      </RunningCase>

      {/* ── Constructing estimators ── */}
      <h2>Constructing Estimators</h2>

      <p>
        The criteria tell us whether an estimator is good once we have one. Where do candidates come from? The lecture
        names two main frameworks, the method of moments and maximum likelihood (we have already met examples of
        both), and a third: think of something clever. The sample maximum for U[0, θ] and the bufflehead population
        guess from earlier lectures are examples of the third kind.
      </p>

      <h3>Method of moments</h3>

      <p>
        The method of moments goes back to Karl Pearson in 1894. The population moments about the origin are{' '}
        <MathBlock inline math="E(X), E(X^2), E(X^3), \ldots" />; the matching sample moments are{' '}
        <MathBlock inline math="\frac1n\sum X_i, \frac1n\sum X_i^2, \frac1n\sum X_i^3, \ldots" />. To estimate one
        parameter, equate the first population moment (a function of the parameter) to the first sample moment, put a
        hat on the parameter, and solve.
      </p>

      <p>
        Intuition: a population moment such as the mean is a function of the parameters, so invert that function
        and replace the population moment with its sample counterpart. Suppose <MathBlock inline math="X" /> is uniform on
        the interval <MathBlock inline math="[0, \theta]" />, with unknown <MathBlock inline math="\theta > 0" />.
        Then <MathBlock inline math="E[X] = \theta/2" />. Setting <MathBlock inline math="\hat\theta/2 = \frac1n\sum X_i" /> gives the
        method-of-moments estimator <MathBlock inline math="\hat\theta_{MM} = \frac2n\sum X_i = 2\bar X" />, the estimator
        from Chapter 11. With k parameters, use the first k moments: each equation is a <em>moment condition</em>, and
        you solve k equations in k unknowns.
      </p>

      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-2">Worked example (made-up sample)</p>
        <p className="text-sm">
          Observe <MathBlock inline math="0.2, 0.5, 0.9, 0.4" />. The sum is 2.0, so <MathBlock inline math="\bar X = 0.5" />
          and the estimate is <MathBlock inline math="\hat\theta_{MM} = 2 \times 0.5 = 1.0" />. Because{' '}
          <MathBlock inline math="E[\hat\theta_{MM}] = 2 \cdot \theta/2 = \theta" />, this estimator is unbiased. Here the
          estimate 1.0 is above the observed maximum 0.9, so it is at least a possible value; in other samples 2X̄ can
          fall below the maximum, an impossible value (Chapter 11, Problem 5).
        </p>
      </div>

      <ExpandableReading title="Deep dive: method of moments with two parameters">
        <p>
          For an i.i.d. sample from a normal distribution with unknown μ and σ², the first two moment conditions are
        </p>
        <MathBlock math="E(X) = \mu = \frac1n\sum X_i, \qquad E(X^2) = \sigma^2 + \mu^2 = \frac1n \sum X_i^2 ." />
        <p>
          Solving gives <MathBlock inline math="\hat\mu = \bar X" /> and{' '}
          <MathBlock inline math="\hat\sigma^2 = \frac1n\sum X_i^2 - \bar X^2 = \frac1n\sum (X_i - \bar X)^2" />. The
          variance estimator divides by n, so it is biased by the factor (n − 1)/n, as the worked example above showed;
          it is still consistent. Method-of-moments estimators are easy to compute and consistent under mild conditions,
          but they are not always efficient and can produce impossible values.
        </p>
      </ExpandableReading>

      <h3>Maximum likelihood</h3>

      <p>
        The idea of maximum likelihood has a long history (it is often credited to Lagrange around 1770, with the
        analytics developed by R. A. Fisher in the early twentieth century). The maximum likelihood estimator of θ is the
        value of the parameter that would most likely have generated the observed sample. The lecture&apos;s picture: draw
        a histogram of the data (the empirical counterpart of a PDF), then overlay several candidate PDFs from an
        assumed family, each with a different parameter value. The parameter of the best-fitting curve is the maximum
        likelihood estimate.
      </p>

      <p>
        Operationally, reinterpret the{' '}
        <ConceptLink conceptId="joint-pdf">joint PDF</ConceptLink> of the sample as a function of the parameter, for the
        data we actually observed. For an{' '}
        <ConceptLink conceptId="iid-random-sample">i.i.d. sample</ConceptLink> the joint PDF is the product of the n
        individual densities, so the <strong>likelihood function</strong> is
      </p>
      <MathBlock math="L(\theta \mid x) = \prod_{i=1}^n f(x_i \mid \theta)," />
      <p>
        and the MLE maximizes it over θ in Θ. Any increasing transformation of L has the same maximizer, so we usually
        maximize the log-likelihood <MathBlock inline math="\ell(\theta) = \sum_i \log f(x_i \mid \theta)" />, which turns
        the product into a sum. The routine is: write the joint PDF, take logs, differentiate with respect to θ, set the
        derivative to zero, and solve (checking that it is a maximum).
      </p>

      <div className={box}>
        <p className={boxTitle}>Intuition: run the model backwards and ask which parameter makes these data least surprising.</p>
        <p className="mt-2"><strong>Picture.</strong> Seven heads in ten tosses: a coin with p = 0.1 would almost never do that, p = 0.5 sometimes would, p = 0.7 does it most often. The likelihood curve over p peaks at 0.7.</p>
        <p className="mt-1"><strong>Why it works.</strong> The likelihood is just the probability (or density) of the observed sample, read as a function of θ; by independence it factors into a product, which the log turns into a sum we can differentiate.</p>
        <p className="mt-1"><strong>Common mistake.</strong> Reading L(θ | x) as the probability that θ is true. It is not a distribution over θ (it need not integrate to one in θ); it ranks parameter values by how well they explain the data.</p>
      </div>

      <p>
        For a Bernoulli sample with <MathBlock inline math="k" /> successes in <MathBlock inline math="n" /> trials,
        the log-likelihood is <MathBlock inline math="\ell(p) = k\log p + (n-k)\log(1-p)" />. Setting the derivative to zero,
        <MathBlock inline math="\ell'(p) = \frac{k}{p} - \frac{n-k}{1-p} = 0" />, which gives <MathBlock inline math="\hat p = k/n" />.
        With <MathBlock inline math="k = 7" /> and <MathBlock inline math="n = 10" />, the estimate is 0.7. For a{' '}
        <ConceptLink conceptId="poisson-distribution">Poisson</ConceptLink> sample the same steps give{' '}
        <MathBlock inline math="\hat\lambda = \bar X_n" /> (Problem 5).
      </p>

      <h3>The lecture&apos;s two uniform examples: maximum likelihood by reasoning</h3>

      <p>
        The lecture also finds MLEs without calculus. <strong>Example 1:</strong>{' '}
        <MathBlock inline math="X_i" /> i.i.d. U[0, θ], with <MathBlock inline math="f(x \mid \theta) = 1/\theta" /> for{' '}
        <MathBlock inline math="0 \le x \le \theta" />. No value of θ below the largest observation can be the MLE, since
        it would make that observation impossible (probability zero). The likelihood is the product of n factors 1/θ when
        every observation lies in [0, θ], which is the same as saying <MathBlock inline math="X_{(n)} \le \theta" />:
      </p>
      <MathBlock math="L(\theta) = \begin{cases} (1/\theta)^n & \text{if } X_{(n)} \le \theta \\ 0 & \text{otherwise.} \end{cases}" />
      <p>
        Graphically, L is zero up to the n-th order statistic, then jumps up and decays like <MathBlock inline math="(1/\theta)^n" />.
        It reaches its maximum at the jump, so <MathBlock inline math="\hat\theta_{MLE} = X_{(n)}" />. MLEs are not
        automatically unbiased: since <MathBlock inline math="E[X_{(n)}] = \tfrac{n}{n+1}\theta" />, this one is biased
        downward. Multiplying by <MathBlock inline math="(n+1)/n" /> removes the bias.
      </p>

      <p>
        <strong>Example 2:</strong> <MathBlock inline math="X_i" /> i.i.d. uniform on{' '}
        <MathBlock inline math="[\theta - \tfrac12, \theta + \tfrac12]" />, density 1 on that interval. The likelihood is 1
        if every observation lies in the interval and 0 otherwise. In order-statistic form, θ can be at most ½ above the
        smallest observation and must be at least the largest observation minus ½:
      </p>
      <MathBlock math="L(\theta) = \begin{cases} 1 & \text{if } X_{(n)} - \tfrac12 \le \theta \le X_{(1)} + \tfrac12 \\ 0 & \text{otherwise.} \end{cases}" />
      <p>
        Picture a window of length 1 centred at θ that must cover all the data: it can slide left or right as long as it
        still covers everything from <MathBlock inline math="X_{(1)}" /> to <MathBlock inline math="X_{(n)}" />, and every
        such position has the same likelihood. So <em>every</em> θ in{' '}
        <MathBlock inline math="[X_{(n)} - \tfrac12,\ X_{(1)} + \tfrac12]" /> is a maximum likelihood estimate: the MLE
        need not be unique (Problem 6).
      </p>

      <h3>Strengths and weaknesses of maximum likelihood</h3>
      <p>
        Favourable properties, as the lecture lists them: (1) if there is an efficient estimator in a class of consistent
        estimators, maximum likelihood will produce it; (2) under regularity conditions, MLEs are asymptotically normal,
        a CLT for MLEs. But it is not always the right thing to do: MLEs can be biased (the uniform maximum), they can be
        hard to compute, and they can be more sensitive than other estimators to a wrong assumption about the underlying
        distribution.
      </p>

      <ExpandableReading title="Deep dive: when maximum likelihood misleads">
        <p>
          Maximum likelihood answers the question &quot;which member of <em>this family</em> fits best?&quot; If the family
          is wrong, the best member can still be a poor description. In the synthetic Riverton survey, clinic visits have
          mean {S.household.clinicVisits.mean} and variance {S.household.clinicVisits.variance}. A Poisson model forces the
          variance to equal the mean; its MLE <MathBlock inline math={`\\hat\\lambda = ${S.household.clinicVisits.mean}`} />{' '}
          predicts a share of zero visits of <MathBlock inline math={`e^{-${S.household.clinicVisits.mean}} \\approx 0.18`} />,
          while the observed share is {S.household.clinicVisits.shareZero}. The mean is right (it is the sample mean), but
          the shape is wrong. A family that allows overdispersion, such as the negative binomial, would fit better. The
          sample mean itself, a method-of-moments estimator, needs no distributional assumption to be unbiased for the
          mean; that is the robustness trade-off in practice.
        </p>
      </ExpandableReading>

      <RunningCase dataset="household" title="Model-based versus model-free estimates of typical income">
        <p>
          Suppose we assume reported incomes are lognormal, so log income is normal with parameters μ and σ². The MLEs
          are the mean of log income and the average squared deviation (dividing by n). From the 1,928 reported incomes
          in the CSV: <MathBlock inline math="\hat\mu = 6.545" /> and <MathBlock inline math="\hat\sigma^2 = 0.357" />. By
          the invariance of MLEs, the estimated median is <MathBlock inline math="e^{\hat\mu} \approx 695.6" /> and the
          estimated mean is <MathBlock inline math="e^{\hat\mu + \hat\sigma^2/2} \approx 831.6" />.
        </p>
        <p>
          The model-free sample median (694.0) and sample mean (832.2) agree closely, a sign the lognormal family fits
          these synthetic incomes well. What this cannot show: either approach fixes the refusal bias from the earlier
          case, because both use only the reporters. A good model of the outcome is not a model of who answers.
        </p>
      </RunningCase>

      {/* ── Unequal probability sampling ── */}
      <h2>Weighted Means Under Unequal Probability Sampling</h2>

      <p>
        Real surveys often select units with unequal probabilities, for example more often from large districts or
        from groups the office wants to hear from more. If unit <MathBlock inline math="i" /> has inclusion probability{' '}
        <MathBlock inline math="\pi_i" />, the Horvitz-Thompson estimator of a population total{' '}
        <MathBlock inline math="Y = \sum_{i=1}^N y_i" /> is
      </p>

      <MathBlock math="\hat Y_{HT} = \sum_{i \in S} \frac{y_i}{\pi_i}" />

      <p>
        Here <MathBlock inline math="S" /> is the set of sampled units. Assumption: every <MathBlock inline math="\pi_i > 0" />, and
        the selection probabilities are known. Unbiasedness follows from writing the sum over all units with
        indicators <MathBlock inline math="I_i" /> that equal 1 when unit <MathBlock inline math="i" /> is sampled:{' '}
        <MathBlock inline math="E[\hat Y_{HT}] = \sum_i E[I_i]\, y_i/\pi_i = \sum_i \pi_i\, y_i/\pi_i = Y" />. Dividing the
        total estimate by the estimated population size gives a weighted mean, which is the usual practical use.
      </p>

      <h3>Worked example: one draw from three units</h3>

      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-2">Worked example (made-up population)</p>
        <p className="text-sm">
          Three units have values <MathBlock inline math="y = (10, 20, 30)" />, so <MathBlock inline math="Y = 60" />. We draw a
          single unit with probabilities <MathBlock inline math="(0.5, 0.3, 0.2)" />, and the estimator is{' '}
          <MathBlock inline math="\hat Y = y_i / p_i" /> for the unit drawn. The three possible estimates are:
        </p>
        <MathBlock math="\frac{10}{0.5} = 20, \qquad \frac{20}{0.3} = \frac{200}{3} \approx 66.67, \qquad \frac{30}{0.2} = 150" />
        <p className="text-sm mt-2">
          Expectation: <MathBlock inline math="0.5(20) + 0.3\left(\tfrac{200}{3}\right) + 0.2(150) = 10 + 20 + 30 = 60" />, so
          the estimator is unbiased. Variance: using <MathBlock inline math="\text{Var} = \sum_i y_i^2/\pi_i - Y^2" />,
          we get <MathBlock inline math="\frac{100}{0.5} + \frac{400}{0.3} + \frac{900}{0.2} - 3600 = 200 + \tfrac{4000}{3} + 4500 - 3600 = \tfrac{7300}{3} \approx 2433.3" />.
        </p>
      </div>

      {/* ── Failure cases ── */}
      <h2>When Estimators Go Wrong</h2>

      <p>
        <strong>Bias that does not vanish quickly.</strong> The maximum-based estimator above is biased by a factor{' '}
        <MathBlock inline math="n/(n+1)" />. It is consistent, but a small sample understates <MathBlock inline math="\theta" />
        systematically. Why: the sample maximum can never exceed the true upper bound and usually falls a little below it. Diagnose it
        by simulating from a known <MathBlock inline math="\theta" /> and comparing the average estimate with the truth.
      </p>

      <p>
        <strong>Extreme weights.</strong> In the Horvitz-Thompson example, a unit with inclusion probability 0.01 and value 30 would give
        an estimate of <MathBlock inline math="30/0.01 = 3000" />. That happens with probability 0.01, but when it happens it dominates.
        Why: the estimator divides by small probabilities. Diagnose it by checking the range of weights{' '}
        <MathBlock inline math="1/\pi_i" />, looking at the largest contributions to the total, and inspecting how the estimate changes
        when a single unit is removed. A common remedy is to avoid tiny selection probabilities or to use a ratio (Hajek-type) estimator,
        which trades a small bias for lower variance.
      </p>

      <p>
        <strong>Comparing estimators on one sample.</strong> One estimate can never tell you which estimator is better. Two rules are
        safer: compare them over many simulated samples from a known truth, and compare mean squared errors rather than biases alone.
      </p>

      <ExpandableReading title="Deep dive: why MSE is the usual yardstick">
        <p>
          MSE combines the two ways an estimator can be off. Bias alone can reward an estimator that is unbiased but very noisy.
          Variance alone can reward an estimator that is very stable but systematically wrong. The MSE decomposition shows that
          a little bias can be a fair price for a large cut in variance, which is the logic behind shrinkage and regularized
          methods. This chapter only shows the trade-off; the lab asks you to find it numerically.
        </p>
      </ExpandableReading>

      {/* ── Practice ── */}
      <div className="bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500 p-4 rounded-r-lg my-6">
        <h3 className="font-semibold text-green-800 dark:text-green-200">Practice: the R lab</h3>
        <p className="text-sm text-green-800 dark:text-green-200 mt-2">
          Open <code>labs/ch12/ch12_lab.R</code>. It uses a synthetic population with a stated data-generating process and a known
          true estimand. Complete the tasks in the assessment block: compare the sample mean and median, check the bias of the
          maximum-based estimator, reproduce the Horvitz-Thompson example with unequal selection probabilities, and explain what
          the failure demonstration shows.
        </p>
      </div>

      {/* ── Decision ── */}
      <h2>Applying the Ideas</h2>

      <DecisionScenario
        title="Choosing between two estimators"
        scenario="A colleague proposes a new estimator of average waiting time. On the one sample you have, it gives 11.9 minutes, while the sample mean gives 11.4. They say their estimator is better because it is closer to what you expected. How should you respond?"
        options={[
          {
            label: 'Accept the new estimator, since it agrees better with my expectation',
            feedback: 'It is natural to prefer the number that matches your intuition, and that feeling is worth noting. But one sample says little about a rule. Agreement with an expectation is not evidence of unbiasedness or small variance. Compare the two estimators across many samples from a known population before choosing.',
            isCorrect: false,
          },
          {
            label: 'Ask what the estimand is, then compare bias and variance of both rules over repeated samples',
            feedback: 'Well reasoned. Naming the estimand first makes the comparison fair, and checking bias and variance across many samples asks the right question about the rules themselves. If one estimator has lower MSE in a simulation that matches your setting, that is good evidence in its favour.',
            isCorrect: true,
          },
          {
            label: 'Report the average of the two estimates as a compromise',
            feedback: 'Averaging is a legitimate idea, but it is a new estimator and needs the same evaluation. Averaging two estimators with unknown properties does not guarantee anything, and it hides the question you should be asking about which rule is better.',
            isCorrect: false,
          },
        ]}
      />

      {/* ── Takeaways ── */}
      <KeyTakeaways items={[
        'The estimand is the fixed target, the estimator is a rule applied to random data, and the estimate is the number it gives for one sample',
        'MSE equals variance plus squared bias, so an estimator can trade a little bias for a large reduction in variance',
        'Consistency follows when MSE goes to zero, through Chebyshev\'s inequality; the sample mean is consistent for the population mean',
        'Method of moments matches sample moments to population moments; maximum likelihood maximizes the likelihood and can be biased in small samples',
        'Under unequal selection probabilities, the Horvitz-Thompson estimator sums y divided by inclusion probability and is unbiased, but its variance can be large when probabilities are small',
        'Efficiency compares unbiased estimators by variance at a given n; for U[0, θ] the corrected maximum beats 2X̄, and even the biased maximum has lower MSE',
        'For U[0, θ] the MLE is the sample maximum; for U[θ − ½, θ + ½] every θ in [X₍ₙ₎ − ½, X₍₁₎ + ½] maximizes the likelihood, so MLEs need not be unique',
      ]} />

      <h2>Where the Course Stands</h2>
      <p>
        The lecture closes the probability-and-estimation block with a recap, which also maps this book so far:
        probability basics (sample spaces, independence, conditional probability, Bayes&apos; rule; Chapter 2), random
        variables and their PF, PDF and CDF (Chapter 3), functions of random variables (Chapters 7 and 8), moments
        (Chapter 9), the special distributions (Chapter 10), and estimation: the CLT and the sample mean (Chapter 11),
        then criteria for assessing estimators and frameworks for deriving them (this chapter). Chapter 13 turns
        estimators into inference.
      </p>

      <h2>Review Questions</h2>

      <ol className="list-decimal list-inside space-y-2 text-sm">
        <li>
          For a survey asking about commuting time, name the estimand, the estimator and an example estimate, and state which of these is random before the survey.
        </li>
        <li>
          Using the two-point population on 0 and 4 with <MathBlock inline math="n = 2" />, show that the variance estimator dividing by <MathBlock inline math="n" /> has expectation 2, and explain why dividing by <MathBlock inline math="n-1" /> fixes it.
        </li>
        <li>
          Derive the decomposition <MathBlock inline math="\text{MSE} = \text{Var} + \text{Bias}^2" /> and explain which step uses the fact that the expectation of the deviation from the mean is zero.
        </li>
        <li>
          For the three-unit Horvitz-Thompson example, explain why the estimator is unbiased even though no single estimate equals 60.
        </li>
        <li>
          Explain why an estimator can be consistent but biased in a finite sample, and describe one simulation you would run to check the bias of the maximum-based estimator for the uniform distribution.
        </li>
        <li>
          Write the likelihood for an i.i.d. U[0, θ] sample in terms of an order statistic and explain, with a sketch, why it is maximized at the sample maximum.
        </li>
        <li>
          Give two favourable properties and three weaknesses of maximum likelihood estimators.
        </li>
      </ol>

      <ProblemSet chapterId="ch12" />

      <QuizSection chapterId="ch12" />
    </ChapterLayout>
  )
}
