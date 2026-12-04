import type { QuizQuestion, Flashcard, ConceptDefinition, FormulaEntry, CaseStudy } from '../types'
import { MathBlock } from '../../components/content/MathBlock'

export const quiz: QuizQuestion[] = [
  {
    id: 'ch10-q1',
    question: 'A binomial random variable X ~ B(n, p) counts:',
    options: [
      { id: 'a', text: 'The number of successes in n independent trials, each with success probability p' },
      { id: 'b', text: 'The number of trials needed to get the first success' },
      { id: 'c', text: 'A continuous waiting time between two events' },
      { id: 'd', text: 'The average of n normal random variables' },
    ],
    correctId: 'a',
    explanation: 'A binomial counts successes in a fixed number n of i.i.d. Bernoulli(p) trials. Option b describes the geometric distribution, which counts trials until the first success. Option c describes the exponential, a continuous distribution. A Bernoulli is the special case B(1, p), so it counts only one trial.',
  },
  {
    id: 'ch10-q2',
    question: 'For a Poisson random variable N_t = k with rate lambda over time t, what are the mean and variance?',
    options: [
      { id: 'a', text: 'The mean is lambda t and the variance is lambda^2 t^2' },
      { id: 'b', text: 'The mean and the variance are both lambda t' },
      { id: 'c', text: 'The mean is lambda t and the variance is zero' },
      { id: 'd', text: 'The mean is lambda and the variance is 1 over lambda' },
    ],
    correctId: 'b',
    explanation: 'The Poisson has one parameter, the product lambda t, and it governs both the mean and the variance. This is why the lecture notes that you cannot raise the mean without raising the variance. Option a confuses the Poisson with a scale family, and option d is the exponential mean and variance pattern, not a Poisson one.',
  },
  {
    id: 'ch10-q3',
    question: 'A coin with P(heads) = 0.3 has produced 20 consecutive tails. Counting failures (tails) before the first head, what is the distribution of the number of additional tails before the next head?',
    options: [
      { id: 'a', text: 'Geometric with p = 0.3, the same as before the 20 tails' },
      { id: 'b', text: 'Binomial with n = 20 and p = 0.3' },
      { id: 'c', text: 'Negative binomial with r = 20 and p = 0.3' },
      { id: 'd', text: 'Normal with mean 20' },
    ],
    correctId: 'a',
    explanation: 'This is the memoryless property. The trials are independent, so the past 20 failures say nothing about the future, and the additional failures before the first success are geometric with the same p. Option c is a common mistake: a negative binomial would apply to counting failures before 20 successes, not before the next one.',
  },
  {
    id: 'ch10-q4',
    question: 'Let X ~ B(100, 0.3). Which expression converges in distribution to a standard normal as n grows?',
    options: [
      { id: 'a', text: '(X - np) divided by sqrt(np(1 - p))' },
      { id: 'b', text: 'X divided by n' },
      { id: 'c', text: '(X - np) divided by np' },
      { id: 'd', text: '(X - n) divided by sqrt(n)' },
    ],
    correctId: 'a',
    explanation: 'Subtracting the mean np and dividing by the standard deviation sqrt(np(1 - p)) gives a variable with mean 0 and variance 1, and the lecture states that its distribution converges to the standard normal. Option b is a proportion, not standardized. Option c divides by the mean rather than the standard deviation, so the variance would not be 1. Option d uses the wrong mean and variance for a binomial with p = 0.3.',
  },
  {
    id: 'ch10-q5',
    question: 'A count process has a mean of 4 and a variance of 9 per hour. Which model best fits the lecture\'s guidance?',
    options: [
      { id: 'a', text: 'Poisson, because counts per hour are always Poisson' },
      { id: 'b', text: 'Negative binomial, because it can have variance larger than its mean' },
      { id: 'c', text: 'Binomial, because the variance must be below the mean' },
      { id: 'd', text: 'Exponential, because waiting times and counts are the same' },
    ],
    correctId: 'b',
    explanation: 'A Poisson has variance equal to its mean, so a variance of 9 against a mean of 4 rules it out. A binomial has variance npq, which is always below its mean np, so it cannot fit either. The negative binomial is the lecture\'s generalization that does not tie the mean to the variance, so it can capture the extra spread. Option d confuses counts with the waiting times between them.',
  },
]

