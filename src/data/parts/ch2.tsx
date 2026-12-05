import type { QuizQuestion, Flashcard, ConceptDefinition, FormulaEntry, CaseStudy } from '../types'
import { MathBlock } from '../../components/content/MathBlock'

export const quiz: QuizQuestion[] = [
  {
    id: 'ch2-q1',
    question: 'Two fair six-sided dice are rolled. What is the probability that the two faces add to 4?',
    options: [
      { id: 'a', text: '1/36' },
      { id: 'b', text: '1/12' },
      { id: 'c', text: '1/6' },
      { id: 'd', text: '1/9' },
    ],
    correctId: 'b',
    explanation: 'The sample space has 36 equally likely ordered outcomes, and three of them sum to 4: (1,3), (2,2), and (3,1). So P = 3/36 = 1/12. The answer 1/36 counts only one outcome, which would be right only if you forgot that (1,3) and (3,1) are different rolls. The answer 1/6 would come from treating the sums 2 through 12 as equally likely, which they are not.',
  },
  {
    id: 'ch2-q2',
    question: 'Which of the following is one of the three probability axioms?',
    options: [
      { id: 'a', text: 'P(A) is greater than or equal to 0 for every event A' },
      { id: 'b', text: 'P(A and B) always equals P(A) times P(B)' },
      { id: 'c', text: 'P(A) can exceed 1 when there are many outcomes' },
      { id: 'd', text: 'P(A) equals the number of outcomes in A' },
    ],
    correctId: 'a',
    explanation: 'The axioms are non-negativity (P(A) of at least 0 for every event), normalization (P(S) = 1), and additivity over disjoint events. Option b is the definition of independence, which holds only for independent events, not as an axiom. Option c is ruled out because probabilities are never above 1. Option d confuses a probability with a count; a count becomes a probability only after dividing by n(S) in an equally likely setting.',
  },
  {
    id: 'ch2-q3',
    question: 'Roll one fair die. Let A be the event "the roll is less than 5" and B be the event "the roll is even." Are A and B independent?',
    options: [
      { id: 'a', text: 'No, because both events depend on the same roll' },
      { id: 'b', text: 'Yes, because P(AB) = 1/3 equals P(A)P(B) = (2/3)(1/2)' },
      { id: 'c', text: 'No, because P(AB) = 1/3 is not the sum of P(A) and P(B)' },
      { id: 'd', text: 'Cannot be decided without knowing whether the die is fair' },
    ],
    correctId: 'b',
    explanation: 'Independence is tested with the product rule, not with whether the events share a source. Here P(A) = 2/3, P(B) = 1/2, and AB = {2, 4} has probability 1/3, which equals (2/3)(1/2). The intuition that shared randomness implies dependence is the trap. Option c uses addition, which has nothing to do with independence. Option d is wrong because the fairness is stated in the problem.',
  },
  {
    id: 'ch2-q4',
    question: 'A pizza menu lists 6 vegetarian and 5 non-vegetarian toppings. You write each on a slip of paper and draw two slips at random without replacement. What is the probability that you get one vegetarian and one non-vegetarian topping?',
    options: [
      { id: 'a', text: '60/121' },
      { id: 'b', text: '6/11' },
      { id: 'c', text: '1/2' },
      { id: 'd', text: '5/11' },
    ],
    correctId: 'b',
    explanation: 'There are C(11,2) = 55 equally likely ways to choose two slips, and 6 × 5 = 30 of them pair a vegetarian with a non-vegetarian. So P = 30/55 = 6/11. The answer 60/121 comes from sampling with replacement, where the first slip goes back in the pile before the second draw, which is not what the problem describes. Answers 1/2 and 5/11 do not match any correct count.',
  },
  {
    id: 'ch2-q5',
    question: 'A colleague says: "The screening test is 99% accurate, and it came back positive, so there is a 99% chance I have the disease." The disease affects 1 in 1000 people, and the test gives a false positive for about 5% of healthy people. Which response is best?',
    options: [
      { id: 'a', text: 'The colleague is right, because the test is 99% sensitive.' },
      { id: 'b', text: 'The chance is about 2%, because the 1-in-1000 base rate means the roughly 50 false positives among 999 healthy people outnumber the single true case.' },
      { id: 'c', text: 'The chance is about 95%, because the test is wrong only 5% of the time.' },
      { id: 'd', text: 'The chance is about 50%, because a positive result is either right or wrong.' },
    ],
    correctId: 'b',
    explanation: 'The 99% figure is P(positive given disease), but the question asks for P(disease given positive). By Bayes’ theorem, P = (0.99)(0.001) / [(0.99)(0.001) + (0.05)(0.999)] ≈ 0.00099 / 0.0509 ≈ 0.019. Among 1000 people, about 1 true case and about 50 false positives are expected. Option c treats the 5% false-positive rate as the error rate for the posterior, which ignores the base rate. Option a is base-rate neglect in its plainest form.',
  },
]

