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

export default function Ch10() {
  return (
    <ChapterLayout title="Special Distributions" subtitle="Lecture 10">

      {/* ── Learning Objectives ── */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-r-lg">
        <h3 className="font-semibold text-blue-800 dark:text-blue-200">Learning Objectives</h3>
        <ul className="list-disc list-inside text-sm text-blue-700 dark:text-blue-300 mt-2 space-y-1">
          <li>Explain what makes a probability distribution &ldquo;special&rdquo; and why a small family can model many phenomena</li>
          <li>Describe the Bernoulli and binomial distributions and recall their means and variances</li>
          <li>Distinguish sampling with replacement (binomial) from sampling without replacement (hypergeometric)</li>
          <li>Use the geometric and negative binomial distributions to model waiting for successes</li>
          <li>Recognize count data suited to the Poisson distribution, and the assumptions it requires</li>
          <li>Standardize a normal variable and read probabilities from a standard normal table</li>
        </ul>
      </div>

      <ChapterBridge
        builtOn={[
          { to: '/ch3', label: 'Ch 3: Random variables and distributions', why: 'Each special distribution is a probability function or density of the kind defined there, with a few parameters.' },
          { to: '/ch9', label: 'Ch 9: Moments', why: 'The means and variances quoted here follow from linearity, the variance of independent sums and the law of total variance.' },
        ]}
        leadsTo={[
          { to: '/ch11', label: 'Ch 11: Sampling distributions and the CLT', why: 'The standardized binomial is the first case of the central limit theorem, which makes the normal the default approximation.' },
          { to: '/ch12', label: 'Ch 12: Estimators', why: 'Choosing a family (Poisson, binomial, normal) is the first step of maximum likelihood estimation of its parameters.' },
          { to: '/ch13', label: 'Ch 13: Hypothesis tests', why: 'Test statistics are compared with normal and related reference distributions.' },
        ]}
      />

      {/* ── 1. What Makes a Distribution Special? ── */}
      <h2>What Makes a Distribution Special?</h2>

      <p>
        Some probability distributions show up again and again. There are two main reasons. First,
        some distributions are connected to others in useful ways: a sum of simple pieces becomes a
        well-known distribution, or one distribution approximates another. Second, some distributions
        can model a wide variety of random phenomena. This may be because of a deep underlying
        principle, or because the family has a rich set of shapes controlled by only a few parameters
        that can be estimated from data.
      </p>

      <p>
        A caution from the lecture: new candidate distributions are always being proposed, just as
        new network statistics are. To be truly special, a distribution should be mathematically
        elegant and should arise in interesting and diverse applications. Many special distributions
        also come with standard members, which are specific choices of their parameters. Today&apos;s
        class is more of a reference than a conceptual lecture, so the goal is to know these
        distributions well enough to recognize them in practice.
      </p>

      <p>
        You have probably met several of them already, possibly without the names: the{' '}
        <ConceptLink conceptId="bernoulli-distribution">Bernoulli</ConceptLink>, the binomial, the
        uniform, the negative binomial, the geometric, the normal, the log-normal, and the Pareto.
      </p>

      {/* ── 2. Bernoulli and Binomial ── */}
      <h2>Bernoulli and Binomial Distributions</h2>

      <p>
        The simplest case is a single trial with two outcomes, &ldquo;success&rdquo; and
        &ldquo;failure.&rdquo; If the probability of success is <MathBlock inline math="p" /> and
        failure is <MathBlock inline math="q = 1 - p" />, the random variable is a{' '}
        <ConceptLink conceptId="bernoulli-distribution">Bernoulli</ConceptLink> variable:
      </p>

      <MathBlock math="f(x; p) = p^{x}\, q^{1-x} \quad \text{for } x \in \{0, 1\}, \qquad 0 \text{ otherwise}" />

      <p>
        Its mean is <MathBlock inline math="E[X] = p" />, because{' '}
        <MathBlock inline math="E[X] = \Pr(X=1)\cdot 1 + \Pr(X=0)\cdot 0 = p" />. Since{' '}
        <MathBlock inline math="X^2 = X" /> for a 0/1 variable, <MathBlock inline math="E[X^2] = p" />{' '}
        as well, so the variance is <MathBlock inline math="\text{Var}[X] = p - p^2 = pq" />.
      </p>

      <p>
        Now suppose we repeat the trial <MathBlock inline math="n" /> times, with independent and
        identically distributed (i.i.d.) outcomes. The number of successes is a{' '}
        <ConceptLink conceptId="binomial-distribution">binomial</ConceptLink> random variable,
        written <MathBlock inline math="X \sim B(n, p)" />. The Bernoulli distribution is just the
        special case <MathBlock inline math="B(1, p)" />.
      </p>

      <MathBlock math="f(x; n, p) = \Pr(X = x) = \binom{n}{x} p^{x} (1-p)^{n-x}, \qquad x = 0, 1, 2, \ldots, n" />

      <p>
        Because the binomial is a sum of i.i.d. Bernoulli variables, its mean and variance follow
        directly from those of the Bernoulli pieces:
      </p>

      <MathBlock math="E(X) = np, \qquad \text{Var}(X) = npq" />

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: a binomial is a tally of n independent yes/no answers</p>
        <p className="text-sm mt-1">
          <strong>Picture:</strong> ask 10 randomly drawn households whether they have a savings account, each saying
          yes with probability 0.34. The number of yes answers is B(10, 0.34).
        </p>
        <p className="text-sm mt-1">
          <strong>Why it works:</strong> write X = X₁ + … + Xₙ with each Xᵢ Bernoulli(p). Linearity gives E(X) = np,
          and because the answers are independent the variances add (Chapter 9), giving n · pq. The binomial
          coefficient counts the orders in which the x successes can appear; each order has probability pˣqⁿ⁻ˣ.
        </p>
        <p className="text-sm mt-1">
          <strong>Common mistake:</strong> using the binomial when trials are not independent or p changes. Ask 10
          members of the <em>same</em> family and their answers are correlated: the count is far more spread out than
          npq predicts (all yes or all no becomes common).
        </p>
      </div>

      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-2">Worked Example (illustrative, hypothetical numbers)</p>
        <p className="text-sm">
          Suppose a process succeeds with probability <MathBlock inline math="p = 0.2" /> on each of{' '}
          <MathBlock inline math="n = 10" /> independent trials. What is the chance of exactly two
          successes?
        </p>
        <MathBlock math="\Pr(X = 2) = \binom{10}{2}(0.2)^{2}(0.8)^{8} = 45 \times 0.04 \times 0.1678 \approx 0.302" />
        <p className="text-sm mt-2">
          The mean is <MathBlock inline math="np = 2" /> and the variance is{' '}
          <MathBlock inline math="npq = 10 \times 0.2 \times 0.8 = 1.6" />. These numbers are made up
          for illustration; they are not from the lecture.
        </p>
      </div>

      <p>
        The lecture uses a figure showing binomial probability bars for <MathBlock inline math="p = 0.2" />{' '}
        and <MathBlock inline math="p = 0.5" />. With <MathBlock inline math="p = 0.5" /> the shape is
        symmetric around <MathBlock inline math="n/2" />, while a smaller <MathBlock inline math="p" />{' '}
        pushes the mass toward zero.
      </p>

      <h3>Does a Real Process Look Binomial?</h3>

      <p>
        The binomial is a model, and we should test it against data before trusting it. The lecture
        asks whether the number of Steph Curry&apos;s made shots follows a binomial distribution. It
        shows histograms of made shots over 56 games for the first 20 attempts overall and for the
        first 10 three-point and first 10 two-point attempts. The slides annotate the three- and
        two-point histograms with the same verdict: the binomial is &ldquo;not likely.&rdquo; The
        extracted slide text does not spell out the reasoning, so treat this as a case where the
        binomial&apos;s assumptions need a closer look.
      </p>

      {/* ── 3. Hypergeometric ── */}
      <h2>Sampling Without Replacement: The Hypergeometric</h2>

      <p>
        The binomial assumes each trial has the same success probability. That holds when we sample{' '}
        <em>with</em> replacement, or from a very large population. If we sample{' '}
        <em>without</em> replacement from a finite population, the number of successes follows a{' '}
        <ConceptLink conceptId="hypergeometric-distribution">hypergeometric</ConceptLink>{' '}
        distribution. Examples from the lecture include the number of red balls taken from an urn, or
        the number of vegetarian toppings on a pizza.
      </p>

      <p>
        Let <MathBlock inline math="A" /> be the number of successes and <MathBlock inline math="B" />{' '}
        the number of failures in the population, with <MathBlock inline math="N = A + B" />, and let{' '}
        <MathBlock inline math="n" /> be the number of draws:
      </p>

      <MathBlock math="f(x \mid A, B, n) = \frac{\binom{A}{x}\binom{B}{n-x}}{\binom{A+B}{n}}" />

      <MathBlock math="E(X) = n\frac{A}{A+B}, \qquad \text{Var}(X) = n\left(\frac{A}{A+B}\right)\left(\frac{B}{A+B}\right)\left(\frac{A+B-n}{A+B-1}\right)" />

      <p>
        Notice the link to the binomial: if we set <MathBlock inline math="p = A/(A+B)" /> and{' '}
        <MathBlock inline math="q = B/(A+B)" />, the hypergeometric looks like a binomial with a
        finite-population correction. The lecture&apos;s practical point is that if{' '}
        <MathBlock inline math="N" /> is much larger than <MathBlock inline math="n" />, the binomial
        is a good approximation to the hypergeometric.
      </p>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: without replacement, each draw changes the odds of the next</p>
        <p className="text-sm mt-1">
          <strong>Picture:</strong> a village of 50 households, 20 with savings accounts; visit 5 different ones.
          If the first two have accounts, only 18 of the remaining 48 do, so the next is less likely to.
        </p>
        <p className="text-sm mt-1">
          <strong>Why the variance is smaller:</strong> this self-correction makes runs of all savers or no savers
          rarer, so the spread shrinks by the factor (N − n)/(N − 1) = 45/49. The mean stays n · A/N = 2, because by
          symmetry each draw is equally likely to be any household.
        </p>
        <p className="text-sm mt-1">
          <strong>Common mistake:</strong> using the binomial for small populations. Here B(5, 0.4) gives
          P(X = 2) = 0.346 against the correct 0.364. With 5,000 households the correction is 0.999 and the
          difference vanishes (Problem 4 below).
        </p>
      </div>

      {/* ── 4. Negative Binomial and Geometric ── */}
      <h2>Waiting for Successes: Negative Binomial and Geometric</h2>

      <p>
        Now flip the question. Instead of counting successes in a fixed number of trials, consider a
        sequence of independent Bernoulli trials and ask how many trials are needed to achieve{' '}
        <MathBlock inline math="r" /> successes. This is the{' '}
        <strong>negative binomial</strong> distribution. Its probability of needing <MathBlock inline math="x" />{' '}
        trials is:
      </p>

      <MathBlock math="f_X(x) = \binom{x-1}{r-1} p^{r} q^{\,x-r} \quad \text{for } x = r, r+1, \ldots" />

      <p>
        The factor <MathBlock inline math="p^{r-1} q^{x-r}" /> is the probability of any one sequence
        with <MathBlock inline math="r-1" /> successes and <MathBlock inline math="x-r" /> failures, and{' '}
        <MathBlock inline math="\binom{x-1}{r-1}" /> counts how many such sequences exist. The final trial
        is a success with probability <MathBlock inline math="p" />. For this count of <em>trials</em>, the mean and
        variance are:
      </p>

      <MathBlock math="E(X) = \frac{r}{p}, \qquad \text{Var}(X) = \frac{rq}{p^{2}}" />

      <p>
        Counting <em>failures</em> instead, <MathBlock inline math="Y = X - r" />, gives mean{' '}
        <MathBlock inline math="E(Y) = \frac{rq}{p}" /> with the same variance. The two conventions differ by the
        constant r, so the mean depends on which count a source uses. R's functions{' '}
        <code>dnbinom</code> and <code>dgeom</code> count failures, not total trials. Always check the convention
        before you use a formula or a software call.
      </p>

      <p>
        The geometric distribution is the case <MathBlock inline math="r = 1" />. Using the failures convention that R
        uses, it counts the number of failures before the first success:
      </p>

      <MathBlock math="f(y; p) = p\, q^{y}, \qquad y = 0, 1, 2, \ldots, \qquad E(Y) = \frac{q}{p}" />

      <p>
        Two facts tie these together. The sum of <MathBlock inline math="r" /> independent geometric
        variables is a negative binomial. And, going the other way, if the{' '}
        <MathBlock inline math="X_i" /> are i.i.d. negative binomial with parameters{' '}
        <MathBlock inline math="(r_i, p)" />, their sum is negative binomial with parameters{' '}
        <MathBlock inline math="(\sum r_i, p)" />. The geometric also has a striking property, the{' '}
        <ConceptLink conceptId="memorylessness">memoryless</ConceptLink> property, which we explore below.
      </p>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: waiting for a success takes about 1/p tries</p>
        <p className="text-sm mt-1">
          <strong>Picture:</strong> a survey team reaches a willing household on one call in four (p = 0.25). On
          average it makes 4 calls per interview, so 12 calls for 3 interviews.
        </p>
        <p className="text-sm mt-1">
          <strong>Why it works:</strong> the waiting time for r successes is the sum of r independent geometric waits,
          one per success, so the means and (independent) variances add: r/p and r · q/p².
        </p>
        <p className="text-sm mt-1">
          <strong>Common mistake:</strong> mixing the two conventions. &ldquo;Trials until the first success&rdquo;
          has mean 1/p = 4; &ldquo;failures before the first success&rdquo; has mean q/p = 3. R&apos;s{' '}
          <code>dgeom(2, 0.25)</code> = 0.1406 is the probability of 2 failures, which is the same event as
          &ldquo;first success on call 3.&rdquo;
        </p>
      </div>

      {/* ── 5. Poisson ── */}
      <h2>Counting Events Over Time: The Poisson Distribution</h2>

      <p>
        The Poisson distribution describes the probability of a given number of events in a fixed
        interval of time, provided three things hold: the events can be counted in whole numbers, the
        occurrences are independent, and the average frequency of occurrence is known. Good examples
        are the number of goals in a soccer match, the number of ideas a researcher has in a month,
        or the number of accidents.
      </p>

      <p>
        To see where the formula comes from, the lecture formalizes a counting process{' '}
        <MathBlock inline math="N_t" />, for <MathBlock inline math="t \ge 0" />, that is
        integer-valued and satisfies five properties:
      </p>

      <ol className="list-decimal list-inside text-sm space-y-1 ml-2">
        <li><MathBlock inline math="N_0 = 0" />.</li>
        <li>For <MathBlock inline math="s < t" />, <MathBlock inline math="N_s" /> and{' '}
          <MathBlock inline math="N_t - N_s" /> are independent. Arrivals in disjoint intervals are independent.</li>
        <li><MathBlock inline math="N_s" /> and <MathBlock inline math="N_{t+s} - N_t" /> have the same
          distribution. The number of arrivals depends only on the length of the period.</li>
        <li>For small <MathBlock inline math="\Delta t" />, <MathBlock inline math="\Pr(N_{\Delta t} = 1) \approx \lambda \Delta t" />. The rate <MathBlock inline math="\lambda" /> is constant over small intervals.</li>
        <li>For small <MathBlock inline math="\Delta t" />, <MathBlock inline math="\Pr(N_{\Delta t} > 1) \approx 0" />. No simultaneous arrivals.</li>
      </ol>

      <p className="mt-3">
        If a process satisfies these properties, then for any non-negative integer <MathBlock inline math="k" />:
      </p>

      <MathBlock math="\Pr(N_t = k) = \frac{(\lambda t)^{k} e^{-\lambda t}}{k!}" />

      <p>
        The rate <MathBlock inline math="\lambda" /> and the time <MathBlock inline math="t" /> always
        appear together, so we combine them into one parameter <MathBlock inline math="\mu = \lambda t" />.
        Here <MathBlock inline math="\lambda" /> is the propensity to arrive per unit of time, and{' '}
        <MathBlock inline math="\mu" /> is the expected propensity over the whole interval. A Poisson
        variable has the same mean and variance, both equal to <MathBlock inline math="\lambda t" />:
      </p>

      <MathBlock math="E[N_t] = \lambda t, \qquad \text{Var}[N_t] = \lambda t" />

      <p>
        The distribution is skewed, since it cannot be negative, but it grows closer to symmetric as{' '}
        <MathBlock inline math="\lambda t" /> increases.
      </p>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: many tiny independent chances, each rarely firing</p>
        <p className="text-sm mt-1">
          <strong>Picture:</strong> chop a year into 365 days. On each day a household has a small, equal chance of
          a clinic visit, independent of other days. The yearly count is binomial with huge n and tiny p, which is
          Poisson with μ = np.
        </p>
        <p className="text-sm mt-1">
          <strong>Why mean = variance:</strong> the binomial variance is np(1 − p). When p is tiny, 1 − p ≈ 1, so the
          variance is ≈ np, the mean. That single fact is what makes the Poisson easy to test.
        </p>
        <p className="text-sm mt-1">
          <strong>Common mistake:</strong> calling any count Poisson. If some households are frail and visit often
          while others never go, each household may be Poisson, but the pooled counts are not: their variance
          exceeds their mean. The running case below shows exactly this.
        </p>
      </div>

      <ExpandableReading title="Deep dive: the Poisson as a limit of the binomial">
        <p>
          Why does the Poisson formula look like the binomial? Divide the interval{' '}
          <MathBlock inline math="[0, t]" /> into <MathBlock inline math="n" /> subintervals so small that
          two occurrences in one subinterval are practically impossible. Each subinterval then has
          success probability <MathBlock inline math="p = \lambda t / n" />, and the number of successes
          across the <MathBlock inline math="n" /> subintervals is approximately binomial.
        </p>
        <p className="mt-2">
          The lecture notes that as the number of subintervals goes to infinity, the binomial probability{' '}
          <MathBlock inline math="\binom{n}{k}p^k(1-p)^{n-k}" /> converges to{' '}
          <MathBlock inline math="\frac{\mu^k e^{-\mu}}{k!}" /> with <MathBlock inline math="\mu = np" /> fixed.
          For small <MathBlock inline math="p" />, the Poisson therefore approximates the binomial and is
          often easier to compute.
        </p>
      </ExpandableReading>

      <h3>When the Poisson Is the Wrong Tool</h3>

      <p>
        The Poisson has one parameter that governs both the mean and the variance. This is convenient,
        but it is also restrictive: you cannot raise the mean without raising the variance. The negative
        binomial is a generalization that does not have this property, which makes it a natural
        alternative when real count data are more spread out than a Poisson allows.
      </p>

      <p>
        The independence assumption matters too. The lecture gives the example of students arriving at
        the coop. Students arrive together, so the events are not independent, and a Poisson model will
        fit poorly. Before using a Poisson, ask whether arrivals really happen one at a time and
        independently.
      </p>

      <p>
        Count data alone also cannot establish a homogeneous Poisson process. Two different processes can
        produce the same counts. Checking that the counts look Poisson is a diagnostic, not a proof: test the
        mean-variance relationship, look for overdispersion, and check the exposure. A count per unit of time
        needs a common exposure length; if the observation windows differ, compare rates, not raw counts.
        Structural zeros (units that can never have events) and clusters of arrivals also break the simple model.
      </p>

      <RunningCase dataset="household" title="Are clinic visits Poisson? A mean-variance check">
        <p>
          Across the 2,000 Riverton households, yearly clinic visits have mean {S.household.clinicVisits.mean} and
          variance {S.household.clinicVisits.variance}. A Poisson would need these to be equal; the ratio is about{' '}
          {(S.household.clinicVisits.variance / S.household.clinicVisits.mean).toFixed(2)}. Comparing shares with a
          Poisson of the same mean (computed from the CSV):
        </p>
        <table className="text-sm my-2">
          <thead>
            <tr><th className="pr-4 text-left">Visits</th><th className="pr-4">0</th><th className="pr-4">1</th><th className="pr-4">2</th><th className="pr-4">5 or more</th></tr>
          </thead>
          <tbody>
            <tr><td className="pr-4">Data</td><td className="pr-4">{(100 * S.household.clinicVisits.shareZero).toFixed(1)}%</td><td className="pr-4">28.2%</td><td className="pr-4">20.9%</td><td className="pr-4">6.7%</td></tr>
            <tr><td className="pr-4">Poisson(1.73)</td><td className="pr-4">17.7%</td><td className="pr-4">30.7%</td><td className="pr-4">26.5%</td><td className="pr-4">3.2%</td></tr>
          </tbody>
        </table>
        <p>
          The data have too many zeros and too many heavy users, the classic signature of overdispersion. One
          explanation uses the law of total variance from Chapter 9: if each household has its own rate λ and visits
          are Poisson given λ, then Var(X) = E(λ) + Var(λ), so heterogeneity in λ of about 2.82 − 1.73 ≈ 1.09 would
          produce this pattern. Urban and rural households have almost the same mean (about 1.72 and 1.74 visits), so
          the heterogeneity is not explained by location. A negative binomial would be a better first model.
        </p>
        <p>
          <strong>What it cannot show:</strong> mixing rates and dependent visits (one illness causing several trips)
          can both create overdispersion, and counts alone cannot tell them apart. The data are synthetic: the
          generator deliberately drew a different rate for each household, so this is a check of method, not a
          finding about real clinics.
        </p>
      </RunningCase>

      {/* ── 6. Exponential ── */}
      <h2>Waiting Times: The Exponential Distribution</h2>

      <p>
        The <ConceptLink conceptId="exponential-distribution">exponential</ConceptLink> distribution models the
        waiting time between two events in a Poisson process. Its density is:
      </p>

      <MathBlock math="f(x) = \lambda e^{-\lambda x} \quad \text{for } x > 0, \qquad 0 \text{ otherwise}" />

      <MathBlock math="E(X) = \frac{1}{\lambda}, \qquad \text{Var}(X) = \frac{1}{\lambda^{2}}" />

      <p>
        The exponential is a special case of the gamma distribution, which describes the waiting time
        until a number of occurrences (not necessarily an integer) has happened. The lecture skips the
        gamma&apos;s mathematical description for now.
      </p>

      <p>
        The exponential&apos;s most distinctive feature is its memoryless property, which is shared with
        the geometric distribution. We now make that precise.
      </p>

      <ExpandableReading title="Deep dive: memorylessness">
        <p>
          The exponential satisfies <MathBlock inline math="\Pr(X > t) = e^{-\lambda t}" />. As a
          consequence, for any <MathBlock inline math="t, h > 0" />:
        </p>
        <MathBlock math="\Pr(X > t + h \mid X > t) = \Pr(X > h)" />
        <p className="mt-2">
          In words: if you have already waited <MathBlock inline math="t" /> minutes, the chance of waiting
          at least <MathBlock inline math="h" /> more minutes is the same as if you had just started. The
          process has no memory of how long it has been running.
        </p>
        <p className="mt-2">
          The geometric distribution has the same property in discrete form. The lecture&apos;s example:
          suppose 20 failures occur on the first 20 trials. Because the trials are independent, the number
          of additional failures before the first success is again geometric with the same{' '}
          <MathBlock inline math="p" />. The past failures tell you nothing about the future.
        </p>
      </ExpandableReading>

      {/* ── 7. Uniform ── */}
      <h2>The Uniform Distribution</h2>

      <p>
        The uniform distribution on the interval{' '}
        <MathBlock inline math="[a, b]" /> gives equal weight to every sub-interval of the same length.
        The probability that <MathBlock inline math="X" /> falls in a sub-interval depends only on that
        sub-interval&apos;s length:
      </p>

      <MathBlock math="f_X(x) = \frac{1}{b-a} \text{ for } a \le x \le b, \qquad 0 \text{ otherwise}" />

      <MathBlock math="F(x) = \frac{x-a}{b-a} \text{ for } a \le x \le b" />

      <MathBlock math="E(X) = \frac{a+b}{2}, \qquad \text{Var}(X) = \frac{(b-a)^{2}}{12}" />

      <p>
        Setting <MathBlock inline math="a = 0" /> and <MathBlock inline math="b = 1" /> gives the{' '}
        <strong>standard uniform</strong> <MathBlock inline math="U(0,1)" />. If <MathBlock inline math="u" />{' '}
        is standard uniform, then so is <MathBlock inline math="1 - u" />.
      </p>

      <p>
        The uniform is useful in many places, including hypothesis testing and the generation of random
        samples. Computers do not produce true random numbers. Most programming languages generate
        pseudo-random numbers, which are effectively draws from a standard uniform. For example, when you
        want to randomly assign units to a treatment group and a control group, you can draw uniform
        numbers and compare them with a cutoff.
      </p>

      <ExpandableReading title="Deep dive: sampling with the inverse CDF method">
        <p>
          From a uniform draw you can produce samples from many (though not all) distributions using the
          inverse CDF method. If <MathBlock inline math="U" /> is standard uniform and{' '}
          <MathBlock inline math="F" /> is the cumulative distribution function you want, then{' '}
          <MathBlock inline math="F^{-1}(U)" /> has distribution <MathBlock inline math="F" />.
        </p>
        <p className="mt-2">
          For the exponential, <MathBlock inline math="F(x) = 1 - e^{-\lambda x}" />. Solving{' '}
          <MathBlock inline math="u = F(x)" /> gives <MathBlock inline math="x = -\ln(1-u)/\lambda" />. This
          is our own derivation of the inversion, not a formula printed in the slides.
        </p>
        <p className="mt-2">
          In practice you would usually call a built-in sampler in software such as R rather than invert a
          CDF by hand. The normal has no closed-form CDF, so its inverse must be computed numerically. Software
          routines handle that step.
        </p>
      </ExpandableReading>

      {/* ── 8. Normal ── */}
      <h2>The Normal Distribution</h2>

      <p>
        The <ConceptLink conceptId="normal-distribution">normal</ConceptLink> distribution is the bell curve.
        It is symmetric and unimodal, has thin tails, and has support on the whole real line. Its
        density depends on a mean <MathBlock inline math="\mu" /> and variance <MathBlock inline math="\sigma^2" />:
      </p>

      <MathBlock math="f(x \mid \mu, \sigma^2) = \frac{1}{\sigma\sqrt{2\pi}} \exp\left(-\frac{(x-\mu)^{2}}{2\sigma^{2}}\right), \qquad -\infty < x < \infty" />

      <p>
        We write <MathBlock inline math="X \sim N(\mu, \sigma^2)" />. The parameters are exactly the mean and
        variance: <MathBlock inline math="E(X) = \mu" /> and <MathBlock inline math="\text{Var}(X) = \sigma^2" />.
        Parameter conventions matter in software: R's <code>dnorm</code>, <code>pnorm</code> and <code>rnorm</code> take
        the <em>standard deviation</em> <MathBlock inline math="\sigma" />, not the variance, as the third argument.
      </p>

      <p>
        The <ConceptLink conceptId="standard-normal-distribution">standard normal</ConceptLink> has mean 0 and
        variance 1. Any normal variable can be built from a standard normal <MathBlock inline math="Z" />{' '}
        through <MathBlock inline math="X = \mu + \sigma Z" />. Since the lecture notes that{' '}
        <MathBlock inline math="X_2 = a + bX_1" /> stays normal when <MathBlock inline math="X_1" /> is
        normal, this transformation preserves normality.
      </p>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: a z-score measures distance from the mean in standard deviations</p>
        <p className="text-sm mt-1">
          <strong>Picture:</strong> reading scores with mean 50 and SD 10. A score of 65 is 1.5 SDs above the mean,
          and every normal puts the same share, about 6.7%, beyond 1.5 SDs.
        </p>
        <p className="text-sm mt-1">
          <strong>Why it works:</strong> P(X ≤ x) = P(μ + σZ ≤ x) = P(Z ≤ (x − μ)/σ), because σ &gt; 0 keeps the
          inequality in the same direction. One table for Z therefore serves every normal.
        </p>
        <p className="text-sm mt-1">
          <strong>Common mistake:</strong> dividing by the variance. In N(50, 100) the second number is σ² = 100, so
          σ = 10; using 100 gives z = 0.15 and a share of about 44% above 65 instead of 6.7%.
        </p>
      </div>

      <p>
        The normal also has a very useful property about sums. If <MathBlock inline math="X_1, \ldots, X_n" />{' '}
        are independent with <MathBlock inline math="X_i \sim N(\mu_i, \sigma_i^2)" />, then their sum is normal
        with mean <MathBlock inline math="\sum \mu_i" /> and variance <MathBlock inline math="\sum \sigma_i^2" />.
        We knew the mean and variance from general rules for sums, but the fact that the sum is still
        normal is the new part.
      </p>

      <h3>Why the Normal Is Everywhere: Standardizing a Binomial</h3>

      <p>
        The normal appears as the limit of the binomial. Let <MathBlock inline math="X \sim B(n, p)" />. Standardize
        it by subtracting its mean and dividing by its standard deviation. The lecture&apos;s theorem says that for
        any numbers <MathBlock inline math="c" /> and <MathBlock inline math="d" />:
      </p>

      <MathBlock math="\lim_{n \to \infty} \Pr\!\left(c < \frac{X - np}{\sqrt{np(1-p)}} \le d\right) = \int_{c}^{d} \frac{1}{\sqrt{2\pi}} e^{-x^{2}/2}\, dx" />

      <p>
        The standardized binomial keeps mean zero and variance one, and as <MathBlock inline math="n" /> grows
        its distribution approaches the standard normal. The lecture illustrates this with binomial
        histograms for <MathBlock inline math="p = 0.5" /> that widen as <MathBlock inline math="n" /> grows
        and then, after standardizing, line up on a common scale. Chapter 11 shows that the same thing happens to
        standardized sums and averages of almost any i.i.d. variables: this is the central limit theorem.
      </p>

      <ExpandableReading title="Deep dive: reading the standardized binomial">
        <p>
          Standardizing puts every binomial on the same footing. Compare <MathBlock inline math="B(10, 0.5)" />,{' '}
          <MathBlock inline math="B(20, 0.5)" /> and <MathBlock inline math="B(60, 0.5)" />. Their raw histograms
          sit on different axes: the means are 5, 10 and 30. After subtracting the mean and dividing by the
          standard deviation, all three are described by the same bell shape. This is why the normal
          approximation is so widely used for counts that are the sum of many small pieces.
        </p>
      </ExpandableReading>

      <h3>Finding Probabilities Under the Normal Curve</h3>

      <p>
        The integral of the normal density over most regions has no closed form. In practice we use tables
        or software. The lecture reads a standard normal table with the left column giving the first digits
        (for example <MathBlock inline math="-1.2" />) and the top row giving the second decimal (for example{' '}
        <MathBlock inline math="0.03" />). A few rules let you reuse the table:
      </p>

      <ul className="list-disc list-inside text-sm space-y-1 ml-2">
        <li>
          Complement: <MathBlock inline math="\Pr(Z > z) = 1 - \Pr(Z < z)" />.
        </li>
        <li>
          Symmetry: <MathBlock inline math="\Pr(Z < 1.45) = \Pr(Z > -1.45) = 1 - \Pr(Z < -1.45)" />.
        </li>
        <li>
          Intervals: <MathBlock inline math="\Pr(-1.23 < Z < 1.45) = \Pr(Z < 1.45) - \Pr(Z < -1.23)" />.
        </li>
        <li>
          Non-standard normals: first standardize <MathBlock inline math="X" />, then use the table.
        </li>
      </ul>

      <div className="bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 p-4 rounded-r-lg my-4">
        <h4 className="font-semibold text-amber-800 dark:text-amber-200">Worked Example (from the lecture)</h4>
        <p className="text-sm text-amber-700 dark:text-amber-300 mt-1">
          Find <MathBlock inline math="\Pr(Z < -1.23)" />. Go down the left column to{' '}
          <MathBlock inline math="-1.2" /> and across the top row to <MathBlock inline math="0.03" />. The table
          entry is about <MathBlock inline math="0.1093" />. The lecture&apos;s slide text shows the value as
          &ldquo;1.093,&rdquo; which is almost certainly a dropped leading zero, since a probability cannot
          exceed 1.
        </p>
        <p className="text-sm text-amber-700 dark:text-amber-300 mt-2">
          Now find <MathBlock inline math="\Pr(-1.23 < Z < 1.45)" />. Using the table values{' '}
          <MathBlock inline math="\Pr(Z < 1.45) \approx 0.9265" /> and <MathBlock inline math="\Pr(Z < -1.23) \approx 0.1093" />:
        </p>
        <MathBlock math="\Pr(-1.23 < Z < 1.45) = 0.9265 - 0.1093 \approx 0.817" />
        <p className="text-sm text-amber-700 dark:text-amber-300 mt-1">
          The two table values are standard normal table entries, not numbers printed in the slides.
        </p>
      </div>

      {/* ── 9. Decision Scenario ── */}
      <h2>Putting It Together</h2>

      <p>
        Choosing a distribution is a modelling decision, not a lookup. Here is a realistic situation that
        draws on the Poisson discussion above.
      </p>

      <DecisionScenario
        title="Choosing a model for counts"
        scenario="You are studying how many students walk up to a campus coffee shop in each 10-minute interval. You have weeks of counts and your first instinct is to fit a Poisson distribution, since the data are counts. What should you do first?"
        options={[
          {
            label: 'Fit a Poisson and move on, because count data always follow a Poisson',
            feedback: 'It is a very natural first instinct, and the Poisson is a good tool. But count data do not always follow a Poisson. The lecture points out that the Poisson needs independent arrivals, and students who arrive together break that assumption. Checking the assumption before fitting is what protects you from a misleading model.',
            isCorrect: false,
          },
          {
            label: 'Check whether arrivals look independent, and compare the variance of the counts with their mean',
            feedback: 'Well reasoned. The Poisson ties the mean and variance together, so a variance far from the mean is a warning sign. Independence is also essential, and group arrivals are a classic violation. If these checks fail, a more flexible model such as the negative binomial may fit better.',
            isCorrect: true,
          },
          {
            label: 'Use a normal distribution, because the counts are large enough',
            feedback: 'The normal can be a reasonable approximation for large counts, as the standardized binomial theorem shows. But size alone is not a justification. The normal ignores that counts are whole numbers, and it does not describe how the arrivals were generated. Start from the process, not from the size of the numbers.',
            isCorrect: false,
          },
        ]}
      />

      {/* ── 10. Summary ── */}
      <h2>Chapter Summary</h2>

      <p>
        The distributions in this lecture are linked by a handful of ideas. The Bernoulli is the building
        block, and sums of Bernoulli variables give the binomial. Sampling without replacement gives the
        hypergeometric. Waiting for successes gives the geometric and negative binomial. Counting events
        over time gives the Poisson, and waiting times between those events give the exponential. The
        normal appears as the limit of standardized sums, and the uniform underlies random sampling.
        Knowing which assumption each distribution rests on is the key to using them well.
      </p>

      <KeyTakeaways items={[
        'The Bernoulli is one trial; the binomial is the number of successes in n i.i.d. trials, with mean np and variance npq',
        'Sampling without replacement gives the hypergeometric, which approaches the binomial when the population is much larger than the sample',
        'The geometric counts failures before the first success and is memoryless; the negative binomial generalizes it to r successes',
        'The Poisson counts events over time under independence, constant rate and no simultaneous arrivals; its mean and variance both equal the rate times time',
        'The exponential models waiting times in a Poisson process and is memoryless; the normal is the limit of standardized binomial sums',
      ]} />

      <h2>Review Questions</h2>

      <ol className="list-decimal list-inside space-y-2 text-sm">
        <li>
          Explain why a binomial random variable is a sum of i.i.d. Bernoulli variables, and use that to derive
          its mean and variance.
        </li>
        <li>
          Describe a situation where sampling without replacement produces a hypergeometric distribution, and explain
          when the binomial is a good approximation to it.
        </li>
        <li>
          State the memoryless property of the geometric distribution in your own words, and give an example of why it
          holds when the trials are independent.
        </li>
        <li>
          List the assumptions of the Poisson process. Which one is most likely to fail when people arrive in groups?
        </li>
        <li>
          Standardize a binomial <MathBlock inline math="X \sim B(100, 0.3)" /> and state what distribution the
          standardized variable approaches as <MathBlock inline math="n" /> grows.
        </li>
      </ol>

      <ProblemSet chapterId="ch10" />

      <QuizSection chapterId="ch10" />

    </ChapterLayout>
  )
}
