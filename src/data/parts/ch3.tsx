import type { QuizQuestion, Flashcard, ConceptDefinition, FormulaEntry, CaseStudy } from '../types'
import { MathBlock } from '../../components/content/MathBlock'

export const quiz: QuizQuestion[] = [
  {
    id: 'ch3-q1',
    question: 'What is a random variable?',
    options: [
      { id: 'a', text: 'A variable whose value the user chooses at random' },
      { id: 'b', text: 'A real-valued function whose domain is the sample space' },
      { id: 'c', text: 'An event whose probability lies between 0 and 1' },
      { id: 'd', text: 'The average of many repeated outcomes' },
    ],
    correctId: 'b',
    explanation: 'A random variable maps each outcome in the sample space to a real number, and the probabilities of events induce a distribution on those numbers. Option c describes an event, not a random variable, and option d describes a summary statistic that can be computed from data, not the function itself.',
  },
  {
    id: 'ch3-q2',
    question: 'For a continuous random variable X, what is P(X = x) for a single value x?',
    options: [
      { id: 'a', text: 'The density f_X(x)' },
      { id: 'b', text: '0' },
      { id: 'c', text: '1 / (b − a) for some interval [a, b]' },
      { id: 'd', text: 'The CDF value F_X(x)' },
    ],
    correctId: 'b',
    explanation: 'Probabilities for continuous variables are areas under the density, and a single point has no width, so its area and its probability are zero. Option a is a common mistake: the density is a height, not a probability, and it can even exceed 1.',
  },
  {
    id: 'ch3-q3',
    question: 'Which statement about the cumulative distribution function F_X(x) = P(X ≤ x) is correct?',
    options: [
      { id: 'a', text: 'It is non-increasing in x' },
      { id: 'b', text: 'It can take values greater than 1' },
      { id: 'c', text: 'It approaches 0 as x goes to minus infinity and 1 as x goes to plus infinity' },
      { id: 'd', text: 'It is always equal to the PDF' },
    ],
    correctId: 'c',
    explanation: 'The CDF is a probability, so it lies between 0 and 1, it never decreases, and it tends to 0 on the left and 1 on the right. It is related to the PDF by integration and differentiation, but it is not the same function, which rules out option d.',
  },
  {
    id: 'ch3-q4',
    question: 'Let X ~ U[2, 10]. What is P(3 ≤ X ≤ 5)?',
    options: [
      { id: 'a', text: '0.25' },
      { id: 'b', text: '0.375' },
      { id: 'c', text: '0.50' },
      { id: 'd', text: '0.20' },
    ],
    correctId: 'a',
    explanation: 'For a uniform density the probability of an interval is its length divided by the total length, so (5 − 3)/(10 − 2) = 2/8 = 0.25. The answer 0.375 comes from computing P(X ≤ 5) = (5 − 2)/8 and forgetting the lower limit of the interval, while 0.20 divides by the wrong denominator.',
  },
  {
    id: 'ch3-q5',
    question: 'Let X and Y have joint density f(x, y) = exp(−(x + y)) for x, y ≥ 0. Which integral gives P(X + Y ≤ 3)?',
    options: [
      { id: 'a', text: '∫₀³ ∫₀³ exp(−(x + y)) dy dx' },
      { id: 'b', text: '∫₀³ ∫₀^(3−x) exp(−(x + y)) dy dx' },
      { id: 'c', text: '(1 − e⁻³)²' },
      { id: 'd', text: '3 e⁻³' },
    ],
    correctId: 'b',
    explanation: 'The event X + Y ≤ 3 is a triangle: for each x between 0 and 3, y runs from 0 up to 3 − x. Option a integrates over the square where both X and Y are at most 3, which is the headache question about returning within three hours, not the sum. Option c is the square answer, so it is the same mistake in closed form.',
  },
]

