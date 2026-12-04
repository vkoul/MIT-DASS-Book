import type { QuizQuestion, Flashcard, ConceptDefinition, FormulaEntry, CaseStudy } from '../types'
import { MathBlock } from '../../components/content/MathBlock'

export const quiz: QuizQuestion[] = [
  {
    id: 'ch5-q1',
    question: 'A histogram is best described as:',
    options: [
      { id: 'a', text: 'An exact measurement of the probability density function' },
      { id: 'b', text: 'A rough estimate of a continuous variable\'s density, made by counting observations in equal-size bins' },
      { id: 'c', text: 'A plot of the cumulative distribution function' },
      { id: 'd', text: 'A table of the mean and variance of a variable' },
    ],
    correctId: 'b',
    explanation: 'A histogram bins the data and counts the observations in each bin, which gives a rough estimate of the density. Option a is wrong because a histogram is only an estimate, and its look depends on the bin choice. Option c describes a different object, the cumulative plot. Option d lists summary statistics rather than showing the shape of the distribution.',
  },
  {
    id: 'ch5-q2',
    question: 'In a kernel density estimate, what does the bandwidth h control?',
    options: [
      { id: 'a', text: 'The number of bins, as in a histogram' },
      { id: 'b', text: 'The total number of observations used' },
      { id: 'c', text: 'How smooth the estimate is: a small h gives a squiggly curve, and a large h can hide important features' },
      { id: 'd', text: 'Whether the kernel is normal or Epanechnikov' },
    ],
    correctId: 'c',
    explanation: 'The bandwidth sets how far each observation\'s bump spreads, so it controls smoothness. Too small and the estimate follows every observation; too large and real features are smoothed away. Option a confuses KDE with histograms, which have no bandwidth. Option d is a separate choice: the kernel shape, not the bandwidth.',
  },
  {
    id: 'ch5-q3',
    question: 'Why does the lecture suggest that CDFs are often more convenient than densities for comparing two distributions?',
    options: [
      { id: 'a', text: 'A CDF shows probabilities as areas, which are easier to compare' },
      { id: 'b', text: 'On a CDF, probabilities are vertical distances, which the eye compares more easily than areas, and dominance shows up as one curve staying on one side of the other' },
      { id: 'c', text: 'A CDF always has a single peak, so two of them can be overlaid' },
      { id: 'd', text: 'A CDF needs fewer observations to be drawn' },
    ],
    correctId: 'b',
    explanation: 'The lecture states that the eye compares distances more easily than areas, and that first-order stochastic dominance is easy to see on two CDFs. Option a reverses the point, since densities show probability as area. Option c mixes up the shape of a CDF with the shape of a density, and a CDF is not unimodal. Option d is not a property the lecture discusses.',
  },
  {
    id: 'ch5-q4',
    question: 'In the kernel density estimator, f-hat(x) = (1 / (nh)) times the sum over i of K((x - x_i) / h), what must be true of the kernel K?',
    options: [
      { id: 'a', text: 'It takes only positive integer values' },
      { id: 'b', text: 'It is non-negative, integrates to one, has mean zero, and is typically bell shaped' },
      { id: 'c', text: 'It must be a uniform distribution over the range of the data' },
      { id: 'd', text: 'It must equal the number of bins in a histogram' },
    ],
    correctId: 'b',
    explanation: 'The lecture defines the kernel as a non-negative function that integrates to one and has mean zero, typically bell shaped. Option a is wrong because the kernel is continuous, not integer valued. Option c is wrong because a uniform kernel is one possible choice, not a requirement. Option d has no connection to the kernel at all.',
  },
  {
    id: 'ch5-q5',
    question: 'A researcher plots the distance from the baseline of every shot, and separately the distance from the sideline, using two one-dimensional histograms that both look unremarkable. Why might a two-dimensional histogram of the joint locations reveal a concentration at the 3-point line that the separate plots did not show?',
    options: [
      { id: 'a', text: 'Separate histograms always contain less data than a joint histogram' },
      { id: 'b', text: 'Each one-dimensional histogram averages over the other coordinate, so a concentration at a specific combination of the two distances can disappear, while a joint histogram keeps that combination' },
      { id: 'c', text: 'The 3-point line is only visible on a CDF, not on any histogram' },
      { id: 'd', text: 'Joint histograms automatically correct for which shots were taken' },
    ],
    correctId: 'b',
    explanation: 'A marginal, one-variable histogram collapses one coordinate, so structure that exists only in the combination of distances can be hidden. A two-dimensional histogram keeps both coordinates, which is why the lecture says the bunching at the 3-point line becomes clear. Option a is wrong because the same observations are used either way. Option c is wrong because the lecture uses a joint histogram for this. Option d is wrong because a joint histogram does not adjust for shot selection.',
  },
]

