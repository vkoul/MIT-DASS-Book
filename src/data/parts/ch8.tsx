import type { QuizQuestion, Flashcard, ConceptDefinition, FormulaEntry, CaseStudy } from '../types'
import { MathBlock } from '../../components/content/MathBlock'

export const quiz: QuizQuestion[] = [
  {
    id: 'ch8-q1',
    question: 'Let X be uniform on [0,1] and define Y = -log(X)/λ with λ > 0. What is the support of Y?',
    options: [
      { id: 'a', text: 'All real numbers' },
      { id: 'b', text: 'All y ≥ 0' },
      { id: 'c', text: 'The interval 0 ≤ y ≤ 1' },
      { id: 'd', text: 'All y ≥ λ' },
    ],
    correctId: 'b',
    explanation: 'Because X lies in [0,1], log(X) is never positive, so -log(X) is never negative and dividing by λ > 0 keeps it that way. The induced support is y ≥ 0. A common wrong answer is 0 ≤ y ≤ 1, which mistakes the support of X for the support of Y. The transformation stretches the uniform values out to the whole nonnegative line.',
  },
  {
    id: 'ch8-q2',
    question: 'Which expression gives the expected value (mean) of a continuous random variable X with density f_X?',
    options: [
      { id: 'a', text: 'The value of x at which f_X(x) is largest' },
      { id: 'b', text: 'The point m with P(X ≤ m) = 1/2' },
      { id: 'c', text: 'The integral of x · f_X(x) over the support' },
      { id: 'd', text: 'The midpoint of the support of X' },
    ],
    correctId: 'c',
    explanation: 'The mean is E(X) = ∫ x f_X(x) dx: weight each value by its density and integrate over the support. Option a describes the mode, option b describes the median, and option d is just the midpoint of the range, which need not match the mean for a skewed distribution.',
  },
  {
    id: 'ch8-q3',
    question: 'Let X be uniform on [0,1] and Y = -log(X)/λ. What is P(Y ≤ ln(2)/λ)?',
    options: [
      { id: 'a', text: '1/4' },
      { id: 'b', text: '1/2' },
      { id: 'c', text: '1 - ln(2)' },
      { id: 'd', text: 'ln(2)' },
    ],
    correctId: 'b',
    explanation: 'The CDF of Y is F_Y(y) = 1 - e^(-λy). At y = ln(2)/λ, this equals 1 - e^(-ln 2) = 1 - 1/2 = 1/2. So ln(2)/λ is the median of Y. A tempting wrong answer is ln(2), which is the value of y, not the probability. Remember that a CDF gives probabilities, so it must land between 0 and 1.',
  },
  {
    id: 'ch8-q4',
    question: 'A seller sets a posted price p for a good. There are N buyers whose valuations are i.i.d. U[0,1], and the seller sells if at least one buyer has V_i ≥ p. What is the expected profit?',
    options: [
      { id: 'a', text: 'p(1 - p)' },
      { id: 'b', text: 'p(1 - p^N)' },
      { id: 'c', text: 'p^N' },
      { id: 'd', text: 'N · p(1 - p)' },
    ],
    correctId: 'b',
    explanation: 'The probability that no buyer values the good at p or more is p^N, because all N independent draws must fall below p. So the probability of a sale is 1 - p^N, and the expected profit is p(1 - p^N). The option p(1 - p) treats there as being only one buyer. The option N · p(1 - p) incorrectly treats the buyers as adding separate chances of a sale instead of asking whether at least one of them clears the price.',
  },
  {
    id: 'ch8-q5',
    question: 'In the same model with N buyers, the English auction gives the good to the highest bidder at the second-highest valuation. Using the formulas in this chapter, which statement is correct?',
    options: [
      { id: 'a', text: 'The posted price always beats the auction, for every N' },
      { id: 'b', text: 'For N = 2 the posted price has higher expected profit than the auction, and for N = 3 the auction has higher expected profit' },
      { id: 'c', text: 'The auction requires the seller to know the distribution of valuations, while the posted price does not' },
      { id: 'd', text: 'The auction beats the posted price for every N, because the winner always pays the highest valuation' },
    ],
    correctId: 'b',
    explanation: 'With N = 2, the optimal posted price is 3^(-1/2), giving expected profit about 0.385, while the auction gives (N-1)/(N+1) = 1/3 ≈ 0.333. With N = 3, the posted price gives about 0.472 and the auction gives 1/2. So the answer is b. Option c reverses the lecture point, since the posted price is the mechanism that needs the distribution. Option d is wrong because the winner pays the second-highest valuation, not the highest.',
  },
]

