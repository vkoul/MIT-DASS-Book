import type { QuizQuestion, Flashcard, ConceptDefinition, FormulaEntry, CaseStudy } from '../types'
import { MathBlock } from '../../components/content/MathBlock'

export const quiz: QuizQuestion[] = [
  {
    id: 'ch7-q1',
    question: 'If X is a continuous random variable with CDF F_X, what is the distribution of Y = F_X(X)?',
    options: [
      { id: 'a', text: 'Exponential with rate 1' },
      { id: 'b', text: 'Uniform on [0, 1]' },
      { id: 'c', text: 'The same distribution as X' },
      { id: 'd', text: 'Normal with mean 0' },
    ],
    correctId: 'b',
    explanation: 'This is the probability integral transformation. Since F_X is invertible for a continuous X, P(Y <= y) = F_X(F_X^{-1}(y)) = y for 0 <= y <= 1, which is the CDF of U[0,1] no matter what distribution X had. Option c is a common confusion, but the whole point of the result is that the transformation changes the distribution. Nothing in the derivation forces an exponential or normal distribution.',
  },
  {
    id: 'ch7-q2',
    question: 'When Y = h(X) is continuous and you want its density with the CDF method, what is the correct first step?',
    options: [
      { id: 'a', text: 'Differentiate f_X(x) with respect to x' },
      { id: 'b', text: 'Write F_Y(y) = P(h(X) <= y) and integrate f_X over the region of x values that satisfy this inequality' },
      { id: 'c', text: 'Set y = h(x) and substitute it into f_X' },
      { id: 'd', text: 'Compute the expected value E[h(X)] first' },
    ],
    correctId: 'b',
    explanation: 'The CDF method starts from the definition of the CDF of Y, then converts the event h(X) <= y into a region of x values and integrates the density of X over that region. Only after the CDF is found do you differentiate it to get f_Y. Option a skips the CDF entirely, which is the step the method is built around, and option c confuses a change of variable on the density with the CDF approach.',
  },
  {
    id: 'ch7-q3',
    question: 'Let X be uniform on [-1, 1] with density 1/2, and let Y = X^2. For 0 <= y <= 1, what is F_Y(y)?',
    options: [
      { id: 'a', text: 'y/2' },
      { id: 'b', text: 'sqrt(y)' },
      { id: 'c', text: '2y' },
      { id: 'd', text: '1 - sqrt(y)' },
    ],
    correctId: 'b',
    explanation: 'The event X^2 <= y is the same as -sqrt(y) <= X <= sqrt(y). Integrating the density 1/2 over an interval of length 2 sqrt(y) gives (1/2)(2 sqrt(y)) = sqrt(y). Option a treats squaring as if it simply halved the probability, which ignores the change in the region. Option d reverses the direction of the inequality, so it describes the upper tail instead of the CDF.',
  },
  {
    id: 'ch7-q4',
    question: 'Let X be uniform on [0, 1] and define Y = 2X + 1. Which statement about Y is correct?',
    options: [
      { id: 'a', text: 'Y lies in [0, 1] and has density 1' },
      { id: 'b', text: 'Y lies in [1, 3] and has density 1/2 on that interval' },
      { id: 'c', text: 'Y lies in [0, 2] and has density 1/2' },
      { id: 'd', text: 'Y lies in [1, 3] and has density 2 on that interval' },
    ],
    correctId: 'b',
    explanation: 'The support of Y comes from applying the map to the support of X: 2(0) + 1 = 1 and 2(1) + 1 = 3. The density for a linear map is (1/|a|) f_X((y - b)/a), which here gives 1/2 on [1, 3]. The area is (1/2)(2) = 1, as required. Option d gets the support right but the density wrong, and its area would be 4. Option a ignores the scaling entirely.',
  },
  {
    id: 'ch7-q5',
    question: 'Let X1, ..., X5 be i.i.d. U[0, 1] and let Y = max(X1, ..., X5). What is P(Y <= 0.5)?',
    options: [
      { id: 'a', text: '1/2' },
      { id: 'b', text: '1/5' },
      { id: 'c', text: '1/32' },
      { id: 'd', text: '31/32' },
    ],
    correctId: 'c',
    explanation: 'The maximum is at most 0.5 exactly when every one of the five draws is at most 0.5. Independence and identical distribution give F_5(y) = F_X(y)^5, so P(Y <= 0.5) = (0.5)^5 = 1/32. Option a treats the maximum as if it were a single draw. Option b reasons that one of five equally likely draws is the largest, but that ignores the fact that all five must fall below 0.5. Option d is the complement, P(Y > 0.5), which is the answer to a different question.',
  },
]

