import type { QuizQuestion, Flashcard, ConceptDefinition, FormulaEntry, CaseStudy } from '../types'
import { MathBlock } from '../../components/content/MathBlock'

export const quiz: QuizQuestion[] = [
  {
    id: 'ch9-q1',
    question: 'Suppose Y = 3X + 2 and E(X) = 4. What is E(Y)?',
    options: [
      { id: 'a', text: '12' },
      { id: 'b', text: '14' },
      { id: 'c', text: '18' },
      { id: 'd', text: '6' },
    ],
    correctId: 'b',
    explanation: 'Expectation is linear in a shift and scaling: E(aX + b) = aE(X) + b, so E(Y) = 3(4) + 2 = 14. Choosing 12 forgets to add the constant 2, and choosing 18 wrongly applies the shift inside the scaling, computing 3(4 + 2).',
  },
  {
    id: 'ch9-q2',
    question: 'If Var(X) = 9 and Y = 2X + 5, what is Var(Y)?',
    options: [
      { id: 'a', text: '18' },
      { id: 'b', text: '23' },
      { id: 'c', text: '36' },
      { id: 'd', text: '9' },
    ],
    correctId: 'c',
    explanation: 'Adding a constant does not change variance, and scaling by a multiplies variance by a squared: Var(aX + b) = a^2 Var(X). So Var(Y) = 4 x 9 = 36. Choosing 18 uses a instead of a squared, choosing 9 ignores the scaling, and choosing 23 wrongly adds the constant to the variance.',
  },
  {
    id: 'ch9-q3',
    question: 'Two random variables X1 and X2 each have variance 4, and Cov(X1, X2) = 1. What is Var(X1 + X2)?',
    options: [
      { id: 'a', text: '8' },
      { id: 'b', text: '10' },
      { id: 'c', text: '6' },
      { id: 'd', text: '9' },
    ],
    correctId: 'b',
    explanation: 'The variance of a sum includes the covariance: Var(X + Y) = Var(X) + Var(Y) + 2Cov(X, Y) = 4 + 4 + 2(1) = 10. Choosing 8 ignores the covariance entirely, which is only valid when the variables are independent. Choosing 6 subtracts the covariance instead of adding it.',
  },
  {
    id: 'ch9-q4',
    question: 'The number of emails N you receive per day has E(N) = 10. Each email is a reply to something you sent with probability 0.3, independently across emails. Let S be the number of replies per day. What is E(S)?',
    options: [
      { id: 'a', text: '3' },
      { id: 'b', text: '10' },
      { id: 'c', text: '7' },
      { id: 'd', text: '0.3' },
    ],
    correctId: 'a',
    explanation: 'Use the Law of Iterated Expectations. Given N, S is binomial with mean 0.3N, so E(S) = E(E(S | N)) = E(0.3N) = 0.3 x 10 = 3. Choosing 0.3 forgets that the number of emails varies, and choosing 10 ignores the reply probability altogether.',
  },
  {
    id: 'ch9-q5',
    question: 'In the incubator example, E(N) = 2, Var(N) = 2, each patent is a commercial success with probability p = 0.2, and S is the number of successes. A colleague computes Var(S) = E(Np(1 - p)) = 0.32 and says that this is the full answer. Which statement is correct?',
    options: [
      { id: 'a', text: 'The colleague is correct, because Var(S) equals E(Var(S | N))' },
      { id: 'b', text: 'The correct value is 0.40, because the term Var(E(S | N)) = p^2 Var(N) = 0.08 must be added to 0.32' },
      { id: 'c', text: 'The correct value is 0.08, because only the between-year variation matters' },
      { id: 'd', text: 'The correct value is 0.72, because variance adds the means of the conditional variances' },
    ],
    correctId: 'b',
    explanation: 'The Law of Total Variance says Var(S) = Var(E(S | N)) + E(Var(S | N)). The second term is 0.32, but the first term, Var(Np) = p^2 Var(N) = 0.04 x 2 = 0.08, is also needed, so the total is 0.40. The colleague forgot the between-year variation, which is exactly what the first term captures. Option c keeps only one piece, and option d misapplies the formula.',
  },
]