export const flashcards: Flashcard[] = [
  {
    front: 'What is the generalized quantile Q(u), and why do we need it?',
    back: 'Q(u) = inf{x : F(x) >= u} for 0 < u < 1. A plain inverse does not exist when F has flat stretches or jumps, as for discrete distributions, but Q(U) still has distribution F.',
    chapter: 'ch8',
  },
  {
    front: 'In an English auction with private values, which valuation sets the price paid?',
    back: 'The second-highest valuation. The winner has the highest valuation, but the last rival drops out at the second-highest value. This holds in the standard model with no binding reserve.',
    chapter: 'ch8',
  },
  {
    front: 'If X ~ U[0,1] and Y = -log(X)/λ, what is the CDF of Y for y ≥ 0?',
    back: 'F_Y(y) = 1 - e^(-λy). It follows from P(-log(X)/λ ≤ y) = P(X ≥ e^(-λy)) = 1 - e^(-λy), using the fact that a uniform variable satisfies P(X ≥ c) = 1 - c.',
    chapter: 'ch8',
  },
  {
    front: 'What density does Y = -log(X)/λ have when X ~ U[0,1]?',
    back: 'f_Y(y) = λe^(-λy) for y ≥ 0. This is the exponential distribution with rate λ. It is found by differentiating the CDF 1 - e^(-λy).',
    chapter: 'ch8',
  },
  {
    front: 'Why are -log(X)/λ and -log(1-X)/λ equally valid transformations of a uniform X?',
    back: 'If X is uniform on [0,1], then 1 - X is also uniform on [0,1]. So both expressions produce the same distribution, even though they are different functions of X.',
    chapter: 'ch8',
  },
  {
    front: 'What is the mode of a continuous distribution?',
    back: 'The mode is the point where the PDF reaches its highest value. It describes the peak of the distribution, not its center of mass.',
    chapter: 'ch8',
  },
  {
    front: 'How is the median of a continuous distribution defined?',
    back: 'The median is the point m above and below which the PDF integrates to one half, so P(X ≤ m) = 1/2. It splits the probability mass into two equal halves.',
    chapter: 'ch8',
  },
  {
    front: 'What is the formula for the expectation of a continuous random variable?',
    back: 'E(X) = ∫ x f_X(x) dx, integrated over the support. In the discrete case the integral becomes a sum, E(X) = Σ x f_X(x). The expectation is the balancing point of the density if the PDF is read as a physical density.',
    chapter: 'ch8',
  },
  {
    front: 'What is an order statistic, and what is the nth order statistic of a sample?',
    back: 'An order statistic is the value of a sample ranked in a particular position. The nth order statistic is the value in the nth position when the sample is sorted. In the auction model the highest bid is the largest order statistic of the bids.',
    chapter: 'ch8',
  },
  {
    front: 'Why does an i.i.d. random sample model bids in an auction?',
    back: 'i.i.d. means independent and identically distributed. Modeling bids this way assumes each buyer draws a value independently from the same distribution. That structure makes the winning bid a clean order statistic of the sample, which lets us compute expected outcomes.',
    chapter: 'ch8',
  },
  {
    front: 'In the posted-price model with N buyers and valuations U[0,1], what is the optimal price p* and why?',
    back: 'Maximizing p(1 - p^N) gives the first-order condition 1 - (N+1)p^N = 0, so p* = (N+1)^(-1/N). The seller balances a higher price, which earns more per sale, against a lower chance that at least one buyer clears it.',
    chapter: 'ch8',
  },
  {
    front: 'Why does the English auction give the seller a higher expected price than a posted price when N is large?',
    back: 'In an English auction the winner pays the second-highest valuation, whose expected value is (N-1)/(N+1) in the model. In the lecture model the auction beats the posted price once N > 2, even though the seller does not need to know the valuation distribution to run the auction. A posted price with a wrong guess about that distribution can do badly.',
    chapter: 'ch8',
  },
]