export const flashcards: Flashcard[] = [
  {
    front: 'What is a Bernoulli random variable, and what are its mean and variance?',
    back: 'A Bernoulli(p) variable equals 1 with probability p (success) and 0 with probability q = 1 - p. Its mean is p and its variance is pq.',
    chapter: 'ch10',
  },
  {
    front: 'How is a binomial random variable built from Bernoulli variables, and what are its mean and variance?',
    back: 'A binomial B(n, p) is the sum of n i.i.d. Bernoulli(p) variables. Its mean is np and its variance is npq.',
    chapter: 'ch10',
  },
  {
    front: 'When does sampling give a hypergeometric rather than a binomial distribution?',
    back: 'When draws are made without replacement from a finite population of A successes and B failures. The binomial is the with-replacement case, and it approximates the hypergeometric when N = A + B is much larger than n.',
    chapter: 'ch10',
  },
  {
    front: 'In the lecture convention, what does a geometric random variable count, and what is its pmf?',
    back: 'It counts the number of failures before the first success. Its pmf is p q^x for x = 0, 1, 2, ..., with mean q/p.',
    chapter: 'ch10',
  },
  {
    front: 'How are the negative binomial and geometric distributions related?',
    back: 'The sum of r independent geometric(p) variables is a negative binomial(r, p). The geometric is the negative binomial with r = 1.',
    chapter: 'ch10',
  },
  {
    front: 'What conditions define a Poisson process?',
    back: 'N_0 = 0; arrivals in disjoint intervals are independent; the arrival distribution depends only on the length of the interval; the probability of one arrival in a small interval is approximately lambda times that interval; and the probability of more than one arrival in a small interval is approximately zero.',
    chapter: 'ch10',
  },
  {
    front: 'What is the Poisson pmf, and what does its parameter govern?',
    back: 'P(N_t = k) = (lambda t)^k e^(-lambda t) / k!. Lambda and t always appear together, and the single parameter governs both the mean and the variance.',
    chapter: 'ch10',
  },
  {
    front: 'What does the memoryless property of the exponential distribution state?',
    back: 'P(X > t + h given X > t) = P(X > h). The chance of waiting h more units does not depend on how long you have already waited.',
    chapter: 'ch10',
  },
  {
    front: 'What is the standardized binomial, and what does it converge to?',
    back: 'It is (X - np) divided by sqrt(np(1 - p)). It has mean 0 and variance 1, and as n grows its probabilities converge to those of a standard normal variable, so P(c < ... <= d) approaches the integral of the standard normal density from c to d.',
    chapter: 'ch10',
  },
  {
    front: 'How do you find P(-1.23 < Z < 1.45) using a standard normal table?',
    back: 'Compute P(Z < 1.45) minus P(Z < -1.23). Read each value from the table by row and column, and use symmetry when the table only gives one side.',
    chapter: 'ch10',
  },
]