export const flashcards: Flashcard[] = [
  {
    front: 'If Cov(X, Y) = 0, must X and Y be independent?',
    back: 'No. Covariance captures only linear association. With X uniform on {-1, 0, 1} and Y = X squared, Cov = 0, yet Y is determined by X. Independence implies zero covariance, not the reverse.',
    chapter: 'ch9',
  },
  {
    front: 'Why can the Cauchy distribution have no mean, and why is a finite simulated average not proof?',
    back: 'Its expectation is not absolutely convergent, so E|X| is infinite. A simulated sample average always looks finite, and it keeps wandering rather than settling, so it cannot establish that a mean exists.',
    chapter: 'ch9',
  },
  {
    front: 'How can you compute E(g(X)) without first finding the distribution of Y = g(X)?',
    back: 'Use E(g(X)) = integral of g(x) f_X(x) dx, or the sum over x of g(x) P(X = x) in the discrete case. Only the distribution of X is needed.',
    chapter: 'ch9',
  },
  {
    front: 'Why is the expected payoff in the St. Petersburg game infinite when winnings are measured in raw dollars?',
    back: 'Winnings are 2^X where X is geometric with p = 0.5. Each term of the expected value sum equals 1, so the sum of terms diverges. Measuring winnings by log utility gives a finite value of 2 log 2.',
    chapter: 'ch9',
  },
  {
    front: 'What is E(aX + b) in terms of E(X)?',
    back: 'E(aX + b) = aE(X) + b. Expectation is linear, so constants can be pulled out and shifts are added after scaling.',
    chapter: 'ch9',
  },
  {
    front: 'Does the expectation of a sum of random variables require the variables to be independent?',
    back: 'No. E(X1 + ... + Xn) = E(X1) + ... + E(Xn) always holds. Independence is only needed for the product rule E(XY) = E(X)E(Y) and for simplifying variances.',
    chapter: 'ch9',
  },
  {
    front: 'What is Var(aX + b), and what does the constant b do?',
    back: 'Var(aX + b) = a^2 Var(X). Adding the constant b shifts the distribution without changing its spread, while multiplying by a changes variance by the square of a.',
    chapter: 'ch9',
  },
  {
    front: 'What is the formula for Var(X + Y) in terms of Var(X), Var(Y), and Cov(X, Y)?',
    back: 'Var(X + Y) = Var(X) + Var(Y) + 2 Cov(X, Y). The covariance term is zero when X and Y are independent, so variances simply add.',
    chapter: 'ch9',
  },
  {
    front: 'What does the Law of Iterated Expectations state?',
    back: 'E(E(Y | X)) = E(Y). Averaging the conditional means of Y over the distribution of X gives the unconditional mean of Y.',
    chapter: 'ch9',
  },
  {
    front: 'What does the Law of Total Variance state, and what do its two terms measure?',
    back: 'Var(Y) = Var(E(Y | X)) + E(Var(Y | X)). The first term is the spread of the conditional means across values of X, and the second is the average spread left within each value of X.',
    chapter: 'ch9',
  },
  {
    front: 'How is the correlation between X and Y defined, and what do its signs mean?',
    back: 'rho = Cov(X, Y) / (sigma_X sigma_Y), which lies between -1 and 1. Positive rho means the variables tend to move together, negative rho means they tend to move in opposite directions, and zero means they are uncorrelated.',
    chapter: 'ch9',
  },
  {
    front: 'What does the Chebyshev inequality say about a random variable with a finite variance?',
    back: 'For any t > 0, P(|X - E(X)| >= t) is at most Var(X) / t^2. It bounds the chance of a large deviation from the mean using only the variance.',
    chapter: 'ch9',
  },
]

