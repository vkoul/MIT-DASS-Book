import { ChapterLayout } from '../components/content/ChapterLayout'
import { MathBlock } from '../components/content/MathBlock'
import { ExpandableReading } from '../components/content/ExpandableReading'
import { KeyTakeaways } from '../components/content/KeyTakeaways'
import { DecisionScenario } from '../components/content/DecisionScenario'
import { QuizSection } from '../components/content/QuizSection'
import { ConceptLink } from '../components/tooltip/ConceptLink'
import { ChapterBridge } from '../components/content/ChapterBridge'
import { RunningCase } from '../components/content/RunningCase'
import { ProblemSet } from '../components/content/ProblemSet'
import { datasetStats as S } from '../data/datasets/stats'

export default function Ch2() {
  return (
    <ChapterLayout title="Probability — Sample Spaces, Events, Axioms" subtitle="Lecture 2">

      {/* ── Learning Objectives ── */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-r-lg">
        <h3 className="font-semibold text-blue-800 dark:text-blue-200">Learning Objectives</h3>
        <ul className="list-disc list-inside text-sm text-blue-700 dark:text-blue-300 mt-2 space-y-1">
          <li>Describe an experiment with a sample space and events, using set language</li>
          <li>State the three probability axioms and derive the basic consequences of them</li>
          <li>Compute probabilities by counting when all outcomes are equally likely</li>
          <li>Use permutations and combinations to count outcomes</li>
          <li>Decide whether two events are independent and compute probabilities of independent events</li>
          <li>Use conditional probability, the law of total probability, and Bayes’ theorem to update beliefs</li>
        </ul>
      </div>

      <ChapterBridge
        builtOn={[
          { to: '/ch1', label: 'Ch 1: Data and causality', why: 'Random assignment, the device that makes experiments persuasive, is a probability statement; this chapter supplies the language.' },
        ]}
        leadsTo={[
          { to: '/ch3', label: 'Ch 3: Random variables', why: 'Attaching numbers to outcomes turns these event probabilities into distributions such as the binomial and hypergeometric.' },
          { to: '/ch13', label: 'Ch 13: Tests and intervals', why: 'A p-value is a conditional probability, and reading it correctly needs the same care as Bayes’ theorem.' },
          { to: '/ch14', label: 'Ch 14: Experiments', why: 'Randomization is a probability device: each unit’s chance of treatment is known by design.' },
        ]}
      />

      {/* ── 1. Sample Spaces and Events ── */}
      <h2>Sample Spaces and Events</h2>

      <p>
        Probability starts with a precise description of what could happen. The lecture begins
        with two definitions. A <strong><ConceptLink conceptId="sample-space">sample space</ConceptLink></strong>{' '}
        <MathBlock inline math="S" /> is the collection of all possible outcomes of an experiment.
        An <strong><ConceptLink conceptId="probability-event">event</ConceptLink></strong>{' '}
        <MathBlock inline math="A" /> is any collection of outcomes. An event can be a single outcome,
        the entire sample space, or the empty set (the “null set”).
      </p>

      <p>
        <strong>Optional, for rigor:</strong> for an infinite or continuous sample space, not every
        collection of outcomes can be assigned a probability consistently. Probability is therefore
        defined on a collection <MathBlock inline math="\mathcal{F}" /> of events (a sigma-algebra: closed under
        complements and countable unions), and the triple <MathBlock inline math="(\Omega, \mathcal{F}, P)" /> is
        a probability space. For a finite sample space, every subset is an event and this detail
        disappears. Notation in this chapter: <MathBlock inline math="AB" /> means{' '}
        <MathBlock inline math="A \cap B" />, and <MathBlock inline math="\subset" /> means subset.
      </p>

      <p>
        If the outcome of the experiment is a member of an event, we say the event has occurred.
        So if I roll a die and get a 2, then the event “the roll is even” has occurred, and so has
        the event “the roll is less than 5,” because 2 belongs to both.
      </p>

      <p>
        Events are sets, so we can use all the usual set language. We say event <MathBlock inline math="B" /> is
        contained in event <MathBlock inline math="A" />, written <MathBlock inline math="B \subset A" />, when every
        outcome in <MathBlock inline math="B" /> also belongs to <MathBlock inline math="A" />. The union{' '}
        <MathBlock inline math="A \cup B" /> is “A or B (or both).” The intersection, which probability
        writers usually write as <MathBlock inline math="AB" />, is “both A and B.” The complement{' '}
        <MathBlock inline math="A^{c}" /> is everything in <MathBlock inline math="S" /> that is not in{' '}
        <MathBlock inline math="A" />. All the familiar results from set theory apply, including the
        associative, commutative, and distributive properties. A few useful ones from the lecture:
      </p>

      <MathBlock math="\text{If } A \subset B \text{ then } A \cup B = B \quad\text{and}\quad AB = A" />
      <MathBlock math="\text{If } A \subset B \text{ and } B \subset A \text{ then } A = B" />
      <MathBlock math="A \cup A^{c} = S" />

      <p>
        Two more definitions are worth memorizing, because probability sometimes uses different
        words for the same set ideas. Events <MathBlock inline math="A" /> and{' '}
        <MathBlock inline math="B" /> are <em>mutually exclusive</em> (also called disjoint) if they have
        no outcomes in common. They are <em>exhaustive</em> if their union is the whole sample space.
        Note that an event and its complement are always both mutually exclusive and exhaustive.
      </p>

      {/* ── 2. The Probability Axioms ── */}
      <h2>Assigning Probabilities: The Axioms</h2>

      <p>
        Now we assign a number to every event. We write <MathBlock inline math="P(A)" /> for the probability
        that event <MathBlock inline math="A" /> occurs, so <MathBlock inline math="P" /> is a function from
        events to real numbers. This is not an arbitrary assignment. We require three rules, called the{' '}
        <strong><ConceptLink conceptId="probability-axioms">probability axioms</ConceptLink></strong>:
      </p>

      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4 my-4">
        <ol className="list-decimal list-inside space-y-2">
          <li>Non-negativity: <MathBlock inline math="P(A) \geq 0" /> for every event <MathBlock inline math="A \subset S" />.</li>
          <li>Normalization: <MathBlock inline math="P(S) = 1" />.</li>
          <li>
            Additivity: for any sequence of disjoint events <MathBlock inline math="A_1, A_2, \ldots" />,
            the probability that at least one of them occurs is the sum of their probabilities.
          </li>
        </ol>
        <MathBlock math="P\left(\bigcup_{i} A_i\right) = \sum_{i} P(A_i) \quad \text{(for disjoint } A_1, A_2, \ldots\text{)}" />
      </div>

      <p>
        Any collection of numbers <MathBlock inline math="P(A)" /> that satisfies axioms 1 through 3 is a
        probability on the sample space. Notice how little the axioms say. They do not tell you which
        numbers to use for a particular experiment; they only say what a legitimate assignment must look
        like. The specific numbers come from the physical or modeling assumptions of the problem.
      </p>

      <p>
        Set theory lets us derive many useful facts from these three rules. The lecture states the
        following:
      </p>

      <MathBlock math="P(A^{c}) = 1 - P(A)" />
      <MathBlock math="\text{If } A \subset B \text{ then } P(A) \leq P(B)" />
      <MathBlock math="0 \leq P(A) \leq 1 \quad \text{for all } A" />
      <MathBlock math="P(A \cup B) = P(A) + P(B) - P(AB)" />
      <MathBlock math="P(AB^{c}) = P(A) - P(AB)" />

      <p>
        The last two are worth pausing on. The formula for <MathBlock inline math="P(A \cup B)" /> says that
        when we add the probabilities of A and B, we must subtract the overlap <MathBlock inline math="P(AB)" />,
        otherwise we count the shared outcomes twice. This is the same logic as an inclusion-exclusion
        diagram with two circles.
      </p>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: probability behaves like area on a square of size 1</p>
        <ul className="list-disc list-inside text-sm text-sky-900 dark:text-sky-100 mt-2 space-y-1">
          <li><strong>Picture.</strong> Draw the sample space as a unit square and each event as a region. Area is never negative (axiom 1), the whole square has area 1 (axiom 2), and the area of non-overlapping regions adds up (axiom 3).</li>
          <li><strong>Why the rules follow.</strong> A and Aᶜ split the square into two non-overlapping pieces, so their areas add to 1: P(Aᶜ) = 1 − P(A). The two circles A and B, added naively, cover the lens AB twice, so subtract it once.</li>
          <li><strong>Common mistake.</strong> Adding probabilities of events that overlap. If P(rain) = 0.5 and P(wind) = 0.6, then P(rain or wind) is not 1.1 (impossible); it is 1.1 − P(both), which needs P(both) ≥ 0.1.</li>
        </ul>
      </div>

      {/* ── 3. Equally Likely Outcomes and Counting ── */}
      <h2>Counting in Equally Likely Sample Spaces</h2>

      <p>
        A very important special case is a finite sample space in which every outcome is equally likely.
        Let <MathBlock inline math="n(\cdot)" /> be the function that counts the number of elements in a set.
        Then we can define:
      </p>

      <MathBlock math="P(A) = \frac{n(A)}{n(S)}" />

      <p>
        This is called a <strong><ConceptLink conceptId="equally-likely-outcomes">simple sample space</ConceptLink></strong>,
        and it really is a probability. Check the axioms: a count is never negative, so axiom 1 holds.
        <MathBlock inline math="P(S) = n(S)/n(S) = 1" />, so axiom 2 holds. And for disjoint events the counts add,
        so <MathBlock inline math="n(A \cup B) = n(A) + n(B)" /> and axiom 3 holds.
      </p>

      <p>
        The lecture calls this “a powerful notion.” If you can put an experiment into a simple sample space,
        then all you have to do is count. Everything else is careful bookkeeping about what the sample space
        is.
      </p>

      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-2">Worked Example: Two Dice Summing to 4</p>
        <p>
          What is the probability that two fair dice show faces that add to 4?
        </p>
        <ul className="list-disc list-inside space-y-1 mt-2 ml-2 text-sm">
          <li>
            <strong>Sample space.</strong> Each die has 6 faces and the two dice are rolled together, so
            there are <MathBlock inline math="n(S) = 6 \times 6 = 36" /> ordered outcomes (1&amp;1, 1&amp;2, and so on).
          </li>
          <li>
            <strong>Event.</strong> The pairs that sum to 4 are (1,3), (2,2), and (3,1). So{' '}
            <MathBlock inline math="n(A) = 3" />.
          </li>
          <li>
            <strong>Probability.</strong> <MathBlock inline math="P(A) = 3/36 = 1/12" />.
          </li>
        </ul>
        <p className="text-sm mt-3">
          The key step is listing the sample space correctly. If you treated the outcomes as just the totals
          2 through 12, you would get a different and wrong answer, because those totals are not equally likely.
        </p>
      </div>

      <h3>Sampling With and Without Replacement</h3>

      <p>
        The lecture gives a vivid example about license plates. Suppose a state issues six-character plates,
        where each character is one of 26 letters or 10 digits, so there are 36 choices per character. If
        each character is chosen at random and characters may repeat, then:
      </p>

      <MathBlock math="n(S) = 36^{6} \approx 2.18 \text{ billion}, \qquad n(A) = 10^{6} = 1 \text{ million}" />
      <MathBlock math="P(\text{all digits}) = \frac{10^{6}}{36^{6}} \approx 0.0005" />

      <p>
        This is <em>sampling with replacement</em>, because a letter or digit can be reused. If the state
        instead never reuses a character, the counts change. There are 36 choices for the first character,
        35 for the second, and so on, while the all-digit plates have 10, then 9, then 8, and so on:
      </p>

      <MathBlock math="n(S) = 36 \cdot 35 \cdot 34 \cdot 33 \cdot 32 \cdot 31 = \frac{36!}{30!}, \qquad n(A) = 10 \cdot 9 \cdot 8 \cdot 7 \cdot 6 \cdot 5 = \frac{10!}{4!}" />
      <MathBlock math="P(\text{all digits}) \approx 0.0001" />

      <p>
        This is <em>sampling without replacement</em>. The same question gives a probability about five times
        smaller, because removing characters as we go makes the all-digit outcome even harder to hit.
      </p>

      <h3>Permutations and Combinations</h3>

      <p>
        Those counts rely on a few counting rules. The first is the <strong>multiplication rule</strong>: if
        an experiment has two parts, the first with <MathBlock inline math="m" /> possibilities and the second with{' '}
        <MathBlock inline math="n" /> possibilities regardless of the first outcome, then there are{' '}
        <MathBlock inline math="m \times n" /> total outcomes.
      </p>

      <p>
        The second is about <strong>ordered arrangements</strong>, which the lecture calls permutations.
        The number of ways to order <MathBlock inline math="N" /> distinct objects is <MathBlock inline math="N!" />.
        The number of ordered arrangements of <MathBlock inline math="n" /> objects chosen from{' '}
        <MathBlock inline math="N" /> is <MathBlock inline math="N!/(N-n)!" />.
      </p>

      <p>
        The third is about <strong>unordered selections</strong>, called combinations. The number of ways to choose{' '}
        <MathBlock inline math="n" /> objects from <MathBlock inline math="N" />, ignoring order, is:
      </p>

      <MathBlock math="\binom{N}{n} = \frac{N!}{(N-n)!\,n!}" />

      <p>
        This is read “N choose n.” The division by <MathBlock inline math="n!" /> removes the orderings that
        we do not care about.
      </p>

      <p>
        Two examples from the lecture show these rules at work. First, if all candidates on a stage shake
        hands with everyone else, each handshake is a pair of people. The count is 9 × 8 / 2 = 36 handshakes,
        which is exactly the number of ways to choose 2 people out of 9 when order does not matter. Second,
        imagine six vegetarian and five non-vegetarian pizza toppings written on slips of paper, with two
        drawn at random. The sample space is the number of ways to pick 2 of the 11 slips, which is{' '}
        <MathBlock inline math="\binom{11}{2} = 55" />. The favorable outcomes pick one vegetarian and one
        non-vegetarian, which is 6 × 5 = 30. So the probability is <MathBlock inline math="30/55" />, about 0.55.
      </p>

      <p>
        The lecture also places 40 faculty members at random in 40 offices along a corridor and asks for the
        chance that two particular people end up next door. All <MathBlock inline math="40!" /> orderings are
        equally likely. Glue the two people into one block: the block and the other 38 people can be ordered in{' '}
        <MathBlock inline math="39!" /> ways, and the pair can sit in 2 orders inside the block, so
      </p>
      <MathBlock math="P(\text{neighbours}) = \frac{2 \times 39!}{40!} = \frac{2}{40} = \frac{1}{20}" />
      <p>
        The pizza example generalizes. Choosing <MathBlock inline math="n" /> slips and asking for exactly{' '}
        <MathBlock inline math="n_1" /> vegetarian and <MathBlock inline math="n_2" /> non-vegetarian toppings gives{' '}
        <MathBlock inline math="\binom{6}{n_1}\binom{5}{n_2} / \binom{11}{n}" />. The lecture flags this as the seed of a
        special distribution, the hypergeometric, and the basketball example below as the seed of the binomial; Chapter 3
        and Chapter 10 develop both.
      </p>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: counting works only when the things you count are equally likely</p>
        <ul className="list-disc list-inside text-sm text-sky-900 dark:text-sky-100 mt-2 space-y-1">
          <li><strong>In one sentence.</strong> P(A) = n(A)/n(S) is a share of equally likely outcomes, like the share of tickets in a hat that win.</li>
          <li><strong>Why it works.</strong> If all n(S) outcomes have the same probability, each has probability 1/n(S) (axioms 2 and 3), and adding over the n(A) outcomes in A gives n(A)/n(S).</li>
          <li><strong>The order rule.</strong> Count ordered outcomes in both the numerator and the denominator, or unordered in both. Mixing the two is the most common counting error.</li>
          <li><strong>Common mistake.</strong> Choosing a sample space whose outcomes are not equally likely. Listing two-dice totals 2, …, 12 and saying P(sum = 4) = 1/11 is wrong; the 36 ordered pairs are the equally likely outcomes, giving 3/36.</li>
        </ul>
      </div>

      <ExpandableReading title="Why do the two pizza methods differ? Replacement and order">
        <p>
          It is easy to mix up when to multiply and when to divide. A useful rule of thumb: count ordered
          outcomes in both the numerator and denominator if you are consistent about it. If the question is
          about draws without replacement from a set, each draw has one fewer choice than the last, so you
          multiply down. If order is irrelevant, divide out the number of orderings.
        </p>
        <p className="mt-2">
          A common mistake with the pizza example is to treat the draws as if the first slip were put back.
          Then the probability of one veg and one non-veg becomes 2 × (6/11) × (5/11) = 60/121, about 0.50,
          which is a different answer from 30/55. The lecture’s version draws without replacement, so the
          answer is 30/55.
        </p>
      </ExpandableReading>

      {/* ── 4. Independence ── */}
      <h2>Independence</h2>

      <p>
        The most fundamental relationship between two events is <strong><ConceptLink conceptId="independent-events">independence</ConceptLink></strong>.
        Events <MathBlock inline math="A" /> and <MathBlock inline math="B" /> are independent if:
      </p>

      <MathBlock math="P(AB) = P(A)\,P(B)" />

      <p>
        The lecture admits that this definition does not feel intuitive. Most of us think we already know what
        independent events are, and that intuition can mislead us. The proper intuition is this: learning that
        one event occurred gives you no information about whether the other occurred. The formula is the
        mathematical version of that idea.
      </p>

      <ExpandableReading title="Do not confuse disjoint with independent">
        <p>
          Disjoint and independent sound alike, but they are almost opposite ideas. Disjoint events
          cannot both occur, so learning that one occurred tells you the other did <em>not</em> occur:
          knowledge of one changes the other sharply. Take a fair die, with <MathBlock inline math="A = \{1\}" />{' '}
          and <MathBlock inline math="B = \{2\}" />. Then <MathBlock inline math="AB = \varnothing" />, so{' '}
          <MathBlock inline math="P(AB) = 0" />. But <MathBlock inline math="P(A)P(B) = \tfrac16 \cdot \tfrac16 = \tfrac1{36} \neq 0" />.
          Disjoint events with positive probability are therefore always dependent.
        </p>
      </ExpandableReading>

      <p>
        The lecture’s example is a single die roll. Let <MathBlock inline math="A" /> be “the roll is less than 5”
        and <MathBlock inline math="B" /> be “the roll is even.” These events both depend on the same roll, so
        it is tempting to say they are not independent. Let us check:
      </p>

      <MathBlock math="P(A) = \tfrac{2}{3}, \qquad P(B) = \tfrac{1}{2}, \qquad P(AB) = \tfrac{1}{3}" />

      <p>
        The intersection <MathBlock inline math="AB" /> is “an even number less than 5,” which is 2 or 4. Since{' '}
        <MathBlock inline math="\tfrac{2}{3} \cdot \tfrac{1}{2} = \tfrac{1}{3}" />, the events are independent after all.
        The formula gives the right answer even when our gut says otherwise.
      </p>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: independent means &ldquo;the news about B does not move A&rdquo;</p>
        <ul className="list-disc list-inside text-sm text-sky-900 dark:text-sky-100 mt-2 space-y-1">
          <li><strong>Picture.</strong> On the unit square, B is independent of A when A takes up the same share of B as it does of the whole square. For the die, &ldquo;even&rdquo; is half of all faces and also half of the faces below 5.</li>
          <li><strong>Why the product rule says this.</strong> Divide P(AB) = P(A)P(B) by P(B): the share of B that is also A, P(AB)/P(B), equals P(A). That is the conditional-probability version below.</li>
          <li><strong>Common mistake.</strong> Treating &ldquo;disjoint&rdquo; as &ldquo;independent.&rdquo; Rolling a 1 and rolling a 2 are disjoint, and learning one happened tells you the other did not: P(AB) = 0 but P(A)P(B) = 1/36. A second mistake is checking only pairs when there are three or more events (Problem 7 shows pairs can pass while the triple fails).</li>
        </ul>
      </div>

      <p>
        Two more results complete the picture. If <MathBlock inline math="A" /> and <MathBlock inline math="B" /> are
        independent, then <MathBlock inline math="A" /> and <MathBlock inline math="B^{c}" /> are also independent.
        The lecture proves this in one line: <MathBlock inline math="P(AB^{c}) = P(A) - P(AB) = P(A) - P(A)P(B) = P(A)P(B^{c})" />.
        For more than two events, the definition is the same: the probability of the intersection of all of
        them must equal the product of their individual probabilities.
      </p>

      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-2">Worked Example: A Shooter’s Streak</p>
        <p className="text-sm">
          The lecture uses a basketball example. A player makes 44% of his three-point attempts, and we assume
          successive shots are independent. So the chance of a miss is 0.56.
        </p>
        <ul className="list-disc list-inside space-y-1 mt-2 ml-2 text-sm">
          <li>
            Miss the next three, then make the three after that:{' '}
            <MathBlock inline math="P = (0.56)^{3}(0.44)^{3} \approx 0.015" />. Any specific sequence of three misses
            and three makes has this same probability, because multiplication does not care about order here.
          </li>
          <li>
            Three misses and three makes in any order across the next six shots: there are{' '}
            <MathBlock inline math="\binom{6}{3} = 20" /> such sequences, so the probability is 20 × 0.015, which
            is about <strong>0.30</strong>.
          </li>
          <li>
            At least one make in the next six shots: it is easier to compute the complement. The probability of no
            makes is <MathBlock inline math="(0.56)^{6} \approx 0.031" />, so the probability of at least one make
            is <MathBlock inline math="1 - 0.031 \approx 0.969" />.
          </li>
        </ul>
        <p className="text-sm mt-3">
          The assumption of independence is doing all the work here. In real basketball, a shooter’s streaks or
          fatigue could make shots dependent, and then these numbers would no longer apply.
        </p>
      </div>

      <ExpandableReading title="Why multiplication? Independence versus intuition">
        <p>
          Think about what multiplying probabilities means. If two events have no influence on each other, the
          chance that both happen is the chance of the first times the chance of the second, in the same way that
          the chance of rolling a 3 and then flipping heads is one-sixth times one-half. The definition{' '}
          <MathBlock inline math="P(AB) = P(A)P(B)" /> is the mathematical statement that no influence is present.
        </p>
        <p className="mt-2">
          The die example shows why our intuition can fail. “Less than 5” and “even” seem tied together, since
          they come from one roll. But within the numbers 1 through 4, which are the only faces that make “less
          than 5” true, exactly half are even (2 and 4). So knowing the roll is under 5 leaves the chance of an even
          number at one half, the same as before. The test is the arithmetic, not the story.
        </p>
      </ExpandableReading>

      <RunningCase dataset="rct" title="Who gets tutoring? Assignment probabilities in matched pairs">
        <p>
          The Reading Boost Trial has {S.rct.schools} schools sorted into 30 matched pairs of similar quality. In each
          pair a fair coin decides which school is offered tutoring. That one design choice fixes every probability:
        </p>
        <ul className="list-disc list-inside space-y-1">
          <li>Each school is treated with probability 1/2, and there are <MathBlock inline math="2^{30} \approx 1.07" /> billion equally likely assignments (multiplication rule).</li>
          <li>Two schools in the same pair: &ldquo;school i treated&rdquo; and &ldquo;school j treated&rdquo; are disjoint (exactly one is treated), so they are strongly dependent.</li>
          <li>Two schools in different pairs: separate coins, so the events are independent and P(both treated) = 1/4.</li>
          <li>Without pairing (30 of 60 chosen at random), P(both treated) = (30/60)(29/59) ≈ 0.246, slightly dependent because the treated slots run out.</li>
        </ul>
        <p>
          What this shows: because the researcher chose the coin, the probability of treatment is known exactly, not
          estimated. That is what Chapter 14 means by randomization being a probability device. What it cannot show: a
          fair coin guarantees balance only on average; whether this particular draw left the arms similar is checked in
          the data (baseline means {S.rct.baselineMean.treated} versus {S.rct.baselineMean.control}). The data are synthetic.
        </p>
      </RunningCase>

      {/* ── 5. Conditional Probability ── */}
      <h2>Conditional Probability</h2>

      <p>
        Independence describes events that tell us nothing about each other. Often, though, learning that one
        event occurred does change the probability of another. Probabilities must then be updated. We write
        the probability of <MathBlock inline math="A" /> given <MathBlock inline math="B" /> as{' '}
        <MathBlock inline math="P(A \mid B)" />, and define it as:
      </p>

      <MathBlock math="P(A \mid B) = \frac{P(AB)}{P(B)}, \qquad \text{provided } P(B) > 0" />

      <p>
        The idea behind this formula is that once <MathBlock inline math="B" /> has occurred, we are working inside a
        smaller, new sample space. We ignore outcomes outside <MathBlock inline math="B" />, and we ask what fraction
        of the remaining outcomes are also in <MathBlock inline math="A" />. The lecture puts it this way: think about
        redefining both the event and the sample space based on the new information.
      </p>

      <p>
        Now the link to independence is clean. Suppose <MathBlock inline math="A" /> and <MathBlock inline math="B" /> are
        independent and <MathBlock inline math="P(B) > 0" />. Then:
      </p>

      <MathBlock math="P(A \mid B) = \frac{P(AB)}{P(B)} = \frac{P(A)P(B)}{P(B)} = P(A)" />

      <p>
        Knowing <MathBlock inline math="B" /> changes nothing about the probability of <MathBlock inline math="A" />. The
        implication also runs the other way: <MathBlock inline math="P(A \mid B) = P(A)" /> holds exactly when{' '}
        <MathBlock inline math="A" /> and <MathBlock inline math="B" /> are independent. So you can test independence
        by checking whether conditioning changes the probability.
      </p>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: conditioning shrinks the world to B and rescales</p>
        <ul className="list-disc list-inside text-sm text-sky-900 dark:text-sky-100 mt-2 space-y-1">
          <li><strong>Picture.</strong> Throw away every outcome outside B. What is left has total probability P(B), so divide by P(B) to make it sum to 1 again. P(A | B) is the share of that smaller world where A also happens.</li>
          <li><strong>Example.</strong> One die, B = &ldquo;roll is at least 4&rdquo; = {'{'}4, 5, 6{'}'}. Given B, the chance of an even roll is 2/3 (4 and 6), up from 1/2.</li>
          <li><strong>Why the formula.</strong> Within B, outcomes keep their relative weights; dividing P(AB) by P(B) is exactly that rescaling.</li>
          <li><strong>Common mistake.</strong> Swapping the two sides. P(even | at least 4) = 2/3, but P(at least 4 | even) = 2/3 as well only by coincidence; in the Zika example below P(+ | Z) = 0.99 while P(Z | +) ≈ 0.019. The two are linked by Bayes&apos; theorem, not equal.</li>
        </ul>
      </div>

      {/* ── 6. Total Probability and Bayes’ Theorem ── */}
      <h2>Total Probability and Bayes’ Theorem</h2>

      <p>
        Two more tools let us move from conditional probabilities we know to the ones we want. The first is the
        law of total probability. Suppose events <MathBlock inline math="A_1, \ldots, A_4" /> form a partition of the
        sample space: they are mutually exclusive and their union is <MathBlock inline math="S" />. Then any event{' '}
        <MathBlock inline math="W" /> can be split into pieces, one for each <MathBlock inline math="A_i" />:
      </p>

      <MathBlock math="P(W) = \sum_{i} P(W \mid A_i)\,P(A_i)" />

      <p>
        The lecture illustrates this with a political example. It supposes four candidates have the following
        probabilities of winning a party’s nomination: 0.4, 0.3, 0.2, and 0.1. It also supposes that, conditional on
        winning the nomination, each candidate has a different chance of winning the general election: 0.25, 0.2,
        0.6, and 0.4. These numbers are hypothetical, chosen to illustrate the point. Notice the tension the
        lecture highlights: the candidate most likely to win the nomination is not the one most likely to win the
        general election.
      </p>

      <p>
        To get the overall probability of a party win in the general election, we add up the four pieces:
      </p>

      <MathBlock math="P(W) = (0.4)(0.25) + (0.3)(0.2) + (0.2)(0.6) + (0.1)(0.4) = 0.32" />

      <p>
        The second tool is Bayes’ theorem. Start with the definition of conditional probability. Since{' '}
        <MathBlock inline math="P(AB) = P(B \mid A)P(A) = P(A \mid B)P(B)" />, we can swap the roles and get:
      </p>

      <MathBlock math="P(A \mid B) = \frac{P(B \mid A)\,P(A)}{P(B)}" />

      <p>
        Combine this with the law of total probability for <MathBlock inline math="P(B)" />, using the partition{' '}
        <MathBlock inline math="\{A, A^{c}\}" />, and you get the form you will use most often:
      </p>

      <MathBlock math="P(A \mid B) = \frac{P(B \mid A)\,P(A)}{P(B \mid A)\,P(A) + P(B \mid A^{c})\,P(A^{c})}" />

      <p>
        Bayes’ theorem is a rule for reversing a conditional. We often know how likely evidence is given a
        hypothesis, <MathBlock inline math="P(\text{evidence} \mid \text{hypothesis})" />, but what we want is how
        likely the hypothesis is given the evidence. The example below shows why the difference matters enormously.
        The same confusion returns in Chapter 13: a{' '}
        <ConceptLink conceptId="inf-p-value">p-value</ConceptLink> is the probability of data this extreme given that
        the null hypothesis is true, not the probability that the null is true given the data.
      </p>

      <div className="bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 p-4 rounded-r-lg my-4">
        <h4 className="font-semibold text-amber-800 dark:text-amber-200">Worked Example: A Positive Zika Test</h4>
        <p className="text-sm text-amber-700 dark:text-amber-300 mt-1">
          A pregnant woman lives where the Zika virus is fairly rare, about 1 in 1000 people. She takes a test that
          is good but not perfect. It gives a positive result with probability 0.99 if a person has the virus, and
          with probability 0.05 if they do not. Her test is positive. How worried should she be?
        </p>
        <ul className="list-disc list-inside space-y-1 mt-2 ml-2 text-sm text-amber-800 dark:text-amber-200">
          <li>Let <MathBlock inline math="Z" /> mean she has the virus. Then <MathBlock inline math="P(Z) = 0.001" /> and{' '}
            <MathBlock inline math="P(Z^{c}) = 0.999" />.</li>
          <li>Find the chance of a positive test: <MathBlock inline math="P(+) = (0.99)(0.001) + (0.05)(0.999) \approx 0.0509" />.</li>
          <li>
            Apply Bayes: <MathBlock inline math="P(Z \mid +) = \dfrac{(0.99)(0.001)}{0.0509} \approx 0.019" />.
          </li>
        </ul>
        <p className="text-sm text-amber-700 dark:text-amber-300 mt-2">
          The answer is less than 2%. That is the lecture’s “surprising” result. The positive test raised her
          probability from about 0.1% to about 1.9%, which is a large relative jump but still a small absolute chance.
        </p>
      </div>

      <ExpandableReading title="Why is the answer so low? Base rates in plain numbers">
        <p>
          Imagine 1000 people tested. About 1 has the virus, and the test catches them with probability 0.99, so
          about 1 person is a true positive. Among the 999 people without the virus, about 5% test positive, which
          is roughly 50 false positives. So about 51 people test positive, and only about 1 of them is actually
          infected. That is roughly 1 in 51, or about 2%.
        </p>
        <p className="mt-2">
          The lecture’s wording captures the idea: the prior probability was low, and although the test is wrong on
          only 5% of healthy people, there are so many healthy people that those mistakes add up. The test does
          update the probability; it just does not update it all the way to “probably infected.” Ignoring how rare the condition
          is, and focusing only on the test’s accuracy, is called base rate neglect, and it is a very common error.
        </p>
      </ExpandableReading>

      <RunningCase dataset="rct" title="Bayes with attendance: who were the students who came to tutoring?">
        <p>
          Half of the {S.rct.n} students are in treated schools. Tutoring attendance is {S.rct.attendance.treated} in
          treated schools and {S.rct.attendance.control} in control schools. Pick a student at random and let T = treated school, A = attended.
        </p>
        <MathBlock math={`P(A) = (${S.rct.attendance.treated})(0.5) + (${S.rct.attendance.control})(0.5) \\approx 0.368`} />
        <MathBlock math={`P(T \\mid A) = \\frac{(${S.rct.attendance.treated})(0.5)}{0.368} \\approx 0.93`} />
        <p>
          So 93% of attendees come from treated schools, while only 68% of treated students attend: P(T | A) and
          P(A | T) answer different questions. Attendance and assignment are far from independent, since P(T | A) ≈ 0.93
          is not P(T) = 0.5. (In the file, 883 students attended, 821 of them in treated schools.)
        </p>
        <p>
          What this shows: knowing a student attended is strong evidence about their school&apos;s assignment, which is why
          assignment can later serve as an instrument for attendance (Chapter 19). What it cannot show: anything about
          whether tutoring raised scores. Students who chose to attend differ from those who did not, so comparing them
          directly is the trap of Chapter 1 (Chapter 14 measures that gap). The data are synthetic.
        </p>
      </RunningCase>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: Bayes&apos; theorem weighs the evidence against how common the hypothesis was</p>
        <ul className="list-disc list-inside text-sm text-sky-900 dark:text-sky-100 mt-2 space-y-1">
          <li><strong>In one sentence.</strong> Posterior = (how well the hypothesis predicts the evidence × how likely it was to begin with), divided by how likely the evidence is overall.</li>
          <li><strong>Picture.</strong> Use counts, not percentages: out of 1000 people, about 1 true positive against about 50 false positives (the Zika example), so a positive is about 1 in 51.</li>
          <li><strong>Why it works.</strong> P(AB) can be written two ways, P(B | A)P(A) and P(A | B)P(B); setting them equal and dividing by P(B) reverses the conditional. The law of total probability fills in P(B).</li>
          <li><strong>Common mistake.</strong> Reporting the test&apos;s accuracy as the answer. A 90%-sensitive screen for a condition affecting 4% of children gives only about a 27% chance of the condition after a positive result (Problem 5).</li>
        </ul>
      </div>

      {/* ── 7. Decision Scenario ── */}
      <h2>Putting It Together</h2>

      <p>
        Let’s test whether the ideas hang together in a realistic setting. The numbers in this scenario are
        illustrative, not from the lecture.
      </p>

      <DecisionScenario
        scenario="Your bank’s fraud system flags a card transaction. Fraud is rare: about 1 in 500 transactions is fraudulent. The alert catches 95% of fraudulent transactions, but it also fires on about 2% of legitimate ones. A manager wants to block the card right away because the alert is “95% accurate.” What is the best response?"
        options={[
          {
            label: 'Block the card immediately, since the alert catches 95% of fraud',
            feedback: 'It is understandable to trust a number that sounds this high, and the instinct to protect the customer is a good one. But 95% is the chance the alert fires given fraud, not the chance of fraud given an alert. With 1 in 500 transactions fraudulent, most alerts here will be false alarms, so blocking every flagged card would frustrate many honest customers.',
            isCorrect: false,
          },
          {
            label: 'Recompute the probability of fraud given the alert, then use a cheap second check before blocking',
            feedback: 'This is the right move. By Bayes’ theorem, the chance of fraud given the alert is about 9% (the rare base rate pulls it down a lot from 95%). Nine percent is still far above the 0.2% base rate, so the alert deserves attention. A low-cost step such as a quick customer verification lets you act on the signal without overreacting to the many false alarms.',
            isCorrect: true,
          },
          {
            label: 'Ignore the alert, because most alerts are wrong',
            feedback: 'Most alerts being false is a real concern, but ignoring the alert discards real information. The alert raised the fraud probability from about 0.2% to about 9%, more than 40 times the base rate. Dismissing it entirely would miss fraud that the system was built to catch.',
            isCorrect: false,
          },
        ]}
      />

      {/* ── 8. Summary ── */}
      <h2>Chapter Summary</h2>

      <p>
        The chapter builds probability from the bottom up. A sample space lists the outcomes of an experiment and
        events are sets of those outcomes. Three axioms give every event a probability, and set theory yields the
        rest. When all outcomes are equally likely, probabilities reduce to careful counting. Independence says that
        knowing one event tells you nothing about another, and conditional probability, total probability, and Bayes’
        theorem tell you how to update when it does.
      </p>

      <KeyTakeaways items={[
        'A sample space lists all outcomes and an event is any set of outcomes; probability is built on set operations',
        'The three axioms (non-negativity, P(S) = 1, additivity over disjoint events) determine what a valid probability must satisfy',
        'With equally likely outcomes, P(A) = n(A)/n(S), so probability problems become counting problems using permutations and combinations',
        'Independence means P(AB) = P(A)P(B); conditional probability P(A|B) = P(AB)/P(B), and Bayes’ theorem reverses a conditional, which can change the answer dramatically when base rates are low',
      ]} />

      <h2>Review Questions</h2>

      <ol className="list-decimal list-inside space-y-2">
        <li>
          Using the sample space for two dice, explain why the sums 2 through 12 are not equally likely, and
          why counting ordered pairs gives the correct probabilities.
        </li>
        <li>
          State the three probability axioms. Use them to show that <MathBlock inline math="P(A^{c}) = 1 - P(A)" />.
        </li>
        <li>
          Give a plain-language explanation of what it means for two events to be independent. Why does the
          product formula capture that idea?
        </li>
        <li>
          Explain why P(A|B) = P(A) holds exactly when A and B are independent, using the definition of
          conditional probability.
        </li>
        <li>
          In the Zika example, explain in your own words why a 99% accurate test still yields a posterior
          probability under 2% when the prior probability is 1 in 1000.
        </li>
      </ol>

      <ProblemSet chapterId="ch2" />

      <QuizSection chapterId="ch2" />

    </ChapterLayout>
  )
}
