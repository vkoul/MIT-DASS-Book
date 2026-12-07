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
import { TransformWidget } from '../components/widgets/TransformWidget'

export default function Ch7() {
  return (
    <ChapterLayout title="Probability: Functions of Random Variables" subtitle="Lecture 7">

      {/* ── Learning Objectives ── */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-r-lg">
        <h3 className="font-semibold text-blue-800 dark:text-blue-200">Learning Objectives</h3>
        <ul className="list-disc list-inside text-sm text-blue-700 dark:text-blue-300 mt-2 space-y-1">
          <li>Find the distribution of Y = h(X) by first finding its CDF, then differentiating</li>
          <li>Identify the induced support of a transformed random variable</li>
          <li>Work out how a linear transformation aY + b changes a distribution</li>
          <li>Explain why a continuous variable passed through its own CDF becomes uniform, and why this powers simulation</li>
          <li>Derive the distribution of a sum of two independent random variables (a convolution)</li>
          <li>Compute the distribution of the maximum and minimum of an i.i.d. sample using order statistics</li>
        </ul>
      </div>

      <ChapterBridge
        builtOn={[
          { to: '/ch3', label: 'Ch 3: Random variables', why: 'The CDF method rewrites every question about Y as a question about the CDF of X, defined in Chapter 3.' },
          { to: '/ch6', label: 'Ch 6: Joint distributions', why: 'Sums and maxima of several variables need the joint density, which factorizes under independence.' },
        ]}
        leadsTo={[
          { to: '/ch8', label: 'Ch 8: Transformations and moments', why: 'Chapter 8 runs the probability integral transformation in reverse to simulate, then summarizes distributions.' },
          { to: '/ch10', label: 'Ch 10: Special distributions', why: 'Many named distributions are transformations or sums of simpler ones.' },
          { to: '/ch11', label: 'Ch 11: Sampling distributions', why: 'A sample mean is a scaled sum of i.i.d. variables, so convolution and linear maps describe its distribution.' },
        ]}
      />

      {/* ── 1. Why Transform Random Variables? ── */}
      <h2>Why Transform Random Variables?</h2>

      <p>
        Suppose we know the distribution of some random quantity <MathBlock inline math="X" />, but
        what we actually care about is a function of it, such as its square, a rescaled version,
        or the largest of several draws. The question is: what is the distribution of that new
        quantity? Write the new random variable as <MathBlock inline math="Y = h(X)" />, where{' '}
        <MathBlock inline math="h" /> is any function we choose.
      </p>

      <p>
        There is no single recipe that works in every case. The method you use depends on whether
        <MathBlock inline math="X" /> is discrete or continuous, whether there is one random variable
        or a whole random vector, and whether the function <MathBlock inline math="h" /> can be
        inverted. This lecture teaches one important method in depth and then walks through a
        handful of examples that show it applied in different settings.
      </p>

      {/* ── 2. The Method: Go Through the CDF ── */}
      <h2>The Core Method: Find the CDF First</h2>

      <p>
        Assume <MathBlock inline math="X" /> is a random variable with a known density{' '}
        <MathBlock inline math="f_X(x)" />, and we want the distribution of{' '}
        <MathBlock inline math="Y = h(X)" />. The strategy has two steps. First, compute the
        <ConceptLink conceptId="cdf-method-for-transformations"> CDF of Y</ConceptLink> by
        definition:
      </p>

      <MathBlock math="F_Y(y) = P(Y \le y) = P(h(X) \le y)" />

      <p>
        Then, if <MathBlock inline math="Y" /> is also continuous, take the derivative of the CDF
        to get the density:
      </p>

      <MathBlock math="f_Y(y) = \frac{d F_Y(y)}{dy}" />

      <p>
        The hard part is the first step. We have to rewrite the event{' '}
        <MathBlock inline math="\{h(X) \le y\}" /> as an event about <MathBlock inline math="X" />
        itself, and then integrate <MathBlock inline math="f_X" /> over the region of{' '}
        <MathBlock inline math="x" />-values that produces it. Once that integral is done, the
        derivative step is usually routine.
      </p>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: move probabilities, not density heights.</p>
        <ul className="list-disc list-inside text-sm text-sky-900 dark:text-sky-100 mt-2 space-y-1">
          <li><strong>Picture.</strong> Colour every x that h sends to a value at or below y. The probability that X lands in the coloured set is exactly <MathBlock inline math="F_Y(y)" />.</li>
          <li><strong>Why it works.</strong> <MathBlock inline math="\{h(X) \le y\}" /> and the coloured set of x-values are the same event, so they have the same probability. The CDF of X, from Chapter 3, does the counting.</li>
          <li><strong>Common mistake.</strong> Plugging the inverse into the density, <MathBlock inline math="f_Y(y) = f_X(h^{-1}(y))" />. For <MathBlock inline math="X \sim U[0,1]" /> and <MathBlock inline math="Y = 2X" /> this gives height 1 on [0, 2], total area 2. The CDF route gives height 1/2, because it carries the stretch factor.</li>
        </ul>
      </div>

      <ExpandableReading title="Why the region of integration is the crux">
        <p>
          Think of <MathBlock inline math="F_Y(y)" /> as the probability that the transformed
          value lands at or below <MathBlock inline math="y" />. To compute it from the density of{' '}
          <MathBlock inline math="X" />, we need to know which <MathBlock inline math="x" />-values
          map to a result at or below <MathBlock inline math="y" />. That set of{' '}
          <MathBlock inline math="x" />-values is the &ldquo;appropriate region,&rdquo; and
          identifying it is most of the work.
        </p>
        <p className="mt-2">
          The lecture also points out that the range of possible <MathBlock inline math="Y" />{' '}
          values is determined by the range of <MathBlock inline math="X" /> values. This
          range is called the <ConceptLink conceptId="induced-support-of-transformation">induced support</ConceptLink>{' '}
          of <MathBlock inline math="Y" />, and it is worth finding before you start integrating.
        </p>
      </ExpandableReading>

      {/* ── 3. Worked Example: Squaring a Uniform ── */}
      <h2>Worked Example: Squaring a Uniform Variable</h2>

      <p>
        Let <MathBlock inline math="X" /> have the density <MathBlock inline math="f_X(x) = \tfrac{1}{2}" />{' '}
        for <MathBlock inline math="-1 \le x \le 1" /> and zero otherwise. We define{' '}
        <MathBlock inline math="Y = X^2" /> and ask for <MathBlock inline math="f_Y" />.
      </p>

      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-3">Worked Example: Squaring a Uniform</p>
        <ol className="list-decimal list-inside space-y-2 text-sm">
          <li>
            <strong>Find the induced support.</strong> X lives on <MathBlock inline math="[-1, 1]" />,
            so squaring it gives values in <MathBlock inline math="[0, 1]" />. The support of Y is{' '}
            <MathBlock inline math="[0, 1]" />.
          </li>
          <li>
            <strong>Find the CDF for 0 to 1.</strong> For <MathBlock inline math="0 \le y \le 1" />,{' '}
            the event <MathBlock inline math="X^2 \le y" /> is the same as{' '}
            <MathBlock inline math="-\sqrt{y} \le X \le \sqrt{y}" />. Integrating the density over
            that interval:
            <MathBlock math="F_Y(y) = \int_{-\sqrt{y}}^{\sqrt{y}} \tfrac{1}{2}\, dx = \sqrt{y}" />
          </li>
          <li>
            <strong>Extend to the rest of the line.</strong> <MathBlock inline math="F_Y(y) = 0" />{' '}
            for <MathBlock inline math="y < 0" /> and <MathBlock inline math="F_Y(y) = 1" /> for{' '}
            <MathBlock inline math="y > 1" />.
          </li>
          <li>
            <strong>Differentiate.</strong> Because Y is continuous, <MathBlock inline math="f_Y(y) = \frac{dF_Y}{dy}" />:
            <MathBlock math="f_Y(y) = \frac{1}{2\sqrt{y}} \quad \text{for } 0 \le y \le 1, \qquad 0 \text{ otherwise}" />
          </li>
        </ol>
        <p className="text-sm mt-3">
          Notice that the density is not flat. It is unbounded near zero, so small values of Y are
          much more likely than large ones, even though X itself was uniform. Squaring a variable
          that is symmetric around zero piles up probability near the origin.
        </p>
      </div>

      {/* ── 4. Linear Transformations ── */}
      <h2>Linear Transformations</h2>

      <p>
        Linear transformations are the most common case, and there are plenty of reasons to care
        about them. The same quantity may be recorded in inconvenient units. Consider the length of
        a basketball player&apos;s shots: if the data are in feet but you need meters, you are
        applying a linear transformation. Or a formula may tie one variable linearly to another. The
        lecture gives the example that heating degree days in February can be approximated as{' '}
        <MathBlock inline math="28 \times (65 - \text{average high temperature})" />, which is a
        linear function of the average temperature.
      </p>

      <p>
        Let <MathBlock inline math="X" /> have density <MathBlock inline math="f_X" />, and define{' '}
        <MathBlock inline math="Y = aX + b" /> with <MathBlock inline math="a \neq 0" />. Following
        the method, we write the CDF of Y in terms of the CDF of X. The direction of the inequality
        depends on the sign of <MathBlock inline math="a" />:
      </p>

      <MathBlock math="F_Y(y) = P(aX + b \le y) = \begin{cases} P\!\left(X \le \frac{y-b}{a}\right) & a > 0 \\ P\!\left(X \ge \frac{y-b}{a}\right) & a < 0 \end{cases}" />

      <p>
        Differentiating the two cases gives the density. The result is compact:
      </p>

      <MathBlock math="f_Y(y) = \frac{1}{|a|}\, f_X\!\left(\frac{y-b}{a}\right)" />

      <p>
        The factor <MathBlock inline math="1/|a|" /> is there to keep the total area under the
        density equal to one. Stretching the variable by <MathBlock inline math="a" /> spreads the
        probability out, so the height has to shrink by the same factor.
      </p>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: a linear map relabels the axis.</p>
        <ul className="list-disc list-inside text-sm text-sky-900 dark:text-sky-100 mt-2 space-y-1">
          <li><strong>Picture.</strong> Draw the density on a rubber sheet and stretch it by a. The same probability now covers |a| times the length, so it must be |a| times lower.</li>
          <li><strong>Why it works.</strong> <MathBlock inline math="P(Y \in [y, y+dy]) = P(X \in [x, x + dy/|a|])" />, so <MathBlock inline math="f_Y\,dy = f_X\,dy/|a|" />.</li>
          <li><strong>Common mistake.</strong> Forgetting that a negative a flips the inequality. For <MathBlock inline math="Y = -X" />, <MathBlock inline math="F_Y(y) = 1 - F_X(-y)" />, not <MathBlock inline math="F_X(-y)" />; the absolute value in <MathBlock inline math="1/|a|" /> is what keeps the density positive.</li>
        </ul>
      </div>

      <div className="bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 p-4 rounded-r-lg my-4">
        <h4 className="font-semibold text-amber-800 dark:text-amber-200">Illustrative Example (hypothetical numbers)</h4>
        <p className="text-sm text-amber-700 dark:text-amber-300 mt-1">
          Suppose <MathBlock inline math="X \sim U[0,1]" /> and we define <MathBlock inline math="Y = 2X + 1" />.
          Y must lie between 1 and 3. Applying the formula with <MathBlock inline math="a = 2" />,{' '}
          <MathBlock inline math="b = 1" />: <MathBlock inline math="f_Y(y) = \tfrac{1}{2} f_X\!\left(\tfrac{y-1}{2}\right)" />.
          That equals <MathBlock inline math="\tfrac{1}{2}" /> when{' '}
          <MathBlock inline math="1 \le y \le 3" />. So Y is uniform on [1, 3] with density{' '}
          <MathBlock inline math="\tfrac{1}{2}" />, and the area is 1, as it must be.
        </p>
      </div>

      <h2>Thresholds, Clipping, and Many-to-One Maps</h2>

      <p>
        The CDF method is general. Two transformations show what can go wrong with a density
        recipe. Let <MathBlock inline math="X \sim U[0,1]" />.
      </p>

      <ul className="list-disc list-inside text-sm space-y-2 my-3">
        <li>
          <strong>Threshold (indicator).</strong> Let <MathBlock inline math="Z = \mathbf{1}\{X > 1/2\}" />.
          X is continuous, but Z takes only the values 0 and 1, each with probability 1/2. Z has no
          density; its CDF jumps at 0 and at 1.
        </li>
        <li>
          <strong>Clipping.</strong> Let <MathBlock inline math="W = \min(X, 1/2)" />. Then{' '}
          <MathBlock inline math="P(W = 1/2) = 1/2" />, a point mass, while W has a density on{' '}
          <MathBlock inline math="[0, 1/2)" />. W is mixed: part discrete, part continuous.
        </li>
      </ul>

      <p>
        When <MathBlock inline math="h" /> is many-to-one, as <MathBlock inline math="y = x^2" /> is, the density
        sums over every branch of the inverse. If <MathBlock inline math="h(x_k(y)) = y" /> for branches{' '}
        <MathBlock inline math="x_k(y)" />, then
      </p>

      <MathBlock math="f_Y(y) = \sum_{k} \frac{f_X\big(x_k(y)\big)}{\left|h'\big(x_k(y)\big)\right|}" />

      <p>
        Check it on the squaring example: for <MathBlock inline math="X \sim U[-1,1]" /> and{' '}
        <MathBlock inline math="Y = X^2" />, the branches are <MathBlock inline math="\pm\sqrt{y}" />, each with{' '}
        <MathBlock inline math="|h'| = 2\sqrt{y}" /> and <MathBlock inline math="f_X = 1/2" />. The sum is{' '}
        <MathBlock inline math="2 \cdot \frac{1/2}{2\sqrt{y}} = \frac{1}{2\sqrt{y}}" />, matching the
        CDF calculation above. Only valid branches (those inside the support of X) may be included.
      </p>

      <p>
        Try these cases yourself. The widget draws X uniformly on [-1, 1] and applies a transformation you choose,
        including a clipped and an indicator version, so you can see where a density exists and where probability
        piles up as a point mass.
      </p>

      <TransformWidget />

      <RunningCase dataset="labor" title="From log wages back to wages">
        <p>
          The Labor Market Study records log hourly wage L. Its mean is {S.labor.logWage.mean} and its standard
          deviation is {S.labor.logWage.sd}. The wage is <MathBlock inline math="W = e^L" />, a strictly increasing
          transformation, so the CDF method gives <MathBlock inline math="F_W(w) = F_L(\log w)" />: every quantile carries
          over. The median log wage is 2.698, so the median wage is <MathBlock inline math="e^{2.698} \approx 14.85" />,
          which matches the median of the wage column.
        </p>
        <p>
          Means do not carry over. <MathBlock inline math="e^{2.721} \approx 15.20" />, but the average wage in the file is
          17.27. Because <MathBlock inline math="e^x" /> is convex, a log wage one unit above the mean adds far more to W
          than a log wage one unit below takes away (Jensen&apos;s inequality, made precise with expectations in
          Chapter 9). Only about 38% of workers earn more than the mean wage.
        </p>
        <p>
          What this shows: how a transformation changes medians, means and shape. What it cannot show: anything causal
          about wages. These are synthetic data built to illustrate the method, not a description of a real labor
          market.
        </p>
      </RunningCase>

      {/* ── 5. Probability Integral Transformation ── */}
      <h2>The Probability Integral Transformation</h2>

      <p>
        Now for a result the lecture calls &ldquo;pretty cool.&rdquo; Let X be continuous with density{' '}
        <MathBlock inline math="f_X" /> and CDF <MathBlock inline math="F_X" />. Consider the
        transformed variable <MathBlock inline math="Y = F_X(X)" />. Passing a variable through a
        CDF is an odd thing to do, since a CDF describes a distribution rather than transforming a
        random variable, but nothing forbids it. It is just a function.
      </p>

      <p>
        First, whatever the support of X, Y always lives on <MathBlock inline math="[0, 1]" />,
        because CDF values are always between 0 and 1. Second, the inverse step needs care. If{' '}
        <MathBlock inline math="F_X" /> is continuous and strictly increasing on its support, it has a true
        inverse. If it has flat stretches, we use the generalized inverse{' '}
        <MathBlock inline math="F_X^{-1}(u) = \inf\{x : F_X(x) \ge u\}" />, and the same argument goes through.
        The result needs continuity of <MathBlock inline math="F_X" />. For a discrete or mixed X, the
        transformed variable <MathBlock inline math="F_X(X)" /> is not uniform, because it has atoms. Using the
        inverse on a continuous X:
      </p>

      <MathBlock math="F_Y(y) = P(F_X(X) \le y) = P\!\left(X \le F_X^{-1}(y)\right) = F_X\!\left(F_X^{-1}(y)\right) = y, \qquad 0 \le y \le 1" />

      <p>
        A CDF equal to <MathBlock inline math="y" /> on the interval from 0 to 1 belongs to a
        uniform random variable on <MathBlock inline math="[0,1]" />. So the conclusion is:{' '}
        <strong>a continuous random variable transformed by its own CDF has a U[0,1]
        distribution.</strong> The continuity assumption is essential, not decorative.
      </p>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: F_X(X) is a percentile rank.</p>
        <ul className="list-disc list-inside text-sm text-sky-900 dark:text-sky-100 mt-2 space-y-1">
          <li><strong>Picture.</strong> Replace each draw by the share of the distribution below it. A draw at the median becomes 0.5; a draw at the 90th percentile becomes 0.9.</li>
          <li><strong>Why it works.</strong> Exactly 30% of draws fall below the 30th percentile, so exactly 30% of ranks fall below 0.3. That is the definition of U[0, 1]: <MathBlock inline math="P(Y \le y) = y" />.</li>
          <li><strong>Common mistake.</strong> Applying it to a discrete variable. For a fair coin X in {'{'}0, 1{'}'}, <MathBlock inline math="F_X(X)" /> is 0.5 or 1, never 0.3; ties break the &ldquo;exactly 30%&rdquo; step.</li>
        </ul>
      </div>

      <p>
        The lecture also asks the reverse question: can we start with a uniform variable, pass it
        through the inverse of a CDF, and get a variable with that CDF? The answer is yes, for
        continuous variables that satisfy certain regularity conditions. This reverse direction is
        what makes the result useful, as the next section shows. The technique is often called{' '}
        <ConceptLink conceptId="inverse-transform-sampling">inverse transform sampling</ConceptLink>.
      </p>

      <ExpandableReading title="Why simulation needs uniform draws">
        <p>
          Imagine writing a computer program to simulate the spread of a virus through a school.
          You would need draws from a uniform distribution to model the share of students infected
          at the start, draws from an exponential distribution to model how close children stand to
          one another during PE class, and draws from a beta distribution to model indoor humidity
          on different days.
        </p>
        <p className="mt-2">
          The catch is that most programming languages and random number generators, and most
          tables of random digits, produce uniform numbers on <MathBlock inline math="[0,1]" />{' '}
          and nothing else. The lecture&apos;s answer: if you know, or can look up, the CDFs of the
          exponential and beta distributions, you can invert them. Feeding each uniform draw through
          the inverse CDF turns it into a draw from the target distribution.
        </p>
      </ExpandableReading>

      {/* ── 6. Convolution ── */}
      <h2>Convolution: Sums of Independent Random Variables</h2>

      <p>
        In probability, a <ConceptLink conceptId="convolution-of-random-variables">convolution</ConceptLink>{' '}
        means the distribution of a sum of independent random variables (the joint density it needs is the
        product from Chapter 6). We have already met one
        example. In the headache example from earlier in the course, the two pills were taken one
        after the other, so the quantity of interest was the sum of their effective lives. Sums like
        this show up all over: the total value of two investments, or the total number of successes
        in two independent sets of trials.
      </p>

      <p>
        Let X be continuous with density <MathBlock inline math="f_X" />, let Y be continuous with
        density <MathBlock inline math="f_Y" />, and suppose X and Y are independent. Let{' '}
        <MathBlock inline math="Z = X + Y" />. What is the density of Z?
      </p>

      <p>
        The approach mirrors the headache example. In that example the joint density was given. Here
        it is not, but independence lets us build it:
      </p>

      <MathBlock math="f_{XY}(x, y) = f_X(x)\, f_Y(y)" />

      <p>
        Then we set up the probability <MathBlock inline math="P(X + Y \le z)" /> as a double
        integral of the joint density over the region where <MathBlock inline math="x + y \le z" />,
        and differentiate with respect to <MathBlock inline math="z" />. The lecture notes that this
        works, and that other methods exist too. Carrying the calculation through gives the familiar
        convolution formula:
      </p>

      <MathBlock math="f_Z(z) = \int_{-\infty}^{\infty} f_X(x)\, f_Y(z - x)\, dx" />

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: add up every way to reach z.</p>
        <ul className="list-disc list-inside text-sm text-sky-900 dark:text-sky-100 mt-2 space-y-1">
          <li><strong>Picture.</strong> With two dice, a total of 7 can be made six ways and a total of 2 only one way. The convolution integral is the same count for continuous variables: X takes some value x, and Y must make up the rest, z - x.</li>
          <li><strong>Why it works.</strong> Independence makes the joint density the product <MathBlock inline math="f_X(x) f_Y(z - x)" />; integrating over x adds up the ways.</li>
          <li><strong>Common mistake.</strong> Assuming the sum keeps the shape of its parts. Two independent U[0, 1] variables do not sum to a U[0, 2]: the sum is triangular, with <MathBlock inline math="P(Z \le 0.5) = 0.125" />, not 0.25.</li>
        </ul>
      </div>

      <p>
        The lecture then points out two natural generalizations: the sum of N independent random
        variables rather than two, and any linear function of independent random variables. The
        class works with the simple two-variable case.
      </p>

      <ExpandableReading title="Where the convolution formula comes from">
        <p>
          The CDF of Z is <MathBlock inline math="F_Z(z) = P(X + Y \le z)" />. Using the joint
          density, this equals <MathBlock inline math="\int f_X(x)\, F_Y(z - x)\, dx" />, since for
          a fixed <MathBlock inline math="x" /> the condition on Y is{' '}
          <MathBlock inline math="Y \le z - x" />. Differentiating under the integral sign with
          respect to <MathBlock inline math="z" /> picks out the density of Y evaluated at{' '}
          <MathBlock inline math="z - x" />, which gives the formula above.
        </p>
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          The lecture leaves the final step of this derivation blank on the slides, so the line
          above is our reconstruction of the standard calculation.
        </p>
      </ExpandableReading>

      {/* ── 7. Order Statistics ── */}
      <h2>Order Statistics</h2>

      <p>
        The lecturer calls order statistics his favorite function of random variables, and they are
        useful in their own right. They appear in economic models (the lecture mentions auctions as
        an example) and they are the basis for some important estimators.
      </p>

      <p>
        Let <MathBlock inline math="X_1, \ldots, X_n" /> be continuous, independent, and identically
        distributed with density <MathBlock inline math="f_X" />. We often abbreviate
        &ldquo;independent, identically distributed&rdquo; as{' '}
        <ConceptLink conceptId="iid-random-sample">i.i.d.</ConceptLink>, and a group of i.i.d. random
        variables is also called a random sample. The largest value in the sample is:
      </p>

      <MathBlock math="Y_n = \max\{X_1, \ldots, X_n\}" />

      <p>
        This is the <ConceptLink conceptId="order-statistic">nth order statistic</ConceptLink>. The
        first order statistic is defined as the smallest value, the second as the second smallest,
        and so on. To find the distribution of the largest value, note that the maximum is at most y
        exactly when every observation is at most y. Then independence and identical distribution
        finish the calculation:
      </p>

      <MathBlock math="F_n(y) = P(X_1 \le y, \ldots, X_n \le y) = \prod_{i=1}^{n} P(X_i \le y) = F_X(y)^n" />

      <p>
        Differentiating gives the density of the largest value:
      </p>

      <MathBlock math="f_n(y) = n\, F_X(y)^{\,n-1} f_X(y)" />

      <p>
        A similar calculation for the smallest value gives{' '}
        <MathBlock inline math="f_1(y) = n\,(1 - F_X(y))^{n-1} f_X(y)" />.
      </p>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: one event about the extreme is n events about the draws.</p>
        <ul className="list-disc list-inside text-sm text-sky-900 dark:text-sky-100 mt-2 space-y-1">
          <li><strong>Picture.</strong> The tallest of five people is under 180 cm only if all five are. If each is with probability 0.8, that happens with probability <MathBlock inline math="0.8^5 \approx 0.33" />.</li>
          <li><strong>Why it works.</strong> &ldquo;Max at most y&rdquo; is the same event as &ldquo;all at most y&rdquo;; independence turns its probability into a product.</li>
          <li><strong>Common mistake.</strong> Using the same product for the minimum. &ldquo;Min at most y&rdquo; means &ldquo;at least one at most y&rdquo;, so <MathBlock inline math="F_1(y) = 1 - (1 - F_X(y))^n" />, not <MathBlock inline math="F_X(y)^n" />. For five U[0, 1] draws at y = 0.5 the correct value is 0.969, not 0.031.</li>
        </ul>
      </div>

      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-3">Worked Example: Five Uniform Draws</p>
        <p className="text-sm">
          Take a random sample of size <MathBlock inline math="n = 5" /> from{' '}
          <MathBlock inline math="U[0,1]" />, so <MathBlock inline math="F_X(y) = y" /> and{' '}
          <MathBlock inline math="f_X(y) = 1" /> on the unit interval. Plugging in:
        </p>
        <ul className="list-disc list-inside text-sm space-y-1 mt-2 ml-2">
          <li>
            Largest value: <MathBlock inline math="f_5(y) = 5\, y^4" /> for{' '}
            <MathBlock inline math="0 \le y \le 1" />.
          </li>
          <li>
            Smallest value: <MathBlock inline math="f_1(y) = 5\,(1 - y)^4" /> for{' '}
            <MathBlock inline math="0 \le y \le 1" />.
          </li>
        </ul>
        <p className="text-sm mt-3">
          Both densities live on the same support, [0, 1], but they are concentrated in different
          places. The smallest value bunches up near 0, and the largest bunches up near 1. A quick
          check: the mean of the largest value is <MathBlock inline math="\int_0^1 5y^5\,dy = 5/6" />,
          about 0.83, which sits near the top of the range as the picture suggests.
        </p>
        <p className="text-sm mt-2">
          Increase the sample size and the largest value is pushed even closer to 1. Its distribution
          becomes more tightly concentrated just below 1, and the effect becomes more pronounced as n
          grows.
        </p>
      </div>

      <ExpandableReading title="How the order statistic formula generalizes the intuition">
        <p>
          The key step is that the event &ldquo;the maximum is at most y&rdquo; is the same as the
          event &ldquo;every observation is at most y.&rdquo; Each observation independently has
          probability <MathBlock inline math="F_X(y)" /> of satisfying that, so the probabilities
          multiply to <MathBlock inline math="F_X(y)^n" />.
        </p>
        <p className="mt-2">
          The same logic runs in reverse for the minimum. The minimum is above y only when every
          observation is above y, so the minimum&apos;s survival probability is{' '}
          <MathBlock inline math="(1 - F_X(y))^n" />, and the density carries the factor{' '}
          <MathBlock inline math="(1 - F_X(y))^{n-1}" />.
        </p>
      </ExpandableReading>

      {/* ── 8. Decision Scenario ── */}
      <h2>Putting It Together</h2>

      <p>
        Let&apos;s test whether the central ideas feel natural in a realistic setting.
      </p>

      <DecisionScenario
        scenario="You are building a simulation of how a flu outbreak moves through a school. One part of the model needs random durations drawn from an exponential distribution, but the random number generator in your software only produces draws from U[0,1]. You know the exponential CDF. What should you do?"
        options={[
          {
            label: 'Use each uniform draw directly as a duration, since both are random numbers between 0 and 1',
            feedback: 'This is a natural instinct, and it is understandable to reach for the simplest option. The trouble is that a uniform draw does not have an exponential distribution, so your durations would have the wrong shape and the simulation would misrepresent how contacts happen. The uniform numbers are a useful raw material, but they need to be transformed.',
            isCorrect: false,
          },
          {
            label: 'Apply the inverse of the exponential CDF to each uniform draw',
            feedback: 'This is exactly the right move. Because you know the exponential CDF, you can invert it and feed each U[0,1] draw through the inverse. The probability integral transformation says the result has the exponential distribution you need. Your model now produces durations with the correct shape.',
            isCorrect: true,
          },
          {
            label: 'Replace the exponential durations with normal draws that have the same average',
            feedback: 'Matching the average is a reasonable thought, since it keeps the typical duration in the right place. But a normal distribution has a different shape, including values below zero, and it will change the probability of very long or very short durations. You would be changing the model rather than simulating the distribution you actually specified.',
            isCorrect: false,
          },
        ]}
      />

      {/* ── 9. Summary ── */}
      <h2>Chapter Summary</h2>

      <p>
        The thread running through this lecture is that a function of a random variable has its own
        distribution, and we can find it in a principled way. For a general function{' '}
        <MathBlock inline math="Y = h(X)" />, start from the CDF, identify the region of{' '}
        <MathBlock inline math="x" />-values that produces the event, integrate, and then differentiate.
        The special cases in this chapter, linear transformations, the probability integral
        transformation, convolutions, and order statistics, are all applications of that idea with
        extra structure that makes the calculation cleaner.
      </p>

      <KeyTakeaways items={[
        'To find the density of Y = h(X), compute F_Y(y) = P(h(X) ≤ y) by integrating f_X over the right region, then differentiate',
        'For Y = aX + b, the density is f_Y(y) = (1/|a|) f_X((y − b)/a); the 1/|a| keeps the area under the density equal to one',
        'A continuous random variable passed through its own CDF is always U[0,1]; the inverse of this result is the basis for simulating from any continuous distribution',
        'For independent X and Y, the sum Z = X + Y has density given by a convolution, and the maximum and minimum of an i.i.d. sample follow from F_X(y)^n and 1 − (1 − F_X(y))^n',
      ]} />

      {/* ── 10. Review Questions ── */}
      <h2>Review Questions</h2>

      <ol className="list-decimal list-inside space-y-2 text-sm">
        <li>
          Why does the CDF method start with <MathBlock inline math="F_Y(y) = P(h(X) \le y)" /> rather
          than directly with the density of Y, and what is the hardest step in carrying it out?
        </li>
        <li>
          If X is uniform on [-1, 1] and Y = X², explain why the support of Y is [0, 1] and why the
          density of Y is not flat.
        </li>
        <li>
          Explain the role of the <MathBlock inline math="1/|a|" /> factor in the density of{' '}
          <MathBlock inline math="Y = aX + b" />. What would happen to the total probability if it
          were left out?
        </li>
        <li>
          Describe, in your own words, why a uniform random variable is the building block for
          simulating from other continuous distributions.
        </li>
        <li>
          For five i.i.d. draws from U[0,1], how do the densities of the largest and smallest values
          differ, and why does increasing the sample size push the largest value toward 1?
        </li>
      </ol>

      <ProblemSet chapterId="ch7" />

      <QuizSection chapterId="ch7" />

    </ChapterLayout>
  )
}
