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

export default function Ch9() {
  return (
    <ChapterLayout title="Probability — Moments of a Distribution" subtitle="Lecture 9">

      {/* ── Learning Objectives ── */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-r-lg">
        <h3 className="font-semibold text-blue-800 dark:text-blue-200">Learning Objectives</h3>
        <ul className="list-disc list-inside text-sm text-blue-700 dark:text-blue-300 mt-2 space-y-1">
          <li>Compute the expectation of a function of a random variable, E(g(X)), without first deriving the distribution of Y = g(X)</li>
          <li>Use the properties of expectation, including linearity and when independence is needed</li>
          <li>Describe spread with variance and standard deviation, and apply their rules for shifts and scalings</li>
          <li>Compute conditional expectations and apply the Law of Iterated Expectations</li>
          <li>Decompose uncertainty with the Law of Total Variance</li>
          <li>Interpret covariance and correlation, and use the Markov and Chebyshev inequalities</li>
        </ul>
      </div>

      <ChapterBridge
        builtOn={[
          { to: '/ch6', label: 'Ch 6: Joint, marginal and conditional distributions', why: 'Conditional expectation and covariance are averages taken over the joint and conditional distributions built there.' },
          { to: '/ch8', label: 'Ch 8: Expectation and summary features', why: 'This chapter extends the single-variable expectation of Chapter 8 to functions, conditional means and pairs of variables.' },
        ]}
        leadsTo={[
          { to: '/ch11', label: 'Ch 11: Sampling distributions', why: 'The variance of a sum gives the variance of a sample mean, σ²/n, and the design effect of clustered samples.' },
          { to: '/ch16', label: 'Ch 16: The linear model', why: 'The regression preview here, β = Cov(X, Y)/Var(X), becomes the population target of OLS.' },
          { to: '/ch17', label: 'Ch 17: Omitted variable bias', why: 'The bias formula is a covariance between the included regressor and the omitted one.' },
        ]}
      />

      {/* ── 1. Moments of a Function of a Random Variable ── */}
      <h2>Moments of a Function of a Random Variable</h2>

      <p>
        So far we have talked about moments of a distribution, especially the{' '}
        <ConceptLink conceptId="expectation-operator">expectation</ConceptLink>, which tells us where
        a random variable is centered. Now suppose we care about the same kind of feature, but for a
        transformed variable. Instead of X, we want the expectation of Y = g(X), for some function g.
      </p>

      <p>
        One route is obvious. We could work out how Y is distributed, and then compute E(Y) from
        that distribution. That always works, but it can be tedious. The lecture points out that
        there is often an easier way. It can be shown that we can compute the expectation of g(X)
        directly from the distribution of X:
      </p>

      <MathBlock math="E(Y) = E(g(X)) = \int y\, f_Y(y)\, dy = \int g(x)\, f_X(x)\, dx" />

      <p>
        The left-hand side requires the distribution of Y. The right-hand side only requires the
        distribution of X, weighted by the transformation g. This idea is captured in the{' '}
        <ConceptLink conceptId="expectation-of-function">expectation of a function of X</ConceptLink>.
        For a discrete X, the integral becomes a sum over the possible values of X.
      </p>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: average the transformed values, weighted by how likely X is</p>
        <p className="text-sm mt-1">
          <strong>Picture:</strong> X is a die roll and you are paid X². You do not need the distribution of the
          payoff; just list each face, square it, and weight by 1/6: (1 + 4 + 9 + 16 + 25 + 36)/6 ≈ 15.17.
        </p>
        <p className="text-sm mt-1">
          <strong>Why it works:</strong> every outcome of X produces exactly one value of g(X), so summing g(x)
          over the outcomes of X, with their probabilities, counts every value of Y with the right total weight.
        </p>
        <p className="text-sm mt-1">
          <strong>Common mistake:</strong> E(g(X)) = g(E(X)). For the die, E(X)² = 3.5² = 12.25, not 15.17. The two
          agree only when g is linear (Jensen&apos;s inequality, met in Chapter 7, says which way the gap goes).
        </p>
      </div>

      {/* ── 2. The St. Petersburg Paradox ── */}
      <h2>A Classic Example: The St. Petersburg Paradox</h2>

      <p>
        The lecture uses a famous example, first discussed by the eighteenth-century mathematician
        Nicolaus Bernoulli and published in the St. Petersburg Academy proceedings in 1738. It is a
        classic probability paradox, and one where economists come out looking particularly good.
      </p>

      <p>Here is the game. I flip a fair coin until it comes up heads. If the number of flips needed is X, I pay you 2 to the power X dollars. How much would you be willing to pay me to play?</p>

      <p>
        A natural first answer is that you should be willing to pay your expected winnings. So let
        us compute them. Let X be the number of flips required. Because the coin is fair and we flip
        until the first head, X follows a geometric distribution with success probability one half.
        The lecture notes that E(X) = 2, which you can look up for a geometric distribution with
        p = 0.5. Your winnings are Y = 2^X.
      </p>

      <p>Using the expectation of a function of X, the calculation goes:</p>

      <MathBlock math="E(Y) = \sum_{x=1}^{\infty} 2^{x} \left(\tfrac{1}{2}\right)^{x} = \sum_{x=1}^{\infty} 1 = \infty" />

      <p>
        Every term in the sum equals 1, so the expected winnings are infinite. Yet no one would
        pay an infinite amount to play this game. The lecture notes that it would be hard to find a
        taker at $20, which is a lot less than infinity. That is the paradox. But is it really a
        paradox?
      </p>

      <ExpandableReading title="Why economists say it is not really a paradox">
        <p>
          Economists know that people have <strong>diminishing marginal utility</strong> of money.
          Their valuation of an additional dollar falls as the amount of money they already have
          rises. A player does not value a payoff of a billion dollars a billion times more than one
          dollar.
        </p>
        <p className="mt-2">
          So let Z be the player&apos;s valuation of the winnings, given by Z = log(Y) = log(2^X).
          Then the expected valuation is finite. Using log(2^x) = x log 2, the lecture computes:
        </p>
        <MathBlock math="E(Z) = \sum_{x=1}^{\infty} \log(2^{x}) \left(\tfrac{1}{2}\right)^{x} = \log(2) \sum_{x=1}^{\infty} x \left(\tfrac{1}{2}\right)^{x} = 2 \log(2)" />
        <p className="mt-2">
          This is finite. The paradox dissolves once we measure the value of winnings the way people
          actually value them, rather than in raw dollars.
        </p>
      </ExpandableReading>

      {/* ── 3. Properties of Expectation ── */}
      <h2>Properties of Expectation</h2>

      <p>
        Expectation has a few simple properties that we use again and again. Let a and b be
        constants, and let X, Y, X1, ..., Xn be random variables.
      </p>

      <ol className="list-decimal list-inside space-y-2 ml-2">
        <li>A constant has expectation equal to itself: E(a) = a.</li>
        <li>Expectation is linear in a shift and scaling: if Y = aX + b, then E(Y) = aE(X) + b.</li>
        <li>The expectation of a sum is the sum of the expectations: E(X1 + X2 + ... + Xn) = E(X1) + E(X2) + ... + E(Xn).</li>
        <li>A weighted sum works the same way: E(a1X1 + ... + anXn + b) = a1E(X1) + ... + anE(Xn) + b.</li>
        <li>If X and Y are independent, then E(XY) = E(X)E(Y).</li>
      </ol>

      <MathBlock math="E(aX + b) = aE(X) + b" />

      <p>
        Property 3 is worth pausing on. The lecture asks the natural question: what if the X&apos;s
        are not independent? The answer is that they do not have to be independent. The
        expectation of a sum is the sum of expectations <em>always</em>. Independence is only needed
        for the product rule in property 5. This is why expectation is such a convenient tool: it
        behaves linearly even when variables are tangled together.
      </p>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: the average of a total is the total of the averages</p>
        <p className="text-sm mt-1">
          <strong>Picture:</strong> a household&apos;s income is the sum of two earners&apos; incomes. If one earns
          600 on average and the other 400, the household earns 1,000 on average, whether or not the two incomes
          rise and fall together.
        </p>
        <p className="text-sm mt-1">
          <strong>Why it works:</strong> E(X + Y) is a single sum (or integral) over the joint distribution of
          (x + y) times its probability. Split it into the x part and the y part; each piece collapses to a
          marginal mean. Nothing in that step uses independence.
        </p>
        <p className="text-sm mt-1">
          <strong>Common mistake:</strong> extending this to products. If X is a fair coin (0/1) and Y = X, then
          E(XY) = E(X²) = 0.5, but E(X)E(Y) = 0.25. The product rule needs independence.
        </p>
      </div>

      {/* ── 4. Variance ── */}
      <h2>Variance: Measuring Spread</h2>

      <p>
        The expectation tells us the location, or center, of a distribution. We often also want to
        describe how spread out it is. For that we use another moment, the{' '}
        <ConceptLink conceptId="moment-variance">variance</ConceptLink>. Variance is itself an
        expectation, namely the expected squared distance of X from its mean:
      </p>

      <MathBlock math="\text{Var}(X) = E\left[(X - \mu)^2\right] = \sigma^2" />

      <p>
        Here μ = E(X) and we often write the variance as σ², the Greek letter sigma squared. Because
        variance is an expectation, many of its properties follow directly from the properties of
        expectation.
      </p>

      <p>The lecture lists the key properties:</p>

      <ol className="list-decimal list-inside space-y-2 ml-2">
        <li>Variance is never negative: Var(X) ≥ 0.</li>
        <li>A constant has zero variance: Var(a) = 0.</li>
        <li>Adding a constant does not change variance, but scaling does: Var(aX + b) = a² Var(X).</li>
        <li>For independent variables, variances add: Var(X1 + ... + Xn) = Var(X1) + ... + Var(Xn). Here independence really matters.</li>
        <li>For independent variables, Var(a1X1 + ... + anXn + b) = a1² Var(X1) + ... + an² Var(Xn).</li>
        <li>A handy shortcut: Var(X) = E(X²) − [E(X)]².</li>
      </ol>

      <p>
        Property 3 has an intuitive reading. If you shift a distribution, its spread stays the same.
        If you shrink or stretch it by a factor a, the variance changes by the square of that factor.
        Property 6 is often the quickest way to compute a variance by hand, because E(X²) and E(X)
        are usually easier to get than the squared deviations. Property 5 is the workhorse of Chapter 11:
        with n independent draws of variance σ², the sample mean has variance n · σ²/n² = σ²/n.
      </p>

      <MathBlock math="\text{Var}(aX + b) = a^2 \, \text{Var}(X)" />

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: variance is the average squared distance from the center</p>
        <p className="text-sm mt-1">
          <strong>Picture:</strong> convert incomes from dollars to cents (a = 100). Every distance from the mean
          becomes 100 times longer, so every squared distance becomes 10,000 times larger. Adding a bonus of 50 to
          everyone (b = 50) moves the center too, so no distance changes.
        </p>
        <p className="text-sm mt-1">
          <strong>Why it works:</strong> (aX + b) − E(aX + b) = a(X − μ). The b cancels, and squaring turns a into a².
        </p>
        <p className="text-sm mt-1">
          <strong>Common mistake:</strong> Var(X − Y) = Var(X) − Var(Y). With X and Y independent and each of
          variance 4, that gives 0, as if the difference were certain. In fact Var(X − Y) = 4 + 4 = 8: subtracting
          a noisy quantity adds noise.
        </p>
      </div>

      <p>
        Variance is measured in squared units, which can be awkward to interpret. So we also define
        the standard deviation, which has the same units as the random variable:
      </p>

      <MathBlock math="\text{SD}(X) = \sqrt{\text{Var}(X)} = \sigma" />

      <p>
        Since variance is an expectation, we can apply the expectation-of-a-function result to get
        the variance of a function of a random variable. If Y = r(X), the variance of Y is the
        expected squared deviation of r(X) from its own mean.
      </p>

      <ExpandableReading title="Why variance needs independence but expectation does not">
        <p>
          The variance of a sum picks up a cross term. Two variables that move together make the
          sum more spread out, and two variables that move in opposite directions partly cancel.
          The general rule is Var(X + Y) = Var(X) + Var(Y) + 2 Cov(X, Y), which we reach later in this
          chapter.
        </p>
        <p className="mt-2">
          When X and Y are independent, the covariance is zero, so the cross term disappears and
          variances simply add. Expectation has no cross term at all, which is why E(X + Y) =
          E(X) + E(Y) holds no matter how the variables are related.
        </p>
      </ExpandableReading>

      {/* ── 5. Conditional Expectation ── */}
      <h2>Conditional Expectation</h2>

      <p>
        A <ConceptLink conceptId="conditional-expectation">conditional expectation</ConceptLink> is
        simply the expectation of a conditional distribution. Written out, it is the mean of Y after
        we learn the value of X:
      </p>

      <MathBlock math="E(Y \mid X) = \int y\, f_{Y|X}(y \mid x)\, dy" />

      <p>
        There is a subtle but important point here. E(Y | X) is a function of X, and because X is
        random, E(Y | X) is also a random variable. By contrast, E(Y | X = x) is just a number, the
        average of Y when X takes the specific value x.
      </p>

      <h3>The Law of Iterated Expectations</h3>

      <p>
        Averaging the conditional means gives you back the overall mean. This is the{' '}
        <ConceptLink conceptId="law-of-iterated-expectations">Law of Iterated Expectations</ConceptLink>:
      </p>

      <MathBlock math="E\big(E(Y \mid X)\big) = E(Y)" />

      <p>
        The lecture admits that this may seem a little mysterious at first, and it is not obvious
        how useful it is. The worked example below should help make it concrete.
      </p>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: the overall average is a weighted average of group averages</p>
        <p className="text-sm mt-1">
          <strong>Picture:</strong> a school has two classes. Class A (30 pupils) averages 70 and class B (10
          pupils) averages 90. The school average is 0.75 × 70 + 0.25 × 90 = 75. E(Y | X) is the class average,
          and the outer E weights each class by its share.
        </p>
        <p className="text-sm mt-1">
          <strong>Why it works:</strong> the joint probability factors as f(x, y) = f(y | x) f(x) (Chapter 6).
          Summing y f(y | x) over y first gives E(Y | X = x); then summing over x with weights f(x) gives the
          plain double sum that defines E(Y).
        </p>
        <p className="text-sm mt-1">
          <strong>Common mistake:</strong> averaging the group means with equal weights. Here (70 + 90)/2 = 80, not
          75. The weights must be the probabilities (or shares) of the groups.
        </p>
      </div>

      {/* ── 6. Worked Example ── */}
      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-3">Worked Example: Patents and Commercial Successes</p>
        <p>
          A former student runs an innovation incubator in New York City. Over several years he has
          tracked the number of patents produced each year, N, and he knows E(N) = 2 and Var(N) = 2.
          Suppose each patent is a commercial success with probability 0.2, independently of the
          others. Let S be the number of commercial successes in a year.
        </p>

        <p className="mt-3"><strong>Step 1: Conditional on five patents.</strong> Given N = n, the number of successes is binomial, S | N = n ~ B(n, 0.2). If this year has 5 patents, the chance that exactly 3 are commercial successes is</p>
        <MathBlock math="P(S = 3 \mid N = 5) = \binom{5}{3} (0.2)^3 (0.8)^2 \approx 0.05" />

        <p className="mt-3"><strong>Step 2: Conditional expectation.</strong> The expected number of successes given N = 5 is the mean of a binomial, np:</p>
        <MathBlock math="E(S \mid N = 5) = np = 5 \times 0.2 = 1" />
        <p className="text-sm mt-1">The lecture gets this by summing the expectations of the individual Bernoulli successes.</p>

        <p className="mt-3"><strong>Step 3: Unconditional expectation.</strong> We do not know N in advance, so we use the Law of Iterated Expectations:</p>
        <MathBlock math="E(S) = E\big(E(S \mid N)\big) = E(Np) = 0.2\, E(N) = 0.2 \times 2 = 0.4" />

        <p className="mt-3"><strong>Step 4: Unconditional variance.</strong> We use the Law of Total Variance, which we develop in the next section:</p>
        <MathBlock math="\text{Var}(S) = \text{Var}\big(E(S \mid N)\big) + E\big(\text{Var}(S \mid N)\big) = \text{Var}(Np) + E\big(Np(1-p)\big)" />
        <MathBlock math="= p^2 \text{Var}(N) + p(1-p)E(N) = 0.04 \times 2 + 0.16 \times 2 = 0.4" />

        <p className="text-sm mt-2">
          Notice that the expected number of successes over all years is 0.4, and the variance is also 0.4.
        </p>
      </div>

      {/* ── 7. Law of Total Variance ── */}
      <h2>The Law of Total Variance</h2>

      <p>
        The conditional variance is defined in the same way as the variance itself, using the
        conditional distribution. The{' '}
        <ConceptLink conceptId="law-of-total-variance">Law of Total Variance</ConceptLink> then says
        how the total spread of Y splits into two pieces:
      </p>

      <MathBlock math="\text{Var}\big(E(Y \mid X)\big) + E\big(\text{Var}(Y \mid X)\big) = \text{Var}(Y)" />

      <p>
        The first term measures how much the conditional means move around as X changes. The second
        term is the average amount of spread left over within each value of X. Together they add up
        to the total variance of Y. In the incubator example, the first term is 0.08 and the second
        is 0.32, and they add to 0.40.
      </p>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: total spread = spread of the group means + average spread inside groups</p>
        <p className="text-sm mt-1">
          <strong>Picture:</strong> heights of adults. Part of the variation is that the average man and the
          average woman differ (between); the rest is that people of the same sex differ from each other (within).
        </p>
        <p className="text-sm mt-1">
          <strong>Why it works:</strong> write Y − μ = [Y − E(Y | X)] + [E(Y | X) − μ]. Square and take expectations.
          The cross term is zero, because given X the first bracket averages to zero while the second is fixed. What
          remains are the within piece E(Var(Y | X)) and the between piece Var(E(Y | X)).
        </p>
        <p className="text-sm mt-1">
          <strong>Common mistake:</strong> reporting only the average within-group variance. In the incubator
          example that is 0.32, which misses the 0.08 that comes from N itself being random. Problem 6 below
          shows a case where the forgotten between term is most of the risk.
        </p>
      </div>

      <RunningCase dataset="household" title="How much of the spread in log income lies between villages?">
        <p>
          The Riverton survey has 40 villages of 50 households. Splitting the variance of log income (computed from
          the full incomes of all 2,000 households) by village:
        </p>
        <MathBlock math={`\\underbrace{${S.household.logIncomeVariance.total}}_{\\text{Var}(\\log y)} = \\underbrace{${S.household.logIncomeVariance.betweenVillages}}_{\\text{between villages}} + \\underbrace{${S.household.logIncomeVariance.withinVillages}}_{\\text{within villages}}`} />
        <p>
          So about {Math.round(100 * S.household.logIncomeVariance.betweenVillages / S.household.logIncomeVariance.total)}% of
          the spread is between villages. Knowing a household&apos;s village predicts a good part of its log income.
          The same split for savings accounts by urban status (Problem 4 below, from the CSV) is very different:
          the account rate is 47.25% in towns and 25.17% in the countryside, yet the between term is only about
          5% of the variance, because a 0/1 outcome carries a lot of unavoidable within-group noise.
        </p>
        <p>
          <strong>What it cannot show:</strong> why villages differ. Village membership bundles urban status,
          schooling and a village effect, and the decomposition does not separate them. It also says nothing about
          real Riverton households: the data are synthetic. Chapter 11 turns the between share into the design
          effect of sampling whole villages.
        </p>
      </RunningCase>

      <ExpandableReading title="An intuition for the Law of Total Variance">
        <p>
          Imagine sorting all of the years into groups by how many patents were produced. Some of
          the variability in commercial successes comes from the group averages differing from one
          another. That is the between-group piece, Var(E(S | N)). The rest comes from the random
          variation inside each group, which averages out to E(Var(S | N)).
        </p>
        <p className="mt-2">
          The lecture writes these two laws down and leaves the proofs to the properties we have
          already seen. Their usefulness shows up when a quantity is hard to handle directly but easy
          to handle once we condition on something else.
        </p>
      </ExpandableReading>

      {/* ── 8. Covariance and Correlation ── */}
      <h2>Covariance and Correlation</h2>

      <p>
        Mean and variance describe one random variable at a time. We are often interested in how two
        random variables relate, and the joint moment that captures one aspect of that relationship is
        the <ConceptLink conceptId="covariance-and-correlation">covariance</ConceptLink>:
      </p>

      <MathBlock math="\text{Cov}(X, Y) = E\left[(X - \mu_X)(Y - \mu_Y)\right]" />

      <p>
        A standardized version, the correlation, rescales the covariance by the two standard deviations so
        that it always lies between −1 and 1:
      </p>

      <MathBlock math="\rho_{XY} = \frac{\text{Cov}(X, Y)}{\sigma_X \sigma_Y}" />

      <p>The sign tells us the direction of the relationship:</p>

      <ul className="list-disc list-inside space-y-1 ml-2">
        <li>If ρ &gt; 0, X and Y are <em>positively correlated</em>.</li>
        <li>If ρ &lt; 0, X and Y are <em>negatively correlated</em>.</li>
        <li>If ρ = 0, X and Y are <em>uncorrelated</em>.</li>
      </ul>

      <p>The main properties of covariance are:</p>

      <ol className="list-decimal list-inside space-y-2 ml-2">
        <li>Covariance of a variable with itself is its variance: Cov(X, X) = Var(X).</li>
        <li>Covariance is symmetric: Cov(X, Y) = Cov(Y, X).</li>
        <li>An equivalent shortcut: Cov(X, Y) = E(XY) − E(X)E(Y).</li>
        <li>If X and Y are independent, Cov(X, Y) = 0.</li>
        <li>Covariance is bilinear in shifts and scalings: Cov(aX + b, cY + d) = ac Cov(X, Y).</li>
        <li>The variance of a sum: Var(X + Y) = Var(X) + Var(Y) + 2 Cov(X, Y).</li>
        <li>The correlation is bounded: |ρ| ≤ 1.</li>
        <li>|ρ| = 1 exactly when Y = aX + b for some constants, with a ≠ 0.</li>
      </ol>

      <MathBlock math="\text{Var}(X + Y) = \text{Var}(X) + \text{Var}(Y) + 2\,\text{Cov}(X, Y)" />

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: covariance asks whether X and Y are on the same side of their means at the same time</p>
        <p className="text-sm mt-1">
          <strong>Picture:</strong> plot workers by schooling and wage, and draw a cross through the two means.
          Points in the upper-right and lower-left quadrants make (X − μX)(Y − μY) positive; points in the other
          two make it negative. Covariance is the average of these signed rectangles.
        </p>
        <p className="text-sm mt-1">
          <strong>Why it works:</strong> the product is large and positive only when both deviations are large and
          share a sign, so a positive average means the variables tend to move together. Dividing by σXσY removes the
          units, which is why ρ lies in [−1, 1] and does not change if you measure wages in cents.
        </p>
        <p className="text-sm mt-1">
          <strong>Common mistake:</strong> reading the size of a covariance as strength. Cov(height, weight) is 100
          times larger in centimetres than in metres, yet the relationship is the same; compare correlations instead.
          And ρ = 0 does not mean independence (see the X and X² example below).
        </p>
      </div>

      <RunningCase dataset="labor" title="Schooling and ability move together">
        <p>
          The Labor Market Study includes each worker&apos;s ability, which real data almost never record. In the
          3,000 workers, Cov(educ, ability) ≈ 1.115 and Var(educ) ≈ 4.0 (SD {S.labor.educ.sd} years), so the
          correlation is about 0.57 and the regression-preview slope of ability on schooling is
        </p>
        <MathBlock math={`\\beta = \\frac{\\text{Cov}(\\text{educ}, \\text{ability})}{\\text{Var}(\\text{educ})} \\approx ${S.labor.abilityOnEduc}`} />
        <p>
          Each extra year of schooling goes with about 0.28 SD more ability. That covariance is what Chapter 17
          uses: a wage regression on schooling alone absorbs ability&apos;s effect, and the short slope{' '}
          {S.labor.shortRegression.slope} exceeds the long slope {S.labor.longRegression.slopeEduc} by{' '}
          {S.labor.longRegression.slopeAbility} × {S.labor.abilityOnEduc} ≈ {S.labor.ovbIdentity.gammaTimesDelta}.
        </p>
        <p>
          <strong>What it cannot show:</strong> the covariance is symmetric and says nothing about direction; it does
          not tell us whether schooling raises ability or able people stay longer in school. The data are synthetic,
          built with a known positive link.
        </p>
      </RunningCase>

      <h3>A Preview of Regression</h3>

      <p>
        The lecture previews where this is heading. Let X and Y be random variables with means μX and
        μY, variances σX² and σY², and correlation ρ. We know that if ρ = 1, Y is an exact increasing
        linear function of X, and if ρ = −1 it is an exact decreasing one. If |ρ| is less than 1, we
        can still write:
      </p>

      <MathBlock math="Y = \alpha + \beta X + U" />

      <p>
        Here U is another random variable. If we define the coefficients as β = ρ σY / σX and α = μY − β μX,
        then U has two useful properties. First, E(U) = 0. Second, Cov(X, U) = 0. You can check both
        using the properties of expectation and covariance above. The coefficients α and β are called
        regression coefficients. The term α + βX is the part of Y &ldquo;explained by&rdquo; X, and U is the
        &ldquo;unexplained&rdquo; part. We return to this idea when we study regression properly.
      </p>

      {/* ── 9. Inequalities ── */}
      <ExpandableReading title="Zero covariance does not mean independence">
        <p>
          Covariance measures only linear association. Take <MathBlock inline math="X" /> uniform on{' '}
          <MathBlock inline math="\{-1, 0, 1\}" /> and let <MathBlock inline math="Y = X^2" />. Then{' '}
          <MathBlock inline math="E(X) = 0" /> and <MathBlock inline math="E(XY) = E(X^3) = 0" />, so{' '}
          <MathBlock inline math="\text{Cov}(X,Y) = 0" />. But the variables are plainly dependent: knowing{' '}
          <MathBlock inline math="X = 0" /> forces <MathBlock inline math="Y = 0" />, so{' '}
          <MathBlock inline math="P(X=0, Y=0) = 1/3" />, while <MathBlock inline math="P(X=0)P(Y=0) = \tfrac13 \cdot \tfrac13 = \tfrac19" />.
          Independence implies zero covariance, but not the other way round.
        </p>
      </ExpandableReading>

      <ExpandableReading title="When moments do not exist">
        <p>
          Expectation is defined when <MathBlock inline math="E|X| < \infty" />. Variance needs{' '}
          <MathBlock inline math="E(X^2) < \infty" />, and covariance needs finite second moments for both variables.
          E[g(X)] is always an integral against the distribution of X, even when g(X) has no density of its own.
        </p>
        <p className="mt-2">
          Some distributions lack moments. The Cauchy distribution has no mean, and a Pareto distribution with
          tail index <MathBlock inline math="\alpha \le 2" /> has infinite variance. For a Pareto with{' '}
          <MathBlock inline math="\alpha = 1.5" />, the truncated second moment{' '}
          <MathBlock inline math="E(X^2 \mathbf{1}\{X \le M\})" /> grows without bound as M increases. A finite
          simulated average does not prove that a moment exists: the sample mean of a Cauchy sample keeps
          wandering, and a few huge draws can dominate a sample variance.
        </p>
        <p className="mt-2 text-sm">
          Moment-based bounds such as Chebyshev's inequality therefore need finite variance, which must be
          checked, not assumed.
        </p>
      </ExpandableReading>

      <h2>Two Inequalities for Tail Probabilities</h2>

      <p>
        Two inequalities that involve moments of a distribution come up often when we want to bound
        tail probabilities. They are useful precisely because they need only a moment, not the full
        distribution.
      </p>

      <p>
        <strong>Markov inequality.</strong> If X is a random variable that is always non-negative, then
        for any t &gt; 0:
      </p>
      <MathBlock math="P(X \geq t) \leq \frac{E(X)}{t}" />

      <p>
        <strong>Chebyshev inequality.</strong> If Var(X) exists, then for any t &gt; 0:
      </p>
      <MathBlock math="P\big(|X - E(X)| \geq t\big) \leq \frac{\text{Var}(X)}{t^2}" />

      <div className="bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 p-4 rounded-r-lg my-4">
        <h4 className="font-semibold text-amber-800 dark:text-amber-200">Worked Example (illustrative): Using the Inequalities</h4>
        <p className="text-sm text-amber-700 dark:text-amber-300 mt-1">
          This example is illustrative and uses the incubator figures from earlier, E(N) = 2 and Var(N) = 2.
          Since N is a count, it is non-negative, so Markov applies. The chance of at least 4 patents in a year is at most
        </p>
        <MathBlock math="P(N \geq 4) \leq \frac{E(N)}{4} = \frac{2}{4} = 0.5" />
        <p className="text-sm text-amber-700 dark:text-amber-300 mt-1">
          For Chebyshev, the chance that N is at least 2 away from its mean of 2 is at most
        </p>
        <MathBlock math="P\big(|N - 2| \geq 2\big) \leq \frac{\text{Var}(N)}{2^2} = \frac{2}{4} = 0.5" />
        <p className="text-sm text-amber-700 dark:text-amber-300 mt-1">
          These bounds are loose, but they require only the mean and variance, not the full distribution of N.
        </p>
      </div>

      {/* ── 10. Decision Scenario ── */}
      <h2>Putting It Together</h2>

      <p>
        Let us test how these ideas fit together in a realistic situation. Working with moments is
        often where analysts get tripped up, so take your time with this one.
      </p>

      <DecisionScenario
        title="A Campaign That Scales Bookings"
        scenario="A product analyst at an online travel company models daily bookings X from a new campaign. The mean is 500 bookings per day and the standard deviation is 100. Leadership asks what happens to the uncertainty if a pricing change doubles every daily booking count, so that Y = 2X. How should she describe the new spread?"
        options={[
          {
            label: 'The variance doubles, so the standard deviation grows by about 41 percent',
            feedback: 'This is a natural guess, since doubling feels like it should double the spread. However, variance scales with the square of the multiplier, not the multiplier itself. Doubling the values multiplies the variance by 2 squared, so the variance is not just doubled. It is worth rechecking this rule, because it catches many people the first time.',
            isCorrect: false,
          },
          {
            label: 'The standard deviation doubles to 200, and the variance quadruples to 40,000',
            feedback: 'Well done. For Y = aX + b, Var(Y) = a squared times Var(X). Here a = 2, so the variance goes from 10,000 to 40,000, and the standard deviation, which is the square root of the variance, doubles from 100 to 200. Using the same units as the bookings makes this much easier to explain to leadership.',
            isCorrect: true,
          },
          {
            label: 'Nothing changes, because the average is the only thing that shifts',
            feedback: 'It is easy to mix up a shift with a scaling. Adding a constant to every value leaves the variance unchanged, but multiplying every value by 2 is a scaling, and it does change the spread. Your instinct to think carefully about the distribution is a good one. Just apply the scaling rule here.',
            isCorrect: false,
          },
        ]}
      />

      {/* ── 11. Summary ── */}
      <h2>Chapter Summary</h2>

      <p>
        This lecture moved from the expectation of a single variable to the broader family of
        moments. We saw that the expectation of a transformed variable, g(X), can be computed straight
        from the distribution of X. We built up the rules for expectation and variance, extended them
        to conditional quantities, and related two variables through covariance and correlation. The
        two laws of iterated expectations and total variance give a powerful way to decompose hard
        problems into easier conditional ones.
      </p>

      <KeyTakeaways items={[
        'E(g(X)) can be computed directly from the distribution of X, without first deriving the distribution of Y = g(X)',
        'Expectation is linear and does not need independence, while variance adds across independent variables and scales with the square of any multiplier',
        'The Law of Iterated Expectations, E(E(Y|X)) = E(Y), and the Law of Total Variance split averages and spread into conditional pieces',
        'Covariance and correlation describe how two variables move together, with |ρ| ≤ 1 and ρ = 0 for uncorrelated variables',
      ]} />

      <h2>Review Questions</h2>

      <ol className="list-decimal list-inside space-y-2 ml-2">
        <li>Why is E(g(X)) = Σ g(x) f_X(x) often easier to use than first finding the distribution of Y = g(X)?</li>
        <li>In the St. Petersburg game, why is the expected payoff in raw dollars infinite, and how does a log valuation of winnings change the answer?</li>
        <li>Why does the expectation of a sum equal the sum of expectations even when the variables are dependent, but the variance of a sum requires independence to simplify?</li>
        <li>What is the difference between E(Y | X) and E(Y | X = x), and why is E(Y | X) a random variable?</li>
        <li>In the incubator example, why does the Law of Total Variance have two terms, and what does each one measure?</li>
        <li>Why does a correlation of ρ = 0 not necessarily imply that X and Y are independent? (Hint: think about what covariance captures and what it does not.)</li>
      </ol>

      <ProblemSet chapterId="ch9" />

      <QuizSection chapterId="ch9" />

    </ChapterLayout>
  )
}
