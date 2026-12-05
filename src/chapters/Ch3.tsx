import { ChapterLayout } from '../components/content/ChapterLayout'
import { MathBlock } from '../components/content/MathBlock'
import { ExpandableReading } from '../components/content/ExpandableReading'
import { KeyTakeaways } from '../components/content/KeyTakeaways'
import { DecisionScenario } from '../components/content/DecisionScenario'
import { QuizSection } from '../components/content/QuizSection'
import { ConceptLink } from '../components/tooltip/ConceptLink'

export default function Ch3() {
  return (
    <ChapterLayout title="Random Variables, Distributions &amp; Joint Distributions" subtitle="Lecture 3">

      {/* ── Learning Objectives ── */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-r-lg">
        <h3 className="font-semibold text-blue-800 dark:text-blue-200">Learning Objectives</h3>
        <ul className="list-disc list-inside text-sm text-blue-700 dark:text-blue-300 mt-2 space-y-1">
          <li>Define a random variable as a real-valued function on the sample space</li>
          <li>Tell apart discrete and continuous random variables</li>
          <li>Use a probability function (PF) to describe a discrete random variable</li>
          <li>Use a probability density function (PDF) to describe a continuous random variable</li>
          <li>Use the cumulative distribution function (CDF) and move between the CDF and the PF or PDF</li>
          <li>Compute probabilities for two random variables at once using a joint PDF</li>
        </ul>
      </div>

      {/* ── 1. Random variables ── */}
      <h2>What Is a Random Variable?</h2>

      <p>
        In many probability problems we do not care about the outcome itself, but about some
        number attached to it. Think of the sum of the faces on two dice, the number of
        three-point shots a basketball player makes in his next six attempts, or the number of
        vegetarian toppings on a randomly chosen pizza. Each of these is a numerical
        characteristic of the sample space, and the mathematical object we use to study it is a{' '}
        <ConceptLink conceptId="random-variable">random variable</ConceptLink>.
      </p>

      <p>
        A random variable is a <strong>real-valued function whose domain is the sample space</strong>.
        It takes an outcome and returns a number. The probability we already know how to assign
        to events then induces a probability distribution on the values of the random variable.
        The lecture makes a point of this: even something called a &ldquo;random variable&rdquo;
        is really a function, and keeping that in mind helps when several functions show up at once.
      </p>

      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-2">Worked Example (illustrative): Sum of two dice</p>
        <p className="text-sm">
          Let X be the sum of the faces of two fair dice. The sample space has 36 equally likely
          outcomes, and X is a function that maps each pair (for example (3, 4)) to a number (here 7).
          The value 7 is reached by six of the 36 pairs, so:
        </p>
        <MathBlock math="P(X = 7) = \frac{6}{36} = \frac{1}{6}" />
        <p className="text-sm mt-2">
          Notice what this calculation assumed. Giving each pair probability 1/36 needs two things:
          each die is fair, <em>and</em> the dice are independent, so the joint probability of a pair
          is the product of the two single-die probabilities. Fairness alone is not enough.
        </p>
        <p className="text-sm mt-2">
          This example is our own illustration, not from the lecture slides, but it shows the same
          idea: a function on outcomes, and probabilities for its values.
        </p>
        <p className="text-sm mt-2">
          <strong>Dependence changes the answer.</strong> Suppose both dice are still fair, but the second
          die always shows the same face as the first. Then every pair is (k, k), the sum is always
          even, and <MathBlock inline math="P(X = 7) = 0" />, not 1/6. Two dice can each be fair and still give a
          very different distribution for their sum. Fairness describes each variable on its own; the
          joint distribution is a separate question.
        </p>
      </div>

      {/* ── 2. Discrete vs continuous ── */}
      <h2>Discrete and Continuous Random Variables</h2>

      <p>
        A <strong>discrete</strong> random variable can take only a finite or countably infinite
        number of values. All the probability examples we had before lead to this kind. A{' '}
        <strong>continuous</strong> random variable can take any value in some interval of the real
        line, bounded or unbounded.
      </p>

      <p>
        The lecture focuses mostly on continuous random variables. Part of the reason is that many
        discrete random variables can be approximated well by continuous ones, so the continuous
        tools cover a lot of ground. The two kinds need different descriptions, and we take them
        in turn.
      </p>

      <ExpandableReading title="Why approximate a discrete variable by a continuous one?">
        <p>
          Imagine counting the number of customers who arrive at a store in an hour. The count is
          discrete: 0, 1, 2, and so on. When the counts are large and spread out, a continuous
          curve often describes them just as well and is easier to work with mathematically. The
          lecture mentions this as the practical reason for the emphasis, without going into the
          detailed approximation argument.
        </p>
      </ExpandableReading>

      {/* ── 3. Discrete random variables ── */}
      <h2>Discrete Random Variables: The Probability Function</h2>

      <p>
        For a discrete random variable, the usual recipe has three steps. Start with a verbal
        description of the variable. Calculate the probability of each possible value. Then write
        down a function, or draw a graph, that lists those probabilities. That function is called
        a <ConceptLink conceptId="probability-function">probability function</ConceptLink> (PF).
      </p>

      <h3>Example 1: Hypergeometric (pizza toppings)</h3>

      <p>
        Let X be the number of vegetarian toppings you get on your pizza if you draw n of the
        toppings at random, without replacement. The probabilities depend on n, the number of
        toppings drawn. For concreteness the lecture takes n = 3, and gives:
      </p>

      <div className="overflow-x-auto my-4">
        <table className="min-w-full text-sm border border-gray-300 dark:border-gray-600">
          <thead className="bg-gray-100 dark:bg-gray-700">
            <tr>
              <th className="px-4 py-2 text-left">Value x</th>
              <th className="px-4 py-2 text-left">P(X = x)</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t border-gray-200 dark:border-gray-600"><td className="px-4 py-2">0</td><td className="px-4 py-2">6/99</td></tr>
            <tr className="border-t border-gray-200 dark:border-gray-600"><td className="px-4 py-2">1</td><td className="px-4 py-2">36/99</td></tr>
            <tr className="border-t border-gray-200 dark:border-gray-600"><td className="px-4 py-2">2</td><td className="px-4 py-2">45/99</td></tr>
            <tr className="border-t border-gray-200 dark:border-gray-600"><td className="px-4 py-2">3</td><td className="px-4 py-2">12/99</td></tr>
          </tbody>
        </table>
      </div>

      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-2">Worked Example: Checking the pizza PF</p>
        <p className="text-sm">
          A probability function must add up to 1 over all possible values. Here:
        </p>
        <MathBlock math="\frac{6}{99} + \frac{36}{99} + \frac{45}{99} + \frac{12}{99} = \frac{99}{99} = 1" />
        <p className="text-sm mt-2">
          The four numbers add to 99, so the probabilities are consistent. The most likely outcome
          is X = 2, with probability 45/99, a little under one half.
        </p>
      </div>

      <p>
        By convention, when we graph a PF we draw a vertical line beneath each point. Each point
        is called a <em>point mass</em>, because all of the probability sits at that single value.
      </p>

      <p>
        The lecture then states the general form. We say X has a{' '}
        <ConceptLink conceptId="hypergeometric-pmf-ch3">hypergeometric distribution</ConceptLink>{' '}
        with parameters N, K and n, written X ~ H(N, K, n). It describes the number of
        &ldquo;successes&rdquo; in n draws taken without replacement from a population of N items,
        where K of the items are successes, so the initial probability of success is K/N. The
        formula for its PF was not captured cleanly in the slide text used for these notes, so
        consult the official notes if you need it written out.
      </p>

      <h3>Example 2: Binomial (three-point shots)</h3>

      <p>
        Let X be the number of three-point shots that a player makes in his next six shots. Taking the
        success probability to be p = 0.44 (the shooter from the Chapter 2 example, whose rate is not
        printed on this slide and is inferred from the values below, which all match B(6, 0.44)).
        Using
        the <ConceptLink conceptId="binomial-pmf-ch3">binomial distribution</ConceptLink> PF, the lecture gives the following values:
      </p>

      <div className="overflow-x-auto my-4">
        <table className="min-w-full text-sm border border-gray-300 dark:border-gray-600">
          <thead className="bg-gray-100 dark:bg-gray-700">
            <tr>
              <th className="px-4 py-2 text-left">Value x</th>
              <th className="px-4 py-2 text-left">P(X = x)</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t border-gray-200 dark:border-gray-600"><td className="px-4 py-2">0</td><td className="px-4 py-2">0.03</td></tr>
            <tr className="border-t border-gray-200 dark:border-gray-600"><td className="px-4 py-2">1</td><td className="px-4 py-2">0.15</td></tr>
            <tr className="border-t border-gray-200 dark:border-gray-600"><td className="px-4 py-2">2</td><td className="px-4 py-2">0.29</td></tr>
            <tr className="border-t border-gray-200 dark:border-gray-600"><td className="px-4 py-2">3</td><td className="px-4 py-2">0.30</td></tr>
            <tr className="border-t border-gray-200 dark:border-gray-600"><td className="px-4 py-2">4</td><td className="px-4 py-2">0.18</td></tr>
            <tr className="border-t border-gray-200 dark:border-gray-600"><td className="px-4 py-2">5</td><td className="px-4 py-2">0.06</td></tr>
            <tr className="border-t border-gray-200 dark:border-gray-600"><td className="px-4 py-2">6</td><td className="px-4 py-2">0.01</td></tr>
          </tbody>
        </table>
      </div>

      <p>
        Notice that these rounded values add to 1.02. The gap comes from rounding each entry to two
        decimal places, not from the idea itself. A binomial random variable is written X ~ B(n, p):
        it counts the successes in n trials that are independent, with success probability p on each
        trial. The lecture notes that the binomial distribution comes up often, and that when p = 0.5
        its PF is symmetric.
      </p>

      <ExpandableReading title="Hypergeometric or binomial? Think about replacement">
        <p>
          Both distributions count successes, so they are easy to confuse. The key difference is
          whether the draws are independent. The binomial describes trials that each succeed with
          the same probability p, such as each three-point attempt. The hypergeometric describes
          draws <em>without replacement</em> from a finite group, such as picking toppings from a
          fixed set, where each draw changes what is left. The lecture's pizza example is the
          second kind, and the Curry example is the first.
        </p>
      </ExpandableReading>

      <p>
        For any discrete random variable, the PF has two properties that follow directly from the
        definition of probability. Each value satisfies 0 &le; f<sub>X</sub>(x<sub>i</sub>) &le; 1, and the
        values add up to 1. The probability of an event A is then the sum of the PF over the values
        in A.
      </p>

      {/* ── 4. Continuous random variables ── */}
      <h2>Continuous Random Variables: The Density</h2>

      <p>
        For continuous random variables we rarely start from a verbal description that we then turn
        into probabilities. Instead we are usually handed a function, called a density, that tells us
        how probability is spread over regions of the line. The{' '}
        <ConceptLink conceptId="probability-density-function">probability density function</ConceptLink>{' '}
        (PDF) plays the role that the PF plays for discrete variables.
      </p>

      <p>
        In fact, we define a continuous random variable through this function. A random variable X
        is continuous if there is a non-negative function f<sub>X</sub> such that, for any interval A
        on the real line,
      </p>

      <MathBlock math="P(X \in A) = \int_{A} f_X(x)\,dx" />

      <p>
        The PDF has the same kind of properties as the PF, with sums replaced by integrals. It is
        never negative, and it integrates to 1 over the whole line. The probability that X falls
        between a and b is the integral from a to b:
      </p>

      <MathBlock math="P(a \le X \le b) = \int_{a}^{b} f_X(x)\,dx" />

      <p>
        The lecture stresses one point that trips up many students. The value of a PDF at a
        particular x does <strong>not</strong> have the same meaning as a probability. In fact,
        for a continuous random variable, P(X = x) = 0 for every single x. A PDF value is a height,
        and probabilities are areas under it. A single point has no width, so it has no area.
      </p>

      <p>
        The same kind of density can take values above 1, so you should not read it as a probability.
        The total area under the curve is what has to equal 1.
      </p>

      <ExpandableReading title="Why can a density exceed 1?">
        <p>
          Here is an illustrative example that is not from the slides. Suppose a random variable is
          spread evenly over an interval of length 0.5, so its density is flat at 1 / 0.5 = 2 across
          that interval. The density value is 2, which is greater than 1, but the area under the
          flat line is 2 times 0.5 = 1, as it has to be. Probabilities come from areas, not heights.
        </p>
      </ExpandableReading>

      <h3>The Uniform Distribution</h3>

      <p>
        The lecture works through a simple continuous example. Let a and b be real numbers with
        a &lt; b. Suppose X is spread so that the probability of falling in any subinterval of [a, b]
        is proportional to the length of that subinterval. Then its density is flat:
      </p>

      <MathBlock math="f_X(x) = \begin{cases} \dfrac{1}{b-a} & a \le x \le b \\ 0 & \text{otherwise} \end{cases}" />

      <p>
        We call X <ConceptLink conceptId="uniform-distribution-ab">uniform</ConceptLink> with parameters a and
        b, written X ~ U[a, b]. Its graph is a flat rectangle of height 1 / (b &minus; a) sitting over
        the interval from a to b.
      </p>

      <p>
        To find the probability that X lies in an interval [c, d] inside [a, b], you can integrate
        1 / (b &minus; a) over that region. Since the density is flat, the answer is simply:
      </p>

      <MathBlock math="P(c \le X \le d) = \frac{d-c}{b-a}" />

      <div className="bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 p-4 rounded-r-lg my-4">
        <h4 className="font-semibold text-amber-800 dark:text-amber-200">Worked Example (illustrative): Uniform on [2, 10]</h4>
        <p className="text-sm text-amber-700 dark:text-amber-300 mt-1">
          Let X ~ U[2, 10], so b &minus; a = 8 and the density is 1/8 on [2, 10]. For the probability
          that X lies between 3 and 5:
        </p>
        <MathBlock math="P(3 \le X \le 5) = \frac{5-3}{10-2} = \frac{2}{8} = 0.25" />
        <p className="text-sm text-amber-700 dark:text-amber-300 mt-1">
          The numbers here are our own choice, to show the formula at work.
        </p>
      </div>

      {/* ── 5. CDF ── */}
      <h2>The Cumulative Distribution Function</h2>

      <p>
        Sometimes it is handy to express probabilities about a random variable in a different form.
        The lecture points out a useful feature of this alternative form: it has the same definition
        whether the random variable is discrete or continuous. This is the{' '}
        <ConceptLink conceptId="cumulative-distribution-function">cumulative distribution function</ConceptLink>{' '}
        (CDF). For each x,
      </p>

      <MathBlock math="F_X(x) = P(X \le x)" />

      <p>
        The properties of probability imply several facts about any CDF. It takes values between 0 and
        1. It never decreases as x increases. It approaches 0 as x goes to minus infinity and
        approaches 1 as x goes to plus infinity. It is also right-continuous. For continuous random
        variables the CDF is continuous everywhere, while for discrete random variables it has jumps,
        one at each possible value.
      </p>

      <p>
        Two cautions for the careful reader. First, a continuous CDF does not guarantee a density. A
        CDF can be continuous, even strictly increasing, and still have no density function (such
        CDFs exist but are beyond this course). A density exists when the CDF is the integral of a
        function. Second, a random variable can be <em>mixed</em>: part of its probability sits at
        point masses and part is spread continuously. Its CDF then jumps at the point masses and is
        continuous and increasing elsewhere. For example, if X = 0 with probability 1/2 and is
        otherwise uniform on [0, 1], then F(0) = 1/2 and the CDF jumps at 0. Neither a PF nor a PDF
        alone describes such a variable; the CDF does.
      </p>

      <p>
        Finally, distinguish the <em>population</em> distribution, which is the true CDF
        <MathBlock inline math="F" />, from the <em>empirical</em> distribution of a sample, which
        puts mass 1/n on each observed value. The empirical CDF estimates F, and the next chapters
        ask how good that estimate is.
      </p>

      <h3>Moving Between the CDF and the PDF</h3>

      <p>
        A PF or PDF and a CDF for the same random variable contain exactly the same information,
        just in different forms. Given one, you can recover the other. For a continuous random
        variable, the CDF is the integral of the density, and the density is the derivative of the CDF:
      </p>

      <MathBlock math="F_X(x) = P(X \le x) = \int_{-\infty}^{x} f_X(t)\,dt \qquad\qquad F_X'(x) = f_X(x)" />

      <p>
        The derivative statement holds wherever F<sub>X</sub> is differentiable, which is all but a
        finite number of points.
      </p>

      <ExpandableReading title="Using the CDF to get probabilities over an interval">
        <p>
          The CDF is often the most convenient tool for interval probabilities. Because
          P(X &le; b) = P(X &le; a) + P(a &lt; X &le; b) when a &lt; b, we have
          P(a &lt; X &le; b) = F<sub>X</sub>(b) &minus; F<sub>X</sub>(a). This follows directly from the
          definition above, so once you have the CDF you rarely need to integrate again.
        </p>
      </ExpandableReading>

      {/* ── 6. Joint distributions ── */}
      <h2>Joint Distributions</h2>

      <p>
        So far each example has involved a single random variable. The lecture then turns to
        relationships between stochastic events. Earlier in the course we studied independence and
        conditional probability for events, and the same ideas apply to random variables. First,
        though, we need a <strong>joint distribution</strong>. When only two random variables are
        involved, we call this a <em>bivariate</em> distribution.
      </p>

      <p>
        There are many reasons to look at two variables together. The lecture gives several
        examples: rainfall and crop growth; the length of the regular checkout line and the length of
        the express checkout line; the number of vegetarian toppings and the number of non-vegetarian
        toppings on a pizza; and the dollar/euro exchange rate and the stock price of an exporting firm.
        In each case the joint behavior is what we care about.
      </p>

      <p>
        If X and Y are continuous random variables defined on the same sample space, the{' '}
        <ConceptLink conceptId="joint-pdf">joint probability density function</ConceptLink> of X and Y
        is a surface f<sub>XY</sub>(x, y) such that for any region A in the xy-plane,
      </p>

      <MathBlock math="P((X, Y) \in A) = \iint_{A} f_{XY}(x, y)\,dx\,dy" />

      <p>
        The properties of probability carry over. The joint PDF must integrate to 1 over the whole
        xy-plane. Any single point, or any one-dimensional curve, has probability zero, just as a
        single value does for one variable. For discrete random variables the analogous object is a
        joint PF, f<sub>XY</sub>(x, y) = P(X = x and Y = y), which we do not discuss further here.
      </p>

      <h3>Example: Two Tablets for One Headache</h3>

      <p>
        The lecture gives a memorable example. Suppose that after hours of writing lecture notes, the
        instructor develops a headache and takes one tablet of naproxen and one tablet of
        acetaminophen. Let X be the effective period of the naproxen and Y the effective period of
        the acetaminophen. The joint density used in the lecture, for x and y nonnegative, is
        proportional to exp(&minus;(x + y)) with the constant discussed in the note below.
        The question is: what is the probability that the headache comes back within three hours,
        meaning P(X &le; 3 and Y &le; 3)?
      </p>

      <p>
        The event is a square region, and we integrate the joint density over it. The lecture gives
        the answer as (1 &minus; e<sup>&minus;3</sup>)<sup>2</sup>, which is the product of two one-variable
        integrals. The integrals are straightforward and are left to the reader, as the slides suggest.
      </p>

      <ExpandableReading title="A note on the constant in the headache density">
        <p>
          The density is printed in the lecture notes as 2 exp(&minus;(x + y)). As written, that
          function integrates to 2 over the positive quadrant, not 1, so the leading 2 cannot be right
          for a density. The lecture's own answers, (1 &minus; e<sup>&minus;3</sup>)<sup>2</sup> for the
          square and 1 &minus; (1 + z)e<sup>&minus;z</sup> for the sum, match the density exp(&minus;(x + y)),
          and that is the version used in the quiz and review questions here. Treat the factor of 2 as a
          likely transcription problem, and check the official notes before relying on it.
        </p>
        <p className="mt-2">
          With exp(&minus;(x + y)), the square probability works out to about 0.903. This is a simple
          check and is not shown on the slides.
        </p>
      </ExpandableReading>

      <h3>A Question About the Sum</h3>

      <p>
        Now suppose the instructor takes the acetaminophen only after the naproxen stops working. Then
        the question is about the total effective time, P(X + Y &le; 3). The region is now a triangle
        rather than a square, which is the key change to notice. Defining a new random variable
        Z = X + Y gives the total effective life of the two tablets taken one after the other.
      </p>

      <p>
        The lecture states that the CDF of Z is F<sub>Z</sub>(z) = P(Z &le; z) = 1 &minus; (1 + z)e<sup>&minus;z</sup> for z &gt; 0.
        Taking the derivative gives the density of Z, which is z e<sup>&minus;z</sup> for z &gt; 0 under the density above.
        The same CDF matches the calculation over the triangle, since P(X + Y &le; 3) = 1 &minus; 4e<sup>&minus;3</sup> is
        the value you get at z = 3.
      </p>

      <DecisionScenario
        scenario="Your team models how many minutes a support ticket stays open before it is resolved, as a continuous random variable with a density. Your manager asks for the probability that a ticket is resolved in exactly 2.0 minutes, so the report can give a single number. A colleague points out that the density at 2.0 minutes is 0.3 and suggests reporting 30 percent. What is the most sound answer?"
        options={[
          {
            label: 'Report 30 percent, since the density value at 2.0 minutes is the probability',
            feedback: 'This reading is a common mistake. A density value is a height, not a probability. For a continuous variable the probability of any single exact value is zero, because probabilities are areas under the curve. Your colleague is trying to be helpful and is close to a useful idea, since a higher density means probability is more concentrated nearby, but the number 0.3 cannot be reported as a probability of exactly 2.0 minutes.',
            isCorrect: false,
          },
          {
            label: 'Report that the chance of exactly 2.0 minutes is zero, and report the probability for a window such as 1.9 to 2.1 minutes instead',
            feedback: 'This is the right move, and it is a reasonable instinct to want a single clean number. For a continuous variable the exact-value probability is zero, so the useful question is about an interval. The probability of a window is the area under the density over that window, which the manager can read as a meaningful number. Explaining this to a non-specialist takes a little care, and it is worth doing so the report is not misleading.',
            isCorrect: true,
          },
          {
            label: 'Drop the continuous model, since densities cannot be used for probabilities at all',
            feedback: 'This goes too far. Densities are the standard tool for continuous variables, and areas under them give perfectly good probabilities for intervals. The problem was only the question asked about a single exact value. The model itself is fine, and throwing it away would discard useful information.',
            isCorrect: false,
          },
        ]}
      />

      {/* ── Summary ── */}
      <h2>Chapter Summary</h2>

      <p>
        A random variable turns outcomes into numbers, and its distribution tells us how probability
        is spread over those numbers. For discrete variables we use a probability function that
        adds to 1. For continuous variables we use a density, where probabilities are areas and any
        single point has probability zero. The CDF describes the same information for both kinds, and
        the joint PDF extends the picture to two variables at once.
      </p>

      <KeyTakeaways items={[
        'A random variable is a real-valued function on the sample space, and its probabilities form a distribution',
        'Discrete variables are described by a probability function (PF) that sums to 1; continuous variables by a density (PDF) that integrates to 1',
        'For a continuous variable, P(X = x) = 0 and probabilities come from areas, so a density value above 1 is not a contradiction',
        'The CDF F(x) = P(X ≤ x) has the same definition for both kinds, and F′(x) = f(x) links it to the density; joint PDFs assign probabilities to regions of the plane',
      ]} />

      {/* ── Review Questions ── */}
      <h2>Review Questions</h2>

      <ol className="list-decimal list-inside space-y-2 text-gray-700 dark:text-gray-300">
        <li>Why is a random variable described as a function, and what is its domain?</li>
        <li>Give one example each of a discrete and a continuous random variable, and explain which description (PF or PDF) suits each.</li>
        <li>Explain why P(X = x) is zero for a continuous random variable, even though the density can be positive at x.</li>
        <li>For X ~ U[a, b], derive P(c ≤ X ≤ d) from the density and explain why the answer does not depend on where the interval sits, only on its length.</li>
        <li>Write the joint probability for an event A in terms of the joint PDF, and explain why the probability of the square in the headache example differs from the probability of the triangle.</li>
      </ol>

      <QuizSection chapterId="ch3" />

    </ChapterLayout>
  )
}
