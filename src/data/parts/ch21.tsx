import type { QuizQuestion, Flashcard, ConceptDefinition, FormulaEntry, CaseStudy } from '../types'
import { MathBlock } from '../../components/content/MathBlock'

export const quiz: QuizQuestion[] = [
  {
    id: 'ch21-q1',
    question: 'A bar chart shows two values, 100 and 104, on an axis that starts at 98. Roughly how much taller does the 104 bar look compared with the 100 bar?',
    options: [
      { id: 'a', text: 'About 1.04 times as tall' },
      { id: 'b', text: 'About 3 times as tall' },
      { id: 'c', text: 'About 4 times as tall' },
      { id: 'd', text: 'Exactly the same height' },
    ],
    correctId: 'b',
    explanation: 'With the baseline at 98, the bar lengths are 104 minus 98, which is 6, and 100 minus 98, which is 2. The perceived ratio is 6 divided by 2, which is 3. Option a is the true ratio, which the chart hides because the bars do not start at zero. Option c is wrong because 4 would require a different baseline and is not what these numbers produce. Option d is wrong because the bars differ in length by a factor of three.',
  },
  {
    id: 'ch21-q2',
    question: 'Two groups have sample means 10.0 and 10.3, each with a standard error of 0.1. What is the approximate 95% interval for the difference, using 1.96?',
    options: [
      { id: 'a', text: 'About 0.30 plus or minus 0.10' },
      { id: 'b', text: 'About 0.30 plus or minus 0.28, which is roughly 0.02 to 0.58' },
      { id: 'c', text: 'About 0.30 plus or minus 0.20, which is roughly 0.10 to 0.50' },
      { id: 'd', text: 'About 0.30 plus or minus 0.02, which is roughly 0.28 to 0.32' },
    ],
    correctId: 'b',
    explanation: 'The standard error of the difference is the square root of 0.1 squared plus 0.1 squared, which is the square root of 0.02, about 0.1414. Multiplying by 1.96 gives a half-width of about 0.277, so the interval is roughly 0.023 to 0.577. Option a uses one standard error without the sum of variances. Option c gives the wrong half-width because it ignores the exact combination. Option d treats the standard error as far too small, as if the two groups were one.',
  },
  {
    id: 'ch21-q3',
    question: 'Two groups each have a 95% interval, and the two intervals overlap. Which statement is most accurate?',
    options: [
      { id: 'a', text: 'The groups do not differ, because the intervals overlap' },
      { id: 'b', text: 'The difference cannot be estimated, because the intervals overlap' },
      { id: 'c', text: 'The overlap alone does not settle the question, so the interval for the difference itself should be drawn and checked' },
      { id: 'd', text: 'The intervals must be wrong, because two correct intervals never overlap' },
    ],
    correctId: 'c',
    explanation: 'The correct test of a difference uses the standard error of the difference, which is smaller than the simple sum of the two individual half-widths suggests. So two individual intervals can overlap while the difference is clearly non-zero. Option a is the common mistake that the module warns against. Option b is wrong because the difference is estimable from the two means. Option d is wrong because overlap is perfectly compatible with correct intervals.',
  },
  {
    id: 'ch21-q4',
    question: 'A chart encodes a value by the area of a circle. If the value doubles, by what factor should the radius change so that the area is exactly proportional to the value?',
    options: [
      { id: 'a', text: 'The radius should double, because area is proportional to radius' },
      { id: 'b', text: 'The radius should be multiplied by the square root of 2' },
      { id: 'c', text: 'The radius should be multiplied by 4' },
      { id: 'd', text: 'The radius should not change, because area does not depend on radius' },
    ],
    correctId: 'b',
    explanation: 'Area of a circle is pi times the radius squared. To double the area, the radius must grow by the square root of 2, since the square root of 2 squared is 2. Option a is tempting but wrong: doubling the radius quadruples the area, which exaggerates the change. Option c would multiply the area by 16. Option d ignores that area depends on the square of the radius.',
  },
  {
    id: 'ch21-q5',
    question: 'A categorical chart shows four groups as lines, distinguished only by red and green. Which change most directly improves accessibility for readers with colour vision deficiency?',
    options: [
      { id: 'a', text: 'Make the lines thicker, since thickness does not depend on colour' },
      { id: 'b', text: 'Add a second cue, such as a different line pattern or a direct label, so the groups are distinguishable without colour' },
      { id: 'c', text: 'Use a rainbow palette with more hues, so that the groups are easier to tell apart' },
      { id: 'd', text: 'Remove the legend, so that readers rely on the title alone' },
    ],
    correctId: 'b',
    explanation: 'The problem is that red and green are the only cue, and some readers cannot separate them. Adding a line pattern or a direct label gives a second cue that does not depend on hue, which is the standard fix. Option a helps a little but does not remove the reliance on colour for identifying groups. Option c makes the problem worse, because more similar hues are harder to separate. Option d removes information the reader needs.',
  },
]

