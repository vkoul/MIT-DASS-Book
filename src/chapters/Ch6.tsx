import { ChapterLayout } from '../components/content/ChapterLayout'
import { MathBlock } from '../components/content/MathBlock'
import { ExpandableReading } from '../components/content/ExpandableReading'
import { KeyTakeaways } from '../components/content/KeyTakeaways'
import { DecisionScenario } from '../components/content/DecisionScenario'
import { QuizSection } from '../components/content/QuizSection'
import { ConceptLink } from '../components/tooltip/ConceptLink'

export default function Ch6() {
  return (
    <ChapterLayout title="Probability — Worked Example with a Joint PDF" subtitle="Lecture 6">

      {/* ── Learning Objectives ── */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-r-lg">
        <h3 className="font-semibold text-blue-800 dark:text-blue-200">Learning Objectives</h3>
        <ul className="list-disc list-inside text-sm text-blue-700 dark:text-blue-300 mt-2 space-y-1">
          <li>Find the <ConceptLink conceptId="joint-pdf-support">support</ConceptLink> of a joint PDF and sketch it</li>
          <li>Find the normalizing constant so that a joint PDF <ConceptLink conceptId="joint-pdf-normalization">integrates to 1</ConceptLink></li>
          <li>Compute probabilities such as P(X &gt; Y) by integrating over the right region</li>
          <li>Recover a <ConceptLink conceptId="marginal-pdf-integrating-out">marginal distribution</ConceptLink> from a joint distribution</li>
          <li>Build a <ConceptLink conceptId="conditional-pdf-slice-and-normalize">conditional distribution</ConceptLink> by slicing and rescaling</li>
          <li>Test <ConceptLink conceptId="joint-independence-factorization">independence</ConceptLink> and see why a non-rectangular support rules it out</li>
        </ul>
      </div>

      {/* ── 1. Picking Up Where We Left Off ── */}
      <h2>Picking Up Where We Left Off</h2>

      <p>
        The last lecture ended with an example involving probabilities computed from a joint
        PDF. It raised a lot of good questions, so this lecture works through another example,
        one taken from DeGroot and Schervish. Suppose we have a random vector (X, Y) with joint
        PDF
      </p>

      <MathBlock math="f_{XY}(x,y) = c\,x^{2}\,y \quad \text{for } x^{2} \le y \le 1, \qquad 0 \text{ otherwise}" />

      <p>
        Our job is to understand this distribution: where it lives, what the constant{' '}
        <MathBlock inline math="c" /> must be, and what we can learn from it.
      </p>

      {/* ── 2. The Support ── */}
      <h2>Start with the Picture: The Support</h2>

      <p>
        Before doing any calculus, the lecture first draws the <strong>support</strong> of the
        distribution. The support is the region of the xy-plane over which the density is positive.
        Outside the support the density is zero, so nothing can happen there. Boundary points, such
        as the parabola itself, lie in the closure of the support but carry zero probability, and
        including or excluding them never changes an integral.
      </p>

      <p>
        For this example the support is bounded below by the parabola <MathBlock inline math="y = x^{2}" />{' '}
        and above by the horizontal line <MathBlock inline math="y = 1" />. The two boundaries
        meet at the points where <MathBlock inline math="x = \pm 1" />, so <MathBlock inline math="x" />{' '}
        ranges from −1 to 1. The lecture then shows a three-dimensional picture of the joint
        PDF: a surface sitting on top of this region and rising as <MathBlock inline math="y" />{' '}
        grows, because of the factor <MathBlock inline math="y" /> in the formula.
      </p>

      <p>
        Notice that the support is <em>not</em> a rectangle. Its edges depend on <MathBlock inline math="x" />.
        That detail will matter when we come to independence.
      </p>

      {/* ── 3. Finding c ── */}
      <h2>Finding the Constant c</h2>

      <p>
        A joint PDF has to integrate to 1 over the whole plane. Since the density is zero outside
        the support, we only need to integrate over the support:
      </p>

      <MathBlock math="\int_{-1}^{1} \int_{x^{2}}^{1} c\,x^{2}\,y \; dy \, dx = 1" />

      <p>
        Work from the inside out. The inner integral treats <MathBlock inline math="x" /> as a
        constant and integrates in <MathBlock inline math="y" />:
      </p>

      <MathBlock math="\int_{x^{2}}^{1} c\,x^{2}\,y \; dy = c\,x^{2}\,\frac{1 - x^{4}}{2}" />

      <p>
        Then the outer integral over <MathBlock inline math="x" /> gives{' '}
        <MathBlock inline math="\frac{4}{21}\,c" />, so <MathBlock inline math="c = \frac{21}{4}" />, which
        matches the lecture.
      </p>

      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-3">Worked Example: Finding c</p>
        <p className="text-sm">
          Here is the outer integral with the inner result plugged in. The factor of{' '}
          <MathBlock inline math="\tfrac{1}{2}" /> comes from the inner integral:
        </p>
        <MathBlock math="\int_{-1}^{1} \frac{x^{2} - x^{6}}{2}\,dx = \frac{1}{2}\left(\frac{2}{3} - \frac{2}{7}\right) = \frac{1}{2}\cdot\frac{8}{21} = \frac{4}{21}" />
        <p className="text-sm mt-2">
          Setting <MathBlock inline math="c \cdot \tfrac{4}{21} = 1" /> gives <MathBlock inline math="c = \tfrac{21}{4} = 5.25" />.
          Once we know <MathBlock inline math="c" />, the entire joint distribution is pinned down.
        </p>
      </div>

      <ExpandableReading title="Why do we only integrate over the support?">
        <p>
          Integrating over the entire plane would give the same answer, but only because the
          density is zero everywhere outside the support. Those zero regions contribute nothing
          to the integral, so we can skip them and save effort. This habit becomes essential when
          the support is complicated, because the limits of integration are exactly what encode
          the support.
        </p>
        <p className="mt-2">
          That is why the lecture spends time asking &ldquo;how did I get these limits of integration?&rdquo;
          The answer is always to read them off the support region you drew in the first step.
        </p>
      </ExpandableReading>

      {/* ── 4. Computing a Probability ── */}
      <h2>Computing a Probability: P(X &gt; Y)</h2>

      <p>
        Now that the density is fully specified, we can ask a question about it. What is{' '}
        <MathBlock inline math="P(X > Y)" />? The lecture frames this as finding the intersection
        between the support and the half-plane where <MathBlock inline math="x > y" />.
      </p>

      <p>
        The method is always the same. First, sketch the region. The line <MathBlock inline math="y = x" />{' '}
        cuts through the support. Points with <MathBlock inline math="y < x" /> are the ones we want,
        but they must also satisfy <MathBlock inline math="y \ge x^{2}" /> to be in the support.
        Since <MathBlock inline math="x > x^{2}" /> requires <MathBlock inline math="0 < x < 1" />, we know
        the region is confined to that strip. For each such <MathBlock inline math="x" />, the variable{' '}
        <MathBlock inline math="y" /> runs from <MathBlock inline math="x^{2}" /> up to <MathBlock inline math="x" />.
      </p>

      <MathBlock math="P(X > Y) = \int_{0}^{1} \int_{x^{2}}^{x} \frac{21}{4}\,x^{2}\,y \; dy \, dx = \frac{21}{8}\int_{0}^{1}\left(x^{4} - x^{6}\right) dx = \frac{21}{8}\cdot\frac{2}{35} = \frac{3}{20}" />

      <p>
        So the probability that <MathBlock inline math="X" /> exceeds <MathBlock inline math="Y" /> is{' '}
        <MathBlock inline math="3/20 = 0.15" />. The slides pose this question without printing the final
        value, so treat this number as our own calculation, which you can check by redoing the
        integral.
      </p>

      {/* ── 5. Marginals ── */}
      <h2>Marginal Distributions: Integrating Out</h2>

      <p>
        Integrating a joint PDF over a region gives probabilities. Integrating it over only one
        variable gives something else: the <strong>marginal distribution</strong> of the other
        variable. We have seen that if you know the joint distribution, you can always recover the
        marginals of its components.
      </p>

      <p>
        For discrete random variables, the idea is easiest to see. To find the probability that{' '}
        <MathBlock inline math="X = x" />, sum the joint distribution over all values of{' '}
        <MathBlock inline math="y" />:
      </p>

      <MathBlock math="f_X(x) = \sum_{y} f_{XY}(x,y)" />

      <p>
        For continuous random variables, the continuous analogue replaces the sum with an integral
        over <MathBlock inline math="y" />:
      </p>

      <MathBlock math="f_X(x) = \int f_{XY}(x,y)\, dy \qquad f_Y(y) = \int f_{XY}(x,y)\, dx" />

      <p>
        Notice what this does. You are summing or integrating out the variable you do not care
        about, leaving a function of the one you do.
      </p>

      {/* ── 6. Discrete example ── */}
      <h2>A Discrete Example: Tennis Errors</h2>

      <p>
        The lecture gives a discrete example drawn from the lecturer&apos;s own tennis games against
        Esther. Tennis players tend to rise or fall to the level of their opponent, so
        it would not be surprising if the two players were more likely to both be playing well,
        or both be playing poorly, in any given game. The natural question is what that suggests
        about the shape of the joint PMF of unforced errors by game.
      </p>

      <p>
        The joint PMF the lecture shows has a clear pattern, which can be described in words: the
        probability mass sits mostly in the corner where both players make few unforced errors and
        in the corner where both make many. The mass is not spread evenly across the table.
      </p>

      <p>
        Because the joint PMF is symmetric, the two marginals are identical. The lecture gives:
      </p>

      <div className="overflow-x-auto my-4">
        <table className="min-w-full text-sm border border-gray-300 dark:border-gray-600">
          <thead className="bg-gray-100 dark:bg-gray-700">
            <tr>
              <th className="px-4 py-2 text-left">Unforced errors <MathBlock inline math="x" /></th>
              <th className="px-4 py-2 text-left">0</th>
              <th className="px-4 py-2 text-left">1</th>
              <th className="px-4 py-2 text-left">2</th>
              <th className="px-4 py-2 text-left">3</th>
              <th className="px-4 py-2 text-left">4</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t border-gray-200 dark:border-gray-600">
              <td className="px-4 py-2">Marginal <MathBlock inline math="f_X(x)" /></td>
              <td className="px-4 py-2">3/8</td>
              <td className="px-4 py-2">5/16</td>
              <td className="px-4 py-2">5/32</td>
              <td className="px-4 py-2">7/64</td>
              <td className="px-4 py-2">3/64</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-3">Worked Example: Marginal at x = 2</p>
        <p className="text-sm">
          The probability that I make 2 unforced errors in a game is the probability that I make 2
          and Esther makes 0, plus the probability that I make 2 and Esther makes 1, and so on
          through all her possible values. That is the sum described in the previous section, and
          it gives <MathBlock inline math="5/32" /> for <MathBlock inline math="x = 2" />.
        </p>
        <p className="text-sm mt-2">
          As a sanity check, the five marginal values add up: <MathBlock inline math="24 + 20 + 10 + 7 + 3 = 64" />{' '}
          sixty-fourths, which is exactly 1.
        </p>
      </div>

      {/* ── 7. Conditional distributions ── */}
      <h2>Conditional Distributions: Slice and Rescale</h2>

      <p>
        Conditional probability lets us update what we believe about one event once we learn
        another. Conditional distributions do the same thing for random variables. The conditional
        PDF of <MathBlock inline math="Y" /> given <MathBlock inline math="X" /> is:
      </p>

      <MathBlock math="f_{Y|X}(y \mid x) = \frac{f_{XY}(x,y)}{f_X(x)}" />

      <p>
        For discrete random variables this is the same as <MathBlock inline math="P(Y = y \mid X = x)" />.
        The lecture points out that conditional PDFs are often written as functions of both{' '}
        <MathBlock inline math="x" /> and <MathBlock inline math="y" />. Once you fix a particular value of the
        conditioning variable, though, they behave just like an ordinary marginal PDF.
      </p>

      <p>
        Here is the intuition. Take the relevant slice of the joint distribution at the value you
        care about. That slice is not a valid distribution on its own, because it does not integrate
        to 1. So you blow it up by dividing by its total mass, which is the marginal{' '}
        <MathBlock inline math="f_X(x)" />.
      </p>

      <p>
        In the tennis example, the lecture takes the slice at <MathBlock inline math="Y = 2" />. That slice
        has total mass <MathBlock inline math="P(Y = 2) = 5/32" />, so we scale it up by that factor. The
        result is a proper distribution for <MathBlock inline math="X" />:
      </p>

      <p>
        The division is only legitimate where the conditioning density is positive. A conditional
        density <MathBlock inline math="f_{Y|X}(y \mid x)" /> requires <MathBlock inline math="f_X(x) > 0" />, because
        otherwise the denominator is zero. Conditioning on an event of probability zero needs a
        separate, more careful definition, which we do not use here.
      </p>

      <MathBlock math="f_{X|Y}(x \mid y = 2) = \begin{cases} 2/5 & x = 1, 2 \\ 1/5 & x = 3 \\ 0 & \text{otherwise} \end{cases}" />

      <p>
        The continuous example works the same way. Using our running joint PDF, the marginal is{' '}
        <MathBlock inline math="f_X(x) = \frac{21}{8}\,x^{2}(1 - x^{4})" /> for{' '}
        <MathBlock inline math="-1 \le x \le 1" />. Note that the slides leave this formula blank, so we
        worked it out from the joint PDF by integrating over <MathBlock inline math="y" />. Dividing
        the joint by it gives:
      </p>

      <MathBlock math="f_{Y|X}(y \mid x) = \frac{2y}{1 - x^{4}} \quad \text{for } x^{2} \le y \le 1" />

      <p>
        This is only defined where <MathBlock inline math="f_X(x) > 0" />, that is for{' '}
        <MathBlock inline math="0 < |x| < 1" />. At <MathBlock inline math="x = 0" /> and{' '}
        <MathBlock inline math="x = \pm 1" /> the marginal is zero, so there is no conditional density. Plugging in{' '}
        <MathBlock inline math="x = \tfrac{1}{2}" /> gives <MathBlock inline math="f_{Y|X}(y \mid \tfrac{1}{2}) = \tfrac{32}{15}\,y" />{' '}
        for <MathBlock inline math="\tfrac{1}{4} \le y \le 1" />, which integrates to 1 over that interval.
      </p>

      <ExpandableReading title="Why divide by the marginal and not by something else?">
        <p>
          This is the continuous version of the familiar formula <MathBlock inline math="P(A \mid B) = P(A \cap B)/P(B)" />.
          The numerator is the joint behavior on the slice, and the denominator is the total mass
          of that slice. Dividing by the marginal guarantees that the result integrates to 1 for
          every fixed <MathBlock inline math="x" />, which is exactly what a PDF must do.
        </p>
      </ExpandableReading>

      {/* ── 8. Independence ── */}
      <h2>Independence: When the Joint Factors</h2>

      <p>
        Two random variables are <strong><ConceptLink conceptId="joint-independence-factorization">independent</ConceptLink></strong>{' '}
        if <MathBlock inline math="P(X \in A,\, Y \in B) = P(X \in A)\,P(Y \in B)" /> for all regions{' '}
        <MathBlock inline math="A" /> and <MathBlock inline math="B" />. That definition is hard to check
        directly, since it asks about every possible pair of regions. Fortunately it implies something
        much easier to work with: the joint CDF factors, <MathBlock inline math="F_{XY}(x,y) = F_X(x)F_Y(y)" />.
      </p>

      <p>
        The practical test comes from the PDF. One can prove that <MathBlock inline math="X" /> and{' '}
        <MathBlock inline math="Y" /> are independent if and only if, for almost every pair{' '}
        <MathBlock inline math="(x,y)" />:
      </p>

      <MathBlock math="f_{XY}(x,y) = f_X(x)\, f_Y(y)" />

      <p>
        For continuous variables with a joint PDF, this is the same as saying the joint density can
        be written as <MathBlock inline math="g(x)\,h(y)" />, where <MathBlock inline math="g" /> is a nonnegative
        function of <MathBlock inline math="x" /> alone and <MathBlock inline math="h" /> is a nonnegative function
        of <MathBlock inline math="y" /> alone. This is easy to check, which is why it is so useful.
      </p>

      <p>
        Our running example fails this test, and the reason is the support, not the formula. The
        formula <MathBlock inline math="x^{2} y" /> does look like a product, but the allowed values of{' '}
        <MathBlock inline math="y" /> depend on <MathBlock inline math="x" />: for a given <MathBlock inline math="x" />, we
        need <MathBlock inline math="y \ge x^{2}" />. The lecture makes this point directly. The values
        Y can take depend on the value of X, so the variables cannot be independent.
      </p>

      <p>
        A rectangular support is necessary for the product form, but it is not sufficient. Take
        <MathBlock inline math="f(x,y) = x + y" /> on the unit square <MathBlock inline math="[0,1]^2" />. The
        support is a rectangle, and the density integrates to 1. The marginals are{' '}
        <MathBlock inline math="f_X(x) = x + \tfrac12" /> and <MathBlock inline math="f_Y(y) = y + \tfrac12" />.
        At <MathBlock inline math="(0.1, 0.1)" /> the joint is <MathBlock inline math="0.2" />, while the product of the
        marginals is <MathBlock inline math="0.6 \times 0.6 = 0.36" />. The density does not factor, so
        the variables are dependent even though the support is a rectangle.
      </p>

      <p>
        For discrete variables with a joint PMF table, there is an equivalent visual test. The two
        variables are independent if and only if the rows of the table are proportional to one another,
        or equivalently, if the columns are. Independence means the joint equals the product of the
        marginals, so every column is a constant multiple of every other column, and the multiple is
        the ratio of the two corresponding marginal probabilities. In the tennis table, you can easily
        find a pair of rows that are not proportional, so those errors are not independent.
      </p>

      <ExpandableReading title="Why does proportional rows mean independence?">
        <p>
          Think about what independence says in a table. If <MathBlock inline math="X" /> and <MathBlock inline math="Y" />{' '}
          are independent, learning the row you are in should not change the shape of the distribution
          across columns. Every row is then the same distribution, scaled by how likely that row is.
          Proportional rows capture exactly that: same shape, different overall size.
        </p>
        <p className="mt-2">
          The lecture contrasts the tennis table with a hypothetical table in which the two players&apos;
          errors are independent. In that table, the joint is simply the outer product of the two marginals.
        </p>
      </ExpandableReading>

      <p>
        The lecture also gives an example from earlier: a headache, treated with one tablet of
        naproxen and one of acetaminophen. Here X and Y are the effective periods of the two drugs.
        The slides give the joint density in the form <MathBlock inline math="2\exp\{-(x+y)\}" /> for{' '}
        <MathBlock inline math="x, y \ge 0" />. This factors into a function of x times a function of y, and the
        lecture concludes the two are independent, with the same distribution. As printed, that
        expression integrates to 2 over the quadrant, not 1. The lecture's own answers, such as
        <MathBlock inline math="P(X \le 3,\, Y \le 3) = (1 - e^{-3})^2" />, match the density{' '}
        <MathBlock inline math="\exp\{-(x+y)\}" />, which does integrate to 1. We therefore read the factor 2 as a
        typo on the slides and use <MathBlock inline math="\exp\{-(x+y)\}" /> throughout.
      </p>

      <p>
        Finally, a quick link back to conditioning. For continuous variables, the conditional density{' '}
        <MathBlock inline math="f_{Y|X}(y \mid x)" /> equals <MathBlock inline math="f_Y(y)" /> exactly when the joint
        factors, which is exactly when <MathBlock inline math="X" /> and <MathBlock inline math="Y" /> are independent.
        In words: if they are independent, knowing something about one tells you nothing about the
        distribution of the other.
      </p>

      {/* ── 9. Decision Scenario ── */}
      <h2>Putting It Together</h2>

      <p>
        Let&apos;s test the ideas on a realistic dilemma that comes up often in applied work.
      </p>

      <DecisionScenario
        title="Reporting two correlated quantities"
        scenario="A product team models two quantities for each user session: how long a user spends on a page (X) and how many items they add to a cart (Y). They have a joint density that is positive only when Y is at least as large as a function of X, so the allowed values of Y depend on X. A colleague suggests reporting each variable separately using its own marginal distribution, since each marginal looks reasonable on its own. What should the team do?"
        options={[
          {
            label: 'Report the two marginals separately, since each looks reasonable',
            feedback: 'This is a tempting shortcut, and it is understandable to want a simpler summary. But the marginals throw away the relationship between the two variables. Because the support depends on X, the variables are not independent, and the marginals cannot tell you how they move together. Report the joint or at least the conditional behavior.',
            isCorrect: false,
          },
          {
            label: 'Check whether the support is a rectangle and the density factors before assuming independence',
            feedback: 'Exactly right, and well reasoned. A support whose boundaries depend on one variable is a warning sign, because the joint cannot factor into a product of a function of X and a function of Y. Verifying this first keeps the team from drawing conclusions that the data does not support. Looking at the conditional distribution is a good next step.',
            isCorrect: true,
          },
          {
            label: 'Assume independence because the formula is a product of x and y terms',
            feedback: 'It is natural to see a product in the formula and assume the variables are independent, and many people make this mistake. But independence depends on the whole support as well as the formula. Here the allowed y values change with x, so the factorization fails. Always check the support before relying on the product form.',
            isCorrect: false,
          },
        ]}
      />

      {/* ── 10. Functions of Random Variables ── */}
      <h2>Functions of Random Variables</h2>

      <p>
        The final part of the lecture starts a new topic that will matter for everything that
        follows. Suppose we have a random variable <MathBlock inline math="X" /> with a known PDF, and we form a
        new random variable <MathBlock inline math="Y = h(X)" />. How is <MathBlock inline math="Y" /> distributed?
        A more complicated version asks the same question for a function of an entire random vector.
      </p>

      <p>
        This matters because we cannot talk about how functions of random variables behave until we
        understand how random variables behave. And we cannot talk about statistics, such as the sample
        mean, until we understand functions of random variables, because a statistic is precisely a function
        of the data.
      </p>

      <p>
        The lecture builds intuition with a graphical example. Let <MathBlock inline math="X" /> have PDF{' '}
        <MathBlock inline math="f_X(x) = 1 - |x|" /> on <MathBlock inline math="[-1, 1]" />, a triangular shape. We want
        the distribution of <MathBlock inline math="Y = |2X| + 3" />, and we can build it in three steps:
      </p>

      <ol className="list-decimal list-inside space-y-1 my-3 ml-2">
        <li>Multiply by 2, which stretches the distribution out.</li>
        <li>Take the absolute value, which folds all density from negative values onto the positive side.</li>
        <li>Add 3, which shifts the entire distribution to the right.</li>
      </ol>

      <p>
        Throughout these steps the distribution keeps the properties of a PDF. In particular, it still
        integrates to 1 at the end.
      </p>

      <p>
        The lecture also shows that a function can move between very different kinds of distributions.
        Suppose <MathBlock inline math="X \sim U[0,1]" />, and we want a function <MathBlock inline math="g" /> that turns
        <MathBlock inline math="X" /> into a <MathBlock inline math="B(2, 0.5)" /> random variable. The target has point masses
        of <MathBlock inline math="1/4" />, <MathBlock inline math="1/2" />, and <MathBlock inline math="1/4" /> at 0, 1, and 2. One
        natural idea is to chop the unit interval into sub-intervals of those lengths and map each piece to
        its point mass:
      </p>

      <MathBlock math="Y = \begin{cases} 0 & X \le 1/4 \\ 1 & 1/4 < X \le 3/4 \\ 2 & X > 3/4 \end{cases}" />

      <p>
        Because <MathBlock inline math="X" /> is uniform, each piece has probability equal to its length, so{' '}
        <MathBlock inline math="Y" /> has exactly the target distribution. The lecture stresses that this is one
        possible function, and certainly not the only one.
      </p>

      <ExpandableReading title="How do you choose a method for a function of a random variable?">
        <p>
          The lecture notes that the right method depends on several features of the problem: whether the
          original variable is discrete or continuous, whether there is one random variable or a random
          vector, and whether the function is invertible. It does not try to cover every method. Instead it
          develops one important method and relies on examples to build intuition that carries over.
        </p>
        <p className="mt-2">
          If a question in this area feels hard, first ask whether the function can be inverted, and
          whether the variable is discrete or continuous. Those two answers usually point you to a method.
        </p>
      </ExpandableReading>

      {/* ── 11. Summary ── */}
      <h2>Chapter Summary</h2>

      <p>
        This lecture is about working with joint distributions in a concrete, careful way. Start by
        finding the support and sketching it. Use the support to set the limits of integration when
        you normalize a density, compute a probability, or recover a marginal. The key idea is that a
        joint distribution carries more information than its marginals, and the relationship between
        the variables is what separates the two. A conditional distribution slices the joint and
        rescales it. Independence needs both a product (rectangular) support and a density that factors
        over it. A non-rectangular support already rules independence out; a rectangular support
        alone does not establish it.
      </p>

      <KeyTakeaways items={[
        'The support is the region where the joint PDF is positive, and integrals must respect its boundaries',
        'A joint PDF is normalized by integrating over the support; in the running example c = 21/4',
        'Marginals are obtained by summing or integrating out the other variable',
        'Conditional PDFs slice the joint at a fixed value and divide by the marginal to rescale it',
        'Independence requires f_XY(x,y) = f_X(x) f_Y(y), which fails whenever the support depends on x',
      ]} />

      {/* ── Review Questions ── */}
      <h2>Review Questions</h2>

      <ol className="list-decimal list-inside space-y-2 my-4 ml-2">
        <li>Why is the joint PDF in the running example not independent, even though its formula is a product of an x term and a y term?</li>
        <li>Sketch the support of the joint PDF <MathBlock inline math="c\,x^{2}\,y" /> on <MathBlock inline math="x^{2} \le y \le 1" />. What are its boundaries?</li>
        <li>Explain why we divide the slice of a joint PDF by <MathBlock inline math="f_X(x)" /> to form a conditional PDF.</li>
        <li>For a discrete joint table, state the test for independence in terms of rows and columns.</li>
        <li>Using <MathBlock inline math="Y = |2X| + 3" /> as a model, describe the steps that transform the density of X into the density of Y.</li>
      </ol>

      <QuizSection chapterId="ch6" />

    </ChapterLayout>
  )
}
