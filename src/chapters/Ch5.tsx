import { ChapterLayout } from '../components/content/ChapterLayout'
import { MathBlock } from '../components/content/MathBlock'
import { ExpandableReading } from '../components/content/ExpandableReading'
import { KeyTakeaways } from '../components/content/KeyTakeaways'
import { DecisionScenario } from '../components/content/DecisionScenario'
import { QuizSection } from '../components/content/QuizSection'
import { ConceptLink } from '../components/tooltip/ConceptLink'
import { ProblemSet } from '../components/content/ProblemSet'
import { ChapterBridge } from '../components/content/ChapterBridge'
import { RunningCase } from '../components/content/RunningCase'
import { datasetStats as S } from '../data/datasets/stats'

export default function Ch5() {
  return (
    <ChapterLayout title="Exploratory Data Analysis" subtitle="Lecture 5">

      {/* ── Learning Objectives ── */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-r-lg">
        <h3 className="font-semibold text-blue-800 dark:text-blue-200">Learning Objectives</h3>
        <ul className="list-disc list-inside text-sm text-blue-700 dark:text-blue-300 mt-2 space-y-1">
          <li>Explain why we look at data with pictures before we model it</li>
          <li>Describe what a histogram shows and how bin width changes its appearance</li>
          <li>Understand how a kernel density estimate smooths a histogram, and the role of the bandwidth</li>
          <li>Recognize basic shape features of a distribution, such as unimodal, symmetric and thin-tailed</li>
          <li>Use cumulative distribution functions (CDFs) to compare two distributions and spot stochastic dominance</li>
          <li>Read boxplots and two-dimensional (joint) histograms to see patterns that a single summary can hide</li>
        </ul>
      </div>

      <ChapterBridge
        builtOn={[
          { to: '/ch3', label: 'Ch 3: Random Variables and Joint Distributions', why: 'Histograms and kernel estimates are data-based estimates of the PDF, and the empirical CDF estimates the CDF defined there.' },
          { to: '/ch4', label: 'Ch 4: Data Sources', why: 'What a plot shows depends on who is in the data, for example which households refused to report income.' },
        ]}
        leadsTo={[
          { to: '/ch15', label: 'Ch 15: Nonparametric Regression', why: 'The kernel and bandwidth ideas return, applied to a conditional mean instead of a density.' },
          { to: '/ch21', label: 'Ch 21: Visualization and Communication', why: 'The same habits (labels, honest scales, comparing whole distributions) become rules for presenting results.' },
        ]}
      />

      {/* ── 1. Look at the Data First ── */}
      <h2>Let&apos;s Look at the Data First</h2>

      <p>
        Before we estimate a regression or run a test, the lecture argues that we should
        simply look at our data. This habit is called <strong><ConceptLink conceptId="exploratory-data-analysis">exploratory data analysis</ConceptLink></strong>
        (EDA). The goal is to see where the values of a variable concentrate, how spread out
        they are, whether the distribution is symmetric, and whether anything looks unusual.
      </p>

      <p>
        The lecture&apos;s roadmap is short: plotting histograms, plotting kernel density
        estimates, comparing two or more distributions, plotting estimates of CDFs, and looking
        at bivariate distributions. We will follow the same order.
      </p>

      <p>
        The lecture uses R. Graphics come from <em>ggplot2</em>, which follows the &ldquo;grammar
        of graphics&rdquo;: you specify the data, an aesthetic mapping from variables to visual
        properties, and a geometry function that draws the marks. Data manipulation uses the
        tidyverse and dplyr. The exact code is not needed to understand the ideas, which is
        what we focus on here.
      </p>

      {/* ── 2. Histograms ── */}
      <h2>Histograms: Counting Observations in Bins</h2>

      <p>
        A <strong>histogram</strong> is a rough estimate of the probability distribution
        function of a continuous variable. We build it in two steps. First we split the range of
        the variable into <ConceptLink conceptId="histogram-binning">bins</ConceptLink>, typically
        of equal size. Second, we count how many observations fall into each bin. For each bin we
        draw a rectangle whose height is proportional to that count.
      </p>

      <p>
        Formally, let <MathBlock inline math="n" /> be the total number of observations and{' '}
        <MathBlock inline math="k" /> the number of bins, and let <MathBlock inline math="m_i" />{' '}
        be the count in bin <MathBlock inline math="i" />. The counts add up to the total:
      </p>

      <MathBlock math="n = \sum_{i=1}^{k} m_i" />

      <p>
        Dividing each count by <MathBlock inline math="n" /> gives the <strong>relative
        frequency</strong> of each bin, <MathBlock inline math="m_i / n" />. This is the
        estimated probability that a random observation falls in bin <MathBlock inline math="i" />.
        It is <em>not</em> a density. A histogram's <em>height</em> is a density only after we
        also divide by the bin width <MathBlock inline math="h_i" />:
      </p>

      <MathBlock math="\text{height}_i = \frac{m_i}{n\,h_i}, \qquad \text{area}_i = \text{height}_i \times h_i = \frac{m_i}{n}" />

      <p>
        Because each bar's area equals its relative frequency, and the relative frequencies sum to
        one, the total area is one. When all bins have the same width, the two scales differ only
        by a constant factor, which is why the bar shapes look the same. With unequal widths the
        bars must be scaled by height, not by count, or wide bins will look too important.
      </p>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: in a density histogram, area is probability.</p>
        <ul className="list-disc list-inside text-sm text-sky-900 dark:text-sky-100 mt-2 space-y-1">
          <li><strong>Picture.</strong> Think of each observation as a block of sand of weight <MathBlock inline math="1/n" />. Pour the blocks into their bins and spread each bin&apos;s sand evenly across its width. The height of the sand is the density.</li>
          <li><strong>Why it works.</strong> Height times width is <MathBlock inline math="\frac{m_i}{n h_i}\cdot h_i = \frac{m_i}{n}" />, the share of observations in the bin, so the total area is always 1, whatever the bins.</li>
          <li><strong>Common mistake.</strong> Plotting counts with unequal bins. With 5 observations in <MathBlock inline math="[0,1)" /> and 5 in <MathBlock inline math="[1,3)" />, two count bars of height 5 hide that the wider bin is half as dense (heights 0.5 and 0.25).</li>
        </ul>
      </div>

      <p>
        The lecture&apos;s first example is women&apos;s height in Bihar. The histogram has height
        in centimeters on the horizontal axis, and the count of women in each bin on the vertical
        axis, reaching about 1,500 in the tallest bins. The lecture first shows a default plot
        that is hard to read, then a cleaned-up version with a clear title and labeled axes.
        A good figure is mostly about good labels and sensible choices.
      </p>

      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-3">Worked Example: Building a Histogram (Illustrative, hypothetical numbers)</p>
        <p className="text-sm">
          Suppose nine women have the following heights in centimeters:
          143, 147, 152, 158, 161, 166, 171, 178, 183. Use bins of width 10, starting at 140.
        </p>
        <ul className="list-disc list-inside space-y-1 mt-2 ml-2 text-sm">
          <li>140 to 149: 143 and 147 gives <MathBlock inline math="m_1 = 2" /></li>
          <li>150 to 159: 152 and 158 gives <MathBlock inline math="m_2 = 2" /></li>
          <li>160 to 169: 161 and 166 gives <MathBlock inline math="m_3 = 2" /></li>
          <li>170 to 179: 171 and 178 gives <MathBlock inline math="m_4 = 2" /></li>
          <li>180 to 189: 183 gives <MathBlock inline math="m_5 = 1" /></li>
        </ul>
        <p className="text-sm mt-3">
          The counts sum to <MathBlock inline math="2+2+2+2+1 = 9 = n" />, as the identity requires.
          Dividing by <MathBlock inline math="n = 9" /> gives relative frequencies of about 0.22,
          0.22, 0.22, 0.22 and 0.11, which sum to 1. These are bin probabilities, not densities.
        </p>
        <p className="text-sm mt-3">
          The density height uses the bin width <MathBlock inline math="h = 10" /> as well:
          <MathBlock math="\text{height}_1 = \text{height}_2 = \text{height}_3 = \text{height}_4 = \frac{2}{9 \cdot 10} = \frac{2}{90}, \qquad \text{height}_5 = \frac{1}{90}" />
          Each bar's area is its relative frequency (for example <MathBlock inline math="\tfrac{2}{90} \times 10 = \tfrac{2}{9}" />), so the total area is one.
        </p>
        <p className="text-sm mt-3">
          <strong>Unequal bins.</strong> Suppose ten observations fall in <MathBlock inline math="[0,1)" />
          (5 observations) and <MathBlock inline math="[1,3)" /> (5 observations). The widths are 1 and 2.
          The density heights are <MathBlock inline math="\frac{5}{10 \cdot 1} = 0.5" /> and{' '}
          <MathBlock inline math="\frac{5}{10 \cdot 2} = 0.25" />. The areas are
          <MathBlock inline math="0.5 \times 1 = 0.5" /> and <MathBlock inline math="0.25 \times 2 = 0.5" />:
          equal, as they should be, even though the first bar is twice as tall. Plotting raw counts
          would make the two bins look equally dense, although the wider bin spreads its five
          observations over twice the range.
        </p>
      </div>

      <ExpandableReading title="Playing with the bins">
        <p>
          The lecture shows the same Bihar height data with bin widths of 5, 10, 20 and 50
          centimeters. The picture changes a lot with that one choice. Here is the general
          intuition behind what we see: very narrow bins hold only a few observations each, so
          the shape looks noisy, while very wide bins can merge features that are really
          distinct.
        </p>
        <p className="mt-2">
          There is no single correct bin width. A histogram is a summary that depends on a
          choice you make, and the next section shows a way to smooth that choice away.
        </p>
      </ExpandableReading>

      {/* ── 3. Kernel Density Estimation ── */}
      <h2>Kernel Density Estimation: A Smoother Picture</h2>

      <p>
        Histograms are useful but a little bumpy, and their shape depends on where the bin edges
        fall. <strong><ConceptLink conceptId="kernel-density-estimation">Kernel density estimation</ConceptLink></strong>{' '}
        (KDE) is a non-parametric way to estimate the probability density function of a random
        variable. It can be thought of as a straightforward extension of the histogram: instead
        of counting observations in fixed bins, at each point we take a weighted average of how
        frequent nearby observations are.
      </p>

      <p>
        Let <MathBlock inline math="x_1, x_2, \ldots, x_n" /> be an independent and identically
        distributed sample from a distribution with an unknown density <MathBlock inline math="f" />.
        The kernel density estimator is:
      </p>

      <MathBlock math="\hat{f}_h(x) = \frac{1}{n}\sum_{i=1}^{n} K_h(x - x_i) = \frac{1}{nh}\sum_{i=1}^{n} K\left(\frac{x - x_i}{h}\right)" />

      <p>
        Here <MathBlock inline math="K" /> is the <strong><ConceptLink conceptId="kernel-density-estimation">kernel</ConceptLink></strong>,
        a non-negative function that integrates to one and has mean zero. It is typically
        bell shaped. The number <MathBlock inline math="h > 0" /> is the bandwidth. Each observation
        contributes a small bump centered on its own value, and the estimate is the sum of those
        bumps, scaled so that the total area is one.
      </p>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: a KDE is a pile of small hills, one per observation.</p>
        <ul className="list-disc list-inside text-sm text-sky-900 dark:text-sky-100 mt-2 space-y-1">
          <li><strong>Picture.</strong> Put a small hill of area <MathBlock inline math="1/n" /> on top of each data point and add up the heights. Where points crowd together, hills stack into a peak; in gaps, the curve sinks.</li>
          <li><strong>Why it works.</strong> Each term <MathBlock inline math="\tfrac1h K\big(\tfrac{x - x_i}{h}\big)" /> is itself a density centered at <MathBlock inline math="x_i" /> with spread set by <MathBlock inline math="h" /> (substitute <MathBlock inline math="u = (x - x_i)/h" />). An average of densities is a density, so the area is 1.</li>
          <li><strong>Common mistake.</strong> Treating the shape as a fact about the data when it is partly a fact about <MathBlock inline math="h" />. For the points 2, 3, 6 with an Epanechnikov kernel, <MathBlock inline math="h = 2" /> shows two modes (with a dip at 4.5), while a large <MathBlock inline math="h" /> merges them into one hump. See the <ConceptLink conceptId="kernel-bandwidth">bandwidth</ConceptLink> trade-off below.</li>
        </ul>
      </div>

      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-3">Worked Example: One Point of a KDE (Illustrative, hypothetical numbers)</p>
        <p className="text-sm">
          Take three heights, <MathBlock inline math="x_1 = 150" />, <MathBlock inline math="x_2 = 160" />{' '}
          and <MathBlock inline math="x_3 = 170" /> cm, with bandwidth <MathBlock inline math="h = 10" />.
          Use the standard normal kernel <MathBlock inline math="K(u) = \frac{1}{\sqrt{2\pi}} e^{-u^2/2}" />.
          To estimate the density at <MathBlock inline math="x = 160" />:
        </p>
        <ul className="list-disc list-inside space-y-1 mt-2 ml-2 text-sm">
          <li><MathBlock inline math="K\left(\frac{160-150}{10}\right) = K(1) \approx 0.242" /></li>
          <li><MathBlock inline math="K\left(\frac{160-160}{10}\right) = K(0) \approx 0.399" /></li>
          <li><MathBlock inline math="K\left(\frac{160-170}{10}\right) = K(-1) \approx 0.242" /></li>
        </ul>
        <p className="text-sm mt-3">
          The sum is about 0.883. Dividing by <MathBlock inline math="nh = 3 \times 10 = 30" /> gives{' '}
          <MathBlock inline math="\hat{f}_{10}(160) \approx 0.029" /> per centimeter. The
          observation at 160 contributes the most because it is closest.
        </p>
      </div>

      <ExpandableReading title="Choosing the kernel and the bandwidth">
        <p>
          The lecture names two choices. The kernel function can be the Epanechnikov kernel or
          the normal kernel; both are common. The bandwidth matters much more. If the bandwidth
          is too small, the estimate is squiggly because it follows every individual observation.
          If it is too large, the estimate misses important features of the distribution.
        </p>
        <p className="mt-2">
          The lecture describes the optimal bandwidth as the one that minimizes the mean squared
          error, which balances those two kinds of error. R&apos;s default bandwidth for{' '}
          <em>density</em>, called <em>nrd0</em>, is a rule-of-thumb choice that the lecture says
          should suit most applications well.
        </p>
        <p className="mt-2">
          The lecture also varies the bandwidth on US female heights, with values of 1, 5, 10 and
          20. The curve goes from jagged at the smallest bandwidth to very smooth at the largest.
        </p>
        <p className="mt-2">
          The same trade-off returns in Chapter 15, where a kernel averages nearby values of an outcome to
          estimate a conditional mean, and the bandwidth again trades noise against hidden features.
        </p>
      </ExpandableReading>

      {/* ── 4. Shape of a Distribution ── */}
      <h2>Reading the Shape of a Distribution</h2>

      <p>
        Looking at the smooth US female height curve, the lecture asks what we see. It is
        <strong> unimodal</strong> (one peak), <strong>thin-tailed</strong> and{' '}
        <strong>symmetric</strong>. That shape reminds many students of the normal distribution.
      </p>

      <p>
        The connection goes back to the binomial distribution. For a binomial{' '}
        <MathBlock inline math="B(n, p)" />, with large <MathBlock inline math="n" /> and{' '}
        <MathBlock inline math="p" /> not too close to zero or one, the distribution is
        approximately normal:
      </p>

      <MathBlock math="B(n,p) \approx \mathcal{N}\big(np,\; np(1-p)\big)" />

      <p>
        The mean is <MathBlock inline math="np" /> and the variance is{' '}
        <MathBlock inline math="np(1-p)" />. The lecture promises to return to the normal
        distribution in detail later, because many random variables can conveniently be assumed
        to be normal.
      </p>

      <ExpandableReading title="Should human heights be normally distributed?">
        <p>
          Height in a particular population is a canonical example in textbooks, and the picture
          above looks roughly normal. But the lecture asks us to question that. Why should heights
          follow a normal distribution, and when might they not? The lecture defers the answer
          until it has defined the normal distribution more formally and discussed where it comes
          from.
        </p>
        <p className="mt-2">
          The point to carry forward is that a smooth, bell-looking curve is evidence about shape,
          not proof of a particular mechanism. We should check the data rather than assume the
          shape.
        </p>
      </ExpandableReading>

      <p>
        Not every variable looks like height. Income is the standard example of a{' '}
        <strong>right-skewed</strong> distribution: most values sit at a moderate level, and a long tail
        stretches to the right. Skew changes which summary describes a &ldquo;typical&rdquo; unit.
      </p>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: the mean feels the tail, the median does not.</p>
        <ul className="list-disc list-inside text-sm text-sky-900 dark:text-sky-100 mt-2 space-y-1">
          <li><strong>Picture.</strong> Nine households earn 500 and one earns 5,500. The median is 500; the mean is 1,000. One rich household doubled the mean without changing the typical household.</li>
          <li><strong>Why it works.</strong> The mean is a balance point, so a value far out on a long lever moves it a lot. The median only asks which value has half the data on each side, so it does not care how far the tail goes.</li>
          <li><strong>Common mistake.</strong> Reporting the mean of a skewed variable as &ldquo;typical&rdquo;. A quick check: mean well above median, or a much longer gap from median to 90th percentile than from 10th percentile to median, signals right skew. A log scale often makes the shape symmetric enough to read.</li>
        </ul>
      </div>

      <RunningCase dataset="household" title="How skewed is Riverton income?">
        <p>
          Across all {S.household.n.toLocaleString()} households (true incomes, before any refusals), monthly
          income has mean {S.household.income.mean} and median {S.household.income.median}. The mean is about
          22% higher. The 90th percentile ({S.household.income.p90}) is 871 above the median, while the 10th
          percentile ({S.household.income.p10}) is only 373 below it: a long right tail.
        </p>
        <p>
          Among the 1,928 households that reported income, 61.8% report less than the reported mean of{' '}
          {S.household.missingIncome.meanObserved}. On the log scale the picture changes: mean log income is
          6.545 and the median is 6.542, so <MathBlock inline math="e^{6.545} \approx 696" /> is close to the
          median. A histogram of log income is nearly symmetric, which is why income is usually plotted on a log axis.
        </p>
        <p>
          What this cannot show: why incomes are skewed, and whether the reported incomes represent everyone.
          The {S.household.missingIncome.count} refusals are concentrated among high earners (the sampling
          problem of Chapter 4), so the reported histogram is missing part of its right tail. The data are synthetic.
        </p>
      </RunningCase>

      {/* ── 5. Comparing Distributions and CDFs ── */}
      <h2>Comparing Distributions with CDFs</h2>

      <p>
        The lecture then puts the US and Bihar height distributions on the same plot, first as
        densities. Often it is more useful to plot the <strong>cumulative distribution function</strong>
        (CDF) instead. A cumulative histogram shows, for each bin, the number or frequency of cases
        that are smaller than or equal to the value at that bin. A smoothed version of the empirical
        CDF can be computed directly from the data, for example with the <em>ecdf</em> function in R.
      </p>

      <p>
        Why prefer a CDF when we care about probabilities? The lecture gives a clear reason. In a
        density plot, probability is shown as <em>area</em>. In a CDF, probability is shown as a
        <em> vertical distance</em>. The eye compares distances much more easily than areas, so
        CDFs are good for comparing two distributions.
      </p>

      <p>
        The trade-off goes the other way when we care about the density itself. In a CDF the
        density appears as the <em>slope</em> of the curve, and questions about the mode or the
        overall shape are easier to answer from a density plot.
      </p>

      <p>
        The data version of the CDF from Chapter 3 is the{' '}
        <strong><ConceptLink conceptId="empirical-cdf">empirical CDF</ConceptLink></strong>, the share of
        observations at or below each value:
      </p>

      <MathBlock math="\hat F_n(t) = \frac{1}{n}\,\#\{i : x_i \le t\}" />

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: the ECDF is a staircase that climbs 1/n at every data point.</p>
        <ul className="list-disc list-inside text-sm text-sky-900 dark:text-sky-100 mt-2 space-y-1">
          <li><strong>Picture.</strong> Line the observations up from smallest to largest and walk along the axis. Each time you pass one, the curve steps up by <MathBlock inline math="1/n" />. For 3, 5, 5, 8, 12 the curve is 0 below 3, 0.2 on [3, 5), 0.6 on [5, 8), 0.8 on [8, 12) and 1 from 12 on.</li>
          <li><strong>Why it works.</strong> <MathBlock inline math="\hat F_n(t)" /> is a sample proportion of the event <MathBlock inline math="X \le t" />, so it estimates <MathBlock inline math="F(t) = P(X \le t)" /> with no bins and no bandwidth to choose. Quantiles are read sideways: the median is where the staircase crosses 0.5.</li>
          <li><strong>Common mistake.</strong> Reading a gap between two CDFs horizontally as a probability. The vertical gap at <MathBlock inline math="t" /> is a difference in shares below <MathBlock inline math="t" />; the horizontal gap at height 0.5 is a difference in medians, measured in the units of the variable.</li>
        </ul>
      </div>

      <h3>Stochastic Dominance</h3>

      <p>
        The payoff of the CDF view is that <strong><ConceptLink conceptId="stochastic-dominance">first-order stochastic dominance</ConceptLink></strong>{' '}
        becomes visible. In the lecture&apos;s words, for any size, the probability that a woman in
        Bihar is smaller than that size is larger than the probability that a US woman is smaller.
        Written formally:
      </p>

      <MathBlock math="P\big(X_{\text{US}} \le t\big) \le P\big(X_{\text{Bihar}} \le t\big) \quad \text{for every } t" />

      <p>
        If that holds at every value, one CDF lies entirely on one side of the other. The lecture
        concludes that the US height distribution stochastically dominates the Bihar height
        distribution. The US curve sits below and to the right of the Bihar curve, which means US
        women tend to be taller.
      </p>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: dominance means &ldquo;better at every threshold&rdquo;.</p>
        <ul className="list-disc list-inside text-sm text-sky-900 dark:text-sky-100 mt-2 space-y-1">
          <li><strong>Picture.</strong> Pick any cut-off height. If, whatever cut-off you pick, a smaller share of group A than of group B falls below it, then A dominates B, and A&apos;s CDF curve never rises above B&apos;s.</li>
          <li><strong>Why it works.</strong> <MathBlock inline math="F_A(t) \le F_B(t)" /> for all <MathBlock inline math="t" /> says every quantile of A is at least the matching quantile of B, so A&apos;s median, mean and any other increasing summary are at least as large.</li>
          <li><strong>Common mistake.</strong> Inferring dominance from a higher mean. C equal to 0 or 10 with equal probability has mean 5, more than D equal to 4 for sure, yet <MathBlock inline math="F_C(1) = 0.5 > F_D(1) = 0" />: the CDFs cross, so neither dominates.</li>
        </ul>
      </div>

      <RunningCase dataset="household" title="Do urban incomes dominate rural incomes?">
        <p>
          Using reported incomes (761 urban and 1,167 rural reporters), the empirical CDFs are:
          at 500, urban 0.071 and rural 0.435; at 750, 0.233 and 0.753; at 1,000, 0.480 and 0.897; at
          1,500, 0.779 and 0.975. The urban curve is lower at every one of these values, consistent with
          urban incomes dominating rural incomes. The medians (about 1,031 urban and 543 rural among
          reporters; {S.household.incomeUrban.median} and {S.household.incomeRural.median} for true incomes)
          sit far apart on the horizontal axis.
        </p>
        <p>
          What it shows: at every income level we checked, a far smaller share of urban households is below
          it. What it cannot show: that living in a town causes higher income. Urban household heads also
          have more schooling in these data, and Chapter 1 already warned that a descriptive gap is not an
          effect. Four points are also not &ldquo;every <MathBlock inline math="t" />&rdquo;; the full plot is the real check.
        </p>
      </RunningCase>

      {/* ── 6. Comparing Groups: Shot Distances ── */}
      <h2>Comparing Groups: Shot Distances in Basketball</h2>

      <p>
        The lecture applies the same tools to a different question. It returns to Steph Curry and
        compares the distance to the basket for shots made by three players: Kevin Durant, LeBron
        James and Stephen Curry. The first plot is a CDF of the distance for made shots, with one
        curve per player on the same axes.
      </p>

      <p>
        The lecture then shows the same comparison as a <strong><ConceptLink conceptId="boxplot">boxplot</ConceptLink></strong>,
        with one box per player. In general, a boxplot shows the median as a line inside a box that
        spans the middle half of the data, with whiskers reaching toward the extremes. It is a
        compact way to compare the center and spread of several groups at once. Just as with the
        CDF plot, the figures are for comparison of the whole distribution, not only one number.
      </p>

      {/* ── 7. Joint Distributions ── */}
      <h2>Joint Distributions: Two Variables at Once</h2>

      <p>
        So far we have looked at one variable at a time. Often the interesting question involves
        two. Suppose we want to know where successful shots are taken on the court. There are two
        distances to consider: the distance from the baseline, and the distance from the sideline
        (the midline is the center line running the length of the court).
      </p>

      <p>
        If we plot each distance separately, we get two one-dimensional pictures. Each one averages
        over the other coordinate. The lecture asks what that gives us, and the implicit answer is
        that it can hide how the two coordinates interact.
      </p>

      <p>
        A <strong><ConceptLink conceptId="joint-distribution">joint distribution</ConceptLink></strong>{' '}
        keeps both coordinates together. Drawing a two-dimensional histogram of shot locations,
        with the court as the frame, shows where shots concentrate. The lecture&apos;s joint
        histogram makes this clear: the joint density is a map of the court, and the bunching of
        shots at the 3-point line is obvious. It was not visible from the separate plots.
      </p>

      <div className="bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 p-4 rounded-r-lg my-4">
        <h4 className="font-semibold text-amber-800 dark:text-amber-200">Why this matters</h4>
        <p className="text-sm text-amber-700 dark:text-amber-300 mt-1">
          A single summary of one variable can look completely ordinary while the structure lies in
          the combination of variables. When your data has more than one dimension, look at them
          together before you conclude that nothing is there.
        </p>
      </div>

      {/* ── 8. Decision Scenario ── */}
      <h2>Predict, Check, and Fail: A Pilot Lab</h2>

      <p>
        Before you plot, write down a prediction. Is income likely to be symmetric or skewed? Would two
        regions differ in center, in spread, or in both? A prediction turns a plot from decoration into a
        test. The companion lab, <code>labs/ch5/ch5_eda_lab.R</code> in the repository, works through the
        tasks in this order: check the data, compute histograms by hand, compare density estimates,
        compare empirical CDFs, and stratify a bivariate plot by a plausible confounder. It uses a
        synthetic dataset generated from a known process, so every answer can be checked.
      </p>

      <ExpandableReading title="Failure case: a histogram that misleads">
        <p>
          Suppose you plot raw counts from unequal bins: <MathBlock inline math="[0,1)" /> with 5 observations and{' '}
          <MathBlock inline math="[1,3)" /> with 5 observations. Both bars reach 5, so they look equally common. But the
          second bin is twice as wide, so its density is half the first. Plotting counts therefore makes the wider bin
          look equally dense. The fix is the density scale, where each height is{' '}
          <MathBlock inline math="m_i/(n\,h_i)" />.
        </p>
        <p className="mt-2">
          A second failure: a bandwidth that is too large can smooth a bimodal income distribution into one hump.
          Compare bandwidths before you describe the shape, and say which feature survives across choices.
        </p>
      </ExpandableReading>

      <p>
        <strong>Status of the lab.</strong> The R file was written but has not been run, because R was not installed
        on the machine where it was prepared. Treat its output as unverified until it has been executed top to bottom
        in a clean R session and the printed values match the hand calculations above.
      </p>

      <h2>Putting It Together</h2>

      <p>
        Let&apos;s test your judgment on a realistic dilemma that uses these ideas.
      </p>

      <DecisionScenario
        scenario="You are preparing a short briefing for a regional health team. They want to know whether women in region A tend to be taller than women in region B. You have several thousand height measurements from each region. Which display should you lead with?"
        choices={[
          {
            label: 'Two histograms side by side, with the default bin width',
            explanation: 'Histograms are a sensible starting point, and they show shape. But the comparison is then made by eye using areas, and the picture depends on the bin width you happen to choose. The team could be misled by a bin setting that changes the look of each plot. It is fine as a supporting figure, but it is not the strongest lead.',
            isRecommended: false,
          },
          {
            label: 'Two empirical CDFs on the same axes',
            explanation: 'This is a strong choice, and it matches the lecture. With both CDFs on one plot, the comparison is read from vertical gaps, which the eye handles well. If one curve sits consistently on one side of the other, you can see first-order stochastic dominance at a glance, and that is exactly the question the team asked. You can add histograms afterwards to show each region\'s shape.',
            isRecommended: true,
          },
          {
            label: 'Only the two group means',
            explanation: 'The means are a useful number and worth reporting. But a single average can hide differences in spread and shape, and the team asked about tendencies across the whole distribution. Lead with the full comparison, and report the means as a supporting figure next to it.',
            isRecommended: false,
          },
        ]}
      />

      {/* ── 9. Summary ── */}
      <h2>Chapter Summary</h2>

      <p>
        Exploratory data analysis comes first because it shapes every later decision. Histograms
        give a rough picture of a distribution by counting observations in bins, and the bin width
        is a choice that changes the picture. Kernel density estimates smooth that picture using a
        bandwidth, and the bandwidth is the choice that matters most. CDFs make comparisons easier
        than densities, because probabilities appear as distances, and they reveal stochastic
        dominance directly. Finally, joint distributions show the structure that appears only when
        two variables are considered together.
      </p>

      <KeyTakeaways items={[
        'A histogram counts observations in equal-width bins and is a rough estimate of a continuous variable\'s density; bin width changes the picture',
        'Kernel density estimation averages smooth bumps around each observation; the bandwidth controls smoothness, with too small giving a squiggly curve and too large hiding features',
        'CDFs show probability as vertical distance, which makes comparing two distributions easier, and make first-order stochastic dominance visible',
        'Joint (two-variable) histograms can reveal structure, such as shot bunching at the 3-point line, that separate one-variable plots do not show',
      ]} />

      {/* ── Review Questions ── */}
      <h2>Review Questions</h2>

      <ol className="list-decimal list-inside space-y-2">
        <li>Why does the lecture argue for looking at a histogram or density before fitting any model?</li>
        <li>In a histogram, how do the bin counts <MathBlock inline math="m_i" /> relate to the total <MathBlock inline math="n" />, and how do you turn counts into proportions?</li>
        <li>What goes wrong when the bandwidth in a kernel density estimate is too small, and what goes wrong when it is too large?</li>
        <li>Why might a CDF be easier than a density for comparing two distributions? Give the lecture&apos;s reason in terms of area versus distance.</li>
        <li>Explain in your own words what it means for the US height distribution to stochastically dominate the Bihar height distribution, and what that implies about the two CDF curves.</li>
      </ol>

      <ProblemSet chapterId="ch5" />

      <QuizSection chapterId="ch5" />

    </ChapterLayout>
  )
}