export const flashcards: Flashcard[] = [
  {
    front: 'Why must bars usually start at zero?',
    back: 'Readers compare bar lengths. If the baseline is some L above zero, the eye reads (b minus L) over (a minus L) as the ratio, not b over a, so the visual ratio is distorted.',
    chapter: 'ch21',
  },
  {
    front: 'What is the perceived ratio when a bar chart has baseline L, with values a and b?',
    back: 'The perceived ratio is (b minus L) divided by (a minus L). It equals the true ratio b over a only when L is zero.',
    chapter: 'ch21',
  },
  {
    front: 'What is the standard error of a difference between two independent means?',
    back: 'The square root of the sum of the squared standard errors of the two means. Variances add for independent groups, not standard errors.',
    chapter: 'ch21',
  },
  {
    front: 'What is the approximate 95% interval for a difference in means?',
    back: 'The estimated difference plus or minus 1.96 times the standard error of the difference, using the normal approximation. For small samples a t quantile replaces 1.96.',
    chapter: 'ch21',
  },
  {
    front: 'Do overlapping individual 95% intervals imply no clear difference?',
    back: 'No. The difference can be clearly non-zero even when individual intervals overlap. Draw and check the interval for the difference itself.',
    chapter: 'ch21',
  },
  {
    front: 'What is the estimand, estimator and estimate in a comparison of two group means?',
    back: 'The estimand is the true difference in population means. The estimator is the difference of sample means. The estimate is the number from one particular sample.',
    chapter: 'ch21',
  },
  {
    front: 'If a value doubles and is encoded by circle area, how should the radius change?',
    back: 'The radius should be multiplied by the square root of 2. Doubling the radius would quadruple the area and exaggerate the change.',
    chapter: 'ch21',
  },
  {
    front: 'What is a sequential colour scheme best used for?',
    back: 'Ordered values that run from low to high, such as counts or rates, shown by a single hue that moves from light to dark.',
    chapter: 'ch21',
  },
  {
    front: 'What does a diverging colour scheme need that a sequential scheme does not?',
    back: 'A meaningful neutral midpoint, such as zero change or a reference value, with contrasting colours for values above and below it.',
    chapter: 'ch21',
  },
  {
    front: 'What is the winners curse in a ranked bar chart without intervals?',
    back: 'The highest-ranked estimate tends to overstate its true value when the estimates are noisy. With 20 groups of equal true means and standard error 0.2, the top estimate is typically about 0.37 above the truth.',
    chapter: 'ch21',
  },
]