export const concepts: ConceptDefinition[] = [
  {
    id: 'bernoulli-distribution',
    displayName: 'Bernoulli Distribution',
    shortDefinition: 'The distribution of a single trial with two outcomes: success with probability p and failure with probability q = 1 - p.',
    content: (
      <div className="space-y-2">
        <p>A Bernoulli random variable takes the value 1 for success and 0 for failure. Its probability mass function is:</p>
        <MathBlock math="f(x; p) = p^{x} q^{1-x}, \quad x \in \{0, 1\}" />
        <p>Its mean is p and its variance is pq. Sums of independent Bernoulli variables give the binomial.</p>
      </div>
    ),
    prerequisites: [],
    chapterOrigin: 'ch10',
    category: 'probability',
  },
  {
    id: 'binomial-distribution',
    displayName: 'Binomial Distribution',
    shortDefinition: 'The distribution of the number of successes in n independent trials, each with success probability p.',
    content: (
      <div className="space-y-2">
        <p>The binomial is the sum of n i.i.d. Bernoulli(p) variables. It counts successes in a fixed number of trials, with replacement or from a very large population.</p>
        <MathBlock math="f(x; n, p) = \binom{n}{x} p^{x}(1-p)^{n-x}" />
        <MathBlock math="E(X) = np, \qquad \text{Var}(X) = npq" />
      </div>
    ),
    prerequisites: ['bernoulli-distribution'],
    chapterOrigin: 'ch10',
    category: 'probability',
  },
  {
    id: 'hypergeometric-distribution',
    displayName: 'Hypergeometric Distribution',
    shortDefinition: 'The distribution of the number of successes when drawing n items without replacement from a finite population of successes and failures.',
    content: (
      <div className="space-y-2">
        <p>Use this when sampling without replacement, such as drawing balls from an urn. With A successes and B failures in the population:</p>
        <MathBlock math="f(x \mid A, B, n) = \frac{\binom{A}{x}\binom{B}{n-x}}{\binom{A+B}{n}}" />
        <p>If A + B is much larger than n, the binomial is a good approximation.</p>
      </div>
    ),
    prerequisites: ['binomial-distribution'],
    chapterOrigin: 'ch10',
    category: 'probability',
  },
  {
    id: 'poisson-distribution',
    displayName: 'Poisson Distribution',
    shortDefinition: 'The distribution of the number of events in a fixed interval when events are countable, independent, and occur at a constant average rate.',
    content: (
      <div className="space-y-2">
        <p>The Poisson counts events over a time interval of length t with rate lambda. It is the limit of a binomial with many small subintervals and small success probability.</p>
        <MathBlock math="\Pr(N_t = k) = \frac{(\lambda t)^{k} e^{-\lambda t}}{k!}" />
        <p>Its mean and variance are both lambda t, so the parameter fixes both. Use it for count data only after checking independence.</p>
      </div>
    ),
    prerequisites: ['binomial-distribution'],
    chapterOrigin: 'ch10',
    category: 'probability',
  },
  {
    id: 'exponential-distribution',
    displayName: 'Exponential Distribution',
    shortDefinition: 'The continuous distribution of the waiting time between events in a Poisson process, with rate lambda.',
    content: (
      <div className="space-y-2">
        <p>The exponential is the continuous counterpart of the geometric. It models how long until the next event.</p>
        <MathBlock math="f(x) = \lambda e^{-\lambda x}, \quad x > 0" />
        <MathBlock math="E(X) = \frac{1}{\lambda}, \qquad \text{Var}(X) = \frac{1}{\lambda^{2}}" />
      </div>
    ),
    prerequisites: ['poisson-distribution'],
    chapterOrigin: 'ch10',
    category: 'probability',
  },
  {
    id: 'memorylessness',
    displayName: 'Memorylessness',
    shortDefinition: 'The property that the probability of waiting an extra amount of time does not depend on how long one has already waited. Held by the geometric and exponential distributions.',
    content: (
      <div className="space-y-2">
        <p>For the exponential, past waiting carries no information about the future:</p>
        <MathBlock math="\Pr(X > t + h \mid X > t) = \Pr(X > h)" />
        <p>The geometric satisfies the same property in discrete form. With independent trials, the additional failures before a success are geometric with the same p, no matter how many failures have already occurred.</p>
      </div>
    ),
    prerequisites: ['exponential-distribution'],
    chapterOrigin: 'ch10',
    category: 'probability',
  },
  {
    id: 'normal-distribution',
    displayName: 'Normal Distribution',
    shortDefinition: 'The symmetric bell-shaped distribution with mean mu and variance sigma squared, which is the limit of standardized sums such as the standardized binomial.',
    content: (
      <div className="space-y-2">
        <p>The normal is symmetric, unimodal, has thin tails, and has support on the whole real line. Any normal variable can be written as mu plus sigma times a standard normal.</p>
        <MathBlock math="f(x \mid \mu, \sigma^2) = \frac{1}{\sigma\sqrt{2\pi}} \exp\left(-\frac{(x-\mu)^{2}}{2\sigma^{2}}\right)" />
        <p>The sum of independent normal variables is also normal.</p>
      </div>
    ),
    prerequisites: [],
    chapterOrigin: 'ch10',
    category: 'probability',
  },
  {
    id: 'standard-normal-distribution',
    displayName: 'Standard Normal Distribution',
    shortDefinition: 'The normal distribution with mean 0 and variance 1, whose probabilities are read from tables after standardizing.',
    content: (
      <div className="space-y-2">
        <p>To find probabilities for any normal variable, standardize it and then use the standard normal table. Because the integral has no closed form, tables or software supply the values.</p>
        <MathBlock math="Z = \frac{X - \mu}{\sigma}, \qquad Z \sim N(0, 1)" />
        <p>Use complements, symmetry, and differences of table values to answer most questions.</p>
      </div>
    ),
    prerequisites: ['normal-distribution'],
    chapterOrigin: 'ch10',
    category: 'statistics',
  },
]