export const flashcards: Flashcard[] = [
  {
    front: 'What is a histogram an estimate of, and how is it built?',
    back: 'A histogram estimates the density of a continuous variable. Split the range into bins, count the m_i observations in each bin, and set each bar height to m_i divided by (n times the bin width h_i). The bar area is then the relative frequency m_i/n, not the height alone.',
    chapter: 'ch5',
  },
  {
    front: 'If a histogram has n observations and bin counts m_1 to m_k, what identity must hold?',
    back: 'The counts add up to the total: n equals the sum of m_i for i from 1 to k. Dividing each count by n gives the proportion of cases in each bin.',
    chapter: 'ch5',
  },
  {
    front: 'Why does changing the bin width change the look of a histogram of the same data?',
    back: 'Bin width decides how observations are grouped. The lecture shows the Bihar height data with bin widths of 5, 10, 20 and 50 centimeters, and the picture changes a lot, so the bin width is a choice that shapes what you see.',
    chapter: 'ch5',
  },
  {
    front: 'What does kernel density estimation improve on compared with a histogram?',
    back: 'It produces a smooth estimate of the density rather than a bumpy step shape tied to fixed bin edges. At each point it takes a weighted average of how frequent nearby observations are.',
    chapter: 'ch5',
  },
  {
    front: 'What properties does the kernel K in a KDE need to have?',
    back: 'The kernel is a non-negative function that integrates to one and has mean zero. It is typically bell shaped, and the Epanechnikov and normal kernels are common choices.',
    chapter: 'ch5',
  },
  {
    front: 'What does the bandwidth h control, and what happens when it is too small or too large?',
    back: 'The bandwidth controls smoothness. If h is too small, the estimate is squiggly because it follows each observation. If h is too large, the estimate misses important features of the distribution.',
    chapter: 'ch5',
  },
  {
    front: 'What does a cumulative histogram show at a given bin?',
    back: 'It shows the number or frequency of cases that are smaller than or equal to the value at that bin. Plotting these values gives an empirical CDF, which can also be smoothed, for example with the ecdf function in R.',
    chapter: 'ch5',
  },
  {
    front: 'Why are CDFs often easier than densities for comparing two distributions?',
    back: 'On a CDF, probability is shown as vertical distance, and the eye compares distances more easily than areas. Two CDFs on the same axes make the comparison direct.',
    chapter: 'ch5',
  },
  {
    front: 'What is first-order stochastic dominance, and what does the lecture conclude about US and Bihar women\'s heights?',
    back: 'Distribution A dominates B when, for every value t, the probability that A is at most t is no larger than the probability that B is at most t. The lecture concludes that the US height distribution dominates the Bihar height distribution, so US women tend to be taller.',
    chapter: 'ch5',
  },
  {
    front: 'What can a joint two-variable histogram show that two separate one-variable histograms cannot?',
    back: 'It keeps both coordinates together, so it can show a concentration at a specific combination of values. The lecture shows shot locations on a court, where the joint histogram reveals bunching at the 3-point line that the separate distance plots did not make clear.',
    chapter: 'ch5',
  },
]

