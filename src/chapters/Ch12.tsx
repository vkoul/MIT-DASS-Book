import { ChapterLayout } from '../components/content/ChapterLayout'
import { MathBlock } from '../components/content/MathBlock'
import { ExpandableReading } from '../components/content/ExpandableReading'
import { KeyTakeaways } from '../components/content/KeyTakeaways'
import { DecisionScenario } from '../components/content/DecisionScenario'
import { QuizSection } from '../components/content/QuizSection'
import { ConceptLink } from '../components/tooltip/ConceptLink'

export default function Ch12() {
  return (
    <ChapterLayout title="Estimation: Estimands, Estimators, and Their Properties" subtitle="Module 12">

      {/* ── Independence notice ── */}
      <div className="bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 p-4 rounded-r-lg text-sm">
        <p className="text-amber-900 dark:text-amber-100">
          <strong>Independently authored. Aligned to the official course topic Assessing and deriving estimators (lecture 12).
          The lecture slides are not reproduced here.</strong> Everything in this chapter is written from standard
          statistical knowledge. Any numbers are either exact arithmetic on small made-up examples or results from a
          simulation with a stated seed; none is a real empirical finding.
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
          <li>Construct a method-of-moments estimator and a maximum likelihood estimator for a simple model</li>
          <li>Compare two unbiased estimators by their variances and state what efficiency means</li>
          <li>Compute a Horvitz-Thompson estimate of a population total under unequal selection probabilities</li>
        </ul>
      </div>

      {/* ── Prerequisites ── */}
      <h2>Prerequisites</h2>

      <p>
        This chapter relies on expectation and variance rules, the binomial model from Chapter 10 (you may
        recall the <ConceptLink conceptId="bernoulli-distribution">Bernoulli</ConceptLink> distribution), and
        basic facts about the normal distribution. Chapter 11 on sampling distributions is the natural
        companion: it tells you what the distribution of an estimator looks like, and this chapter tells you
        how to judge it.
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
        <MathBlock inline math="\text{Bias}(\hat\theta) = E[\hat\theta] - \theta" />. The estimator is unbiased if
        this is zero. The variance is <MathBlock inline math="\text{Var}(\hat\theta) = E[(\hat\theta - E\hat\theta)^2]" />.
      </p>

      <p>
        Combining both ideas, the mean squared error is <MathBlock inline math="\text{MSE}(\hat\theta) = E[(\hat\theta - \theta)^2]" />.
        Its key decomposition follows from adding and subtracting <MathBlock inline math="E\hat\theta" />:
      </p>

      <MathBlock math="\begin{aligned} E[(\hat\theta-\theta)^2] &= E\big[(\hat\theta - E\hat\theta) + (E\hat\theta - \theta)\big]^2 \\ &= E[(\hat\theta-E\hat\theta)^2] + 2(E\hat\theta-\theta)\,E[\hat\theta-E\hat\theta] + (E\hat\theta-\theta)^2 \\ &= \text{Var}(\hat\theta) + \text{Bias}(\hat\theta)^2 \end{aligned}" />

      <p>
        The cross term vanishes because <MathBlock inline math="E[\hat\theta - E\hat\theta] = 0" />, and the last term
        is a constant, so its expectation is itself. The assumption used here is only that the expectations exist.
      </p>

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
        as <MathBlock inline math="n \to \infty" />.
      </p>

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

      {/* ── Constructing estimators ── */}
      <h2>Constructing Estimators</h2>

      <h3>Method of moments</h3>

      <p>
        Intuition: a population moment such as the mean is a function of the parameters, so invert that function
        and replace the population moment with its sample counterpart. Suppose <MathBlock inline math="X" /> is uniform on
        the interval <MathBlock inline math="[0, \theta]" />, with unknown <MathBlock inline math="\theta > 0" />.
        Then <MathBlock inline math="E[X] = \theta/2" />. Setting <MathBlock inline math="\theta/2 = \bar X" /> gives the
        method-of-moments estimator <MathBlock inline math="\hat\theta_{MM} = 2\bar X" />.
      </p>

      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-2">Worked example (made-up sample)</p>
        <p className="text-sm">
          Observe <MathBlock inline math="0.2, 0.5, 0.9, 0.4" />. The sum is 2.0, so <MathBlock inline math="\bar X = 0.5" />
          and the estimate is <MathBlock inline math="\hat\theta_{MM} = 2 \times 0.5 = 1.0" />. Because{' '}
          <MathBlock inline math="E[\hat\theta_{MM}] = 2 \cdot \theta/2 = \theta" />, this estimator is unbiased.
        </p>
      </div>

      <h3>Maximum likelihood (brief)</h3>

      <p>
        Intuition: choose the parameter value that makes the observed data most probable. If the data have density or
        mass function <MathBlock inline math="f(x; \theta)" />, the likelihood is{' '}
        <MathBlock inline math="L(\theta) = \prod_i f(x_i;\theta)" /> and the maximum likelihood estimator (MLE) maximizes
        it, usually by maximizing the log-likelihood. Assume the data are i.i.d. and the usual regularity conditions hold.
      </p>

      <p>
        For a Bernoulli sample with <MathBlock inline math="k" /> successes in <MathBlock inline math="n" /> trials,
        the log-likelihood is <MathBlock inline math="\ell(p) = k\log p + (n-k)\log(1-p)" />. Setting the derivative to zero,
        <MathBlock inline math="\ell'(p) = \frac{k}{p} - \frac{n-k}{1-p} = 0" />, which gives <MathBlock inline math="\hat p = k/n" />.
        With <MathBlock inline math="k = 7" /> and <MathBlock inline math="n = 10" />, the estimate is 0.7. MLEs are not
        automatically unbiased. For the uniform on <MathBlock inline math="[0,\theta]" />, the likelihood is maximized at the
        sample maximum <MathBlock inline math="X_{(n)}" />, and since <MathBlock inline math="E[X_{(n)}] = \tfrac{n}{n+1}\theta" />,
        it is biased downward. Multiplying by <MathBlock inline math="(n+1)/n" /> removes the bias.
      </p>

      {/* ── Efficiency ── */}
      <h2>Comparing Unbiased Estimators: Efficiency</h2>

      <p>
        If two estimators are both unbiased, the one with smaller variance is more efficient. For a normal population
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
      ]} />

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
      </ol>

      <QuizSection chapterId="ch12" />
    </ChapterLayout>
  )
}
