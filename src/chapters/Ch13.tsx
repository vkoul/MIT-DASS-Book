import type { ReactNode } from 'react'
import { ChapterLayout } from '../components/content/ChapterLayout'
import { MathBlock } from '../components/content/MathBlock'
import { ExpandableReading } from '../components/content/ExpandableReading'
import { KeyTakeaways } from '../components/content/KeyTakeaways'
import { DecisionScenario } from '../components/content/DecisionScenario'
import { QuizSection } from '../components/content/QuizSection'
import { ConceptLink } from '../components/tooltip/ConceptLink'
import { ProblemSet } from '../components/content/ProblemSet'
import { ChapterBridge } from '../components/content/ChapterBridge'
import { CoverageWidget } from '../components/widgets/CoverageWidget'

function Intuition({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4 text-sm space-y-1">
      <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: {title}</p>
      {children}
    </div>
  )
}

export default function Ch13() {
  return (
    <ChapterLayout title="Confidence Intervals, Hypothesis Tests, and Power" subtitle="Module 13">

      {/* ── Independence callout ── */}
      <div className="bg-slate-50 dark:bg-slate-800/40 border border-slate-300 dark:border-slate-600 rounded-lg p-4 text-sm">
        <p className="font-semibold">Independently authored.</p>
        <p className="mt-1">
          This chapter now follows the topics and notation of lecture 13 of the course (standard errors,
          confidence intervals, the chi-square, t and F distributions, hypothesis testing, and power
          calculations for experiments), explained in our own words with our own examples. It is not
          endorsed by MIT and the lecture slides are not reproduced. All numbers come from exact
          arithmetic, from seeded simulations, or from the book&apos;s synthetic running datasets.
        </p>
      </div>

      {/* ── Learning Objectives ── */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-r-lg mt-4">
        <h3 className="font-semibold text-blue-800 dark:text-blue-200">Learning Objectives</h3>
        <ul className="list-disc list-inside text-sm text-blue-700 dark:text-blue-300 mt-2 space-y-1">
          <li>Compute a 95% interval from a sample mean, a sample standard deviation and a sample size</li>
          <li>Explain what &ldquo;95% coverage&rdquo; means as a property of a procedure, not of one interval</li>
          <li>State a null and an alternative hypothesis and compute a two-sided t statistic and p-value</li>
          <li>Define Type I error, Type II error and power, and compute power for a simple z test</li>
          <li>Find the minimum detectable effect and the sample size needed for a target power</li>
          <li>Distinguish statistical from practical significance, and recognize the failure caused by repeated peeking at results</li>
          <li>Say where the chi-square, t and F distributions come from, and when an interval uses the normal (case 1) or the t (case 2)</li>
          <li>Use the testing vocabulary: maintained and testable hypotheses, simple and composite hypotheses, critical region, significance level, operating characteristic</li>
          <li>Compute the sample size of a two-arm experiment from the effect size, the outcome variance and the share treated</li>
        </ul>
      </div>

      <ChapterBridge
        builtOn={[
          { to: '/ch11', label: 'Ch 11: Sampling distributions and the CLT', why: 'The standard error and the approximate normality of a sample mean are the raw material of every interval and test here.' },
          { to: '/ch12', label: 'Ch 12: Estimators', why: 'An interval or test is a statement about an estimator, so unbiasedness and variance carry straight over.' },
        ]}
        leadsTo={[
          { to: '/ch14', label: 'Ch 14: Randomized experiments', why: 'The difference in means of an experiment gets its interval and test from exactly these tools.' },
          { to: '/ch20', label: 'Ch 20: Designing experiments', why: 'The power formula derived here is extended to clustering, stratification and baseline adjustment.' },
        ]}
      />

      {/* ── Prerequisites ── */}
      <h2>Before You Start</h2>

      <p>
        This chapter builds on the probability in Chapters 1 to 10, especially the{' '}
        <ConceptLink conceptId="normal-distribution">normal distribution</ConceptLink> from Chapter 10.
        It also needs the sampling distribution of the sample mean and the{' '}
        <ConceptLink conceptId="clt-central-limit-theorem">Central Limit Theorem</ConceptLink> from Chapter 11,
        and the language of an <ConceptLink conceptId="est-estimator-estimate">estimator and an estimate</ConceptLink>{' '}
        from Chapter 12. If the phrase &ldquo;<ConceptLink conceptId="clt-standard-error">standard error</ConceptLink>&rdquo;
        is unfamiliar, review Chapter 11 first: it is the standard deviation of the sample mean across repeated
        samples, and this chapter uses it everywhere.
      </p>

      <p>
        <strong>Notation used here (and in the lecture).</strong> The null hypothesis is{' '}
        <MathBlock inline math="H_0" /> and the alternative <MathBlock inline math="H_A" /> (many textbooks write{' '}
        <MathBlock inline math="H_1" />). <MathBlock inline math="\Phi" /> is the standard normal CDF, and{' '}
        <MathBlock inline math="\Phi^{-1}(\alpha/2)" /> is its inverse at <MathBlock inline math="\alpha/2" />, a negative number
        (<MathBlock inline math="-1.96" /> for <MathBlock inline math="\alpha = 0.05" />); other books write{' '}
        <MathBlock inline math="z_{1-\alpha/2} = -\Phi^{-1}(\alpha/2)" />. Likewise{' '}
        <MathBlock inline math="t_{n-1}^{-1}(\alpha/2)" /> is the inverse CDF of the t distribution with{' '}
        <MathBlock inline math="n-1" /> degrees of freedom, also written <MathBlock inline math="-t_{1-\alpha/2,\,n-1}" />.
        In experiments, <MathBlock inline math="\tau" /> is the treatment effect and <MathBlock inline math="\gamma" /> the share of
        units treated.
      </p>

      {/* ── Research question and prediction ── */}
      <h2>The Research Question</h2>

      <p>
        A warehouse manager wants to know whether the average time to pack an order is different from
        the 10 minutes printed in the operations manual. She cannot time every order, so she times a
        random sample of packing jobs. This is a <em>synthetic</em> scenario: the numbers below were
        chosen for teaching, not measured in any real warehouse.
      </p>

      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-2">Prediction prompt (answer before reading on)</p>
        <p className="text-sm">
          Suppose the true mean packing time really is 10 minutes. You draw 100 different random samples
          of 25 jobs each, and for each sample you compute an interval that is supposed to capture the
          true mean 95% of the time. Roughly how many of the 100 intervals do you expect to contain 10?
          Write down your guess and a reason. We return to this in the coverage section.
        </p>
      </div>

      {/* ── Intuition ── */}
      <h2>Intuition: Ranges That Account for Noise</h2>

      <p>
        A single sample mean is a best guess, but it is one draw from a distribution of possible sample
        means. Two different samples of 25 jobs will give two different averages. A point estimate hides
        that variation. An interval reports the variation: it is a range of values that are consistent
        with the data, given how much sample means tend to bounce around.
      </p>

      <p>
        Hypothesis tests ask a related question. Before looking at the data we fix a value we want to
        check, such as &ldquo;the mean is 10 minutes,&rdquo; and ask whether the data look surprising
        under that value. The two tools are two views of one calculation. A 95% interval is exactly the
        set of values that a two-sided 5% test would not reject.
      </p>

      {/* ── Estimand first ── */}
      <h2>Estimand First, Then Estimator, Then Estimate</h2>

      <p>
        Before computing anything, name the target. The <strong>estimand</strong> is the quantity we want
        to learn about: here, the population mean packing time <MathBlock inline math="\mu" />, the average
        over all jobs. The <strong>estimator</strong> is the rule we apply to the sample: the sample mean{' '}
        <MathBlock inline math="\bar{X} = \frac{1}{n}\sum_{i=1}^{n} X_i" /> together with the sample standard
        deviation <MathBlock inline math="S" />. The <strong>estimate</strong> is the number we get from our
        particular sample. Keeping these three apart prevents many errors, such as reporting an interval
        for the sample mean instead of for the population mean.
      </p>

      <p>
        Our sample of <MathBlock inline math="n = 25" /> jobs gave a sample mean of{' '}
        <MathBlock inline math="\bar{x} = 10.4" /> minutes and a sample standard deviation of{' '}
        <MathBlock inline math="s = 3.0" /> minutes. Those two numbers are the estimate.
      </p>

      {/* ── Standard errors ── */}
      <h2>Reporting Reliability: the Standard Error</h2>

      <p>
        Once we report an estimate, readers want to know how much to trust it. The lecture&apos;s first answer is
        the <strong>standard error</strong>: the standard deviation of the estimator (or an estimate of it). For the
        sample mean, <MathBlock inline math="\text{Var}(\bar X) = \sigma^2/n" /> (the variance of a sum of independent draws from
        Chapter 9, divided by <MathBlock inline math="n^2" />), so <MathBlock inline math="SE(\bar X) = \sigma/\sqrt n" />, or{' '}
        <MathBlock inline math="s/\sqrt n" /> when <MathBlock inline math="\sigma" /> must be estimated. Papers often print the
        standard error in parentheses right after the estimate, as in &ldquo;10.4 (0.6)&rdquo;. A confidence interval repackages
        the same information as a range: narrow when the estimator&apos;s distribution is tight, wide when it is spread out.
      </p>

      <Intuition title="a standard error measures how much the estimate would move if you redid the study">
        <p>
          Picture rerunning the warehouse study many times, each time with 25 new jobs. The 10.4 would come out as 9.8, 11.1,
          10.2, and so on. The standard error is the typical size of those wobbles, here about 0.6 minutes.
        </p>
        <p>
          Why <MathBlock inline math="\sqrt n" />: independent errors partly cancel, so the variance of an average falls like{' '}
          <MathBlock inline math="1/n" /> and its standard deviation like <MathBlock inline math="1/\sqrt n" />. Four times the data
          halves the standard error.
        </p>
        <p>
          Common mistake: confusing <MathBlock inline math="s" /> (spread of individual jobs, 3.0) with the standard error (spread of
          the average, 0.6). A claim that &ldquo;95% of jobs take between 9.2 and 11.6 minutes&rdquo; uses the wrong one: individual
          times spread about five times as widely.
        </p>
      </Intuition>

      {/* ── Confidence intervals ── */}
      <h2>Confidence Intervals</h2>

      <p>
        Formally, we look for two functions of the random sample, <MathBlock inline math="A(X_1,\dots,X_n)" /> and{' '}
        <MathBlock inline math="B(X_1,\dots,X_n)" />, such that for a chosen level <MathBlock inline math="1-\alpha" />:
      </p>

      <MathBlock math="P\big(A(X_1,\dots,X_n) < \mu < B(X_1,\dots,X_n)\big) = 1 - \alpha" />

      <p>
        Compare this with point estimation, where we look for one function whose expectation is{' '}
        <MathBlock inline math="\mu" />. Here <MathBlock inline math="A" /> and <MathBlock inline math="B" /> are random; the true{' '}
        <MathBlock inline math="\mu" /> is fixed but unknown. Once the realized data <MathBlock inline math="x_1, \dots, x_n" /> are
        plugged in, <MathBlock inline math="[A(x_1,\dots,x_n),\ B(x_1,\dots,x_n)]" /> is a pair of numbers, called a{' '}
        <MathBlock inline math="1-\alpha" />{' '}
        <ConceptLink conceptId="inf-confidence-interval">confidence interval</ConceptLink>, and a probability statement about those
        two numbers and <MathBlock inline math="\mu" /> no longer makes sense. The functions are not unique; the usual choice puts{' '}
        <MathBlock inline math="\alpha/2" /> of the probability in each tail.
      </p>

      <p>
        The probability is over repeated sampling. This is the property called{' '}
        <ConceptLink conceptId="inf-coverage">coverage</ConceptLink>. A procedure has 95% coverage when, across many samples,
        95% of the intervals it produces contain the true value. To find <MathBlock inline math="A" /> and{' '}
        <MathBlock inline math="B" /> we must know the whole distribution of the estimator, not just its mean and variance. That
        is where the next section&apos;s distributions come in.
      </p>

      {/* ── chi-square, t, F ── */}
      <h2>The Chi-Square, t and F Distributions</h2>

      <p>
        Unlike the binomial or the Poisson, these three distributions do not describe a natural process. They were worked out
        because statistics computed from normal samples have them, and people needed tables.
      </p>

      <ul className="list-disc list-inside text-sm space-y-1 ml-2">
        <li>
          <strong>Chi-square.</strong> A sum of <MathBlock inline math="k" /> squared independent standard normals is{' '}
          <MathBlock inline math="\chi^2_k" /> (<MathBlock inline math="k" /> = degrees of freedom). For i.i.d. normal data, the sample
          variance satisfies <MathBlock inline math="(n-1)s^2/\sigma^2 \sim \chi^2_{n-1}" />.
        </li>
        <li>
          <strong>t.</strong> If <MathBlock inline math="Z \sim N(0,1)" /> and <MathBlock inline math="V \sim \chi^2_k" /> are independent, then{' '}
          <MathBlock inline math="Z/\sqrt{V/k} \sim t_k" />. It was tabulated by W. S. Gosset, a brewer at Guinness, who published it under
          the name &ldquo;Student&rdquo; in 1908 while studying small batches.
        </li>
        <li>
          <strong>F.</strong> If <MathBlock inline math="V_1 \sim \chi^2_n" /> and <MathBlock inline math="V_2 \sim \chi^2_m" /> are independent,{' '}
          <MathBlock inline math="(V_1/n)/(V_2/m) \sim F_{n,m}" />. A ratio of two sample variances (each divided by its degrees of
          freedom) has this distribution when the two populations share a variance, so it is used to compare spreads.
        </li>
      </ul>

      <ExpandableReading title="Deep dive: why the studentized mean is t with n - 1 degrees of freedom">
        <p>
          Sample <MathBlock inline math="X_1,\dots,X_n" /> i.i.d. <MathBlock inline math="N(\mu,\sigma^2)" />. Two facts:{' '}
          <MathBlock inline math="Z = (\bar X - \mu)/\sqrt{\sigma^2/n} \sim N(0,1)" />, and{' '}
          <MathBlock inline math="V = (n-1)s^2/\sigma^2 \sim \chi^2_{n-1}" />. A third fact, special to the normal, is that{' '}
          <MathBlock inline math="\bar X" /> and <MathBlock inline math="s^2" /> are independent. So by the definition of t:
        </p>
        <MathBlock math="\frac{Z}{\sqrt{V/(n-1)}} = \frac{(\bar X-\mu)\big/(\sigma/\sqrt n)}{\sqrt{s^2/\sigma^2}} = \frac{\bar X - \mu}{s/\sqrt n} \sim t_{n-1}." />
        <p className="mt-2">
          The unknown <MathBlock inline math="\sigma" /> cancels: that is the whole trick. The degrees of freedom are{' '}
          <MathBlock inline math="n-1" /> because one degree is used up estimating the mean inside <MathBlock inline math="s^2" />.
        </p>
      </ExpandableReading>

      <h3>Two cases that cover most practice</h3>

      <p>
        <strong>Case 1: normal data, variance known.</strong> <MathBlock inline math="\bar X \sim N(\mu, \sigma^2/n)" />, so{' '}
        <MathBlock inline math="P\big(\Phi^{-1}(\alpha/2) < (\bar X-\mu)/(\sigma/\sqrt n) < -\Phi^{-1}(\alpha/2)\big) = 1-\alpha" />. Solving
        both inequalities for <MathBlock inline math="\mu" /> gives the interval
      </p>
      <MathBlock math="\Big[\bar X + \Phi^{-1}(\alpha/2)\frac{\sigma}{\sqrt n},\ \ \bar X - \Phi^{-1}(\alpha/2)\frac{\sigma}{\sqrt n}\Big]." />
      <p>
        <strong>Case 2: normal data, variance unknown.</strong> Replace <MathBlock inline math="\sigma" /> by{' '}
        <MathBlock inline math="s" /> and the normal by <MathBlock inline math="t_{n-1}" />:
      </p>
      <MathBlock math="\Big[\bar X + t_{n-1}^{-1}(\alpha/2)\frac{s}{\sqrt n},\ \ \bar X - t_{n-1}^{-1}(\alpha/2)\frac{s}{\sqrt n}\Big]." />
      <p>
        <strong>Other cases.</strong> When the data are not normal, the usual route is a Central Limit Theorem argument that the
        estimator is approximately normal, followed by the case 2 formula with an estimated variance. For large{' '}
        <MathBlock inline math="n" /> the t and normal intervals coincide. Otherwise one can build an interval from scratch using
        what is known about the distribution of the estimator.
      </p>

      <Intuition title="the t interval pays a price for not knowing sigma">
        <p>
          The t distribution looks like the normal but with fatter tails, so its critical values are larger: 2.306 at 8
          degrees of freedom, 2.064 at 24, 2.023 at 39, and 1.96 in the limit.
        </p>
        <p>
          Why: <MathBlock inline math="s" /> is itself a noisy estimate. In some samples it comes out too small, which would make the
          interval too narrow exactly when the mean is also far off. Widening the interval protects against those samples. As{' '}
          <MathBlock inline math="n" /> grows, <MathBlock inline math="s" /> settles down and the penalty disappears.
        </p>
        <p>
          Common mistake: using 1.96 with 9 observations. That interval covers only about 91.4% of the time (problem 2 below).
        </p>
      </Intuition>

      <h3>Derivation under explicit assumptions</h3>

      <p>We use the following assumptions, and each one matters:</p>

      <ol className="list-decimal list-inside text-sm space-y-1 ml-2">
        <li>The observations <MathBlock inline math="X_1, \ldots, X_n" /> are independent and identically distributed.</li>
        <li>The population is normal, <MathBlock inline math="X_i \sim N(\mu, \sigma^2)" />, with <MathBlock inline math="\sigma" /> unknown.</li>
        <li>The sample size is fixed in advance, not chosen by looking at the data.</li>
      </ol>

      <p className="mt-3">
        Under assumptions 1 and 2, the sample mean is normal with mean <MathBlock inline math="\mu" /> and
        standard deviation <MathBlock inline math="\sigma/\sqrt{n}" />. Replacing the unknown{' '}
        <MathBlock inline math="\sigma" /> by the sample standard deviation <MathBlock inline math="S" /> gives
        the statistic:
      </p>

      <MathBlock math="T = \frac{\bar{X} - \mu}{S/\sqrt{n}} \sim t_{n-1}" />

      <p>
        The t distribution has heavier tails than the normal because <MathBlock inline math="S" /> is itself
        noisy. Choose the critical value <MathBlock inline math="c" /> so that{' '}
        <MathBlock inline math="\Pr(-c \le T \le c) = 0.95" />, which means{' '}
        <MathBlock inline math="c = t_{0.975,\,n-1}" />. Rearranging the inequality
        <MathBlock inline math="-c \le (\bar{X}-\mu)/(S/\sqrt{n}) \le c" /> isolates <MathBlock inline math="\mu" />:
      </p>

      <MathBlock math="\bar{X} - t_{0.975,\,n-1}\frac{S}{\sqrt{n}} \;\le\; \mu \;\le\; \bar{X} + t_{0.975,\,n-1}\frac{S}{\sqrt{n}}" />

      <p>
        This is the 95% interval. The inequality is the event; the endpoints are the random quantities.
        Note that if assumption 2 fails badly, for example with strong outliers and small <MathBlock inline math="n" />,
        the exact coverage can differ from 95%.
      </p>

      <h3>Worked example with every step shown</h3>

      <div className="bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-amber-800 dark:text-amber-200">Synthetic data: packing times, n = 25</p>
        <p className="text-sm text-amber-700 dark:text-amber-300 mt-2">
          Step 1. Standard error: <MathBlock inline math="SE = s/\sqrt{n} = 3.0/\sqrt{25} = 3.0/5 = 0.6" /> minutes.
        </p>
        <p className="text-sm text-amber-700 dark:text-amber-300 mt-1">
          Step 2. Degrees of freedom <MathBlock inline math="n-1 = 24" />. The critical value{' '}
          <MathBlock inline math="t_{0.975,24} = 2.0639" /> (from a t table or software).
        </p>
        <p className="text-sm text-amber-700 dark:text-amber-300 mt-1">
          Step 3. Margin of error: <MathBlock inline math="2.0639 \times 0.6 = 1.2383" />.
        </p>
        <p className="text-sm text-amber-700 dark:text-amber-300 mt-1">
          Step 4. Endpoints: <MathBlock inline math="10.4 - 1.2383 = 9.1617" /> and{' '}
          <MathBlock inline math="10.4 + 1.2383 = 11.6383" />.
        </p>
        <p className="text-sm text-amber-700 dark:text-amber-300 mt-1">
          Rounded, the 95% interval is <MathBlock inline math="[9.162,\; 11.638]" /> minutes.
        </p>
      </div>

      <p>
        Interpret this carefully. The statement &ldquo;there is a 95% probability that the true mean lies
        between 9.162 and 11.638&rdquo; is not what the method guarantees, because once the numbers are
        fixed, the true mean is either inside or outside. What holds is that the procedure captures the
        truth in 95% of samples. Our single interval is one of those intervals, and we cannot tell from
        its numbers alone whether it is one of the misses.
      </p>

      <h3>Testing the prediction: coverage in simulation</h3>

      <p>
        Return to the prediction prompt. We simulated this exact setting with a known truth:{' '}
        <MathBlock inline math="\mu = 0" />, <MathBlock inline math="\sigma = 1" />, and <MathBlock inline math="n = 25" />,
        using 10,000 seeded samples. The t-based 95% interval contained the true mean in about 95% of them,
        so out of 100 intervals we would expect about 95 to contain it, not all 100 and not 50. This
        is synthetic data with a known answer, which is the only kind of evidence that can check coverage
        directly.
      </p>

      {/* ── Failure case: t versus z ── */}
      <h3>Failure case: using z when n is small</h3>

      <p>
        A common shortcut replaces the t critical value by 1.96. With <MathBlock inline math="n = 25" /> this makes
        the interval narrower by <MathBlock inline math="(2.0639 - 1.96) \times 0.6 = 0.0623" /> minutes on each
        side. The problem is that <MathBlock inline math="S" /> is estimated, and small samples often
        underestimate the spread. Under the same normal model, the exact coverage of the z-based interval
        with <MathBlock inline math="n = 25" /> is about 0.94, not 0.95. The error shrinks as <MathBlock inline math="n" /> grows,
        because the t distribution approaches the normal. Diagnose it by asking how many degrees of freedom
        the estimate of spread has, and use a t critical value whenever you estimate{' '}
        <MathBlock inline math="\sigma" />.
      </p>

      {/* ── Hypothesis tests ── */}
      <h2>Hypothesis Tests</h2>

      <p>
        A test begins with two competing claims about the estimand. The <strong>null hypothesis</strong>{' '}
        <MathBlock inline math="H_0" /> is the claim we will test, here <MathBlock inline math="H_0: \mu = 10" />.
        The <strong>alternative</strong> <MathBlock inline math="H_1" /> is what we would accept if the data
        contradict <MathBlock inline math="H_0" />. For a question with no direction, such as &ldquo;is the
        time different from 10,&rdquo; the alternative is two-sided, <MathBlock inline math="H_1: \mu \ne 10" />.
      </p>

      <p>
        The test statistic measures how far the estimate is from the null value, in standard error units.
        Under <MathBlock inline math="H_0" /> and the assumptions above:
      </p>

      <MathBlock math="t_{\text{obs}} = \frac{\bar{x} - \mu_0}{s/\sqrt{n}} \sim t_{n-1} \text{ if } H_0 \text{ is true}" />

      <p>
        For the warehouse sample: <MathBlock inline math="t_{\text{obs}} = (10.4 - 10)/0.6 = 0.4/0.6 = 0.667" />.
        The estimate is two-thirds of a standard error above the null value.
      </p>

      <h3>What the p-value means</h3>

      <p>
        The <strong>p-value</strong> is the probability, computed assuming <MathBlock inline math="H_0" /> is true,
        of a statistic at least as extreme as the one observed. For the two-sided test:
      </p>

      <MathBlock math="p = \Pr\big(|T_{n-1}| \ge |t_{\text{obs}}|\big) = 2\Pr\big(T_{24} \ge 0.667\big) \approx 0.51" />

      <p>
        A p-value of 0.51 says that if the true mean were 10, a sample at least this far from 10 would
        occur about half the time. The data are unremarkable under the null. Three misreadings are common.
        The p-value is <em>not</em> the probability that <MathBlock inline math="H_0" /> is true. It does not
        measure the size of an effect. And &ldquo;not significant&rdquo; does not mean &ldquo;no effect&rdquo;: it
        means the data do not rule out the null value, which is different from showing it holds.
      </p>

      <h3>The duality between intervals and tests</h3>

      <p>
        The 95% interval <MathBlock inline math="[9.162, 11.638]" /> contains 10, and the two-sided test gives
        <MathBlock inline math="p \approx 0.51 > 0.05" />. These agree, as they must. A value{' '}
        <MathBlock inline math="\mu_0" /> lies inside the 95% interval exactly when the two-sided 5% test does
        not reject <MathBlock inline math="H_0: \mu = \mu_0" />. Learning one tool tells you the other.
      </p>

      <ExpandableReading title="Deep dive: z-test for a known sigma">
        <p>
          If <MathBlock inline math="\sigma" /> were known, the statistic would be exactly normal:{' '}
          <MathBlock inline math="z = (\bar{x}-\mu_0)/(\sigma/\sqrt{n}) \sim N(0,1)" /> under{' '}
          <MathBlock inline math="H_0" />. For example, with <MathBlock inline math="z = 2.5" />, the two-sided
          p-value is <MathBlock inline math="2(1-\Phi(2.5)) = 0.0124" />, using the standard normal table
          value <MathBlock inline math="\Phi(2.5) = 0.9938" />. Knowing sigma exactly is rare in practice, so the
          t version is the default.
        </p>
      </ExpandableReading>

      {/* ── Errors and power ── */}
      <h2>Errors and Power</h2>

      <p>
        Every test can go wrong in two ways. A <strong>Type I error</strong> rejects a true{' '}
        <MathBlock inline math="H_0" />. Its probability is the significance level{' '}
        <MathBlock inline math="\alpha" />, which the test controls by choosing the critical value. A{' '}
        <strong>Type II error</strong> fails to reject a false <MathBlock inline math="H_0" />, with probability{' '}
        <MathBlock inline math="\beta" />. The <strong>power</strong> of the test is <MathBlock inline math="1-\beta" />:
        the probability of detecting an effect that really exists, at a given true value of the estimand.
      </p>

      <p>
        Power depends on four things: the significance level, the true effect size, the noise in the data,
        and the sample size. Power is a function of the true effect, so it is written{' '}
        <MathBlock inline math="\text{Power}(\delta)" /> for a true difference <MathBlock inline math="\delta = \mu - \mu_0" />.
      </p>

      <h3>Worked power calculation (z test, known sigma)</h3>

      <p>
        Consider <MathBlock inline math="H_0: \mu = 0" /> against <MathBlock inline math="H_1: \mu \ne 0" /> with{' '}
        <MathBlock inline math="\sigma = 2" />, <MathBlock inline math="n = 16" />, and{' '}
        <MathBlock inline math="\alpha = 0.05" /> (this example is synthetic).
      </p>

      <ul className="list-disc list-inside text-sm space-y-1 ml-2">
        <li>Standard error: <MathBlock inline math="\sigma/\sqrt{n} = 2/4 = 0.5" />.</li>
        <li>Rejection rule: reject when <MathBlock inline math="|\bar{X}| > 1.96 \times 0.5 = 0.98" />.</li>
        <li>
          Suppose the true mean is <MathBlock inline math="\mu = 1" />, so <MathBlock inline math="\delta = 1" />.
          Then power is <MathBlock inline math="\Pr(\bar{X} > 0.98) + \Pr(\bar{X} < -0.98)" />.
        </li>
        <li>
          Standardize: <MathBlock inline math="\Pr(\bar{X} > 0.98) = 1-\Phi\big((0.98-1)/0.5\big) = \Phi(0.04) \approx 0.5160" />,
          and the lower tail is <MathBlock inline math="\Phi(-3.96) \approx 0.00004" />, which is negligible.
        </li>
        <li>Power is therefore about 0.516. With these numbers the test detects a true effect of 1 only about half the time.</li>
      </ul>

      <h3>Minimum detectable effect and sample size</h3>

      <p>
        A design question is usually the reverse: what is the smallest effect we can reliably detect? For
        a z test at two-sided <MathBlock inline math="\alpha = 0.05" /> and power 0.80, the approximate condition is:
      </p>

      <MathBlock math="\text{MDE} \approx \big(z_{0.975} + z_{0.80}\big)\frac{\sigma}{\sqrt{n}} = (1.96 + 0.8416)\times 0.5 \approx 1.40" />

      <p>
        So with <MathBlock inline math="n = 16" /> and <MathBlock inline math="\sigma = 2" />, only effects of about 1.40 or
        more are detected with 80% power. At <MathBlock inline math="\delta = 1.4" />, power is about{' '}
        <MathBlock inline math="\Phi(1.4/0.5 - 1.96) = \Phi(0.84) \approx 0.80" />.
      </p>

      <p>
        To find the sample size for a target effect, solve the same condition for <MathBlock inline math="n" />. For{' '}
        <MathBlock inline math="\delta = 1" /> and <MathBlock inline math="\sigma = 2" />, we need{' '}
        <MathBlock inline math="\delta/(\sigma/\sqrt{n}) \ge 2.8016" />. Rearranging gives{' '}
        <MathBlock inline math="\sqrt{n} \ge 2.8016 \times \sigma/\delta = 2.8016 \times 2 = 5.6032" />, so{' '}
        <MathBlock inline math="n \ge 5.6032^{2} = 31.4" />. Checking the integers: at <MathBlock inline math="n = 31" /> power is about
        0.79, and at <MathBlock inline math="n = 32" /> it is about 0.81. The answer is <MathBlock inline math="n = 32" />.
      </p>

      <ExpandableReading title="Deep dive: the power formula with both tails">
        <p>
          The exact power for a two-sided test adds both rejection regions:
        </p>
        <MathBlock math="\text{Power}(\delta) = \Pr\!\left(\bar{X} > c\right) + \Pr\!\left(\bar{X} < -c\right), \qquad c = z_{0.975}\frac{\sigma}{\sqrt{n}}" />
        <p className="mt-2">
          The second term is tiny whenever <MathBlock inline math="\delta" /> is in the direction of the first
          tail, which is why the approximation <MathBlock inline math="\Phi(\delta/(\sigma/\sqrt{n}) - z_{0.975})" />
          is used for design. Power calculations are only as good as the assumed effect: plan with a value
          you would be sorry to miss, not the most optimistic one.
        </p>
      </ExpandableReading>

      {/* ── Practical vs statistical significance ── */}
      <h2>Statistical versus Practical Significance</h2>

      <p>
        Statistical significance says an effect is unlikely to be pure noise. It does not say the effect is
        large enough to matter. Consider a synthetic experiment with outcome standard deviation 1, a true
        difference of 0.01, and a sample of one million observations. The standard error is{' '}
        <MathBlock inline math="1/\sqrt{10^6} = 0.001" />, so the z statistic is{' '}
        <MathBlock inline math="0.01/0.001 = 10" />. That is far beyond any critical value, so the test is
        overwhelmingly significant, even though a shift of 0.01 standard deviations may be commercially or
        scientifically trivial. Always report the estimated effect and its interval next to the p-value, and
        ask whether the interval contains effects that would change a decision.
      </p>

      {/* ── Failure case: optional stopping ── */}
      <CoverageWidget />

      <h2>Failure Case: Peeking Until Something Looks Significant</h2>

      <p>
        Suppose an analyst checks a running experiment after every few observations and stops as soon as
        the test is significant at 5%. The nominal 5% error rate applies only to a single, pre-specified
        look. Each additional look is another chance for noise to cross the threshold, so the true error
        rate rises.
      </p>

      <p>
        We simulated this with 10,000 seeded synthetic datasets in which the true effect is zero. A single
        look at the full sample rejects about 5% of the time, as designed. Checking 20 equally spaced times
        (after 5, 10, ..., 100 observations) and stopping at the first significant result rejects about{' '}
        <strong>one time in four</strong>, roughly 0.25. Diagnose this by asking how many times the data were
        examined and whether the stopping rule was written down in advance. Remedies include a fixed sample
        size, a pre-registered analysis plan, or a sequential method that spends the significance level
        across looks.
      </p>

      {/* ── Decision scenario ── */}
      <h2>Putting It Together</h2>

      <p>
        A product team runs a synthetic A/B test and sees a small p-value on day three. Here is the decision
        they face.
      </p>

      <DecisionScenario
        title="Checking an experiment every day"
        scenario="Your team's A/B test shows p = 0.04 on day three, and the plan says nothing about how often to check. Your manager wants to ship today. What is the most defensible response?"
        options={[
          {
            label: 'Ship now, because a p-value below 0.05 means the effect is real and large',
            feedback: 'The instinct to act on a good-looking result is understandable, and it is exactly what makes the team want an answer quickly. But a p-value below 0.05 does not show the effect is large, and checking early and stopping at the first significant result inflates the false positive rate well above 5%. Ask what the interval for the effect looks like before deciding.',
            isCorrect: false,
          },
          {
            label: 'Report the effect estimate with its interval, state how many times the data were checked, and keep the test running to the planned sample size',
            feedback: 'This is the defensible path. Reporting the interval shows the size of the effect and its uncertainty, and running to the pre-planned sample keeps the error rate near the nominal 5%. Your manager may still feel the pressure to ship, and that is a real constraint. Naming the trade-off clearly helps the decision rather than hiding it.',
            isCorrect: true,
          },
          {
            label: 'Lower the confidence level to 80% so the result looks more convincing',
            feedback: 'Changing the confidence level after seeing the data is a form of the same problem. The 80% level would not fix the peeking and would make the claim weaker and less honest. Decide the error rate before you look, not after.',
            isCorrect: false,
          },
        ]}
      />

      {/* ── Practice ── */}
      <div className="bg-emerald-50 dark:bg-emerald-900/20 border-l-4 border-emerald-500 p-4 rounded-r-lg my-6">
        <h3 className="font-semibold text-emerald-800 dark:text-emerald-200">Practice: the R lab</h3>
        <p className="text-sm text-emerald-700 dark:text-emerald-300 mt-2">
          The lab is <code>labs/ch13/ch13_lab.R</code>, base R only. It builds a synthetic packing-time dataset
          from a stated process with a known mean, then asks you to: (1) compute the t-based interval and check
          whether it contains the truth; (2) run the two-sided t test and compare its p-value with the interval
          verdict; (3) estimate coverage over repeated samples; (4) compute power and the sample size for a target
          effect; and (5) reproduce the optional stopping inflation. Predict each answer before running the code.
        </p>
      </div>

      {/* ── Takeaways ── */}
      <KeyTakeaways items={[
        'A 95% confidence interval comes from a procedure that covers the true value in about 95% of repeated samples; it is not a 95% probability statement about one interval',
        'The t critical value is needed whenever sigma is estimated; using 1.96 with n = 25 gives coverage near 0.94',
        'A p-value is the probability of data at least this extreme if the null is true, and a 95% interval excludes mu0 exactly when the two-sided 5% test rejects',
        'Power depends on the true effect, sigma, n and alpha; a design should be planned for the smallest effect worth detecting, and repeated peeking inflates false positives well above 5%',
      ]} />

      {/* ── Review Questions ── */}
      <h2>Review Questions</h2>

      <ol className="list-decimal list-inside space-y-2 text-sm">
        <li>
          Name the estimand, the estimator and the estimate in the warehouse example, and state which of them is
          random before the data are collected.
        </li>
        <li>
          Explain what &ldquo;95% coverage&rdquo; means, and why it is not a statement about the single interval
          [9.162, 11.638] once the numbers are computed.
        </li>
        <li>
          For a two-sided test of <MathBlock inline math="H_0: \mu = 10" />, explain why an interval that contains 10
          corresponds to a p-value above 0.05.
        </li>
        <li>
          With <MathBlock inline math="\sigma = 2" /> and <MathBlock inline math="n = 16" />, explain why the power at{' '}
          <MathBlock inline math="\delta = 1" /> is about 0.52, and name two changes that would raise it.
        </li>
        <li>
          Describe the optional stopping failure with 20 looks, and state two ways to design a study that avoids it.
        </li>
      </ol>

      <ProblemSet chapterId="ch13" />

      <QuizSection chapterId="ch13" />

    </ChapterLayout>
  )
}
