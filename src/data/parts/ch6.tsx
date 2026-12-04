import type { QuizQuestion, Flashcard, ConceptDefinition, FormulaEntry, CaseStudy } from '../types'
import { MathBlock } from '../../components/content/MathBlock'

export const quiz: QuizQuestion[] = [
  {
    id: 'ch6-q1',
    question: 'A joint PDF f(x, y) is zero outside its support. Why can we integrate only over the support when checking that the PDF integrates to 1?',
    options: [
      { id: 'a', text: 'Because the PDF must equal 1 at every point of the support' },
      { id: 'b', text: 'Because the regions outside the support contribute zero to the integral' },
      { id: 'c', text: 'Because integrals over the whole plane are not defined for joint PDFs' },
      { id: 'd', text: 'Because the support is always a rectangle, so the limits are easy to choose' },
    ],
    correctId: 'b',
    explanation: 'The density is zero outside the support, so any region there adds nothing to the integral. Choice a is wrong because a PDF is not required to equal 1 anywhere; it is the total integral that must equal 1. Choice d is wrong because the support in this lecture is a curved region, not a rectangle.',
  },
  {
    id: 'ch6-q2',
    question: 'For the joint PDF f(x, y) = c x² y on x² ≤ y ≤ 1, what is the value of c that makes it a valid PDF?',
    options: [
      { id: 'a', text: 'c = 1' },
      { id: 'b', text: 'c = 4/21' },
      { id: 'c', text: 'c = 21/4' },
      { id: 'd', text: 'c = 2' },
    ],
    correctId: 'c',
    explanation: 'Integrating c x² y over the support gives c times 4/21, so c must be 21/4 for the total to equal 1. Choice b is a common slip: with c = 4/21 the total would be (4/21) × (4/21) = 16/441, not 1, so the constant must be the reciprocal of the integral, not the integral itself.',
  },
  {
    id: 'ch6-q3',
    question: 'For the joint PDF f(x, y) = c x² y on x² ≤ y ≤ 1, and a fixed value 0 < x < 1, what range of y should you integrate over?',
    options: [
      { id: 'a', text: 'From 0 to 1' },
      { id: 'b', text: 'From x to 1' },
      { id: 'c', text: 'From x² to 1' },
      { id: 'd', text: 'From −1 to 1' },
    ],
    correctId: 'c',
    explanation: 'The support requires y to be at least x² and at most 1, so for a fixed x the vertical slice runs from x² to 1. For x = 1/2 that is y from 1/4 to 1. Choice b confuses the lower bound with the boundary of the half-plane x > y, and choice a ignores the support entirely.',
  },
  {
    id: 'ch6-q4',
    question: 'Is X independent of Y for the joint PDF f(x, y) = c x² y on x² ≤ y ≤ 1?',
    options: [
      { id: 'a', text: 'Yes, because the formula is a product of a function of x and a function of y' },
      { id: 'b', text: 'Yes, because the marginals of X and Y are both well defined' },
      { id: 'c', text: 'No, because the allowed values of y depend on x, so the joint cannot factor' },
      { id: 'd', text: 'No, because the joint density is not symmetric in x and y' },
    ],
    correctId: 'c',
    explanation: 'Independence needs the joint to factor over the full support. The formula x² y does look like a product, but the support y ≥ x² ties the range of y to x, so the factorization fails. Choice a is the trap: it checks the formula but ignores the support. Choice d is not the test for independence; symmetry is not required.',
  },
  {
    id: 'ch6-q5',
    question: 'For the same joint PDF on x² ≤ y ≤ 1, which region describes the event X > Y inside the support?',
    options: [
      { id: 'a', text: 'x² ≤ y < x, with 0 < x ≤ 1' },
      { id: 'b', text: '0 ≤ y ≤ x ≤ 1' },
      { id: 'c', text: 'x² ≤ y ≤ 1 for every x in [−1, 1]' },
      { id: 'd', text: 'y < x with −1 ≤ x ≤ 1, ignoring the support' },
    ],
    correctId: 'a',
    explanation: 'Inside the support we need y ≥ x², and the event requires y < x. Together these force x > x², so 0 < x ≤ 1, and for each such x the variable y runs from x² up to x. Choice b drops the constraint y ≥ x² and so includes points outside the support. Choice c describes the support, not the event X > Y. Choice d ignores the support, which is exactly the mistake the lecture warns against.',
  },
]