export const concepts: ConceptDefinition[] = [
  {
    id: 'exploratory-data-analysis',
    displayName: 'Exploratory Data Analysis',
    shortDefinition: 'Exploratory data analysis (EDA) is the practice of looking at data with simple graphs and summaries to understand its distribution before modeling it.',
    content: (
      <div className="space-y-2">
        <p>
          Exploratory data analysis means examining a variable with simple tools before fitting any model.
          The aim is to see where values concentrate, how spread out they are, whether the shape is symmetric
          or skewed, and whether anything looks unusual.
        </p>
        <p>
          The lecture&apos;s main tools are histograms, kernel density estimates, CDFs, boxplots, and two-variable
          (joint) histograms. Each one reveals a different aspect of the same data.
        </p>
      </div>
    ),
    prerequisites: [],
    chapterOrigin: 'ch5',
    category: 'fundamentals',
  },
  {
    id: 'histogram-binning',
    displayName: 'Histogram and Binning',
    shortDefinition: 'A histogram splits the range of a variable into bins and counts the observations in each bin, giving a rough picture of its density.',
    content: (
      <div className="space-y-2">
        <p>
          A histogram divides the range of a continuous variable into bins, usually of equal width, and draws a bar
          for each bin whose height is the number of observations in it. Dividing the counts by the total gives
          the proportion in each bin.
        </p>
        <p>With n observations and k bins, where m_i is the count in bin i, the counts add up to the total:</p>
        <MathBlock math="n = \sum_{i=1}^{k} m_i" />
        <p>
          The bin width is a choice. Narrow bins can look noisy and wide bins can hide shape, so the same data can
          produce quite different pictures.
        </p>
      </div>
    ),
    prerequisites: [],
    chapterOrigin: 'ch5',
    category: 'data',
  },
  {
    id: 'kernel-density-estimation',
    displayName: 'Kernel Density Estimation',
    shortDefinition: 'Kernel density estimation (KDE) is a non-parametric way to estimate a probability density by averaging smooth kernels centered on each observation.',
    content: (
      <div className="space-y-2">
        <p>
          KDE extends the histogram idea. Instead of counting observations in fixed bins, it places a smooth bump
          (the kernel) on each observation and adds them up, so the estimate is continuous. Given a sample
          x_1 to x_n and bandwidth h, the estimator is:
        </p>
        <MathBlock math="\hat{f}_h(x) = \frac{1}{nh}\sum_{i=1}^{n} K\left(\frac{x - x_i}{h}\right)" />
        <p>
          The kernel K is non-negative, integrates to one, has mean zero, and is typically bell shaped.
          The bandwidth h sets how wide each bump is.
        </p>
      </div>
    ),
    prerequisites: ['histogram-binning'],
    chapterOrigin: 'ch5',
    category: 'statistics',
  },
  {
    id: 'kernel-bandwidth',
    displayName: 'Kernel Bandwidth',
    shortDefinition: 'The bandwidth is the smoothing parameter of a kernel density estimate: too small gives a squiggly curve, too large hides real features.',
    content: (
      <div className="space-y-2">
        <p>
          The bandwidth h controls how much the kernel density estimate is smoothed. Small values let the curve
          follow individual observations, which makes it squiggly. Large values average over wide regions and can
          miss important features of the distribution.
        </p>
        <p>
          The lecture describes the optimal bandwidth as the one that minimizes mean squared error, balancing those
          two errors. R&apos;s default rule-of-thumb bandwidth (nrd0) is a practical starting point for most work.
        </p>
      </div>
    ),
    prerequisites: ['kernel-density-estimation'],
    chapterOrigin: 'ch5',
    category: 'statistics',
  },
  {
    id: 'empirical-cdf',
    displayName: 'Empirical CDF',
    shortDefinition: 'The empirical CDF gives, for each value t, the share of observations that are less than or equal to t.',
    content: (
      <div className="space-y-2">
        <p>
          A cumulative distribution function (CDF) gives the probability that a variable is at most t. The empirical
          version uses the sample: it is the fraction of observations that do not exceed t. A cumulative histogram
          is a binned version of this idea.
        </p>
        <MathBlock math="\hat{F}_n(t) = \frac{1}{n}\sum_{i=1}^{n} \mathbf{1}\{x_i \le t\}" />
        <p>
          On a CDF, probability appears as vertical distance, and the density appears as slope. This makes CDFs
          convenient for comparing distributions.
        </p>
      </div>
    ),
    prerequisites: ['exploratory-data-analysis'],
    chapterOrigin: 'ch5',
    category: 'statistics',
  },
  {
    id: 'stochastic-dominance',
    displayName: 'Stochastic Dominance',
    shortDefinition: 'Distribution A first-order stochastically dominates B when A is less likely than B to be at or below every value, so one CDF lies on one side of the other.',
    content: (
      <div className="space-y-2">
        <p>
          Stochastic dominance is a way of ranking two distributions by their CDFs. If, for every value t, the
          probability that A is at most t is no larger than the probability that B is at most t, then A dominates B.
          Graphically, the CDF of A lies on or below the CDF of B everywhere.
        </p>
        <MathBlock math="P(X_A \le t) \le P(X_B \le t) \quad \text{for every } t" />
        <p>
          In the lecture, the US women&apos;s height distribution dominates the Bihar distribution, so US women tend to
          be taller. The comparison is easy to read because it is a vertical gap between two curves.
        </p>
      </div>
    ),
    prerequisites: ['empirical-cdf'],
    chapterOrigin: 'ch5',
    category: 'statistics',
  },
  {
    id: 'boxplot',
    displayName: 'Boxplot',
    shortDefinition: 'A boxplot summarizes a distribution with a box spanning the middle half of the data, a line for the median, and whiskers reaching toward the extremes.',
    content: (
      <div className="space-y-2">
        <p>
          A boxplot is a compact way to show the center and spread of a variable, and to compare several groups side
          by side. The line inside the box marks the median, the box spans the middle half of the observations, and
          the whiskers extend toward the more extreme values.
        </p>
        <p>
          The lecture uses boxplots of shot distance by player to compare the same groups shown earlier with CDFs.
        </p>
      </div>
    ),
    prerequisites: ['exploratory-data-analysis'],
    chapterOrigin: 'ch5',
    category: 'data',
  },
  {
    id: 'joint-distribution',
    displayName: 'Joint Distribution',
    shortDefinition: 'A joint distribution describes two or more variables together, so patterns that depend on their combination can be seen.',
    content: (
      <div className="space-y-2">
        <p>
          Separate, one-variable plots show each coordinate on its own. A joint distribution keeps the coordinates
          together. For two variables, a two-dimensional histogram counts observations in cells defined by both
          variables at once, and the picture is a map of where the data concentrate.
        </p>
        <p>
          In the lecture, shot locations are described by distance from the baseline and distance from the midline.
          The joint histogram of those two distances shows bunching at the 3-point line, which the separate plots did
          not make clear.
        </p>
      </div>
    ),
    prerequisites: ['histogram-binning'],
    chapterOrigin: 'ch5',
    category: 'data',
  },
]