export const flashcards: Flashcard[] = [
  {
    front: 'Why does clipping W = min(X, 1/2) of a continuous X produce a point mass?',
    back: 'Every value of X above 1/2 is mapped to exactly 1/2, so all of that probability sits at one point: P(W = 1/2) = P(X >= 1/2). Below 1/2, W keeps the continuous density of X. W is mixed.',
    chapter: 'ch7',
  },
  {
    front: 'How do you get the density of Y = h(X) when h is many-to-one?',
    back: 'Sum over the valid inverse branches: f_Y(y) = sum over k of f_X(x_k(y)) / |h\'(x_k(y))|. For Y = X^2 with X uniform on [-1, 1], the two branches give 1/(2 sqrt y).',
    chapter: 'ch7',
  },
  {
    front: 'What are the two steps of the CDF method for finding the density of Y = h(X)?',
    back: 'First compute F_Y(y) = P(h(X) <= y) by integrating f_X over the region of x values that satisfy the inequality. Then, if Y is continuous, differentiate F_Y to get f_Y(y) = dF_Y(y)/dy.',
    chapter: 'ch7',
  },
  {
    front: 'What is the induced support of Y = h(X)?',
    back: 'The set of values Y can take, determined by applying h to the support of X. In the example Y = X^2 with X on [-1, 1], the induced support of Y is [0, 1].',
    chapter: 'ch7',
  },
  {
    front: 'For Y = aX + b with a not equal to 0, how is the density of Y related to the density of X?',
    back: 'f_Y(y) = (1/|a|) f_X((y - b)/a). The factor 1/|a| keeps the total area under the density equal to one when the variable is stretched or compressed.',
    chapter: 'ch7',
  },
  {
    front: 'Why does a linear transformation with a negative coefficient a change the direction of an inequality in the CDF?',
    back: 'Dividing both sides of aX + b <= y by a negative a reverses the inequality, so P(aX + b <= y) becomes P(X >= (y - b)/a). This is why the CDF calculation has two cases, one for a > 0 and one for a < 0.',
    chapter: 'ch7',
  },
  {
    front: 'What does the probability integral transformation say?',
    back: 'If X is continuous with CDF F_X, then Y = F_X(X) has a U[0,1] distribution, whatever the distribution of X. The proof uses the fact that F_X is invertible and that P(Y <= y) = y on [0, 1].',
    chapter: 'ch7',
  },
  {
    front: 'How is inverse transform sampling used to simulate from a distribution with a known CDF?',
    back: 'Generate a U[0,1] draw u and compute F^{-1}(u). Under regularity conditions the result has CDF F. This is how uniform random numbers from a generator can be turned into exponential, beta, or other draws.',
    chapter: 'ch7',
  },
  {
    front: 'What is a convolution in the context of probability?',
    back: 'The distribution of a sum of independent random variables. For continuous, independent X and Y with Z = X + Y, the density is f_Z(z) = integral of f_X(x) f_Y(z - x) dx.',
    chapter: 'ch7',
  },
  {
    front: 'Why can you write the joint density of two independent continuous random variables as a product?',
    back: 'Independence means f_XY(x, y) = f_X(x) f_Y(y). This lets you compute probabilities about X and Y together, such as P(X + Y <= z), without the joint density being given directly.',
    chapter: 'ch7',
  },
  {
    front: 'What is a random sample, and what does i.i.d. mean?',
    back: 'A random sample is a group of random variables. i.i.d. stands for independent and identically distributed: each variable is independent of the others and all share the same distribution.',
    chapter: 'ch7',
  },
  {
    front: 'For an i.i.d. sample X1, ..., Xn with CDF F_X, what is the CDF of the largest value Y_n = max(X1, ..., Xn)?',
    back: 'F_n(y) = F_X(y)^n. The maximum is at most y exactly when every observation is at most y, and independence lets you multiply the individual probabilities. The density is n F_X(y)^{n-1} f_X(y).',
    chapter: 'ch7',
  },
]