export const flashcards: Flashcard[] = [
  {
    front: 'Can two disjoint events with positive probability be independent?',
    back: 'No. Disjoint events cannot both occur, so P(AB) = 0, while P(A)P(B) is positive. Disjoint events with positive probability are always dependent: knowing one occurred tells you the other did not.',
    chapter: 'ch2',
  },
  {
    front: 'What is a sample space in probability?',
    back: 'The sample space S is the collection of all possible outcomes of an experiment. Every event is a subset of S.',
    chapter: 'ch2',
  },
  {
    front: 'What counts as an event, and when has it "occurred"?',
    back: 'An event is any collection of outcomes, including a single outcome, the whole sample space, or the empty (null) set. The event has occurred when the outcome of the experiment is a member of it.',
    chapter: 'ch2',
  },
  {
    front: 'What are the three probability axioms?',
    back: 'Non-negativity: P(A) is at least 0 for every event. Normalization: P(S) = 1. Additivity: for disjoint events A1, A2, ..., P of their union equals the sum of their probabilities.',
    chapter: 'ch2',
  },
  {
    front: 'Why must P(A complement) equal 1 minus P(A)?',
    back: 'A and its complement are disjoint and their union is the whole sample space S. By additivity, P(A) + P(A complement) = P(S) = 1, so P(A complement) = 1 - P(A).',
    chapter: 'ch2',
  },
  {
    front: 'When is P(A) = n(A)/n(S) a valid probability?',
    back: 'When the sample space is finite and every outcome is equally likely. Counts are non-negative, n(S)/n(S) = 1, and counts of disjoint events add, so the three axioms hold. Then probability problems become counting problems.',
    chapter: 'ch2',
  },
  {
    front: 'How do permutations differ from combinations?',
    back: 'Permutations count ordered arrangements: N! for all N objects, and N!/(N-n)! for n chosen from N. Combinations count unordered selections: N choose n = N!/((N-n)! n!), which divides out the orderings.',
    chapter: 'ch2',
  },
  {
    front: 'What is the definition of independence for two events, and what is the intuition?',
    back: 'A and B are independent if P(AB) = P(A)P(B). The intuition is that learning one event occurred gives no information about whether the other occurred. If A and B are independent, A and B complement are also independent.',
    chapter: 'ch2',
  },
  {
    front: 'How is conditional probability P(A | B) defined, and what condition is needed?',
    back: 'P(A | B) = P(AB) / P(B), assuming P(B) is greater than 0. It is the probability of A inside the new, smaller sample space where B has occurred. If A and B are independent, P(A | B) = P(A).',
    chapter: 'ch2',
  },
  {
    front: 'What does the law of total probability say?',
    back: 'If events A1, ..., An are mutually exclusive and their union is S, then P(W) = sum over i of P(W | Ai) P(Ai). It lets you find an overall probability by splitting the sample space into pieces.',
    chapter: 'ch2',
  },
  {
    front: 'What is Bayes’ theorem for P(A | B), using the complement of A?',
    back: 'P(A | B) = P(B | A) P(A) / [P(B | A) P(A) + P(B | A complement) P(A complement)]. It reverses a conditional probability, turning P(evidence given hypothesis) into P(hypothesis given evidence).',
    chapter: 'ch2',
  },
]