export const concepts: ConceptDefinition[] = [
  {
    id: 'expectation-operator',
    displayName: 'Expectation Operator',
    shortDefinition: 'The expectation E(X) is the probability-weighted average of a random variable, and it is linear in constants, shifts, and sums.',
    content: (
      <div className="space-y-2">
        <p>
          The expectation of a random variable is its long-run average over many draws. It is the
          center of the distribution, and it behaves like a linear operator.
        </p>
        <MathBlock math="E(aX + b) = aE(X) + b" />
        <p>
          Linearity holds for sums as well, even when the variables are not independent.
        </p>
      </div>
    ),
    prerequisites: [],
    chapterOrigin: 'ch9',
    category: 'probability',
  },
  {
    id: 'expectation-of-function',
    displayName: 'Expectation of a Function of X',
    shortDefinition: 'The expectation of Y = g(X) can be computed directly from the distribution of X, weighting g(x) by the probability of each x.',
    content: (
      <div className="space-y-2">
        <p>
          Instead of deriving the distribution of Y = g(X) and then taking its expectation, we can
          weight the transformed values directly by the distribution of X.
        </p>
        <MathBlock math="E(g(X)) = \int g(x)\, f_X(x)\, dx" />
        <p>
          For a discrete variable, the integral becomes a sum over the possible values of X.
        </p>
      </div>
    ),
    prerequisites: ['expectation-operator'],
    chapterOrigin: 'ch9',
    category: 'probability',
  },
  {
    id: 'moment-variance',
    displayName: 'Variance and Standard Deviation',
    shortDefinition: 'Variance is the expected squared deviation of a random variable from its mean, and standard deviation is its square root, in the original units.',
    content: (
      <div className="space-y-2">
        <p>
          Variance measures how spread out a distribution is around its mean. Because it is itself
          an expectation, it inherits the properties of expectation.
        </p>
        <MathBlock math="\text{Var}(X) = E\left[(X - \mu)^2\right] = E(X^2) - [E(X)]^2" />
        <p>
          Shifts do not change the variance, while scalings change it by the square of the factor.
          The standard deviation is the square root of the variance.
        </p>
      </div>
    ),
    prerequisites: ['expectation-operator'],
    chapterOrigin: 'ch9',
    category: 'probability',
  },
  {
    id: 'conditional-expectation',
    displayName: 'Conditional Expectation',
    shortDefinition: 'The expectation of a variable under its conditional distribution given another variable, which is itself a random variable.',
    content: (
      <div className="space-y-2">
        <p>
          E(Y | X) is the mean of Y once we know X. As a function of X it is a random variable,
          while E(Y | X = x) is a fixed number for each specific value x.
        </p>
        <MathBlock math="E(Y \mid X) = \int y\, f_{Y|X}(y \mid x)\, dy" />
      </div>
    ),
    prerequisites: ['expectation-operator'],
    chapterOrigin: 'ch9',
    category: 'probability',
  },
  {
    id: 'law-of-iterated-expectations',
    displayName: 'Law of Iterated Expectations',
    shortDefinition: 'Averaging the conditional expectation of Y over X gives the unconditional expectation of Y.',
    content: (
      <div className="space-y-2">
        <p>
          If we first compute the mean of Y for each value of X, and then average those means over
          the distribution of X, we recover the overall mean of Y.
        </p>
        <MathBlock math="E\big(E(Y \mid X)\big) = E(Y)" />
      </div>
    ),
    prerequisites: ['conditional-expectation'],
    chapterOrigin: 'ch9',
    category: 'probability',
  },
  {
    id: 'law-of-total-variance',
    displayName: 'Law of Total Variance',
    shortDefinition: 'The total variance of Y splits into the variance of the conditional means plus the average conditional variance.',
    content: (
      <div className="space-y-2">
        <p>
          The total spread of Y decomposes into spread between groups defined by X, and spread
          within each group. Each term is an expectation or variance of a conditional quantity.
        </p>
        <MathBlock math="\text{Var}(Y) = \text{Var}\big(E(Y \mid X)\big) + E\big(\text{Var}(Y \mid X)\big)" />
      </div>
    ),
    prerequisites: ['law-of-iterated-expectations', 'moment-variance'],
    chapterOrigin: 'ch9',
    category: 'probability',
  },
  {
    id: 'covariance-and-correlation',
    displayName: 'Covariance and Correlation',
    shortDefinition: 'Covariance measures how two random variables move together around their means, and correlation rescales it to lie between -1 and 1.',
    content: (
      <div className="space-y-2">
        <p>
          Covariance is the expected product of the deviations of two variables from their means.
          Dividing by the two standard deviations gives the correlation, which is unitless.
        </p>
        <MathBlock math="\text{Cov}(X, Y) = E\left[(X - \mu_X)(Y - \mu_Y)\right]" />
        <MathBlock math="\rho_{XY} = \frac{\text{Cov}(X, Y)}{\sigma_X \sigma_Y}" />
        <p>
          Independent variables have zero covariance, and the variance of a sum includes twice the
          covariance between its terms.
        </p>
      </div>
    ),
    prerequisites: ['moment-variance', 'expectation-operator'],
    chapterOrigin: 'ch9',
    category: 'statistics',
  },
]