export const concepts: ConceptDefinition[] = [
  {
    id: 'cdf-method-for-transformations',
    displayName: 'CDF Method for Transformations',
    shortDefinition: 'A general technique for finding the density of Y = h(X) by first computing the CDF of Y through an integral over the appropriate region, then differentiating.',
    content: (
      <div className="space-y-2">
        <p>
          To find the distribution of a function of a random variable, start from the definition of the
          CDF of the new variable. For a continuous Y, the density is the derivative of that CDF.
        </p>
        <MathBlock math="F_Y(y) = P(h(X) \le y), \qquad f_Y(y) = \frac{d F_Y(y)}{dy}" />
        <p>
          The difficult part is converting the event h(X) at or below y into a region of x values, then
          integrating the density of X over that region.
        </p>
      </div>
    ),
    prerequisites: [],
    chapterOrigin: 'ch7',
    category: 'probability',
  },
  {
    id: 'induced-support-of-transformation',
    displayName: 'Induced Support',
    shortDefinition: 'The set of values a transformed random variable can take, determined by applying the transformation to the support of the original variable.',
    content: (
      <div className="space-y-2">
        <p>
          If X has support on an interval and Y = h(X), the support of Y is the image of that interval under h.
          For X uniform on [-1, 1] and Y = X^2, the induced support of Y is [0, 1].
        </p>
        <p>
          Finding the induced support first helps you pick the right range of y values when you write the CDF
          and tells you where the density of Y can be nonzero.
        </p>
      </div>
    ),
    prerequisites: ['cdf-method-for-transformations'],
    chapterOrigin: 'ch7',
    category: 'probability',
  },
  {
    id: 'linear-transformation-of-random-variable',
    displayName: 'Linear Transformation of a Random Variable',
    shortDefinition: 'The distribution of Y = aX + b, which is obtained by rescaling and shifting the density of X with a 1/|a| factor.',
    content: (
      <div className="space-y-2">
        <p>
          A linear transformation changes units or relates one variable to another in a straight-line way.
          Applying the CDF method and differentiating gives the density of Y directly from the density of X.
        </p>
        <MathBlock math="f_Y(y) = \frac{1}{|a|}\, f_X\!\left(\frac{y-b}{a}\right), \qquad a \neq 0" />
        <p>
          The 1/|a| factor is the rescaling needed so the density still integrates to one.
        </p>
      </div>
    ),
    prerequisites: ['cdf-method-for-transformations'],
    chapterOrigin: 'ch7',
    category: 'probability',
  },
  {
    id: 'probability-integral-transform',
    displayName: 'Probability Integral Transform',
    shortDefinition: 'The result that a continuous random variable passed through its own CDF always has a uniform distribution on [0, 1].',
    content: (
      <div className="space-y-2">
        <p>
          Let X be continuous with CDF F_X, and define Y = F_X(X). Because CDF values lie between 0 and 1,
          Y lives on [0, 1]. Using the inverse of the CDF:
        </p>
        <MathBlock math="F_Y(y) = P\!\left(X \le F_X^{-1}(y)\right) = y, \qquad 0 \le y \le 1" />
        <p>
          That is exactly the CDF of a U[0,1] random variable, whatever the original distribution of X was.
        </p>
      </div>
    ),
    prerequisites: ['cdf-method-for-transformations'],
    chapterOrigin: 'ch7',
    category: 'probability',
  },
  {
    id: 'inverse-transform-sampling',
    displayName: 'Inverse Transform Sampling',
    shortDefinition: 'A simulation technique that turns uniform random draws into draws from any continuous distribution by applying the inverse of its CDF.',
    content: (
      <div className="space-y-2">
        <p>
          Most random number generators produce uniform draws on [0, 1]. If you know, or can look up, the CDF
          F of the distribution you need, then each uniform draw u can be transformed to F^{-1}(u).
        </p>
        <p>
          The probability integral transformation shows the result has CDF F, under regularity conditions on
          the distribution. This is how exponential or beta draws can be built from uniform ones.
        </p>
      </div>
    ),
    prerequisites: ['probability-integral-transform'],
    chapterOrigin: 'ch7',
    category: 'probability',
  },
  {
    id: 'convolution-of-random-variables',
    displayName: 'Convolution of Random Variables',
    shortDefinition: 'The distribution of a sum of independent random variables, obtained by integrating the product of their densities.',
    content: (
      <div className="space-y-2">
        <p>
          For independent continuous X and Y with Z = X + Y, the joint density factors as f_X(x) f_Y(y). Setting
          up P(X + Y &le; z) as a double integral and differentiating gives the density of the sum.
        </p>
        <MathBlock math="f_Z(z) = \int_{-\infty}^{\infty} f_X(x)\, f_Y(z - x)\, dx" />
        <p>
          The same idea extends to a sum of N independent variables and to linear functions of independent variables.
        </p>
      </div>
    ),
    prerequisites: ['cdf-method-for-transformations'],
    chapterOrigin: 'ch7',
    category: 'probability',
  },
  {
    id: 'iid-random-sample',
    displayName: 'i.i.d. Random Sample',
    shortDefinition: 'A group of random variables that are independent of one another and share the same distribution, also called a random sample.',
    content: (
      <div className="space-y-2">
        <p>
          i.i.d. stands for independent and identically distributed. A collection X1, ..., Xn with this property
          is called a random sample, which is the usual starting point for statistics built from data.
        </p>
        <p>
          Independence lets probabilities of joint events be multiplied, and identical distribution means every
          term has the same density, which is what makes results like the order statistic formulas possible.
        </p>
      </div>
    ),
    prerequisites: [],
    chapterOrigin: 'ch7',
    category: 'probability',
  },
  {
    id: 'order-statistic',
    displayName: 'Order Statistic',
    shortDefinition: 'The kth smallest value in a random sample; the nth order statistic is the maximum and the first is the minimum.',
    content: (
      <div className="space-y-2">
        <p>
          Sort the values of an i.i.d. sample from smallest to largest. The first order statistic is the minimum,
          the nth is the maximum, and the others are the values in between.
        </p>
        <p>
          For the maximum of n i.i.d. draws with CDF F_X and density f_X:
        </p>
        <MathBlock math="F_n(y) = F_X(y)^n, \qquad f_n(y) = n\, F_X(y)^{n-1} f_X(y)" />
      </div>
    ),
    prerequisites: ['iid-random-sample', 'cdf-method-for-transformations'],
    chapterOrigin: 'ch7',
    category: 'statistics',
  },
]

