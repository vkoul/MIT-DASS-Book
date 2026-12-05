import { ChapterLayout } from '../components/content/ChapterLayout'
import { MathBlock } from '../components/content/MathBlock'
import { ExpandableReading } from '../components/content/ExpandableReading'
import { KeyTakeaways } from '../components/content/KeyTakeaways'
import { DecisionScenario } from '../components/content/DecisionScenario'
import { QuizSection } from '../components/content/QuizSection'
import { ConceptLink } from '../components/tooltip/ConceptLink'

export default function Ch11() {
  return (
    <ChapterLayout title="Sampling Distributions and the Central Limit Theorem" subtitle="Module 11">

      <div className="bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 p-4 rounded-r-lg text-sm text-amber-900 dark:text-amber-200">
        <p>
          <strong>Independently authored.</strong> Aligned to the official course topic
          <em> Sample mean, CLT, estimation</em> (lecture 11). The lecture slides are not reproduced here.
          All numbers in this chapter come from exact arithmetic or from synthetic simulations with a
          known data-generating process.
        </p>
      </div>

      {/* ── Learning Objectives ── */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-r-lg mt-6">
        <h3 className="font-semibold text-blue-800 dark:text-blue-200">Learning Objectives</h3>
        <ul className="list-disc list-inside text-sm text-blue-700 dark:text-blue-300 mt-2 space-y-1">
          <li>Explain why a sample mean is itself a random variable with a sampling distribution</li>
          <li>Compute the standard error of a sample mean from &sigma; and n, and from a sample standard deviation</li>
          <li>Compute a 95% interval from a sample mean and standard error, choosing between z and t</li>
          <li>State the assumptions behind the Central Limit Theorem and say when the normal approximation is poor</li>
          <li>Compute a design effect for clustered data and convert a sample size into an effective sample size</li>
          <li>Recognize when the sample mean fails to settle down, including heavy-tailed data and dependent samples</li>
        </ul>
      </div>

      {/* ── Prerequisites ── */}
      <h2>Prerequisites</h2>
      <p>
        This chapter assumes the probability and estimation groundwork from chapters 1 to 10: random
        variables, expectation and variance, the normal distribution, independence, and the idea of
        an estimator as a rule that turns data into a number. You will also use the{' '}
        <ConceptLink conceptId="confidence-interval">confidence interval</ConceptLink> idea from
        earlier, now grounded in where it comes from. The new ingredient is the{' '}
        <ConceptLink conceptId="clt-sampling-distribution">sampling distribution</ConceptLink>.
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
      <h2>Intuition: The Sample Mean Is a Random Variable</h2>
      <p>
        Before any data are collected, the sample mean is a random quantity. Its value depends on
        which 25 people happened to be drawn. Once the survey is done, the sample mean is a fixed
        number, but the process that produced it is still random. The{' '}
        <strong>sampling distribution</strong> of the sample mean is the distribution of its values
        over all the samples we could have drawn. It describes how the estimator behaves, not how
        individual commuters behave.
      </p>
      <p>
        This distinction is easy to blur. The population distribution of commute times may be
        skewed, with a long tail of people who travel very far. The sampling distribution of the
        mean is a different object. It is the distribution of an average, and averages are usually
        much less spread out and much more regular than the raw values they summarize.
      </p>

      <h2>The Law of Large Numbers</h2>
      <p>
        The Law of Large Numbers says that as the sample grows, the sample mean gets close to the
        population mean. Formally, if the observations are independent and identically distributed
        with finite mean &mu;, then the sample mean converges to &mu; as n grows. This is a
        statement about consistency: the estimator is pulled toward the target. It does not say how
        far off a single sample is at a given n. That question needs the spread of the sampling
        distribution, which the next sections develop.
      </p>

      {/* ── Standard error derivation ── */}
      <h2>The Standard Error of the Sample Mean</h2>
      <p>
        The <ConceptLink conceptId="clt-standard-error">standard error</ConceptLink> is the standard
        deviation of the sampling distribution. Write the sample mean as
      </p>
      <MathBlock math="\bar{y} = \frac{1}{n}\sum_{i=1}^{n} y_i" />
      <p>
        and make the following assumptions. The observations y<sub>1</sub>, ..., y<sub>n</sub> are
        independent. Each has the same mean &mu; and the same finite variance &sigma;<sup>2</sup>.
        Under these assumptions the variance of the mean is derived as follows.
      </p>
      <MathBlock math="\mathrm{Var}(\bar{y}) = \frac{1}{n^2}\,\mathrm{Var}\Big(\sum_{i=1}^{n} y_i\Big) = \frac{1}{n^2}\sum_{i=1}^{n}\mathrm{Var}(y_i) = \frac{1}{n^2}\cdot n\sigma^2 = \frac{\sigma^2}{n}" />
      <p>
        The first equality uses the rule that a constant factor comes out of the variance squared.
        The second uses independence, which makes the covariances zero. The third uses identical
        variance. Taking the square root gives the standard error:
      </p>
      <MathBlock math="\mathrm{SE}(\bar{y}) = \frac{\sigma}{\sqrt{n}}" />
      <p>
        When &sigma; is unknown, we replace it by the sample standard deviation s, giving the
        estimated standard error s/&radic;n. Notice the square root: quadrupling n halves the
        standard error, while doubling the sample only reduces it by a factor of &radic;2.
      </p>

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
          because it accounts for estimating &sigma; from the sample.
        </p>
      </div>

      {/* ── CLT ── */}
      <h2>The Central Limit Theorem</h2>
      <p>
        The formula for the standard error says how spread out the sample mean is. The Central Limit
        Theorem says what shape that distribution takes. Under the assumptions of independent,
        identically distributed observations with finite variance, the standardized sample mean
        converges in distribution to a standard normal as n grows:
      </p>
      <MathBlock math="\frac{\bar{y} - \mu}{\sigma/\sqrt{n}} \;\xrightarrow{d}\; N(0,1)" />
      <p>
        Read this carefully. The theorem does not say the population becomes normal. It says that
        the average of many draws is approximately normal, even when the draws are not. The
        approximation is what licenses the z-interval
        <MathBlock inline math="\bar{y} \pm z_{0.975}\,\mathrm{SE}(\bar{y})" />
        for large samples, and it is an asymptotic statement. For a fixed n it is only an
        approximation.
      </p>

      {/* ── Finite sample ── */}
      <h2>Finite Samples Versus Asymptotic Approximations</h2>
      <p>
        How large is large enough? The answer depends on how skewed the population is. A useful
        benchmark is the skewness of the sample mean. For an exponential population, the skewness of
        a single draw is 2. The skewness of the mean of n independent draws shrinks like 2/&radic;n,
        because skewness, like the standard error, scales with the square root of n. The table
        shows the values at a few sample sizes.
      </p>
      <MathBlock math="\text{skew}(\bar{y}) = \frac{2}{\sqrt{n}}: \quad n=4 \Rightarrow 1,\quad n=16 \Rightarrow 0.5,\quad n=100 \Rightarrow 0.2" />
      <p>
        At n = 4 the sampling distribution is still clearly lopsided, so a normal interval can be
        poorly calibrated. At n = 100 the skew is 0.2, which is mild. The same logic explains the
        t-distribution. When &sigma; is estimated, the standardized mean follows a t distribution
        with n &minus; 1 degrees of freedom under normality, and the extra tail mass matters most
        for small n.
      </p>

      <ExpandableReading title="Why the t interval is wider">
        <p>
          The statistic (ȳ &minus; &mu;) / (s/&radic;n) has extra variability from s, which
          itself varies from sample to sample. The t distribution with n &minus; 1 degrees of freedom
          has heavier tails than the standard normal. For n = 25 the 97.5% t quantile is 2.064, close
          to 1.96. For n = 5 it is 2.776, a much larger gap. The t interval is the honest choice when
          the sample is small and &sigma; is estimated.
        </p>
      </ExpandableReading>

      {/* ── Dependence and clustering ── */}
      <h2>Dependence, Clustering, and the Design Effect</h2>
      <p>
        The standard error formula relies on independence. Real samples often violate it. Residents
        of the same neighborhood share transport, schools, and traffic, so their commute times are
        correlated. Students in the same classroom share a teacher. When observations are grouped,
        the effective information in the sample is smaller than n suggests.
      </p>
      <p>
        A common model has m observations per cluster and an intra-cluster correlation
        &rho; (the share of total variance that lies between clusters). The design effect is
      </p>
      <MathBlock math="\mathrm{deff} = 1 + (m - 1)\rho" />
      <p>
        The variance of the mean is inflated by this factor, and the effective sample size is
        n<sub>eff</sub> = n / deff. Worked numbers: take 20 clusters of m = 20 residents, so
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

      {/* ── Estimand, estimator, estimate ── */}
      <h2>Estimand, Estimator, and Estimate</h2>
      <p>
        Keep three objects apart. The <strong>estimand</strong> is the target quantity in the
        population: here, the mean commute &mu;. The <strong>estimator</strong> is the rule applied to
        data: the sample mean ȳ = (1/n) &sum; y<sub>i</sub>. The <strong>estimate</strong> is the
        number the rule produces from one realized sample: 52 minutes. The sampling distribution
        describes the estimator across hypothetical samples, which is why it is the right object for
        measuring uncertainty.
      </p>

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
        The sample mean is a random variable whose sampling distribution has mean &mu; and standard
        error &sigma;/&radic;n under independence. The Central Limit Theorem says that this
        distribution is approximately normal for large n, given finite variance. The approximation
        is only as good as n is large relative to the skewness of the population. Clustering inflates
        the variance by the design effect, and heavy tails can prevent the sample mean from settling
        down at all.
      </p>

      <KeyTakeaways items={[
        'The standard error of the sample mean is σ/√n under independence, so halving it requires four times the sample',
        'The Central Limit Theorem gives an approximate normal sampling distribution for large n with finite variance; it does not make the population normal',
        'For small samples or skewed data, use the t quantile, and remember that the normal approximation is asymptotic',
        'Clustering inflates variance by the design effect 1 + (m − 1)ρ, so the effective sample size can be much smaller than n',
      ]} />

      <h2>Review Questions</h2>
      <ol className="list-decimal list-inside space-y-2 text-gray-700 dark:text-gray-300">
        <li>Distinguish the estimand, the estimator, and the estimate in the commute example, and say which one has a sampling distribution.</li>
        <li>Derive Var(ȳ) = σ²/n, stating each assumption you use, and explain why the standard error falls only as the square root of n.</li>
        <li>For the 25-person survey with s = 10 and mean 52, compute both the z and t 95% intervals and explain why they differ.</li>
        <li>Compute the design effect and effective sample size for 20 clusters of 20 with ρ = 0.05, and explain why the naive interval is too narrow.</li>
        <li>Explain why the Cauchy distribution violates the assumptions of the Central Limit Theorem, and describe a diagnostic that would reveal the problem in real data.</li>
      </ol>

      <QuizSection chapterId="ch11" />

    </ChapterLayout>
  )
}