export const concepts: ConceptDefinition[] = [
  {
    id: 'viz-honest-comparison',
    displayName: 'Honest Comparison',
    shortDefinition: 'A chart is honest when the visual channel it uses faithfully represents the quantity being compared.',
    content: (
      <p>
        A chart asserts something through its visual channels. Length encodes value only from a zero baseline,
        area encodes value only when proportional, and position encodes value on a scale that must be labelled.
        When a channel misrepresents the quantity, the reader is misled even if the numbers are correct.
        <MathBlock inline math="\text{perceived ratio} = (b - L)/(a - L)" />.
      </p>
    ),
    prerequisites: [],
    chapterOrigin: 'ch21',
    category: 'visualization',
  },
  {
    id: 'viz-baseline-and-scale',
    displayName: 'Baseline and Scale',
    shortDefinition: 'The zero baseline rule for bars, and the labelled-scale rule for points and lines.',
    content: (
      <p>
        Bars carry an obligation to start at zero because the reader judges length. Dot plots and line charts
        carry no such obligation, because the reader judges position, but the scale must be labelled so that the
        reader can see how narrow it is. Dual axes and truncated scales need a stated reason, or they should be
        avoided.
      </p>
    ),
    prerequisites: ['viz-honest-comparison'],
    chapterOrigin: 'ch21',
    category: 'visualization',
  },
  {
    id: 'viz-uncertainty-display',
    displayName: 'Uncertainty Display',
    shortDefinition: 'Showing the interval for the quantity being compared, with the caption stating what the interval is.',
    content: (
      <p>
        An estimate shown without an interval invites the reader to treat it as exact. The interval for the
        difference, computed as the difference plus or minus 1.96 times the standard error of the difference, shows
        the uncertainty about the comparison itself. Standard deviations, standard errors and confidence intervals
        are different quantities, and the caption must say which one is shown.
      </p>
    ),
    prerequisites: ['viz-honest-comparison'],
    chapterOrigin: 'ch21',
    category: 'inference',
  },
  {
    id: 'viz-accessible-colour',
    displayName: 'Accessible Colour',
    shortDefinition: 'Choosing sequential, diverging or categorical palettes that remain readable in greyscale and for colour vision deficiency.',
    content: (
      <p>
        Match the palette to the data type: sequential for ordered values, diverging for values around a meaningful
        midpoint, categorical for unordered groups. Pair colour with a second cue such as line pattern, shape or a
        direct label, and check that the chart still works in greyscale.
      </p>
    ),
    prerequisites: [],
    chapterOrigin: 'ch21',
    category: 'visualization',
  },
  {
    id: 'viz-winners-curse-display',
    displayName: 'Winners Curse in Displays',
    shortDefinition: 'Ranked noisy estimates shown without intervals overstate the top-ranked item.',
    content: (
      <p>
        When many noisy estimates are sorted and the top one is highlighted, the top estimate is typically above its
        true value. With 20 groups of identical true means and standard error 0.2, the expected largest estimate is
        about 0.2 times 1.8675, which is approximately 0.37 above the common mean. Showing intervals for the ranked
        items makes the noise visible.
      </p>
    ),
    prerequisites: ['viz-uncertainty-display'],
    chapterOrigin: 'ch21',
    category: 'visualization',
  },
]

export const formulas: FormulaEntry[] = [
  {
    name: 'Perceived ratio under a non-zero baseline',
    tex: '\\text{perceived ratio} = \\frac{b - L}{a - L}',
    chapter: 'Ch 21',
    note: 'Bar lengths are proportional to value minus the baseline L. The ratio equals the true ratio b over a only when L is zero.',
  },
  {
    name: '95% interval for a difference in means',
    tex: '\\hat{\\delta} \\pm 1.96 \\sqrt{s_A^2 + s_B^2}',
    chapter: 'Ch 21',
    note: 's_A and s_B are standard errors of the two means. Use a t quantile for small samples.',
  },
  {
    name: 'Area scaling for a circle encoding',
    tex: '\\pi r^2 \\propto v \\quad\\Rightarrow\\quad r \\propto \\sqrt{v}',
    chapter: 'Ch 21',
    note: 'Area must be proportional to value. Doubling the radius quadruples the area.',
  },
]

export const caseStudies: CaseStudy[] = [
  {
    title: "Minard's map of Napoleon's 1812 Russian campaign",
    chapter: 'Ch 21',
    summary: "Charles Joseph Minard's 1869 graphic draws the width of the army's route to represent the number of soldiers, and links it to position, direction and temperature on one picture. It is widely cited as an example of a dense graphic that keeps its main quantity honest.",
    takeaway: 'Several variables can share one picture when each is given its own faithful visual channel, and the main quantity is not distorted to make the rest fit.',
  },
  {
    title: 'Hypothetical: a budget bar chart on a truncated axis',
    chapter: 'Ch 21',
    summary: 'HYPOTHETICAL. A council presents two budget items of 100 and 104 on an axis starting at 98. The bars look roughly three times different, while the true difference is four percent.',
    takeaway: 'Compute the perceived ratio from the drawn axis before presenting a bar chart. Starting the bars at zero, or switching to a dot plot with intervals, removes the distortion.',
  },
]