export const flashcards: Flashcard[] = [
  {
    front: 'Two fair dice: is P(sum = 7) always 1/6?',
    back: 'Only if the dice are also independent. Each pair has probability 1/36 only when the faces are independent. If the second die always copies the first, the sum is always even and P(sum = 7) = 0.',
    chapter: 'ch3',
  },
  {
    front: 'Can a continuous CDF fail to have a density, and what is a mixed distribution?',
    back: 'Yes: a continuous CDF need not be the integral of a density. A mixed distribution has point masses plus a continuous part, so its CDF jumps at the masses and is continuous and increasing elsewhere.',
    chapter: 'ch3',
  },
  {
    front: 'What is a random variable?',
    back: 'A real-valued function whose domain is the sample space. It assigns a number to each outcome, and the probabilities of events induce a distribution on those numbers.',
    chapter: 'ch3',
  },
  {
    front: 'How do discrete and continuous random variables differ?',
    back: 'A discrete random variable takes a finite or countably infinite number of values. A continuous random variable can take any value in an interval of the real line.',
    chapter: 'ch3',
  },
  {
    front: 'What is a probability function (PF)?',
    back: 'For a discrete random variable X, the function f_X(x) = P(X = x) that gives the probability of each value. It is often shown as a graph of point masses.',
    chapter: 'ch3',
  },
  {
    front: 'What two properties must a PF satisfy?',
    back: 'Each value lies between 0 and 1, and the values sum to 1 over all possible values. The probability of an event A is the sum of the PF over the values in A.',
    chapter: 'ch3',
  },
  {
    front: 'Why is a PDF value not a probability?',
    back: 'A PDF is a density, so its value is a height and can even exceed 1. Probabilities come from integrating the density over an interval, and P(X = x) = 0 for every single x when X is continuous.',
    chapter: 'ch3',
  },
  {
    front: 'What must a PDF satisfy?',
    back: 'It is non-negative and integrates to 1 over the whole real line. The probability that X lies between a and b is the integral of the density from a to b.',
    chapter: 'ch3',
  },
  {
    front: 'What is a cumulative distribution function (CDF)?',
    back: 'F_X(x) = P(X ≤ x). It has the same definition for discrete and continuous random variables. It is non-decreasing, right-continuous, and runs from 0 to 1.',
    chapter: 'ch3',
  },
  {
    front: 'How are the CDF and the PDF related?',
    back: 'For a continuous variable, the CDF is the integral of the density from minus infinity up to x, and the density is the derivative of the CDF wherever that derivative exists.',
    chapter: 'ch3',
  },
  {
    front: 'For X ~ U[a, b], what is the density and how do you get P(c ≤ X ≤ d)?',
    back: 'The density is 1/(b − a) on [a, b] and zero elsewhere. For an interval [c, d] inside [a, b], the probability is (d − c)/(b − a), the fraction of the interval covered.',
    chapter: 'ch3',
  },
  {
    front: 'What is a joint PDF and how is it used?',
    back: 'For two continuous random variables X and Y, f_XY(x, y) is a surface whose double integral over a region A gives P((X, Y) ∈ A). It integrates to 1 over the whole plane, and any single point or curve has probability zero.',
    chapter: 'ch3',
  },
]

export const concepts: ConceptDefinition[] = [
  {
    id: 'random-variable',
    displayName: 'Random Variable',
    shortDefinition: 'A real-valued function whose domain is the sample space, used to study a numerical characteristic of outcomes.',
    content: (
      <div className="space-y-2">
        <p>
          A random variable takes each outcome of an experiment and returns a number. The sum of two
          dice and the number of three-point shots made in six attempts are both random variables.
        </p>
        <p>
          Because it is a function, a random variable inherits probabilities from the sample space:
          the probability of an event about X is the probability of the outcomes that map into it.
        </p>
      </div>
    ),
    prerequisites: [],
    chapterOrigin: 'ch3',
    category: 'fundamentals',
  },
  {
    id: 'probability-function',
    displayName: 'Probability Function (PF)',
    shortDefinition: 'For a discrete random variable, the function giving P(X = x) for each possible value x.',
    content: (
      <div className="space-y-2">
        <p>
          The PF of a discrete random variable lists the probability of each value. It must lie
          between 0 and 1 and sum to 1 over all values.
        </p>
        <MathBlock math="f_X(x) = P(X = x), \qquad \sum_{x} f_X(x) = 1" />
        <p>
          Graphs of a PF are drawn as point masses, with a vertical line beneath each value.
        </p>
      </div>
    ),
    prerequisites: ['random-variable'],
    chapterOrigin: 'ch3',
    category: 'probability',
  },
  {
    id: 'probability-density-function',
    displayName: 'Probability Density Function (PDF)',
    shortDefinition: 'A non-negative function whose integral over an interval gives the probability that a continuous random variable falls in that interval.',
    content: (
      <div className="space-y-2">
        <p>
          The PDF is the continuous analogue of the PF. Probabilities are areas under the curve,
          and the total area is 1. A PDF value is a height, not a probability, and it can exceed 1.
        </p>
        <MathBlock math="P(a \le X \le b) = \int_{a}^{b} f_X(x)\,dx" />
        <p>
          For any single value x, P(X = x) = 0, because a point has no width.
        </p>
      </div>
    ),
    prerequisites: ['random-variable'],
    chapterOrigin: 'ch3',
    category: 'probability',
  },
  {
    id: 'cumulative-distribution-function',
    displayName: 'Cumulative Distribution Function (CDF)',
    shortDefinition: 'The function F(x) = P(X ≤ x), defined the same way for discrete and continuous random variables.',
    content: (
      <div className="space-y-2">
        <p>
          The CDF collects all the probability up to and including x. It is non-decreasing,
          right-continuous, and runs from 0 to 1. It is continuous for continuous variables and
          jumps at each value for discrete variables.
        </p>
        <MathBlock math="F_X(x) = P(X \le x), \qquad F_X'(x) = f_X(x)" />
        <p>
          The CDF and the PF or PDF carry the same information, and you can move from one to the other.
        </p>
      </div>
    ),
    prerequisites: ['probability-density-function'],
    chapterOrigin: 'ch3',
    category: 'probability',
  },
  {
    id: 'uniform-distribution-ab',
    displayName: 'Uniform Distribution U[a, b]',
    shortDefinition: 'A continuous distribution on [a, b] with a flat density, so probability is proportional to length.',
    content: (
      <div className="space-y-2">
        <p>
          A uniform random variable is equally likely to fall in any subinterval of the same length.
          Its density is constant on [a, b].
        </p>
        <MathBlock math="f_X(x) = \frac{1}{b-a} \text{ for } a \le x \le b" />
        <p>
          The probability of an interval [c, d] inside [a, b] is (d − c)/(b − a).
        </p>
      </div>
    ),
    prerequisites: ['probability-density-function'],
    chapterOrigin: 'ch3',
    category: 'probability',
  },
  {
    id: 'binomial-pmf-ch3',
    displayName: 'Binomial Distribution',
    shortDefinition: 'The distribution of the number of successes in n independent trials, each with success probability p.',
    content: (
      <div className="space-y-2">
        <p>
          A binomial random variable X ~ B(n, p) counts successes in n independent trials that share
          the same success probability p. In the lecture's example, X counts three-point makes in six
          shots, and the values 0 through 6 each get a probability.
        </p>
        <p>
          When p = 0.5 the PF is symmetric. The binomial shows up often, which is why it is worth knowing.
        </p>
      </div>
    ),
    prerequisites: ['probability-function'],
    chapterOrigin: 'ch3',
    category: 'probability',
  },
  {
    id: 'hypergeometric-pmf-ch3',
    displayName: 'Hypergeometric Distribution',
    shortDefinition: 'The distribution of the number of successes in n draws without replacement from a finite population.',
    content: (
      <div className="space-y-2">
        <p>
          A hypergeometric random variable X ~ H(N, K, n) counts successes when you draw n items,
          without replacement, from N items of which K are successes. The initial probability of
          success is K/N, but it changes after each draw.
        </p>
        <p>
          The pizza-topping example is hypergeometric because the toppings are drawn without replacement.
        </p>
      </div>
    ),
    prerequisites: ['probability-function'],
    chapterOrigin: 'ch3',
    category: 'probability',
  },
  {
    id: 'joint-pdf',
    displayName: 'Joint Probability Density Function',
    shortDefinition: 'A surface f(x, y) whose double integral over a region gives the probability that two continuous random variables land in that region.',
    content: (
      <div className="space-y-2">
        <p>
          The joint PDF describes how two continuous random variables behave together. Probability
          of an event about (X, Y) is the double integral of the joint PDF over that region.
        </p>
        <MathBlock math="P((X, Y) \in A) = \iint_{A} f_{XY}(x, y)\,dx\,dy" />
        <p>
          The joint PDF must integrate to 1 over the whole plane. The discrete analogue is a joint PF,
          P(X = x and Y = y).
        </p>
      </div>
    ),
    prerequisites: ['probability-density-function'],
    chapterOrigin: 'ch3',
    category: 'probability',
  },
]