export const concepts: ConceptDefinition[] = [
  {
    id: 'sample-space',
    displayName: 'Sample Space',
    shortDefinition: 'The set S of all possible outcomes of a random experiment.',
    content: (
      <div className="space-y-2">
        <p>
          The sample space S is the complete list of outcomes that an experiment could produce. Rolling one die gives
          S = {'{1, 2, 3, 4, 5, 6}'}. Every event you might ask about is a subset of S, and specifying S carefully is the
          first step in any probability problem.
        </p>
        <MathBlock math="S = \{\text{all possible outcomes}\}" />
      </div>
    ),
    prerequisites: [],
    chapterOrigin: 'ch2',
    category: 'probability',
  },
  {
    id: 'probability-event',
    displayName: 'Event',
    shortDefinition: 'Any collection of outcomes in a sample space; it occurs when the realized outcome belongs to it.',
    content: (
      <div className="space-y-2">
        <p>
          An event is a set of outcomes: a single outcome, all of S, or the empty set. Events can be combined with set
          operations. The union A ∪ B means A or B (or both), the intersection AB means both, and the complement A
          complement means not A. Event B is contained in A when every outcome of B also belongs to A.
        </p>
        <MathBlock math="B \subset A \quad \text{means every outcome in } B \text{ is also in } A" />
      </div>
    ),
    prerequisites: ['sample-space'],
    chapterOrigin: 'ch2',
    category: 'probability',
  },
  {
    id: 'probability-axioms',
    displayName: 'Probability Axioms',
    shortDefinition: 'The three rules (non-negativity, P(S) = 1, additivity over disjoint events) that any probability assignment must satisfy.',
    content: (
      <div className="space-y-2">
        <p>
          A probability is a function P from events to real numbers that satisfies three rules. Non-negativity says
          P(A) is at least 0. Normalization says P(S) = 1. Additivity says that for disjoint events, the probability of
          their union is the sum of their probabilities. Every other rule about probability, such as P(A complement) = 1
          minus P(A), follows from these three.
        </p>
        <MathBlock math="P(A) \geq 0, \qquad P(S) = 1, \qquad P\Big(\bigcup_i A_i\Big) = \sum_i P(A_i) \text{ for disjoint } A_i" />
      </div>
    ),
    prerequisites: ['probability-event'],
    chapterOrigin: 'ch2',
    category: 'probability',
  },
  {
    id: 'equally-likely-outcomes',
    displayName: 'Simple Sample Space (Equally Likely Outcomes)',
    shortDefinition: 'A finite sample space where every outcome is equally likely, so P(A) = n(A)/n(S).',
    content: (
      <div className="space-y-2">
        <p>
          When every outcome in a finite sample space has the same chance, probability is just a fraction of counts.
          Count the outcomes in the event and divide by the total number of outcomes. This is a valid probability
          because counts are non-negative, the whole space divides to 1, and disjoint counts add. The hard part is
          making sure the outcomes you count really are equally likely.
        </p>
        <MathBlock math="P(A) = \frac{n(A)}{n(S)}" />
      </div>
    ),
    prerequisites: ['sample-space', 'probability-axioms'],
    chapterOrigin: 'ch2',
    category: 'probability',
  },
  {
    id: 'counting-combinations',
    displayName: 'Permutations and Combinations',
    shortDefinition: 'Counting rules: permutations count ordered arrangements, combinations count unordered selections.',
    content: (
      <div className="space-y-2">
        <p>
          The multiplication rule says that a two-part experiment with m and n possibilities has m × n outcomes. A
          permutation is an ordered arrangement; there are N! ways to order N objects, and N!/(N-n)! ways to arrange
          n chosen from N. A combination ignores order, so it is N!/((N-n)! n!), read “N choose n.”
        </p>
        <MathBlock math="\binom{N}{n} = \frac{N!}{(N-n)!\,n!}" />
      </div>
    ),
    prerequisites: [],
    chapterOrigin: 'ch2',
    category: 'probability',
  },
  {
    id: 'independent-events',
    displayName: 'Independent Events',
    shortDefinition: 'Events A and B are independent when P(AB) = P(A)P(B), meaning knowing one gives no information about the other.',
    content: (
      <div className="space-y-2">
        <p>
          Two events are independent when the probability of both occurring equals the product of their probabilities.
          The formula is the test, even when intuition says otherwise. If A and B are independent, then A and B
          complement are independent too, and for more than two events the product rule must hold for every
          intersection.
        </p>
        <MathBlock math="P(AB) = P(A)\,P(B)" />
      </div>
    ),
    prerequisites: ['probability-event', 'probability-axioms'],
    chapterOrigin: 'ch2',
    category: 'probability',
  },
  {
    id: 'conditional-probability',
    displayName: 'Conditional Probability',
    shortDefinition: 'The probability of A after learning that B occurred, P(A | B) = P(AB)/P(B), for P(B) greater than 0.',
    content: (
      <div className="space-y-2">
        <p>
          Conditional probability updates a probability when new information arrives. After B has occurred, we work
          inside the smaller sample space of outcomes in B, and ask what fraction of those are also in A. If A and B
          are independent, conditioning on B leaves the probability of A unchanged.
        </p>
        <MathBlock math="P(A \mid B) = \frac{P(AB)}{P(B)}, \qquad P(B) > 0" />
      </div>
    ),
    prerequisites: ['probability-event', 'probability-axioms'],
    chapterOrigin: 'ch2',
    category: 'probability',
  },
  {
    id: 'bayes-theorem',
    displayName: 'Bayes’ Theorem',
    shortDefinition: 'A rule for reversing a conditional probability, turning P(evidence given hypothesis) into P(hypothesis given evidence).',
    content: (
      <div className="space-y-2">
        <p>
          Bayes’ theorem follows from the definition of conditional probability. Because P(AB) can be written two
          ways, we can swap A and B. Using the law of total probability on the denominator, we get a formula that is
          usable with the numbers typically available. It shows how a low base rate can keep a posterior probability
          small even when the evidence is strong.
        </p>
        <MathBlock math="P(A \mid B) = \frac{P(B \mid A)\,P(A)}{P(B \mid A)\,P(A) + P(B \mid A^{c})\,P(A^{c})}" />
      </div>
    ),
    prerequisites: ['conditional-probability'],
    chapterOrigin: 'ch2',
    category: 'probability',
  },
]