export const formulas: FormulaEntry[] = [
  {
    name: 'Binomial probability mass function',
    tex: 'f(x; n, p) = \\binom{n}{x} p^{x} (1-p)^{n-x}, \\quad x = 0, 1, \\ldots, n',
    chapter: 'Ch 10',
    note: 'Number of successes in n independent trials; mean np and variance npq.',
  },
  {
    name: 'Poisson probability mass function',
    tex: '\\Pr(N_t = k) = \\frac{(\\lambda t)^{k} e^{-\\lambda t}}{k!}',
    chapter: 'Ch 10',
    note: 'Count of events in an interval of length t; mean and variance both equal lambda t.',
  },
  {
    name: 'Exponential probability density function',
    tex: 'f(x) = \\lambda e^{-\\lambda x}, \\quad x > 0',
    chapter: 'Ch 10',
    note: 'Waiting time in a Poisson process; mean 1/lambda and variance 1/lambda squared.',
  },
  {
    name: 'Normal probability density function',
    tex: 'f(x \\mid \\mu, \\sigma^2) = \\frac{1}{\\sigma\\sqrt{2\\pi}} \\exp\\left(-\\frac{(x-\\mu)^{2}}{2\\sigma^{2}}\\right)',
    chapter: 'Ch 10',
    note: 'Mean mu and variance sigma squared; standardize with (x - mu) divided by sigma.',
  },
]

export const caseStudies: CaseStudy[] = [
  {
    title: "Steph Curry's made shots over 56 games",
    chapter: 'Ch 10',
    summary: 'The lecture asks whether the number of made shots follows a binomial distribution. It shows histograms of made shots over 56 games for the first 20 attempts overall, and for the first 10 three-point and first 10 two-point attempts. Both the three-point and two-point histograms are annotated as "not likely" to be binomial.',
    takeaway: 'A binomial model is a hypothesis to check against data, not a default. Real counts can disagree with it even when the model looks natural.',
  },
  {
    title: 'Students arriving at the coop',
    chapter: 'Ch 10',
    summary: 'The lecture lists soccer goals, ideas a researcher has in a month, and accidents as count data suited to a Poisson model. It then gives students arriving at the coop as a case where the Poisson works poorly, because students arrive together and the events are not independent.',
    takeaway: 'Before using a Poisson model, check whether events arrive independently. Grouped arrivals are a common reason it fails.',
  },
]