export const formulas: FormulaEntry[] = [
  {
    name: 'CDF method for Y = h(X)',
    tex: 'F_Y(y) = P(h(X) \\le y), \\qquad f_Y(y) = \\frac{dF_Y(y)}{dy}',
    chapter: 'Ch 7',
    note: 'Compute the CDF of Y by integrating f_X over the region that satisfies h(x) <= y, then differentiate if Y is continuous.',
  },
  {
    name: 'Linear transformation',
    tex: 'f_Y(y) = \\frac{1}{|a|}\\, f_X\\!\\left(\\frac{y-b}{a}\\right)',
    chapter: 'Ch 7',
    note: 'For Y = aX + b with a not equal to 0. The slides leave the final line blank; this is the result of differentiating the two CDF cases.',
  },
  {
    name: 'Probability integral transformation',
    tex: 'Y = F_X(X) \\sim U[0, 1]',
    chapter: 'Ch 7',
    note: 'Holds for any continuous X with CDF F_X. The inverse direction, applying F_X^{-1} to a uniform draw, produces a variable with CDF F_X.',
  },
  {
    name: 'Order statistic density (maximum)',
    tex: 'f_n(y) = n\\,F_X(y)^{\\,n-1} f_X(y)',
    chapter: 'Ch 7',
    note: 'For the nth order statistic of an i.i.d. sample. The distribution function is F_n(y) = F_X(y)^n.',
  },
]

export const caseStudies: CaseStudy[] = [
  {
    title: 'Simulating a Virus in a School Population',
    chapter: 'Ch 7',
    summary: 'The lecture describes a simulation of how a virus spreads through a school. The model needs uniform draws for the initial infected share, exponential draws for physical proximity during PE class, and beta draws for humidity on different days. Standard generators only produce uniform numbers, so the exponential and beta draws must be built by inverting their CDFs.',
    takeaway: 'The probability integral transformation turns uniform random numbers into draws from any continuous distribution whose CDF you know, which is the practical reason the uniform distribution matters so much in simulation.',
  },
  {
    title: 'Largest and Smallest of Five Uniform Draws',
    chapter: 'Ch 7',
    summary: 'For a random sample of size five from U[0, 1], the lecture derives the density of the largest value as 5y^4 and the density of the smallest as 5(1 - y)^4, both on [0, 1]. The smallest value clusters near 0, the largest near 1, and the largest becomes more concentrated just below 1 as the sample size grows.',
    takeaway: 'Order statistics show how extremes behave: the maximum of an i.i.d. sample is pushed toward the top of the support as more draws are taken, and the formulas follow directly from independence and identical distribution.',
  },
]