export const formulas: FormulaEntry[] = [
  {
    name: 'Simple sample space probability',
    tex: 'P(A) = \\frac{n(A)}{n(S)}',
    chapter: 'Ch 2',
    note: 'Valid when all outcomes in a finite sample space are equally likely.',
  },
  {
    name: 'Combinations (N choose n)',
    tex: '\\binom{N}{n} = \\frac{N!}{(N-n)!\\,n!}',
    chapter: 'Ch 2',
    note: 'Number of unordered ways to choose n objects from N.',
  },
  {
    name: 'Independence of two events',
    tex: 'P(AB) = P(A)\\,P(B)',
    chapter: 'Ch 2',
    note: 'AB denotes the intersection of A and B.',
  },
  {
    name: 'Bayes’ theorem with complement',
    tex: 'P(A \\mid B) = \\frac{P(B \\mid A)\\,P(A)}{P(B \\mid A)\\,P(A) + P(B \\mid A^{c})\\,P(A^{c})}',
    chapter: 'Ch 2',
    note: 'The denominator is P(B) by the law of total probability over the partition {A, A complement}.',
  },
]

export const caseStudies: CaseStudy[] = [
  {
    title: 'The Zika Test: A Positive Result Is Not 99% Certainty',
    chapter: 'Ch 2',
    summary: 'A pregnant woman lives where Zika is rare, about 1 in 1000 people. A test gives a positive reading with probability 0.99 if a person has the virus and 0.05 if they do not. Her reading is positive. Bayes’ theorem gives P(Z | +) ≈ 0.019, under 2%. The lecture presents this as surprising, since the test is quite accurate, but the low prior probability means most positives come from the many healthy people.',
    takeaway: 'Accuracy of a test describes P(positive | disease), not P(disease | positive). When the condition is rare, even a good test produces mostly false positives, so the base rate must enter the calculation.',
  },
  {
    title: 'Nomination Versus Election: A Partition Calculation',
    chapter: 'Ch 2',
    summary: 'The lecture supposes four candidates have nomination probabilities 0.4, 0.3, 0.2, and 0.1, and conditional general-election win probabilities 0.25, 0.2, 0.6, and 0.4. Because the nomination events partition the sample space, the law of total probability gives P(W) = 0.4(0.25) + 0.3(0.2) + 0.2(0.6) + 0.1(0.4) = 0.32. The numbers are hypothetical, used to show that the likeliest nominee need not be the likeliest winner.',
    takeaway: 'When outcomes form a partition, split the probability of an event into pieces, one per partition element, and add the weighted conditional probabilities.',
  },
]
