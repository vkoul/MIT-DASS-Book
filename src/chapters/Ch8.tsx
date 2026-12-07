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

export default function Ch8() {
  return (
    <ChapterLayout title="Probability — Transformations of Random Variables" subtitle="Lecture 8">

      {/* ── Learning Objectives ── */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-r-lg">
        <h3 className="font-semibold text-blue-800 dark:text-blue-200">Learning Objectives</h3>
        <ul className="list-disc list-inside text-sm text-blue-700 dark:text-blue-300 mt-2 space-y-1">
          <li>Derive the distribution of a new random variable built from a uniform one</li>
          <li>Explain why the inverse of a CDF can turn uniform draws into draws from another distribution</li>
          <li>Describe a distribution with its mode, median, and mean</li>
          <li>Compute an expectation for a continuous random variable by integrating the PDF</li>
          <li>Recognize order statistics and use them to model the winning bid in an auction</li>
          <li>Compare posted-price selling with an English auction in a simple model, and say what the model leaves out</li>
        </ul>
      </div>

      <ChapterBridge
        builtOn={[
          { to: '/ch7', label: 'Ch 7: Functions of random variables', why: 'This chapter reuses the CDF method and the probability integral transformation, and the order statistics behind the auction model.' },
        ]}
        leadsTo={[
          { to: '/ch9', label: 'Ch 9: Moments and conditional expectation', why: 'The mean introduced here is the first moment; Chapter 9 adds variance, covariance and conditional expectation.' },
          { to: '/ch22', label: 'Ch 22: Prediction and simulation', why: 'Inverse-CDF draws are how simulation studies generate data from a model.' },
        ]}
      />

      {/* ── 1. Reversing the Probability Integral Transform ── */}
      <h2>Reversing the Probability Integral Transform</h2>

      <p>
        Last lecture (Chapter 7) we saw the <ConceptLink conceptId="inverse-cdf-transform-sampling">probability integral transform</ConceptLink>,
        and we promised an example that runs in reverse. We start with a random variable that is
        uniform on the unit interval and transform it into something with a different shape.
        Suppose <MathBlock inline math="X \sim U[0,1]" /> and define
      </p>

      <MathBlock math="Y = -\frac{\log(X)}{\lambda}, \qquad \lambda > 0" />

      <p>
        The question is: what is the density <MathBlock inline math="f_Y(y)" />? We will work through it
        in three steps.
      </p>

      <p>
        <strong>Step 1: the support.</strong> Because <MathBlock inline math="X" /> lies between 0 and 1,
        <MathBlock inline math="\log(X)" /> is never positive. So <MathBlock inline math="-\log(X)/\lambda" /> is
        never negative, and the induced support is <MathBlock inline math="y \ge 0" />.
      </p>

      <p>
        <strong>Step 2: the CDF.</strong> We compute the cumulative distribution function directly from its definition,
        <MathBlock inline math="F_Y(y) = P(Y \le y)" />, and rewrite the event in terms of <MathBlock inline math="X" />:
      </p>

      <MathBlock math="F_Y(y) = P\!\left(-\frac{\log X}{\lambda} \le y\right) = P\!\left(X \ge e^{-\lambda y}\right) = 1 - e^{-\lambda y}, \qquad y \ge 0" />

      <p>
        The last equality uses the definition of the uniform distribution: for a value <MathBlock inline math="c" />
        between 0 and 1, <MathBlock inline math="P(X \ge c) = 1 - c" />.
      </p>

      <p>
        <strong>Step 3: the density.</strong> Differentiating the CDF gives the PDF:
      </p>

      <MathBlock math="f_Y(y) = \frac{dF_Y(y)}{dy} = \lambda e^{-\lambda y}, \qquad y \ge 0" />

      <p>
        Look familiar? This is the <em>exponential distribution</em>. We started with a uniform random variable and
        ended with an exponential one. Keeping <MathBlock inline math="\lambda" /> explicit, it is the exponential
        with rate <MathBlock inline math="\lambda" />; setting <MathBlock inline math="\lambda = 1" /> gives the simple
        shape <MathBlock inline math="e^{-y}" />. Chapter 10 studies this distribution and its memoryless property in
        detail.
      </p>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: the log stretches the bottom of the unit interval into a long tail.</p>
        <ul className="list-disc list-inside text-sm text-sky-900 dark:text-sky-100 mt-2 space-y-1">
          <li><strong>Picture.</strong> With <MathBlock inline math="\lambda = 1" />, uniform draws between 0.37 and 1 (63% of them) map into [0, 1]; draws between 0.05 and 0.37 map into [1, 3]; the tiny draws below 0.05 produce every value above 3.</li>
          <li><strong>Why it works.</strong> <MathBlock inline math="Y > y" /> happens exactly when <MathBlock inline math="X < e^{-\lambda y}" />, and a uniform is below a number with probability equal to that number, so <MathBlock inline math="P(Y > y) = e^{-\lambda y}" />.</li>
          <li><strong>Common mistake.</strong> Forgetting the sign flip. <MathBlock inline math="-\log(X)/\lambda \le y" /> becomes <MathBlock inline math="X \ge e^{-\lambda y}" />, not <MathBlock inline math="X \le e^{-\lambda y}" />. The wrong direction gives <MathBlock inline math="F_Y(y) = e^{-\lambda y}" />, which falls from 1 toward 0 and so cannot be a CDF.</li>
        </ul>
      </div>

      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-2">Worked Example (illustrative numbers)</p>
        <p>
          Take <MathBlock inline math="\lambda = 2" />, so <MathBlock inline math="Y = -\log(X)/2" />. If the uniform draw
          is <MathBlock inline math="X = 0.5" />, then
        </p>
        <MathBlock math="Y = \frac{-\log(0.5)}{2} = \frac{\ln 2}{2} \approx 0.347" />
        <p className="mt-2">
          Now check the CDF at that point: <MathBlock inline math="F_Y(0.347) = 1 - e^{-2 \cdot 0.347} = 1 - e^{-\ln 2} = \tfrac{1}{2}" />.
          A uniform draw of 0.5 is mapped to the point where half of the exponential distribution lies below it,
          which is the median of the distribution.
        </p>
      </div>

      <p>
        Here is the twist the lecture points out. Let us take the CDF we just found and invert it. Setting
        <MathBlock inline math="x = 1 - e^{-\lambda y}" />, we get <MathBlock inline math="1 - x = e^{-\lambda y}" />,
        then <MathBlock inline math="\log(1-x) = -\lambda y" />, and finally
      </p>

      <MathBlock math="y = -\frac{\log(1-x)}{\lambda}" />

      <p>
        So the inverse transform would be <MathBlock inline math="-\log(1-X)/\lambda" />, but we started with
        <MathBlock inline math="-\log(X)/\lambda" />. What is going on? Both work. If <MathBlock inline math="X" /> is
        uniform on [0,1], then <MathBlock inline math="1 - X" /> is uniform on [0,1] too, so the two expressions produce
        the same distribution.
      </p>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: a uniform draw is a percentile; the quantile function reads off the value at that percentile.</p>
        <ul className="list-disc list-inside text-sm text-sky-900 dark:text-sky-100 mt-2 space-y-1">
          <li><strong>Picture.</strong> Draw u = 0.9. Find the point where the CDF crosses 0.9 and report it. Repeat many times: 10% of draws land above the 90th percentile, as they should.</li>
          <li><strong>Why it works.</strong> <MathBlock inline math="P(F^{-1}(U) \le x) = P(U \le F(x)) = F(x)" />, because F is increasing and U is uniform.</li>
          <li><strong>Common mistake.</strong> Applying the CDF instead of its inverse. Feeding uniforms into F returns numbers in [0, 1], not draws from F; for the exponential, <MathBlock inline math="1 - e^{-\lambda u}" /> never exceeds 1, so long waits could never appear.</li>
        </ul>
      </div>

      <ExpandableReading title="Quantile functions, endpoints, and numerical hazards">
        <p>
          The inverse of a CDF is not always a true inverse. For a discrete distribution, or any CDF
          with flat stretches or jumps, we use the <strong>generalized quantile</strong>:
        </p>
        <MathBlock math="Q(u) = \inf\{\, x : F(x) \ge u \,\}, \qquad 0 < u < 1" />
        <p className="mt-2">
          This definition always returns a value, and when F is continuous and strictly increasing it reduces to{' '}
          <MathBlock inline math="F^{-1}(u)" />. The transform <MathBlock inline math="Q(U)" /> then has distribution F, for any
          distribution F.
        </p>
        <p className="mt-2">
          The endpoints need care. Mathematically, <MathBlock inline math="U = 0" /> and <MathBlock inline math="U = 1" /> have
          probability zero, so they do not change the distribution. In floating-point arithmetic they do matter:{' '}
          <MathBlock inline math="-\log(0)" /> is infinite and <MathBlock inline math="\log(1-U)" /> loses precision when U is
          very small. Two equivalent expressions for the exponential draw are{' '}
          <MathBlock inline math="-\log(U)/\lambda" /> and <MathBlock inline math="-\log(1-U)/\lambda" />. The second form is
          written as <MathBlock inline math="-\log1p(-U)/\lambda" /> in many libraries, which is more accurate for small U.
          Use a library routine that handles the endpoints, and never draw U exactly at 0 or 1.
        </p>
      </ExpandableReading>

      <ExpandableReading title="Why is inverting the CDF useful?">
        <p>
          The general idea is that if you can invert a CDF, you can turn a uniform random number into a draw from
          that distribution. Uniform random numbers are the easiest thing for a computer to produce, so this is a
          practical recipe for simulating many distributions. The example above is the simplest case: the exponential
          distribution, whose CDF <MathBlock inline math="1 - e^{-\lambda y}" /> has a closed-form inverse.
        </p>
        <p className="mt-2">
          The reverse direction, which we used first, is the probability integral transform: if a variable has CDF
          <MathBlock inline math="F" />, then applying <MathBlock inline math="F" /> to it produces a uniform variable.
          Both directions rest on the same fact about how CDFs move probability around.
        </p>
      </ExpandableReading>

      <RunningCase dataset="household" title="Simulating household incomes from uniform draws">
        <p>
          In the Riverton Household Survey, 1,928 of {S.household.n} households report an income. The log of reported
          income has mean 6.545 and standard deviation 0.598. Model log income as normal with those two numbers. The
          quantile function is <MathBlock inline math="Q(u) = \exp\big(6.545 + 0.598\,\Phi^{-1}(u)\big)" />: turn u into a
          standard normal quantile, rescale it (a linear map, Chapter 7), then exponentiate (an increasing map).
        </p>
        <p>
          Plugging in u = 0.5 gives <MathBlock inline math="e^{6.545} \approx 696" />, against an observed median of 694.
          u = 0.9 gives about 1,497, against an observed 90th percentile of about 1,507. A simulated sample of 100,000
          uniforms passed through Q has mean about 832, matching the observed mean reported income of{' '}
          {S.household.missingIncome.meanObserved}.
        </p>
        <p>
          What this shows: two numbers and a uniform generator reproduce the shape of the reported incomes well. What it
          cannot show: the incomes of the {S.household.missingIncome.count} households who refused. Refusals are more
          common among the richest, so the simulated mean inherits the gap: the mean over all households is{' '}
          {S.household.income.mean}, higher than any model fitted to reported incomes alone can see. The data are
          synthetic.
        </p>
      </RunningCase>

      {/* ── 2. Moments: Summarizing a Distribution ── */}
      <h2>Summarizing a Distribution: Moments</h2>

      <p>
        A PDF carries a lot of information, sometimes more than we need. Often we do not care about the exact shape of a
        distribution. We want a few summary features: where it is centered, where it peaks, how spread out it is,
        whether it is symmetric, and how heavy its tails are. <strong>Moments</strong> are one family of tools for
        capturing these features.
      </p>

      <p>
        Three quantities describe where a distribution is located:
      </p>

      <ul className="list-disc list-inside space-y-2 ml-2">
        <li>
          <strong>Mode:</strong> the point where the PDF reaches its highest value.
        </li>
        <li>
          <strong>Median:</strong> the point <MathBlock inline math="m" /> above and below which the PDF integrates to
          one half. Equivalently, <MathBlock inline math="P(X \le m) = \tfrac{1}{2}" />.
        </li>
        <li>
          <strong>Mean</strong> (also called the <ConceptLink conceptId="expectation-continuous-integral">expectation</ConceptLink> or expected value):
          the average value of the random variable, defined below.
        </li>
      </ul>

      <p>
        These three answers are often different. A distribution with a long right tail, for example, typically has its
        mean pulled to the right of its median. The lecture uses all three words, "mean," "expectation," and "expected
        value," interchangeably.
      </p>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: three different answers to &ldquo;where is the middle?&rdquo;</p>
        <ul className="list-disc list-inside text-sm text-sky-900 dark:text-sky-100 mt-2 space-y-1">
          <li><strong>Picture.</strong> The mode is the most common value, the median the value of the person in the middle of the line, the mean the balancing point.</li>
          <li><strong>Why they differ.</strong> The median only counts how many values lie on each side; the mean also weighs how far away they are. A long tail moves the mean but barely moves the median.</li>
          <li><strong>Common mistake.</strong> Assuming half the values exceed the mean. For an exponential, only <MathBlock inline math="e^{-1} \approx 37\%" /> exceed it.</li>
        </ul>
      </div>

      <RunningCase dataset="household" title="Mean and median household income">
        <p>
          Across all households, mean monthly income is {S.household.income.mean} and median income is{' '}
          {S.household.income.median}. The mean sits above the median because a minority of high incomes, mostly in the
          urban villages, pulls the balancing point right, while the median only asks where the middle household is.
          Neither number is &ldquo;the&rdquo; typical income; they answer different questions. Synthetic data.
        </p>
      </RunningCase>

      <ExpandableReading title="The mean as a balancing point">
        <p>
          If you think of a PDF literally as a density, like the mass of a thin metal plate laid out along the number
          line, then the expectation is the balancing point: the place where you could put a fulcrum and the plate would
          stay level. The mode is the thickest part of the plate, and the median is the point that splits the plate into
          two halves of equal mass.
        </p>
        <p className="mt-2">
          This picture explains why the mean is sensitive to extreme values. A far-away piece of mass pulls the balancing
          point toward it, even if that piece is small.
        </p>
      </ExpandableReading>

      {/* ── 3. Computing an Expectation ── */}
      <h2>Computing an Expectation</h2>

      <p>
        To find the expectation of a continuous random variable, we multiply each value by its density and integrate over
        the support:
      </p>

      <MathBlock math="E(X) = \int_{-\infty}^{\infty} x \, f_X(x) \, dx" />

      <p>
        The discrete analog replaces the integral with a sum over the possible values:
        <MathBlock inline math="E(X) = \sum_x x\, f_X(x)" />. The idea is the same in both cases. We weight each value by how
        likely it is, then add everything up. We often write <MathBlock inline math="\mu" /> (the Greek letter "mu") for
        the mean.
      </p>

      <p>
        Let us apply this to the exponential density from earlier. For the exponential with rate <MathBlock inline math="\lambda" />,
        the expectation is <MathBlock inline math="E(X) = 1/\lambda" />. The lecture computes the case
        <MathBlock inline math="f_X(x) = e^{-x}" /> for <MathBlock inline math="x \ge 0" /> (rate 1), where
        <MathBlock inline math="E(X) = \int_0^\infty x\, e^{-x}\, dx = 1" />. The lecture notes that this integral is "a bit of a pain," since it requires integration by parts.
      </p>

      <ExpandableReading title="Doing the integral by parts">
        <p>
          Let <MathBlock inline math="u = x" /> and <MathBlock inline math="dv = e^{-x}\,dx" />, so
          <MathBlock inline math="du = dx" /> and <MathBlock inline math="v = -e^{-x}" />. Then
        </p>
        <MathBlock math="\int_0^\infty x\, e^{-x}\, dx = \Big[-x\, e^{-x}\Big]_0^\infty + \int_0^\infty e^{-x}\, dx = 0 + 1 = 1" />
        <p className="mt-2">
          The boundary term vanishes at both ends, and the leftover integral of <MathBlock inline math="e^{-x}" /> is 1.
        </p>
      </ExpandableReading>

      {/* ── 4. Side Trip: Auctions ── */}
      <h2>A Side Trip into Auction Theory</h2>

      <p>
        Next the lecture takes a side trip into auction theory. What do auctions have to do with probability? In a typical
        auction the winner is the highest bidder. To analyze how auctions work, a natural approach is to model the bids as
        an <ConceptLink conceptId="iid-sample-draws">i.i.d. random sample</ConceptLink> (independent and identically
        distributed) and to model the winning bid as the <ConceptLink conceptId="order-statistic-nth-largest">nth order statistic</ConceptLink> of that sample.
        The lecture will use this approach to answer a practical question: should a seller set a posted price for a product,
        or auction it off?
      </p>

      <p>
        Auctions are not new. The lecture recounts a few historical examples:
      </p>

      <ul className="list-disc list-inside space-y-2 ml-2">
        <li>
          In 193 CE, the Praetorian Guard auctioned off the Roman Empire to the highest bidder. Marcus Didius Severus
          Julianus won, paying 25,000 sesterces per soldier, and he served as emperor for 66 days before being executed.
        </li>
        <li>
          In the 1600s, traders brought tulip bulbs from the Ottoman Empire to Holland. Demand was high and supply was fixed
          in the short run, because a bulb takes 7 to 12 years to grow from seed to a tradable bulb. Traders invented the
          "Dutch auction," which starts at a high price and decreases until someone buys.
        </li>
        <li>
          The word "auction" comes from the Latin <em>auctio</em>, meaning "increase."
        </li>
      </ul>

      <p>
        Today, the lecture points out, most things are sold at a posted price, even though some of the most famous online
        marketplaces began as auctions. Which mechanism a seller picks depends on the good. The lecture lists five kinds of
        goods that are likely to be auctioned:
      </p>

      <ol className="list-decimal list-inside space-y-1 ml-2">
        <li>unique goods</li>
        <li>expensive goods, where the foregone surplus from uncertainty may matter more than transaction costs that do not scale with price</li>
        <li>goods whose characteristics are costly to assess</li>
        <li>goods where buyers know more than sellers</li>
        <li>goods with heterogeneity in buyer valuations</li>
      </ol>

      <p>
        Two broad forces drive the choice. The first is <strong>transaction costs</strong>: in an auction, buyer and seller both
        have to put in effort to monitor the process and often wait for the outcome. The second is <strong>information</strong>:
        an auction gives the seller information about the value of the good, possibly including information about the whole
        distribution of buyers' values.
      </p>

      <ExpandableReading title="Historical detail from the lecture">
        <p>
          The lecture mentions that auctions were also used to sell plunder, household effects, slaves, wives, and commodities.
          These details are colorful, but the core point
          for the rest of the lecture is simpler: auctions are a way for a seller to let buyers reveal how much they value a
          good.
        </p>
      </ExpandableReading>

      {/* ── 5. A Simple Model ── */}
      <h2>A Simple Model: Posted Price versus Auction</h2>

      <p>
        To illustrate the role of information, the lecture builds a simple model. There are <MathBlock inline math="N" /> potential
        buyers of a good. Their valuations are independent and uniformly distributed on the unit interval
        <MathBlock inline math="[0,1]" />. The seller can offer the good, at no cost, either at a posted price or in an auction.
        The seller knows the distribution of valuations but does not know any individual buyer's valuation.
      </p>

      <p>
        Every comparison below is a model, and its answers depend on its assumptions. The model assumes
        a fixed number of bidders <MathBlock inline math="N" />, independent private values drawn from the same known
        distribution, risk-neutral buyers, no reserve price, every buyer able to participate, and an
        ascending (English) auction with no binding reserve. Changing any of these can change the ranking.
      </p>

      <p>
        Two quantities must be kept apart. In the English auction, the winner has the highest valuation, but
        the price paid is the <em>second</em>-highest valuation, because the last rival drops out at that
        price. The winner's identity and the price paid answer different questions.
      </p>

      <h3>Option 1: A Posted Price</h3>

      <p>
        The seller sets a price <MathBlock inline math="p" /> and sells the good if at least one buyer has a valuation
        <MathBlock inline math="V_i \ge p" />. The expected profit is
      </p>

      <MathBlock math="E[\pi(p)] = p \cdot P(V_i \ge p \text{ for at least one } i) = p\,(1 - p^{N})" />

      <p>
        Why is the probability <MathBlock inline math="1 - p^N" />? The probability that <em>no</em> buyer values the good at
        least <MathBlock inline math="p" /> is <MathBlock inline math="p^N" />, because all <MathBlock inline math="N" /> independent
        draws must fall below <MathBlock inline math="p" />. So at least one buyer clears the price with probability
        <MathBlock inline math="1 - p^N" />. In the lecture's words, this is the price times one minus the CDF of the
        largest order statistic evaluated at <MathBlock inline math="p" />.
      </p>

      <p>
        The seller is assumed to pick <MathBlock inline math="p" /> to maximize profit. Taking the derivative and setting it
        to zero:
      </p>

      <MathBlock math="\frac{d}{dp}\,E[\pi(p)] = 1 - (N+1)\,p^{N} = 0 \quad \Longrightarrow \quad p^{*} = (N+1)^{-1/N}" />

      <p>
        The expected profit at that optimal price is <MathBlock inline math="p^{*}\,\tfrac{N}{N+1}" />. The lecture tabulates how
        the optimal posted price and the expected profit change with <MathBlock inline math="N" />. The posted price rises as
        the number of potential buyers goes up, and expected profits go up with it. This happens because of how the nth order
        statistic changes as <MathBlock inline math="N" /> increases.
      </p>

      <h3>Option 2: An English Auction</h3>

      <p>
        In an <strong>English auction</strong>, the price rises gradually, and each buyer stays in until the price exceeds
        their valuation. This is the classic "open outcry" auction seen on TV. When only one buyer remains, that buyer gets the
        good at a price equal to the <em>second-highest</em> valuation, <MathBlock inline math="V_{(N-1)}" />.
      </p>

      <p>
        To compute expected profit here, we need the distribution of the <MathBlock inline math="(N-1)" />st order statistic from
        <MathBlock inline math="U[0,1]" />:
      </p>

      <MathBlock math="f_{(N-1)}(x) = N(N-1)\,(1-x)\,x^{N-2}, \qquad 0 \le x \le 1" />

      <p>
        Using the continuous formula for expectation:
      </p>

      <MathBlock math="E[\text{price}] = \int_0^1 N(N-1)(1-x)\,x^{N-2}\, x\, dx = N(N-1)\int_0^1 \left(x^{N-1} - x^{N}\right) dx = \frac{N-1}{N+1}" />

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: the winner pays what the runner-up was willing to pay.</p>
        <ul className="list-disc list-inside text-sm text-sky-900 dark:text-sky-100 mt-2 space-y-1">
          <li><strong>Picture.</strong> N uniform valuations split [0, 1] into N + 1 gaps of equal expected length 1/(N + 1). The highest sits on average at N/(N + 1), the second highest one gap lower, at (N - 1)/(N + 1).</li>
          <li><strong>Why it works.</strong> The density of the second-highest counts the ways to put N - 2 valuations below x, one at x, and one above: <MathBlock inline math="N(N-1)\,x^{N-2}(1-x)" />.</li>
          <li><strong>Common mistake.</strong> Using the highest valuation as the expected revenue. With N = 3 that gives 3/4 instead of 1/2, which would wrongly make the auction look far better than the posted price.</li>
        </ul>
      </div>

      <h3>Worked Example: Comparing Two Mechanisms</h3>

      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-2">Plugging in small values of N (computed from the formulas above)</p>
        <ul className="list-disc list-inside space-y-2 text-sm">
          <li>
            <strong>N = 2 buyers.</strong> Optimal posted price:
            <MathBlock inline math="p^{*} = 3^{-1/2} \approx 0.577" />. Expected profit:
            <MathBlock inline math="0.577 \times \tfrac{2}{3} \approx 0.385" />. English auction:
            <MathBlock inline math="\tfrac{N-1}{N+1} = \tfrac{1}{3} \approx 0.333" />. The posted price wins here.
          </li>
          <li>
            <strong>N = 3 buyers.</strong> Optimal posted price:
            <MathBlock inline math="p^{*} = 4^{-1/3} \approx 0.630" />. Expected profit:
            <MathBlock inline math="0.630 \times \tfrac{3}{4} \approx 0.472" />. English auction:
            <MathBlock inline math="\tfrac{2}{4} = 0.5" />. Now the auction wins.
          </li>
        </ul>
        <p className="text-sm mt-3">
          This matches the lecture's conclusion that the auction does better for <MathBlock inline math="N > 2" />.
        </p>
      </div>

      {/* ── 6. What the Model Tells Us ── */}
      <h2>What the Model Tells Us</h2>

      <p>
        The lecture draws three conclusions, always conditional on the model's assumptions:
      </p>

      <ol className="list-decimal list-inside space-y-2 ml-2">
        <li>The seller does better with an auction when <MathBlock inline math="N" /> is large enough.</li>
        <li>
          This holds even though the seller needed to know the distribution of valuations to set an optimal posted price, and did
          not need that distribution to run the auction. If the seller is wrong about the distribution, a fixed price can do
          very badly.
        </li>
        <li>
          The model has no transaction costs. Adding them would shift the comparison, because both sides of an auction must spend
          time and effort waiting for the outcome.
        </li>
      </ol>

      <p>
        The point is not that auctions always win. The model is a clean way to see how information and competition work
        together, and where the answer would change if we added realistic frictions.
      </p>

      {/* ── 7. Real-World Pattern: eBay ── */}
      <h2>Does the Pattern Show Up in Data? eBay's Shift Away from Auctions</h2>

      <p>
        eBay was founded in 1995 as an online auction site, exclusively. As recently as 2003, almost all of its sales were
        auctions. Today, the lecture reports, only about 15% of eBay's listings are auctions. The lecture presents a series of
        graphs, adapted from an NBER working paper by Einav, Farronato, Levin, and Sundaresan, that show this change over time,
        along with Google Trends data on interest. These figures are as reported in the 2023 lecture and
        describe a platform that changes over time. Check the cited paper and current eBay data before
        quoting any percentage.
      </p>

      <p>
        The simple model says a seller should prefer an auction under some conditions and a posted price under others. The
        question is what changed. The lecture considers three broad hypotheses:
      </p>

      <ol className="list-decimal list-inside space-y-2 ml-2">
        <li>
          <strong>Compositional shift:</strong> the mix of sellers and products on eBay changed, with more standardized products
          and fewer unique ones.
        </li>
        <li>
          <strong>Changing tastes:</strong> consumers find online auctions less fun and novel than they used to.
        </li>
        <li>
          <strong>Declining price discovery:</strong> the information benefit of auctions shrank. Online search makes it easier to
          find prices for comparable items, and eBay itself created thick national markets that supply price information.
        </li>
      </ol>

      <p>
        The researchers decompose the shift into two parts: how much product categories moved toward standardized goods, and how
        much the experience of the typical seller increased. They find that these explanations account for only a fairly small
        fraction of the shift. Instead, the returns to sellers who use auctions have diminished. Auctions became less
        attractive relative to posted prices for reasons that the simple composition story does not capture.
      </p>

      {/* ── 8. Decision Scenario ── */}
      <h2>Putting It Together</h2>

      <p>
        Let us apply the lecture's reasoning to a choice you might face yourself.
      </p>

      <DecisionScenario
        scenario="You are selling a one-of-a-kind vintage lamp. Several collectors might want it, and each has a different idea of what it is worth. You have a rough sense of the general price range, but you have no reliable data on what each buyer would pay. You can either list it at a fixed price, or run an auction where buyers keep bidding until only one is left. What should you do?"
        choices={[
          {
            label: 'List it at a fixed price equal to the highest comparable sale you can find, so you do not leave money on the table',
            explanation: 'This is a reasonable instinct, and it is understandable to want protection against underpricing. But a fixed price only works well if you know the distribution of buyers\' values. The lecture\'s model shows that if you guess that distribution wrong, a posted price can do badly. Comparable sales are also a weak substitute for knowing the buyers in front of you.',
            isRecommended: false,
          },
          {
            label: 'Run an auction, since the good is unique, buyers differ in their valuations, and the competition among bidders reveals what the lamp is worth',
            explanation: 'Good choice. A unique good with heterogeneous buyer valuations is exactly the kind the lecture says is likely to be auctioned. The auction does not require you to know the buyers\' distribution in advance, and competition among several bidders is what drives the price up. Keep in mind the transaction costs, since you and the bidders will have to wait for the outcome.',
            isRecommended: true,
          },
          {
            label: 'List it at a very low fixed price so it sells quickly and you avoid the hassle of an auction',
            explanation: 'Speed matters, and avoiding effort has value. But a very low price gives up the upside you would get from competition among interested buyers. The lecture\'s point is that competition and information can raise expected revenue, so trading them away for convenience is a costly default.',
            isRecommended: false,
          },
        ]}
      />

      {/* ── 9. Summary ── */}
      <h2>Chapter Summary</h2>

      <p>
        This lecture showed two sides of probability. On one side, we can transform a random variable and find the new
        distribution by working through the CDF. Starting from a uniform variable, <MathBlock inline math="-\log(X)/\lambda" /> is
        exponential, and inverting a CDF is the reverse trick. On the other side, we summarized distributions with the mode,
        median, and mean, and we computed expectations by integrating the PDF against the value. The auction example then put
        these tools to work: order statistics and expected values let us compare a posted price with an English auction in a
        simple model, and the answer depends on the number of buyers and on which frictions we include.
      </p>

      <KeyTakeaways items={[
        'If X is uniform on [0,1] and Y = −log(X)/λ, then Y has support y ≥ 0 and is exponential with density λe^(−λy)',
        'The mean is the integral of x times the density; the mode is the peak and the median splits the probability in half',
        'Under a posted price, one buyer clears the price with probability 1 − p^N, so the optimal price is (N+1)^(−1/N)',
        'In the simple model, an English auction beats a posted price for N > 2, but the model omits transaction costs and assumes the seller knows the distribution only for the posted price',
      ]} />

      <h2>Review Questions</h2>

      <ol className="list-decimal list-inside space-y-3 ml-2">
        <li>
          Starting from <MathBlock inline math="X \sim U[0,1]" /> and <MathBlock inline math="Y = -\log(X)/\lambda" />, derive the CDF
          and density of <MathBlock inline math="Y" />, showing each step.
        </li>
        <li>
          Explain why <MathBlock inline math="-\log(X)/\lambda" /> and <MathBlock inline math="-\log(1-X)/\lambda" /> have the same
          distribution when <MathBlock inline math="X" /> is uniform on [0,1].
        </li>
        <li>
          Define the mode, median, and mean of a continuous distribution. Why might the mean and the median differ for a skewed
          distribution?
        </li>
        <li>
          In the posted-price model, explain why the probability that at least one of <MathBlock inline math="N" /> buyers values the
          good at or above <MathBlock inline math="p" /> equals <MathBlock inline math="1 - p^N" />.
        </li>
        <li>
          Using the formulas in this chapter, explain why the English auction does better than the posted price when N = 3 but
          not when N = 2.
        </li>
        <li>
          Name two features that make a good more likely to be auctioned. Why do transaction costs matter for the choice, and why
          does the basic model leave them out?
        </li>
      </ol>

      <ProblemSet chapterId="ch8" />

      <QuizSection chapterId="ch8" />

    </ChapterLayout>
  )
}