export const concepts: ConceptDefinition[] = [
  {
    id: 'inverse-cdf-transform-sampling',
    displayName: 'Inverse CDF Transform (Probability Integral Transform)',
    shortDefinition: 'A method that uses a CDF or its inverse to convert between uniform random variables and random variables with other distributions.',
    content: (
      <div className="space-y-2">
        <p>
          If a random variable X has CDF F, then applying F to X gives a uniform variable. The reverse direction also works: if U is uniform on [0,1], then F^(-1)(U) has CDF F, provided the inverse exists.
        </p>
        <p>
          The lecture uses the reverse direction in a worked example. Starting from a uniform X, the transform -log(X)/λ produces an exponential variable. Inverting the exponential CDF gives the same transform, since 1 - X is also uniform.
        </p>
        <MathBlock math="F_Y(y) = 1 - e^{-\lambda y} \;\Longrightarrow\; y = -\frac{\log(1-x)}{\lambda}" />
      </div>
    ),
    prerequisites: [],
    chapterOrigin: 'ch8',
    category: 'probability',
  },
  {
    id: 'exponential-from-uniform-transform',
    displayName: 'Exponential Distribution from a Uniform Variable',
    shortDefinition: 'The exponential distribution with rate λ can be generated from a uniform variable on [0,1] via Y = -log(X)/λ.',
    content: (
      <div className="space-y-2">
        <p>
          The exponential distribution has density λe^(-λy) for y ≥ 0. Its CDF is 1 - e^(-λy), which has a closed-form inverse. That is why a uniform variable can be transformed into an exponential one with a single formula.
        </p>
        <MathBlock math="Y = -\frac{\log X}{\lambda}, \quad X \sim U[0,1] \;\Longrightarrow\; f_Y(y) = \lambda e^{-\lambda y},\; y \ge 0" />
      </div>
    ),
    prerequisites: ['inverse-cdf-transform-sampling'],
    chapterOrigin: 'ch8',
    category: 'probability',
  },
  {
    id: 'distribution-moments-summary',
    displayName: 'Moments and Summary Features (Mode, Median, Mean)',
    shortDefinition: 'Summary measures that describe where a distribution is located, peaks, and is spread out, without requiring the whole PDF.',
    content: (
      <div className="space-y-2">
        <p>
          A PDF can carry more information than we need. Summary measures pick out a few features: the mode is the peak of the density, the median is the point that splits probability in half, and the mean is the expectation.
        </p>
        <p>
          The three often differ. For a skewed distribution, the mean is typically pulled toward the long tail, away from the median.
        </p>
        <MathBlock math="P(X \le m) = \tfrac{1}{2}" />
      </div>
    ),
    prerequisites: [],
    chapterOrigin: 'ch8',
    category: 'probability',
  },
  {
    id: 'expectation-continuous-integral',
    displayName: 'Expectation of a Continuous Random Variable',
    shortDefinition: 'The mean of a continuous random variable, computed by integrating each value times its density over the support.',
    content: (
      <div className="space-y-2">
        <p>
          For a continuous random variable, we weight each value by the density and integrate. The discrete analog replaces the integral with a sum of value times probability.
        </p>
        <MathBlock math="E(X) = \int_{-\infty}^{\infty} x\, f_X(x)\, dx" />
        <p>
          For the exponential with rate λ, E(X) = 1/λ. The integral can require integration by parts, as in the rate-1 case where it equals 1.
        </p>
      </div>
    ),
    prerequisites: ['distribution-moments-summary'],
    chapterOrigin: 'ch8',
    category: 'probability',
  },
  {
    id: 'iid-sample-draws',
    displayName: 'i.i.d. Random Sample',
    shortDefinition: 'A collection of random variables that are independent of one another and all drawn from the same distribution.',
    content: (
      <div className="space-y-2">
        <p>
          i.i.d. stands for independent and identically distributed. Each draw is unaffected by the others, and every draw comes from the same underlying distribution.
        </p>
        <p>
          In the auction model, each buyer's valuation is treated as one draw from the same distribution, independent of the other buyers. This assumption lets us analyze the whole sample with one distribution.
        </p>
      </div>
    ),
    prerequisites: [],
    chapterOrigin: 'ch8',
    category: 'probability',
  },
  {
    id: 'order-statistic-nth-largest',
    displayName: 'Order Statistic (nth Largest Value)',
    shortDefinition: 'The value in a given rank position when a sample is sorted, such as the largest, second largest, or nth largest value.',
    content: (
      <div className="space-y-2">
        <p>
          Sort a sample from smallest to largest. The nth order statistic is the value in the nth position. The winning bid in an auction is the highest order statistic of the bids.
        </p>
        <p>
          The distribution of the (N-1)st order statistic of N draws from U[0,1] is the density used to compute the expected price in an English auction.
        </p>
        <MathBlock math="f_{(N-1)}(x) = N(N-1)(1-x)\,x^{N-2}, \quad 0 \le x \le 1" />
      </div>
    ),
    prerequisites: ['iid-sample-draws'],
    chapterOrigin: 'ch8',
    category: 'probability',
  },
  {
    id: 'posted-price-vs-english-auction',
    displayName: 'Posted Price versus English Auction',
    shortDefinition: 'Two ways a seller can sell a good: set a fixed price, or let buyers bid up the price until one remains.',
    content: (
      <div className="space-y-2">
        <p>
          With a posted price, the seller chooses p and sells if at least one buyer values the good at p or more. With an English auction, the price rises until only one buyer remains, and that buyer pays the second-highest valuation.
        </p>
        <MathBlock math="E[\pi(p)] = p\,(1 - p^N), \qquad E[\text{auction price}] = \frac{N-1}{N+1}" />
        <p>
          In this model the auction does better for N &gt; 2. The posted price needs the seller to know the valuation distribution, while the auction does not. The model omits transaction costs.
        </p>
      </div>
    ),
    prerequisites: ['order-statistic-nth-largest', 'expectation-continuous-integral'],
    chapterOrigin: 'ch8',
    category: 'probability',
  },
]