export const flashcards: Flashcard[] = [
  {
    front: 'What is the support of a joint PDF?',
    back: 'The region of the xy-plane where the joint density is positive. The density is zero outside it, so only the support needs to be integrated over.',
    chapter: 'ch6',
  },
  {
    front: 'In the example f(x, y) = c x² y on x² ≤ y ≤ 1, what is c?',
    back: 'c = 21/4. Integrating c x² y over the support gives c times 4/21, and setting that equal to 1 yields c = 21/4.',
    chapter: 'ch6',
  },
  {
    front: 'How do you obtain the marginal PDF f_X(x) from a joint PDF f_XY(x, y)?',
    back: 'Integrate the joint over all values of y for the continuous case, or sum over all values of y for the discrete case. This is called integrating out the other variable.',
    chapter: 'ch6',
  },
  {
    front: 'How do you compute P(X > Y) for a joint density?',
    back: 'Integrate the joint PDF over the region that is both inside the support and has x greater than y. Sketch the region first, since the parabola and the line y = x determine the limits.',
    chapter: 'ch6',
  },
  {
    front: 'What is the conditional PDF f_{Y|X}(y|x)?',
    back: 'It equals f_XY(x, y) divided by f_X(x). It takes the slice of the joint at a fixed x and rescales it so that the slice integrates to 1.',
    chapter: 'ch6',
  },
  {
    front: 'Why must a conditional PDF be divided by the marginal f_X(x)?',
    back: 'A slice of the joint at a fixed x does not integrate to 1 on its own. Its total mass is f_X(x), so dividing by it blows the slice up into a proper PDF.',
    chapter: 'ch6',
  },
  {
    front: 'What is the factorization test for independence of continuous X and Y?',
    back: 'X and Y are independent if and only if f_XY(x, y) = f_X(x) f_Y(y) for almost every point. This needs a product (rectangular) support and a density that factors over it, i.e. g(x) h(y) with nonnegative g and h. A rectangular support alone is not enough: f(x, y) = x + y on the unit square is dependent.',
    chapter: 'ch6',
  },
  {
    front: 'Why does a support whose boundaries depend on x rule out independence?',
    back: 'If the allowed y values change with x, the joint cannot be split into a product of a function of x and a function of y. The example support y between x² and 1 is one such case.',
    chapter: 'ch6',
  },
  {
    front: 'How do you test independence for a discrete joint PMF table?',
    back: 'The variables are independent if and only if the rows are proportional to one another, equivalently the columns are. Each column is a constant multiple of the others, with the multiple given by the ratio of the marginals.',
    chapter: 'ch6',
  },
  {
    front: 'In the functions-of-RVs example, how does the lecture build the distribution of Y = |2X| + 3 when X has PDF 1 − |x| on [−1, 1]?',
    back: 'In three steps: stretch the distribution by multiplying by 2, fold the negative side onto the positive side with the absolute value, then shift everything right by 3. The result remains a valid PDF.',
    chapter: 'ch6',
  },
]