export const formulas: FormulaEntry[] = [
  {
    name: 'Probability function (PF)',
    tex: 'f_X(x) = P(X = x), \\qquad \\sum_{x} f_X(x) = 1',
    chapter: 'Ch 3',
    note: 'For discrete random variables.',
  },
  {
    name: 'Probability of an interval under a PDF',
    tex: 'P(a \\le X \\le b) = \\int_{a}^{b} f_X(x)\\,dx',
    chapter: 'Ch 3',
    note: 'For continuous random variables; a single point has probability zero.',
  },
  {
    name: 'Cumulative distribution function (CDF)',
    tex: 'F_X(x) = P(X \\le x), \\qquad F_X\'(x) = f_X(x)',
    chapter: 'Ch 3',
    note: 'The derivative relation holds wherever F_X is differentiable.',
  },
  {
    name: 'Joint PDF probability',
    tex: 'P((X, Y) \\in A) = \\iint_{A} f_{XY}(x, y)\\,dx\\,dy',
    chapter: 'Ch 3',
    note: 'The joint density integrates to 1 over the whole plane.',
  },
]

export const caseStudies: CaseStudy[] = [
  {
    title: 'Lecture example: vegetarian toppings on a pizza',
    chapter: 'Ch 3',
    summary: 'Let X be the number of vegetarian toppings when n toppings are drawn at random without replacement. For n = 3 the lecture gives P(X = 0), P(X = 1), P(X = 2) and P(X = 3) as 6/99, 36/99, 45/99 and 12/99, which sum to 1. The example is hypergeometric.',
    takeaway: 'Drawing without replacement gives a hypergeometric distribution, and a valid PF must add to 1 over all its values.',
  },
  {
    title: 'Lecture example: two tablets and a returning headache',
    chapter: 'Ch 3',
    summary: 'X and Y are the effective periods of two tablets taken together, with a joint density proportional to exp(−(x + y)) for nonnegative x and y. The lecture asks for P(X ≤ 3 and Y ≤ 3), a square region, and then for P(X + Y ≤ 3), a triangle. It gives the square answer as (1 − e⁻³)² and the CDF of the sum as 1 − (1 + z)e⁻ᶻ.',
    takeaway: 'The same joint density gives different answers for different regions, so setting up the region of integration is the key step. The lecture density has a constant that appears inconsistent, so check it against the official notes.',
  },
]