export const formulas: FormulaEntry[] = [
  {
    name: 'CDF of Y = -log(X)/λ',
    tex: 'F_Y(y) = 1 - e^{-\\lambda y}, \\quad y \\ge 0',
    chapter: 'Ch 8',
    note: 'Derived for X ~ U[0,1]. The rate λ > 0 is kept explicit.',
  },
  {
    name: 'Expectation of a continuous random variable',
    tex: 'E(X) = \\int_{-\\infty}^{\\infty} x\\, f_X(x)\\, dx',
    chapter: 'Ch 8',
    note: 'The discrete analog is E(X) = Σ x f_X(x).',
  },
  {
    name: 'Expected profit under a posted price',
    tex: 'E[\\pi(p)] = p\\,(1 - p^{N})',
    chapter: 'Ch 8',
    note: 'N buyers with i.i.d. valuations U[0,1]. Optimal price p* = (N+1)^{-1/N}.',
  },
  {
    name: 'Expected price in an English auction',
    tex: 'E[\\text{price}] = \\frac{N-1}{N+1}',
    chapter: 'Ch 8',
    note: 'The winner pays the second-highest valuation, with density N(N-1)(1-x)x^{N-2}.',
  },
]

export const caseStudies: CaseStudy[] = [
  {
    title: "eBay's Shift Away from Auctions",
    chapter: 'Ch 8',
    summary: 'eBay was founded in 1995 as an online auction site, exclusively. As recently as 2003, almost all of its sales were auctions. The lecture reports that only about 15% of listings are auctions today. Graphs adapted from an NBER working paper by Einav, Farronato, Levin, and Sundaresan show the change over time.',
    takeaway: 'Compositional changes in products and sellers explain only a fairly small fraction of the shift. The returns to sellers using auctions have diminished, which points to changes in the value of auctions rather than only changes in what is being sold.',
  },
  {
    title: 'Posted Price versus English Auction with N Buyers',
    chapter: 'Ch 8',
    summary: 'In the lecture model, N buyers have independent valuations uniform on [0,1], and the seller knows the distribution but not the individual values. The optimal posted price is (N+1)^(-1/N), while the English auction yields an expected price of (N-1)/(N+1). For N = 2 the posted price earns about 0.385 against 0.333 for the auction, and for N = 3 the auction earns 0.5 against about 0.472 for the posted price.',
    takeaway: 'The seller does better with an auction once there are enough buyers, even though the auction does not require knowing the valuation distribution. The result ignores transaction costs, so real choices depend on those costs too.',
  },
]