export const formulas: FormulaEntry[] = [
  {
    name: 'Expectation of a function of X',
    tex: 'E(g(X)) = \\int g(x)\\, f_X(x)\\, dx',
    chapter: 'Ch 9',
    note: 'Avoids deriving the distribution of Y = g(X) first.',
  },
  {
    name: 'Variance and shortcut',
    tex: '\\text{Var}(X) = E\\left[(X-\\mu)^2\\right] = E(X^2) - [E(X)]^2',
    chapter: 'Ch 9',
    note: 'Scaling multiplies variance by the square of the factor; shifts leave it unchanged.',
  },
  {
    name: 'Law of Total Variance',
    tex: '\\text{Var}(Y) = \\text{Var}\\big(E(Y \\mid X)\\big) + E\\big(\\text{Var}(Y \\mid X)\\big)',
    chapter: 'Ch 9',
    note: 'Splits total spread into between-group and within-group parts.',
  },
  {
    name: 'Correlation',
    tex: '\\rho_{XY} = \\frac{\\text{Cov}(X, Y)}{\\sigma_X \\sigma_Y}',
    chapter: 'Ch 9',
    note: 'Always lies between -1 and 1.',
  },
]

export const caseStudies: CaseStudy[] = [
  {
    title: 'The St. Petersburg Paradox',
    chapter: 'Ch 9',
    summary: 'A fair coin is flipped until heads, and the payoff is 2 to the power of the number of flips. The expected payoff in dollars is infinite, yet no one would pay a large sum to play. Economists resolve this by valuing winnings on a log scale to reflect diminishing marginal utility of money, which gives a finite expected valuation of 2 log 2.',
    takeaway: 'Expected values depend on how outcomes are valued. Transforming the payoff with g(X) and computing E(g(X)) can give a sensible answer when the raw expectation does not.',
  },
  {
    title: 'Patents and Commercial Successes in an Incubator',
    chapter: 'Ch 9',
    summary: 'An innovation incubator produces patents each year, with E(N) = 2 and Var(N) = 2. Each patent is a commercial success with probability 0.2, independently. Conditioning on the number of patents gives the expected number of successes as 0.4, and the Law of Total Variance gives its variance as 0.4.',
    takeaway: 'When a count is random and the outcomes depend on the count, conditioning on the count and applying the Law of Iterated Expectations and the Law of Total Variance gives unconditional moments without enumerating every case.',
  },
]