export const concepts: ConceptDefinition[] = [
  {
    id: 'joint-pdf-support',
    displayName: 'Support of a Joint PDF',
    shortDefinition: 'The region of the plane where a joint density is positive, outside of which the density is zero.',
    content: (
      <div className="space-y-2">
        <p>
          The support is the set of points where a joint PDF is positive. Outside the support the
          density is zero, so no probability can land there. Drawing the support is the first step
          in any joint-distribution problem.
        </p>
        <p>
          The boundaries of the support often set the limits of integration. In the lecture&apos;s
          example, the lower boundary is the parabola y = x² and the upper boundary is y = 1, so
          x runs from −1 to 1.
        </p>
      </div>
    ),
    prerequisites: [],
    chapterOrigin: 'ch6',
    category: 'probability',
  },
  {
    id: 'joint-pdf-normalization',
    displayName: 'Normalizing a Joint PDF',
    shortDefinition: 'Choosing the constant so that a joint density integrates to 1 over its support.',
    content: (
      <div className="space-y-2">
        <p>
          A candidate joint density is valid only if its total integral equals 1. When the density
          has an unknown constant c, you find c by integrating over the support and solving.
        </p>
        <MathBlock math="\iint f_{XY}(x,y)\, dx\, dy = 1" />
        <p>
          The integration happens over the support alone, because the density is zero elsewhere.
        </p>
      </div>
    ),
    prerequisites: ['joint-pdf-support'],
    chapterOrigin: 'ch6',
    category: 'probability',
  },
  {
    id: 'marginal-pdf-integrating-out',
    displayName: 'Marginal PDF by Integrating Out',
    shortDefinition: 'Recovering the distribution of one variable from a joint distribution by summing or integrating over the other.',
    content: (
      <div className="space-y-2">
        <p>
          The marginal distribution of X is what remains after the other variable is removed. For
          discrete variables you sum over the other variable; for continuous variables you integrate.
        </p>
        <MathBlock math="f_X(x) = \int f_{XY}(x,y)\, dy" />
        <p>
          Going from joint to marginal loses the information about how the variables relate. Two
          different joints can share the same marginals.
        </p>
      </div>
    ),
    prerequisites: ['joint-pdf-support'],
    chapterOrigin: 'ch6',
    category: 'probability',
  },
  {
    id: 'conditional-pdf-slice-and-normalize',
    displayName: 'Conditional PDF (Slice and Rescale)',
    shortDefinition: 'The distribution of one variable at a fixed value of another, obtained by slicing the joint and dividing by the marginal.',
    content: (
      <div className="space-y-2">
        <p>
          A conditional PDF takes a cross-section of the joint at a fixed value of the conditioning
          variable. That slice is not a PDF by itself, so it is rescaled by its total mass.
        </p>
        <MathBlock math="f_{Y|X}(y \mid x) = \frac{f_{XY}(x,y)}{f_X(x)}" />
        <p>
          For a particular value of the conditioning variable, the result behaves exactly like an
          ordinary marginal PDF, and it integrates to 1.
        </p>
      </div>
    ),
    prerequisites: ['marginal-pdf-integrating-out'],
    chapterOrigin: 'ch6',
    category: 'probability',
  },
  {
    id: 'joint-independence-factorization',
    displayName: 'Independence via Factorization',
    shortDefinition: 'Two variables are independent exactly when their joint density equals the product of their marginal densities over the full support.',
    content: (
      <div className="space-y-2">
        <p>
          Independence means that knowing one variable tells you nothing about the other. The
          practical test compares the joint to the product of the marginals.
        </p>
        <MathBlock math="f_{XY}(x,y) = f_X(x)\, f_Y(y)" />
        <p>
          The test must hold on the whole support. A formula that factors can still fail independence
          if the allowed values of one variable depend on the other.
        </p>
      </div>
    ),
    prerequisites: ['marginal-pdf-integrating-out', 'joint-pdf-support'],
    chapterOrigin: 'ch6',
    category: 'probability',
  },
  {
    id: 'rv-function-distribution',
    displayName: 'Distribution of a Function of a Random Variable',
    shortDefinition: 'The distribution of a new random variable Y = h(X) formed by applying a function to a random variable X with a known distribution.',
    content: (
      <div className="space-y-2">
        <p>
          Given a random variable X with a known distribution, a new variable Y = h(X) has a
          distribution determined by X and by h. Functions of random variables are the building
          blocks of statistics, because a statistic such as the sample mean is a function of the data.
        </p>
        <p>
          The method you use depends on whether X is discrete or continuous, whether there is one
          variable or a vector, and whether h can be inverted. Many different functions can produce
          the same target distribution.
        </p>
      </div>
    ),
    prerequisites: [],
    chapterOrigin: 'ch6',
    category: 'probability',
  },
]

export const formulas: FormulaEntry[] = [
  {
    name: 'Normalization of a joint PDF',
    tex: '\\iint f_{XY}(x,y)\\, dx\\, dy = 1',
    chapter: 'Ch 6',
    note: 'Integrate over the support only; the density is zero elsewhere.',
  },
  {
    name: 'Marginal PDF from a joint PDF',
    tex: 'f_X(x) = \\int f_{XY}(x,y)\\, dy',
    chapter: 'Ch 6',
    note: 'For discrete variables, replace the integral with a sum over y.',
  },
  {
    name: 'Conditional PDF',
    tex: 'f_{Y|X}(y \\mid x) = \\frac{f_{XY}(x,y)}{f_X(x)}',
    chapter: 'Ch 6',
    note: 'Slice the joint at fixed x and divide by the marginal to rescale.',
  },
  {
    name: 'Independence by factorization',
    tex: 'f_{XY}(x,y) = f_X(x)\\, f_Y(y)',
    chapter: 'Ch 6',
    note: 'Must hold over the full support, not just on the formula.',
  },
]

export const caseStudies: CaseStudy[] = [
  {
    title: 'Tennis Unforced Errors: Marginals Hide the Association',
    chapter: 'Ch 6',
    summary: 'The lecturer and Esther compare their unforced errors per game in tennis. The joint PMF has most of its mass where both players make few errors or both make many. The marginals are 3/8, 5/16, 5/32, 7/64 and 3/64 for 0 through 4 errors, and they are the same for both players because the joint is symmetric.',
    takeaway: 'Marginals describe how often each player errs, but only the joint distribution shows that the two players errors move together.',
  },
  {
    title: 'Naproxen and Acetaminophen: A Factorized Joint Density',
    chapter: 'Ch 6',
    summary: 'The lecturer takes one tablet of naproxen and one of acetaminophen for a headache. X and Y are the effective periods of the two drugs. The slides give a joint density of the form 2 exp(−(x+y)) for x, y ≥ 0, which factors into a function of x times a function of y, so the lecture concludes the two are independent.',
    takeaway: 'When the support is a rectangle and the density factors, independence can be verified quickly. The constant should still be checked, since the printed form integrates to 2 rather than 1.',
  },
]