export const formulas: FormulaEntry[] = [
  {
    name: 'Histogram count identity',
    tex: 'n = \\sum_{i=1}^{k} m_i',
    chapter: 'Ch 5',
    note: 'With n total observations, k bins, and m_i the count in bin i. Dividing each m_i by n gives the proportion in each bin.',
  },
  {
    name: 'Kernel density estimator',
    tex: '\\hat{f}_h(x) = \\frac{1}{nh}\\sum_{i=1}^{n} K\\left(\\frac{x - x_i}{h}\\right)',
    chapter: 'Ch 5',
    note: 'K is the kernel (non-negative, integrates to one, mean zero, typically bell shaped) and h > 0 is the bandwidth. Equivalent to averaging K_h(x - x_i) with K_h(u) = K(u/h)/h.',
  },
  {
    name: 'Empirical CDF',
    tex: '\\hat{F}_n(t) = \\frac{1}{n}\\sum_{i=1}^{n} \\mathbf{1}\\{x_i \\le t\\}',
    chapter: 'Ch 5',
    note: 'Standard definition: the fraction of the sample at or below t. The lecture discusses cumulative histograms and the smoothed ecdf in R.',
  },
  {
    name: 'Binomial approximated by a normal',
    tex: 'B(n,p) \\approx \\mathcal{N}\\big(np,\\; np(1-p)\\big)',
    chapter: 'Ch 5',
    note: 'The lecture states this for large n and p not too close to zero or one. It is used to motivate the bell shape of the height distribution.',
  },
]

export const caseStudies: CaseStudy[] = [
  {
    title: 'Women\'s Heights in Bihar and the United States',
    chapter: 'Ch 5',
    summary: 'The lecture plots histograms and then CDFs of female heights in Bihar and the United States. The CDFs make the comparison direct, and the US curve lies to the right, so the US distribution stochastically dominates the Bihar distribution.',
    takeaway: 'Plotting CDFs on the same axes turns a comparison of two distributions into a reading of vertical gaps, which makes dominance easy to see.',
  },
  {
    title: 'Shot Locations on a Basketball Court',
    chapter: 'Ch 5',
    summary: 'The lecture compares CDFs and boxplots of shot distance for Kevin Durant, LeBron James and Stephen Curry. It then considers shot locations in two dimensions, distance from the baseline and from the midline, and a joint histogram shows bunching at the 3-point line.',
    takeaway: 'Separate one-variable plots can hide structure that appears only in the joint distribution of two variables.',
  },
]
