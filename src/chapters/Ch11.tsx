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
import { CLTWidget } from '../components/widgets/CLTWidget'

const box = 'bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4 text-sm'
const boxTitle = 'font-semibold text-sky-900 dark:text-sky-100'

export default function Ch11() {
  return (
    <ChapterLayout title="Sampling Distributions and the Central Limit Theorem" subtitle="Module 11">

      <div className="bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 p-4 rounded-r-lg text-sm text-amber-900 dark:text-amber-200">
        <p>
          <strong>Independently authored.</strong> This chapter follows the topics and notation of the official
          course&apos;s lecture 11 (<em>the sample mean, the Central Limit Theorem, and an introduction to
          estimation</em>), written in our own words. The lecture slides are not reproduced here, and this book is not
          endorsed by MIT. All numbers come from exact arithmetic or from synthetic data with a known data-generating
          process.
        </p>
      </div>

      {/* ── Learning Objectives ── */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-r-lg mt-6">
        <h3 className="font-semibold text-blue-800 dark:text-blue-200">Learning Objectives</h3>
        <ul className="list-disc list-inside text-sm text-blue-700 dark:text-blue-300 mt-2 space-y-1">
          <li>Explain why the sample mean is itself a random variable, and derive its mean and variance, saying where independence is used</li>
          <li>Compute the standard error of a sample mean from &sigma; and n, and from a sample standard deviation</li>
          <li>State the Central Limit Theorem precisely and use it to approximate probabilities about a sample mean</li>
          <li>Compute a 95% interval from a sample mean and standard error, choosing between z and t</li>
          <li>Define a parameter, an estimator and an estimate, and say what it means for an estimator to be unbiased</li>
          <li>Compare the lecture&apos;s candidate estimators for the top of a uniform distribution</li>
          <li>Compute a design effect for clustered data and convert a sample size into an effective sample size</li>
          <li>Recognize when the sample mean fails to settle down, including heavy-tailed data and dependent samples</li>
        </ul>
      </div>

      <ChapterBridge
        builtOn={[
          { to: '/ch9', label: 'Ch 9: Moments', why: 'The mean and variance of the sample mean follow directly from the rules for the expectation and variance of a sum.' },
          { to: '/ch10', label: 'Ch 10: Special distributions', why: 'The normal distribution is the limit the CLT points to, and the exponential and uniform supply the skewed and bounded examples.' },
        ]}
        leadsTo={[
          { to: '/ch12', label: 'Ch 12: Estimators', why: 'Unbiasedness, introduced here, becomes one of several criteria (efficiency, MSE, consistency) for choosing estimators.' },
          { to: '/ch13', label: 'Ch 13: Intervals and tests', why: 'The approximate normality of the sample mean is what makes confidence intervals and z and t tests work.' },
          { to: '/ch20', label: 'Ch 20: Experimental design', why: 'The design effect returns in power calculations for cluster-randomized experiments.' },
        ]}
      />

      {/* ── Prerequisites ── */}
      <h2>Prerequisites</h2>
      <p>
        This chapter assumes the probability groundwork from chapters 1 to 10: random variables, an{' '}
        <ConceptLink conceptId="iid-random-sample">i.i.d. random sample</ConceptLink>, expectation and{' '}
        <ConceptLink conceptId="moment-variance">variance</ConceptLink>, and the{' '}
        <ConceptLink conceptId="normal-distribution">normal distribution</ConceptLink>. You will also meet the{' '}
        <ConceptLink conceptId="confidence-interval">confidence interval</ConceptLink> idea from earlier, now grounded in
        where it comes from. The new ingredient is the{' '}
        <ConceptLink conceptId="clt-sampling-distribution">sampling distribution</ConceptLink>.
      </p>

      <h3>Notation</h3>
      <p>
        Following the lecture, a random sample of size n is <MathBlock inline math="X_1, \ldots, X_n" />, i.i.d. with
        mean <MathBlock inline math="\mu" /> and variance <MathBlock inline math="\sigma^2" />, and the sample mean is
      </p>
      <MathBlock math="\bar X_n = \frac{1}{n}(X_1 + \cdots + X_n) = \frac1n \sum_{i=1}^n X_i ." />
      <p>
        Capital letters are random variables; lower-case <MathBlock inline math="x_1, \ldots, x_n" /> are their realized
        values (the data). The same name, sample mean, is used for the random variable and for the average of the data.
        Other books often write <MathBlock inline math="\bar y" /> for the sample mean of an outcome y; it is the same
        object. A general parameter is written <MathBlock inline math="\theta" /> and an estimator of it{' '}
        <MathBlock inline math="\hat\theta" />.
      </p>

      {/* ── Research question ── */}
      <h2>A Research Question and a Prediction</h2>
      <p>
        Suppose a city wants to know the average time, in minutes, that residents spend commuting
        each day. The population mean is unknown. A survey draws 25 residents at random and records
        their commute times. The sample mean is 52 minutes. Another survey team would draw different
        25 residents and get a different sample mean. The question is how much those sample means
        vary, and what that variation tells us about the unknown population mean.
      </p>

      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-2">Prediction prompt</p>
        <p className="text-sm">
          Before reading on, write down your answer. If the population standard deviation of commute
          times is 10 minutes, and you quadruple the sample size from 25 to 100, what happens to the
          standard deviation of the sample mean? (a) it is cut in half, (b) it is cut to one quarter,
          (c) it stays the same. Then check the reveal below.
        </p>
      </div>

      {/* ── Intuition ── */}
      <h2>The Sample Mean Is a Random Variable</h2>
      <p>
        Before any data are collected, the sample mean is a random quantity. Its value depends on
        which 25 people happened to be drawn. It is a function of random variables, so it is a random variable
        too. Once the survey is done, the sample mean is a fixed number, but the process that produced it is still
        random. The <strong>sampling distribution</strong> of the sample mean is the distribution of its values
        over all the samples we could have drawn. It describes how the estimator behaves, not how
        individual commuters behave.
      </p>
      <p>
        This distinction is easy to blur. The population distribution of commute times may be
        skewed, with a long tail of people who travel very far. The sampling distribution of the
        mean is a different object. It is the distribution of an average, and averages are usually
        much less spread out and much more regular than the raw values they summarize.
      </p>
      <p>
        If we knew the exact distribution of the X&apos;s, we could in principle find the exact distribution of their sum
        with an n-fold version of the{' '}
        <ConceptLink conceptId="convolution-of-random-variables">convolution formula</ConceptLink>. That is usually
        hard. The lecture takes a shortcut: use the properties of moments to get the mean and variance of{' '}
        <MathBlock inline math="\bar X_n" /> from those of the X&apos;s, and then let the Central Limit Theorem supply the
        shape.
      </p>

      {/* ── Standard error derivation ── */}
      <h2>The Mean and Variance of the Sample Mean</h2>
      <p>
        <strong>Expectation.</strong> By the definition of the sample mean, then linearity of expectation, then the
        fact that every <MathBlock inline math="X_i" /> has mean <MathBlock inline math="\mu" />:
      </p>
      <MathBlock math="E(\bar X_n) = E\Big(\frac1n \sum_{i=1}^n X_i\Big) = \frac1n \sum_{i=1}^n E(X_i) = \frac1n \cdot n\mu = \mu ." />
      <p>
        <strong>Variance.</strong> A constant factor comes out of the variance squared; then, because the draws are
        independent, the variance of the sum is the sum of the variances (the covariance terms in the variance of a sum
        from Chapter 9 are all zero); then each variance is <MathBlock inline math="\sigma^2" />:
      </p>
      <MathBlock math="\mathrm{Var}(\bar X_n) = \frac{1}{n^2}\,\mathrm{Var}\Big(\sum_{i=1}^{n} X_i\Big) = \frac{1}{n^2}\sum_{i=1}^{n}\mathrm{Var}(X_i) = \frac{1}{n^2}\cdot n\sigma^2 = \frac{\sigma^2}{n}" />
      <p>
        Notice the asymmetry the lecture points out: independence was needed for the variance but not for the
        expectation. A sample of correlated observations still has a sample mean centred on μ; only its spread changes.
        Taking the square root gives the{' '}
        <ConceptLink conceptId="clt-standard-error">standard error</ConceptLink>:
      </p>
      <MathBlock math="\mathrm{SE}(\bar X_n) = \frac{\sigma}{\sqrt{n}}" />
      <p>
        When &sigma; is unknown, we replace it by the sample standard deviation s, giving the
        estimated standard error s/&radic;n. Together the two results say that the distribution of the sample mean is
        centred at the population mean, is more concentrated than the original distribution, and becomes more
        concentrated as n grows.
      </p>

      <div className={box}>
        <p className={boxTitle}>Intuition: averaging cancels independent errors, but only at the rate √n.</p>
        <p className="mt-2"><strong>Picture.</strong> Each draw is μ plus a random error. In a sum of n draws, errors of opposite sign partly cancel, so the sum&apos;s spread grows like √n, not n. Dividing by n leaves a spread of σ√n/n = σ/√n.</p>
        <p className="mt-1"><strong>Why it works.</strong> The key step is Var(sum) = sum of Var, which holds because independent draws have zero covariance.</p>
        <p className="mt-1"><strong>Common mistake.</strong> Thinking that doubling n halves the standard error. Counterexample: with σ = 10, n = 25 gives SE = 2 and n = 50 gives 10/√50 = 1.41, not 1. You need n = 100 to reach 1.</p>
      </div>

      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-3">Worked Example: Reveal and Interval</p>
        <p>
          The prediction prompt asked what happens when n goes from 25 to 100 with &sigma; = 10.
        </p>
        <ul className="list-disc list-inside space-y-1 mt-2 ml-2 text-sm">
          <li>At n = 25: SE = 10 / &radic;25 = 10 / 5 = 2 minutes.</li>
          <li>At n = 100: SE = 10 / &radic;100 = 10 / 10 = 1 minute.</li>
          <li>The standard error was cut in half, not to a quarter. Option (a) is correct.</li>
        </ul>
        <p className="mt-3">
          Now the survey itself. The sample mean is 52 and the sample standard deviation is
          s = 10, so the estimated standard error is 10 / &radic;25 = 2. Using the normal
          quantile 1.96 for a 95% interval:
        </p>
        <MathBlock math="52 \pm 1.96 \times 2 = 52 \pm 3.92 = [48.08,\ 55.92]" />
        <p className="mt-2 text-sm">
          Using the t quantile with 24 degrees of freedom instead, t<sub>0.975,24</sub> = 2.064, gives
          52 &plusmn; 2.064 &times; 2 = 52 &plusmn; 4.13, or [47.87, 56.13]. The t interval is wider
          because it accounts for estimating &sigma; from the sample. Chapter 13 develops intervals in full.
        </p>
      </div>

      <h2>The Law of Large Numbers</h2>
      <p>
        Because <MathBlock inline math="\mathrm{Var}(\bar X_n) = \sigma^2/n \to 0" /> while the mean stays at μ, the
        sampling distribution piles up on μ as n grows. The{' '}
        <ConceptLink conceptId="clt-law-of-large-numbers">Law of Large Numbers</ConceptLink> states this: for i.i.d.
        draws with finite mean μ, the sample mean converges to μ. It is a statement about consistency, the estimator
        being pulled toward the target. It does not say how far off a single sample is at a given n, or what shape the
        distribution of errors has. That is the job of the Central Limit Theorem.
      </p>

      {/* ── CLT ── */}
      <h2>The Central Limit Theorem</h2>
      <p>
        The lecture calls this one of the most important results in probability, the basis for statistics. Let{' '}
        <MathBlock inline math="X_1, \ldots, X_n" /> be a random sample from a distribution with finite mean μ and finite
        variance σ². Then for any fixed number x,
      </p>
      <MathBlock math="\lim_{n \to \infty} P\!\left( \frac{\bar X_n - \mu}{\sigma/\sqrt{n}} \le x \right) = \Phi(x)," />
      <p>
        where <MathBlock inline math="\Phi" /> is the special notation for the CDF of a{' '}
        <ConceptLink conceptId="standard-normal-distribution">standard normal</ConceptLink> random variable. Read the
        fraction piece by piece: it is the sample mean, minus its own mean, divided by its own standard deviation. That
        standardized version always has mean 0 and variance 1, whatever n is. The theorem adds that its CDF approaches
        the standard normal CDF. You will also see the same statement written with an arrow,{' '}
        <MathBlock inline math="\sqrt n(\bar X_n - \mu)/\sigma \xrightarrow{d} N(0,1)" />, read &quot;converges in
        distribution&quot;.
      </p>
      <p>
        Practically: if you have the sample mean of a reasonably large random sample from <em>any</em> distribution with
        finite variance, it is approximately
      </p>
      <MathBlock math="\bar X_n \;\overset{\text{approx}}{\sim}\; N\!\left(\mu, \frac{\sigma^2}{n}\right)." />
      <p>
        The theorem does not say the population becomes normal. It says the average of many draws is approximately
        normal, even when the draws are lopsided or nearly degenerate. That is what makes it useful: we do not need to
        know the population distribution to know a great deal about how its sample mean behaves, and it licenses the
        z-interval <MathBlock inline math="\bar X_n \pm z_{0.975}\,\mathrm{SE}(\bar X_n)" /> for large samples. It also
        explains why the normal distribution appears everywhere: anything that is an average of many small independent
        pieces tends toward it. The rest of the course leans on this theorem, usually without saying so.
      </p>

      <CLTWidget />

      <div className={box}>
        <p className={boxTitle}>Intuition: the shape of the population washes out of the average.</p>
        <p className="mt-2"><strong>Picture.</strong> Roll one die: every face 1 to 6 is equally likely, a flat histogram. Average two dice: 3.5 is now the most likely value and the extremes 1 and 6 are rare, a triangle. Average ten dice and the histogram is already a smooth bell.</p>
        <p className="mt-1"><strong>Why it works.</strong> Extreme averages need many draws to be extreme in the same direction at once, which is increasingly unlikely; there are many more ways to land near the middle. A sketch of the formal argument is in the deep dive below.</p>
        <p className="mt-1"><strong>Common mistake.</strong> &quot;With n = 30 the data are normal.&quot; Counterexample: 30 incomes from a skewed population are still skewed; only their <em>average</em>, across repeated samples, is close to normal.</p>
      </div>

      <ExpandableReading title="Deep dive: why the CLT holds (a sketch)">
        <p>
          Standardize each draw, <MathBlock inline math="Z_i = (X_i - \mu)/\sigma" />, so the Z&apos;s have mean 0 and
          variance 1, and the standardized mean is <MathBlock inline math="\frac{1}{\sqrt n}\sum Z_i" />. Its
          moment-generating function, by independence, is the product of n identical factors:
        </p>
        <MathBlock math="M_n(t) = \Big[M_Z\big(t/\sqrt n\big)\Big]^n, \qquad M_Z(s) = 1 + \tfrac12 s^2 + o(s^2)." />
        <p>
          The expansion uses only E(Z) = 0 and E(Z²) = 1. So{' '}
          <MathBlock inline math="M_n(t) = \big[1 + \tfrac{t^2}{2n} + o(1/n)\big]^n \to e^{t^2/2}" />, which is the
          moment-generating function of N(0, 1). Every feature of the population beyond its first two moments
          disappears in the limit. That is exactly why finite variance is the key assumption: without a second moment
          the expansion fails (the Cauchy case below). The argument assumes the MGF exists; a version with
          characteristic functions removes that restriction.
        </p>
      </ExpandableReading>

      <RunningCase dataset="household" title="Is mean income from a small survey approximately normal?">
        <p>
          Reported monthly income in the synthetic Riverton survey is strongly right-skewed: the mean is{' '}
          {S.household.income.mean} while the median is {S.household.income.median}, and the skewness of the reported
          incomes in the CSV is about 2.1. Suppose a team surveys 25 households at random. The standard error of their
          mean income is about {S.household.income.sd} / &radic;25 &asymp; 113.7. The skewness of the sample mean shrinks
          like 1/&radic;n: about 2.1 / 5 &asymp; 0.42 at n = 25 and about 0.21 at n = 100.
        </p>
        <p>
          What this shows: a normal-based interval for mean income is rough at n = 25 (it will tend to miss on the high
          side, where the long tail is) and reasonable at n = 100. What it cannot show: anything about real household
          incomes, since the data are synthetic, and it ignores the village clustering in the actual design, which the
          next case addresses.
        </p>
      </RunningCase>

      {/* ── Finite sample ── */}
      <h2>Finite Samples Versus Asymptotic Approximations</h2>
      <p>
        How large is large enough? The answer depends on how skewed the population is. A useful
        benchmark is the skewness of the sample mean. For an{' '}
        <ConceptLink conceptId="exponential-distribution">exponential</ConceptLink> population, the skewness of
        a single draw is 2. The skewness of the mean of n independent draws shrinks like 2/&radic;n. The values at a few
        sample sizes:
      </p>
      <MathBlock math="\text{skew}(\bar X_n) = \frac{2}{\sqrt{n}}: \quad n=4 \Rightarrow 1,\quad n=16 \Rightarrow 0.5,\quad n=100 \Rightarrow 0.2" />
      <p>
        At n = 4 the sampling distribution is still clearly lopsided, so a normal interval can be
        poorly calibrated. At n = 100 the skew is 0.2, which is mild. The same logic explains the
        t-distribution. When &sigma; is estimated, the standardized mean follows a t distribution
        with n &minus; 1 degrees of freedom under normality, and the extra tail mass matters most
        for small n.
      </p>

      <ExpandableReading title="Why the t interval is wider">
        <p>
          The statistic (X̄ &minus; &mu;) / (s/&radic;n) has extra variability from s, which
          itself varies from sample to sample. The t distribution with n &minus; 1 degrees of freedom
          has heavier tails than the standard normal. For n = 25 the 97.5% t quantile is 2.064, close
          to 1.96. For n = 5 it is 2.776, a much larger gap. The t interval is the honest choice when
          the sample is small and &sigma; is estimated.
        </p>
      </ExpandableReading>

      {/* ── Statistics ── */}
      <h2>From Probability to Statistics: Parameters, Estimators, Estimates</h2>
      <p>
        At this point the lecture changes title from probability to statistics, the study of <em>estimation</em> and{' '}
        <em>inference</em>. Inference (intervals and tests) comes in Chapter 13; this chapter and the next focus on
        estimation.
      </p>
      <p>
        A <strong>parameter</strong> is a constant that indexes a family of distributions: μ and σ² for the normal, λ
        for the exponential, a and b for the{' '}
        <ConceptLink conceptId="uniform-distribution-ab">uniform U[a, b]</ConceptLink>, n and p for the binomial. We
        write θ for a generic parameter and Θ for the set of values it can take. Estimation means assuming (or knowing)
        that the sample is i.i.d. from some family, say normal, and trying to pin down the specific member, the actual
        μ and σ².
      </p>
      <p>
        An <strong>estimator</strong> <MathBlock inline math="\hat\theta" /> is a function of the random variables in a
        random sample, chosen because its distribution tells us something useful about θ, for example because it is
        tightly concentrated around θ. Because it is a function of random variables, it is a random variable with a
        distribution. Plugging the realized data into the function gives a number, the <strong>estimate</strong>. The
        same symbol <MathBlock inline math="\hat\theta" /> is used for both. Some books also name the target, the{' '}
        <strong>estimand</strong>: in the commute example, the estimand is the population mean μ, the estimator is{' '}
        <MathBlock inline math="\bar X_n" />, and the estimate is 52 minutes. The sampling distribution describes the
        estimator across hypothetical samples, which is why it is the right object for measuring uncertainty.
      </p>

      <div className={box}>
        <p className={boxTitle}>Intuition: an estimator is a recipe; an estimate is one dish.</p>
        <p className="mt-2"><strong>Picture.</strong> A recipe can be judged by how its dishes turn out on average and how much they vary between cooks. One plate tells you little about the recipe.</p>
        <p className="mt-1"><strong>Why it matters.</strong> All the criteria for judging estimators (bias, variance, consistency) are properties of the estimator&apos;s distribution, so they are about the recipe, not the dish.</p>
        <p className="mt-1"><strong>Common mistake.</strong> Saying &quot;my estimate of 52 is unbiased.&quot; A single number is not biased or unbiased; the rule that produced it is.</p>
      </div>

      <h3>The lecture&apos;s example: estimating the top of a uniform</h3>
      <p>
        Suppose <MathBlock inline math="X \sim U[0, \theta]" />, with density 1/θ on (0, θ) and 0 elsewhere, and θ is
        unknown. The lecture lists several procedures, all of which sound reasonable at first:
      </p>
      <ul className="list-disc list-inside space-y-1 ml-2">
        <li>Twice the sample mean, <MathBlock inline math="\hat\theta = 2\bar X_n" />, since the mean of U[0, θ] is θ/2.</li>
        <li>
          The sample maximum, the n-th <ConceptLink conceptId="order-statistic">order statistic</ConceptLink>{' '}
          <MathBlock inline math="\hat\theta = X_{(n)} = \max\{X_1, \ldots, X_n\}" />.
        </li>
        <li>Twice the sample median, since the median of U[0, θ] is also θ/2.</li>
        <li>Throw the sample away and let a computer generate a random number.</li>
      </ul>
      <p>
        Simulating the first two for growing n (as the lecture&apos;s plots do) shows both getting better as n grows. The
        maximum creeps up toward θ from below and never overshoots; twice the mean centres on θ but bounces around on
        both sides. The random-number procedure obviously has bad properties: it ignores the data. These raise the
        questions that organize the rest of this chapter and the next: where do such functions come from, how do we
        know whether they are reasonable, and how do we choose among them?
      </p>

      <h3>The first criterion: unbiasedness</h3>
      <p>
        Since an estimator is a random variable, our criteria are statements about its distribution. The first is
        about its centre. An estimator <MathBlock inline math="\hat\theta" /> is <strong>unbiased</strong> for θ if
      </p>
      <MathBlock math="E(\hat\theta) = \theta \quad \text{for all } \theta \in \Theta ." />
      <p>
        Picture two sampling distributions: one centred exactly on θ (unbiased) and one centred to the side of it
        (biased). The derivation above shows that <MathBlock inline math="\bar X_n" /> is unbiased for μ, so{' '}
        <MathBlock inline math="2\bar X_n" /> is unbiased for θ in the uniform example. The maximum cannot be: it is
        never above θ and is below it with probability one, so its mean is below θ. The phrase &quot;for all θ&quot;
        matters: an estimator that always reports 5 is unbiased if θ happens to be 5, but that is not unbiasedness.
        Chapter 12 computes the bias of the maximum and adds the other criteria.
      </p>

      {/* ── Dependence and clustering ── */}
      <h2>Dependence, Clustering, and the Design Effect</h2>
      <p>
        The variance formula relied on independence. Real samples often violate it. Residents
        of the same neighborhood share transport, schools, and traffic, so their commute times are
        correlated. Students in the same classroom share a teacher. When observations are grouped,
        the effective information in the sample is smaller than n suggests. The mean is still unbiased
        (independence was not used for the expectation), but its variance is larger.
      </p>
      <p>
        A common model has m observations per cluster and an intra-cluster correlation
        &rho; (the share of total variance that lies between clusters, the between-group part in the{' '}
        <ConceptLink conceptId="law-of-total-variance">law of total variance</ConceptLink>). Putting the covariance
        terms back into the variance of the sum gives the{' '}
        <ConceptLink conceptId="clt-design-effect">design effect</ConceptLink>:
      </p>
      <MathBlock math="\mathrm{Var}(\bar X_n) = \frac{\sigma^2}{n}\,\mathrm{deff}, \qquad \mathrm{deff} = 1 + (m - 1)\rho" />
      <p>
        The effective sample size is n<sub>eff</sub> = n / deff. Worked numbers: take 20 clusters of m = 20 residents, so
        n = 400, with &rho; = 0.05 and &sigma; = 10.
      </p>
      <ul className="list-disc list-inside space-y-1 ml-2 text-sm">
        <li>deff = 1 + (20 &minus; 1) &times; 0.05 = 1 + 0.95 = 1.95.</li>
        <li>n<sub>eff</sub> = 400 / 1.95 &asymp; 205. The 400 interviews carry about the information of 205 independent ones.</li>
        <li>Naive SE = 10 / &radic;400 = 0.500.</li>
        <li>Correct SE = naive SE &times; &radic;1.95 = 0.500 &times; 1.396 &asymp; 0.698.</li>
      </ul>
      <p>
        Ignoring the clustering makes the standard error about 28% too small (0.500 is about 72% of
        0.698). Under the normal approximation, a nominal 95% interval built from the naive standard
        error then covers the truth with probability about 2&Phi;(1.96 / 1.396) &minus; 1 &asymp; 0.84.
        The remedy is to model the clustering: use cluster-robust
        standard errors, or analyze at the cluster level.
      </p>

      <div className={box}>
        <p className={boxTitle}>Intuition: a second interview in the same village is partly a repeat of the first.</p>
        <p className="mt-2"><strong>Picture.</strong> If ρ = 1, everyone in a village gives the same answer, so 50 interviews there are worth one. If ρ = 0, they are worth 50. In between, each extra interview adds less than a fresh draw would.</p>
        <p className="mt-1"><strong>Why it works.</strong> Each cluster contributes m(m − 1) positive covariance terms, each ρσ², to the variance of the sum; those are what independence had set to zero.</p>
        <p className="mt-1"><strong>Common mistake.</strong> &quot;ρ = 0.05 is tiny, so ignore it.&quot; Counterexample: with clusters of m = 100, deff = 1 + 99 × 0.05 = 5.95, so the variance is nearly six times the naive value.</p>
      </div>

      <RunningCase dataset="household" title="Design effect with and without stratifying by region">
        <p>
          The synthetic Riverton survey interviewed {S.household.householdsPerVillage} households in each of{' '}
          {S.household.villages} villages, {S.household.n} in all. For log income, the share of variance between
          villages is &rho; = {S.household.logIncomeVariance.icc}, so
        </p>
        <MathBlock math={`\\mathrm{deff} = 1 + 49 \\times ${S.household.logIncomeVariance.icc} = ${S.household.logIncomeVariance.designEffect}, \\qquad n_{\\mathrm{eff}} = 2000 / ${S.household.logIncomeVariance.designEffect} \\approx 107 .`} />
        <p>
          Much of that similarity is simply that urban villages are richer than rural ones. Taking out the urban/rural
          difference (as a design that stratifies by region would), the within-region correlation is{' '}
          {S.household.withinRegion.icc} and the design effect is {S.household.withinRegion.designEffect}, so
          n<sub>eff</sub> &asymp; 2000 / {S.household.withinRegion.designEffect} &asymp; 427. Same villages, same
          interviews, four times the effective information.
        </p>
        <p>
          A cross-check: the standard deviation of the 40 village mean log incomes is {S.household.villageMeanLogIncomeSd},
          so the standard error of their average is about {S.household.villageMeanLogIncomeSd} / &radic;40 &asymp; 0.058,
          close to the design-adjusted 0.0136 &times; &radic;18.6 &asymp; 0.059 and far above the naive 0.0136.
        </p>
        <p>
          What this shows: treating the 2,000 households as independent would overstate precision by a factor of more
          than four in standard-error terms. What it cannot show: the design effect for real surveys, or for other
          variables (each outcome has its own ρ). The data are synthetic.
        </p>
      </RunningCase>

      <ExpandableReading title="Deep dive: why stratifying shrinks the design effect">
        <p>
          The law of total variance splits the variance of log income into a between-village part and a within-village
          part. The between-village part itself has two sources: the systematic urban/rural gap (built into the
          synthetic data as a shift of 0.4 in log income) and genuine village-to-village noise (sd 0.15). If the survey
          fixes in advance how many villages come from each region, the urban/rural share of the sample no longer
          varies between possible samples, so the first source stops contributing to the variance of the estimate. Only
          the village noise inside each region remains, which is why ρ falls from about 0.36 to about 0.075. Chapter 20
          uses the same idea when it stratifies or pairs units in an experiment.
        </p>
      </ExpandableReading>

      {/* ── Failure cases ── */}
      <h2>When the Sample Mean Fails to Settle Down</h2>
      <p>
        The Central Limit Theorem needs finite variance. Consider the Cauchy distribution, whose
        tails are so heavy that its mean and variance are undefined. The mean of n Cauchy draws has
        the same Cauchy distribution no matter how large n is. Averaging does not shrink the spread,
        so the standard error formula is meaningless and no sample size rescues the normal
        approximation. The diagnostic is to inspect the data: extreme outliers that do not shrink as
        n grows, or a running mean that keeps jumping, are warning signs.
      </p>
      <p>
        A second failure is dependence with a misspecified standard error. In the clustered example
        above, the naive SE is 0.500 when the truth is 0.698. A simulation shows the consequence:
        across repeated surveys, a nominal 95% interval built from the naive SE covers the truth
        about 84% of the time rather than 95%. The diagnostic is to compare the naive and cluster-aware
        standard errors. A large gap signals dependence you have not modeled.
      </p>

      <ExpandableReading title="Deep dive: LLN versus CLT, two different promises">
        <p>
          The Law of Large Numbers says <MathBlock inline math="\bar X_n - \mu \to 0" />. The CLT zooms in on that
          shrinking error: multiply it by <MathBlock inline math="\sqrt n / \sigma" /> and the result has a stable
          standard normal shape. So the LLN tells you where the estimator goes, and the CLT tells you how the remaining
          error is distributed on the way there, at the scale σ/√n. The LLN needs only a finite mean; the CLT needs a
          finite variance. A distribution with a finite mean but infinite variance (some Pareto distributions, for
          example) has a consistent sample mean whose errors are not approximately normal at the √n scale.
        </p>
      </ExpandableReading>

      <h2>Practice</h2>
      <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4 my-4 text-sm">
        <p className="font-semibold text-green-800 dark:text-green-200 mb-2">Practice: labs/ch11/ch11_lab.R</p>
        <p>
          The base-R lab builds a synthetic population with a known mean and an exponential
          distribution, then tasks you to: (1) draw repeated samples and plot the sampling distribution
          of the mean for several n; (2) compare the empirical standard deviation of the mean with
          &sigma;/&radic;n; (3) measure the coverage of nominal 95% z-intervals for small and large
          n; (4) generate clustered data with a known &rho; and compare the naive and design-adjusted
          standard errors; (5) reproduce the Cauchy failure. Each task prints the answer next to the
          truth.
        </p>
      </div>

      <h2>Decision: Reporting a Survey Estimate</h2>
      <DecisionScenario
        scenario="You are reporting the average commute from a survey of 400 residents, interviewed in 20 neighborhoods of 20 people each. Your colleague computes a 95% interval using the usual standard error of 0.50 minutes and wants to publish it. What do you do?"
        options={[
          {
            label: 'Publish the interval as computed, since the sample is large and the normal approximation is reliable',
            feedback: 'Large n helps the normal approximation, but it does not fix dependence. Residents in the same neighborhood are correlated, so 400 interviews carry less information than 400 independent ones. The naive interval is too narrow, and it will miss the true mean more often than 5% of the time.',
            isCorrect: false,
          },
          {
            label: 'Account for the clustering with a design effect or cluster-robust standard error, and report the wider interval with the effective sample size',
            feedback: 'This is the careful response. Neighborhood clustering inflates the variance by about 1.95 here, so the standard error is closer to 0.70 than 0.50. Reporting the effective sample size of about 205 tells readers how much information the survey actually holds. Your colleague is not wrong to want a precise result, but the precision has to be honest.',
            isCorrect: true,
          },
          {
            label: 'Drop the neighborhood information so the data look independent',
            feedback: 'Throwing away the cluster structure hides a real feature of the design, and it does not make the observations independent. The better path is to keep the structure in the analysis and let the standard error reflect it. Understanding the design is more useful than pretending it away.',
            isCorrect: false,
          },
        ]}
      />

      {/* ── Summary ── */}
      <h2>Chapter Summary</h2>
      <p>
        The sample mean is a random variable with mean &mu; (by linearity alone) and variance σ²/n (using
        independence). The Central Limit Theorem says that its standardized version has a CDF approaching Φ, so for
        large n the sample mean is approximately N(μ, σ²/n) whatever the population, given finite variance. The
        approximation is only as good as n is large relative to the skewness of the population. Statistics begins by
        treating such functions of the sample as estimators of parameters; the first criterion for judging them is
        unbiasedness, and the lecture&apos;s uniform example shows that several reasonable estimators compete.
        Clustering inflates the variance by the design effect, and heavy tails can prevent the sample mean from
        settling down at all.
      </p>

      <KeyTakeaways items={[
        'E(X̄ₙ) = μ needs only linearity; Var(X̄ₙ) = σ²/n needs independence, so halving the standard error requires four times the sample',
        'The CLT: P((X̄ₙ − μ)/(σ/√n) ≤ x) → Φ(x) for finite variance; the average becomes normal, the population does not',
        'For small samples or skewed data, use the t quantile, and remember that the normal approximation is asymptotic',
        'A parameter indexes a family of distributions; an estimator is a function of the sample (a random variable); an estimate is its value on the data',
        'An estimator is unbiased if E(θ̂) = θ for every θ; in the uniform example 2X̄ is unbiased but the sample maximum is not',
        'Clustering inflates variance by the design effect 1 + (m − 1)ρ, so the effective sample size can be much smaller than n',
      ]} />

      <h2>Review Questions</h2>
      <ol className="list-decimal list-inside space-y-2 text-gray-700 dark:text-gray-300">
        <li>Distinguish the parameter, the estimator, and the estimate in the commute example, and say which one has a sampling distribution.</li>
        <li>Derive E(X̄ₙ) = μ and Var(X̄ₙ) = σ²/n, stating each assumption, and say which result needs independence.</li>
        <li>State the CLT precisely, explaining what the standardized fraction is and what Φ denotes.</li>
        <li>For the 25-person survey with s = 10 and mean 52, compute both the z and t 95% intervals and explain why they differ.</li>
        <li>For X ~ U[0, θ], list three estimators of θ and explain why the sample maximum must be biased.</li>
        <li>Compute the design effect and effective sample size for 20 clusters of 20 with ρ = 0.05, and explain why the naive interval is too narrow.</li>
        <li>Explain why the Cauchy distribution violates the assumptions of the Central Limit Theorem, and describe a diagnostic that would reveal the problem in real data.</li>
      </ol>

      <ProblemSet chapterId="ch11" />
      <QuizSection chapterId="ch11" />

    </ChapterLayout>
  )
}
