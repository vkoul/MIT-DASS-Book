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

export default function Ch21() {
  return (
    <ChapterLayout title="Visualization and Communication" subtitle="Module 21">

      {/* ── Independence notice ── */}
      <div className="bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 p-4 rounded-r-lg">
        <p className="text-sm text-amber-900 dark:text-amber-200">
          <strong>Independently authored.</strong> Aligned to the official course topic Principles of data
          visualization (Week 10 calendar entry). The Week 10 slides are not on OCW, so this chapter follows
          the visualization topics in the published slides of Lecture 16 (displaying one distribution,
          comparing distributions across groups, showing a joint distribution) and adds standard practice for
          honest comparisons and uncertainty. Lecture slides are not reproduced, and this is not an official MIT
          text. All examples are either synthetic, with a stated data-generating process, or clearly labelled
          hypothetical.
        </p>
      </div>

      {/* ── Learning Objectives ── */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-r-lg mt-6">
        <h3 className="font-semibold text-blue-800 dark:text-blue-200">Learning Objectives</h3>
        <ul className="list-disc list-inside text-sm text-blue-700 dark:text-blue-300 mt-2 space-y-1">
          <li>Decide when a bar chart needs a zero baseline, and compute the visual ratio a truncated axis creates</li>
          <li>Compute a 95% interval for a difference in two means and show it on a plot next to the point estimate</li>
          <li>Explain why two overlapping individual intervals do not rule out a difference</li>
          <li>Choose a colour scheme that works for sequential, diverging and categorical data, and for readers with colour vision deficiency</li>
          <li>Identify at least three distortions in a chart, and say which one a rewrite would fix</li>
        </ul>
      </div>

      <ChapterBridge
        builtOn={[
          { to: '/ch5', label: 'Ch 5: Exploratory Data Analysis', why: 'Histograms, density estimates, ECDFs and box plots are the raw material of every chart in this chapter.' },
          { to: '/ch13', label: 'Ch 13: Confidence Intervals, Hypothesis Tests, and Power', why: 'An error bar is a confidence interval drawn on a picture, so it inherits every assumption of that interval.' },
        ]}
        leadsTo={[
          { to: '/ch22', label: 'Ch 22: Machine Learning for Prediction', why: 'Reporting a predictor honestly means showing held-out error, baselines and subgroup errors: the same discipline applied to models.' },
        ]}
      />

      {/* ── Prerequisites ── */}
      <h2>Prerequisites</h2>
      <p>
        This module assumes the summary statistics and histograms from earlier chapters (ch1 to ch5),
        the idea of a sample mean and its{' '}
        <ConceptLink conceptId="clt-standard-error">standard error</ConceptLink> from ch11, the{' '}
        <ConceptLink conceptId="inf-confidence-interval">confidence interval</ConceptLink> from ch13, and the notion of a
        {' '}<ConceptLink conceptId="correlation-vs-causation">correlation</ConceptLink> that is not a causal effect (ch1).
        The new ideas here are about presentation, but every presentation rests on an estimand, so the
        statistical content is never far away.
      </p>

      {/* ── Research question and prediction ── */}
      <h2>The Research Question</h2>
      <p>
        Suppose a team wants to show that a new training program raised average test scores, and they
        produce a bar chart with two bars: the control group and the program group. The question for
        this module is simple to state: <em>does the chart show the size of the difference honestly, and
        does it show how sure we are about that difference?</em>
      </p>

      <div className="bg-violet-50 dark:bg-violet-900/20 border-l-4 border-violet-500 p-4 rounded-r-lg">
        <h3 className="font-semibold text-violet-800 dark:text-violet-200">Prediction prompt</h3>
        <p className="text-sm text-violet-900 dark:text-violet-200 mt-2">
          Before reading on, write down your answer. The control group averages 100 points and the program
          group averages 104 points. The chart's vertical axis starts at 98. Roughly how many times taller
          does the program bar look compared with the control bar? Is that the same as the true ratio of
          the two averages, which is 104 divided by 100?
        </p>
      </div>

      {/* ── Intuition ── */}
      <h2>Intuition: A Chart Is a Claim</h2>
      <p>
        Every chart makes claims that are stronger than the words under it. A bar says "this quantity is
        this long." A dot says "this value sits here." A shaded band says "the truth is probably somewhere
        in this range." When the picture asserts something the data does not support, the reader is misled
        even if every number in the table is correct. The discipline of visualization is about matching
        what the picture asserts to what the analysis actually established.
      </p>
      <p>
        Three questions help. First, what does the eye compare? Second, is that comparison a fair
        representation of the quantity? Third, does the chart show the uncertainty that belongs to the
        quantity? The rest of this module works through these questions in turn.
      </p>

      {/* ── Honest comparison ── */}
      <h2>Honest Comparisons: Position, Length and Baselines</h2>
      <p>
        Readers judge bars by length. A bar that is twice as long is read as showing a value twice as
        large. This reading is only correct when the bars start from zero. If the baseline is some other
        value <MathBlock inline math="L" />, then the drawn length of a bar with value <MathBlock inline math="v" /> is
        proportional to <MathBlock inline math="v - L" />, not to <MathBlock inline math="v" />.
      </p>

      <h3>Definition: the perceived ratio</h3>
      <p>
        Let two values be <MathBlock inline math="a" /> and <MathBlock inline math="b" />, with a common
        axis baseline <MathBlock inline math="L" /> below both. The ratio the eye reads from the bar lengths
        is
      </p>
      <MathBlock math="\text{perceived ratio} = \frac{b - L}{a - L}" />
      <p>
        The true ratio is <MathBlock inline math="b / a" />. The two agree only when
        <MathBlock inline math="L = 0" />. Assumptions: the bars are drawn with a common baseline, the
        lengths are read as the primary visual encoding, and <MathBlock inline math="a" /> and
        <MathBlock inline math="b" /> are both above <MathBlock inline math="L" />.
      </p>

      <h3>Worked example</h3>
      <p>
        Take <MathBlock inline math="a = 100" /> (control) and <MathBlock inline math="b = 104" /> (program),
        with the axis starting at <MathBlock inline math="L = 98" />.
      </p>
      <ol>
        <li>The control bar length is <MathBlock inline math="a - L = 100 - 98 = 2" /> units.</li>
        <li>The program bar length is <MathBlock inline math="b - L = 104 - 98 = 6" /> units.</li>
        <li>The perceived ratio is <MathBlock inline math="6 / 2 = 3" />.</li>
        <li>The true ratio is <MathBlock inline math="104 / 100 = 1.04" />.</li>
      </ol>
      <p>
        The chart shows the program bar three times as tall, while the real difference is four percent.
        This answers the prediction prompt: about three times, not 1.04 times. The fix is to start the bars
        at zero, which makes the drawn ratio equal to 1.04. Two bars at 100 and 104 on a zero baseline
        look nearly identical, and that is the honest picture.
      </p>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: a bar is a ruler, and a ruler must start at zero.</p>
        <ul className="list-disc list-inside text-sm text-sky-900 dark:text-sky-100 mt-2 space-y-1">
          <li><strong>Picture.</strong> Two people 180 cm and 184 cm tall, photographed against a wall whose bottom 170 cm is cropped away: the taller one looks 40% taller.</li>
          <li><strong>Why it works.</strong> Cutting the axis at L subtracts the same amount from both lengths, and subtracting a constant from both parts of a ratio pushes it away from 1, so small gaps look huge.</li>
          <li><strong>Common mistake.</strong> &ldquo;The axis labels are correct, so the chart is fine.&rdquo; Counterexample: 100 and 104 on a baseline of 98 are labelled correctly and still look three times different.</li>
        </ul>
      </div>

      <ExpandableReading title="When a non-zero baseline is acceptable">
        <p>
          A line chart of a quantity that moves over time does not need a zero baseline, because the
          reader compares slopes and positions, not bar lengths. Likewise, a dot plot of group means with
          intervals encodes position on a scale, and its scale can be narrowed to the data. The rule is
          about the encoding. Bars, and areas more generally, carry a zero-baseline obligation. Points and
          lines carry an obligation to label the scale clearly and not to imply a size that is not there.
        </p>
      </ExpandableReading>

      <h3>Area encodings</h3>
      <p>
        Area is the same kind of trap. If a circle's radius is doubled, its area is multiplied by four,
        since <MathBlock inline math="\pi (2r)^2 = 4 \pi r^2" />. A pictogram that doubles a height by
        doubling both width and height quadruples the ink, and the eye reads that extra ink as a much
        larger quantity. When you encode a value by area, scale the area in proportion to the value, which
        means scaling the radius by the square root of the ratio.
      </p>

      <RunningCase dataset="household" title="Urban and rural incomes on a cropped axis">
        <p>
          Mean monthly income is {S.household.incomeUrban.mean} for urban households and{' '}
          {S.household.incomeRural.mean} for rural ones, a true ratio of about 1.98. Drawn as bars on an axis that
          starts at 500, the lengths are 708.7 and 110.6, so the urban bar looks about 6.4 times as tall. On a zero
          baseline it looks about twice as tall, which is the truth.
        </p>
        <p>
          A second choice hides inside the bars: overall mean income is {S.household.income.mean} while the median
          is {S.household.income.median}, because income has a long right tail (Chapter 5). Overlaid{' '}
          <ConceptLink conceptId="empirical-cdf">empirical CDFs</ConceptLink> on a log scale show the whole urban
          and rural distributions, not one summary of each. <strong>What it cannot show:</strong> the gap describes
          who lives where; it is not the effect of moving to a town (Chapter 1), and the synthetic numbers describe
          no real place.
        </p>
      </RunningCase>

      {/* ── Uncertainty ── */}
      <h2>Showing Uncertainty: Estimand, Estimator, Estimate</h2>
      <p>
        A bar with a single top edge is a point estimate. The estimand is the quantity we want to know,
        for example the true difference in average score between the program and control groups. The
        estimator is the rule we apply to data, here the difference of two sample means. The estimate is
        the number we get from a particular sample. Charts should make clear which of these three things
        they show. A point with an interval shows an estimate together with its uncertainty about the
        estimand.
      </p>

      <h3>Definition: a 95% interval for a difference in means</h3>
      <p>
        Let <MathBlock inline math="\bar{y}_A" /> and <MathBlock inline math="\bar{y}_B" /> be two sample
        means with standard errors <MathBlock inline math="s_A" /> and <MathBlock inline math="s_B" />
        (the standard errors of the means, not the standard deviations). The difference and its
        approximate 95% interval are
      </p>
      <MathBlock math="\hat{\delta} = \bar{y}_B - \bar{y}_A, \qquad \hat{\delta} \pm 1.96 \sqrt{s_A^2 + s_B^2}" />
      <p>
        Assumptions: the sample means are approximately normal (a consequence of the central limit theorem
        when samples are reasonably large), the two groups are independent, and 1.96 is the standard normal
        quantile for a two-sided 95% level. For small samples a t quantile replaces 1.96.
      </p>

      <h3>Worked example: two groups, same spread</h3>
      <p>
        Let the program group have mean 10.3 and the control group have mean 10.0, and suppose each mean
        has standard error 0.1.
      </p>
      <ol>
        <li>The estimated difference is <MathBlock inline math="\hat{\delta} = 10.3 - 10.0 = 0.3" />.</li>
        <li>The standard error of the difference is <MathBlock inline math="\sqrt{0.1^2 + 0.1^2} = \sqrt{0.02} \approx 0.14142" />.</li>
        <li>The half-width is <MathBlock inline math="1.96 \times 0.14142 \approx 0.27718" />.</li>
        <li>The interval is <MathBlock inline math="0.3 \pm 0.27718" />, which is approximately <MathBlock inline math="(0.0228, 0.5772)" />.</li>
      </ol>
      <p>
        The interval excludes zero, so the difference is distinguishable from no difference at the 95% level.
      </p>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: the uncertainty of a gap is less than the sum of the two uncertainties.</p>
        <ul className="list-disc list-inside text-sm text-sky-900 dark:text-sky-100 mt-2 space-y-1">
          <li><strong>Picture.</strong> Two independent measurement errors rarely push the gap the same way at full strength; usually they partly cancel.</li>
          <li><strong>Why it works.</strong> For independent means the variance of a difference is the sum of the variances (the variance of a sum from Chapter 9), so standard errors combine like the sides of a right triangle: <MathBlock inline math="\sqrt{0.1^2 + 0.1^2} \approx 0.141" />, not 0.2.</li>
          <li><strong>Common mistake.</strong> Adding the standard errors. With 0.1 and 0.1 the sum 0.2 would give <MathBlock inline math="0.3 \pm 0.392" />, an interval that wrongly includes zero.</li>
        </ul>
      </div>

      <h3>Why overlapping intervals mislead</h3>
      <p>
        Now draw each group's own 95% interval. Each has half-width <MathBlock inline math="1.96 \times 0.1 = 0.196" />.
        The control interval is <MathBlock inline math="(9.804, 10.196)" /> and the program interval is
        <MathBlock inline math="(10.104, 10.496)" />. These two intervals overlap, since 10.104 is below 10.196.
        A reader who checks only overlap might conclude "no clear difference". The difference interval
        above says otherwise. The two-interval overlap rule is conservative: overlap of individual intervals is
        compatible with a clear difference, because the standard error of a difference is the square root of
        the sum of squares, not the sum. Two individual intervals overlap whenever the gap between the means is
        less than 3.92 times the common standard error, while the difference is clear whenever the gap exceeds
        <MathBlock inline math="1.96 \sqrt{2} \approx 2.77" /> standard errors. In between there is a band where
        the two rules disagree, and this example sits inside that band. The lesson for display: draw the
        interval for the quantity you are comparing, which is the difference, not two separate intervals to be
        eyeballed.
      </p>

      <ExpandableReading title="Which uncertainty to show">
        <p>
          Standard errors, standard deviations and confidence intervals are different things, and a chart
          labelled "error bars" is ambiguous until the label says which. Standard deviations describe the spread
          of individual observations. Standard errors describe the uncertainty about a mean. Intervals are
          standard errors scaled to a stated coverage level. Put the definition in the caption, every time.
        </p>
      </ExpandableReading>

      <h3>Which standard error belongs on the bar</h3>
      <p>
        An error bar is only as honest as the standard error behind it. If the data were sampled or randomized
        in clusters, the bar must use a{' '}
        <ConceptLink conceptId="reg-clustered-se">clustered standard error</ConceptLink>; otherwise it shows the
        uncertainty of a study with far more independent units than the one actually run. The design effect from
        Chapter 20 (<ConceptLink conceptId="des-icc-clustering">intra-cluster correlation</ConceptLink>) tells you
        how much too narrow the naive bar is.
      </p>

      <RunningCase dataset="rct" title="Drawing the Reading Boost effect with the right error bar">
        <p>
          The estimated intention-to-treat effect is {S.rct.ittObserved} points. With the naive standard error
          ({S.rct.ittSeNaive}) its 95% interval is about (2.88, 4.48); with the standard error clustered by school
          ({S.rct.ittSeCluster}) it is about (1.59, 5.76). The naive bar is only about 38% as wide as the honest
          one. Adjusting for baseline scores gives {S.rct.ittWithBaseline} with clustered standard error{' '}
          {S.rct.ittWithBaselineSeCluster}, an interval of about (2.57, 4.17): precision bought by design, not by
          ignoring clustering.
        </p>
        <p>
          <strong>Honest figure:</strong> one dot per estimator (unadjusted, baseline-adjusted) with clustered 95%
          intervals and a reference line at zero, captioned &ldquo;95% CI, clustered by school; synthetic
          data&rdquo;. <strong>What it cannot show:</strong> the estimate uses stayers only, and weaker treated
          students left the study more often (Chapter 14); no error bar captures that bias.
        </p>
      </RunningCase>

      {/* ── Distributions (Lecture 16 topics) ── */}
      <h2>Showing Distributions, Not Just Summaries</h2>
      <p>
        A mean with an interval answers one question. Often the reader needs the whole distribution, and the
        lecture on exploratory analysis (Lecture 16) starts from exactly this point: before modelling
        observational data, look at it. Three displays recur.
      </p>
      <ul>
        <li>
          <strong>One continuous variable across a few groups.</strong> Overlay the{' '}
          <ConceptLink conceptId="kernel-density-estimation">density estimates</ConceptLink>, overlay the empirical
          CDFs, or put <ConceptLink conceptId="boxplot">box plots</ConceptLink> side by side. The lecture&apos;s
          example compares the shot distances of two basketball players this way. Densities show shape, ECDFs make
          dominance visible (one curve lying everywhere to the right of the other), and box plots fit many groups on
          one row.
        </li>
        <li>
          <strong>A formal check of what the ECDF picture shows.</strong> The lecture pairs overlaid ECDFs with the
          Kolmogorov-Smirnov statistic, the largest vertical gap between the two empirical CDFs,{' '}
          <MathBlock inline math="D_{nm} = \max_x |F_n(x) - G_m(x)|" />, and a one-sided version (drop the absolute
          value) for first-order stochastic dominance. The test belongs with the nonparametric methods of Chapter 15;
          for display, the point is that the biggest gap you see on the ECDF plot is the test statistic.
        </li>
        <li>
          <strong>Two continuous variables at once.</strong> A{' '}
          <ConceptLink conceptId="joint-distribution">joint distribution</ConceptLink> needs a two-dimensional
          display: a scatter plot when points are few, a two-dimensional histogram or heat map (counts per small
          square) when they are many. The lecture&apos;s example plots shot attempts by distance from the baseline
          and distance from the midline; the 2D histogram looks like a map of the court and reveals bunching just
          behind the three-point line, which neither one-dimensional histogram shows. A scatter plot with a{' '}
          <ConceptLink conceptId="np-kernel-smoothing">smoothed conditional mean</ConceptLink> drawn through it is
          the usual bridge from pictures to regression (Chapter 15).
        </li>
      </ul>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: marginals are shadows of the joint distribution.</p>
        <ul className="list-disc list-inside text-sm text-sky-900 dark:text-sky-100 mt-2 space-y-1">
          <li><strong>Picture.</strong> Shine a light from the side on a ring of shots taken along an arc: the shadow on each wall is a smear, and the arc is gone.</li>
          <li><strong>Why it works.</strong> Each marginal sums the joint over the other variable (Chapter 6), so any structure that depends on the combination of the two, such as a curve of equal distance, is averaged away.</li>
          <li><strong>Common mistake.</strong> Concluding &ldquo;nothing interesting&rdquo; from two separate histograms. Counterexample: points spread evenly on a circle have smooth U-shaped marginals, yet every point is exactly the same distance from the centre.</li>
        </ul>
      </div>

      <ExpandableReading title="Deep dive: overplotting, bins and log scales">
        <p>
          With thousands of points a scatter plot becomes a solid blob, and the eye can no longer judge where the
          mass is. Three remedies: make points small and partly transparent, replace them by counts in small
          squares or hexagons (a 2D histogram), or draw density contours. Each needs a resolution choice, the
          two-dimensional version of the{' '}
          <ConceptLink conceptId="histogram-binning">bin width</ConceptLink> choice from Chapter 5: too coarse hides
          the three-point bunching, too fine turns it into noise.
        </p>
        <p>
          For skewed positive variables such as income, a log axis spreads out the crowded low end and turns
          ratios into equal distances: an income ratio of about 2 becomes a shift of about 0.69 on the natural-log
          scale, wherever it occurs. Label the axis in original units (100, 1,000, 10,000) so readers do not have to
          exponentiate in their heads, and never draw bars on a log axis, since a log scale has no zero to start
          from.
        </p>
      </ExpandableReading>

      {/* ── Color and accessibility ── */}
      <h2>Colour, Scale and Accessibility</h2>
      <p>
        Colour encodes data in three common ways. A <em>sequential</em> scheme moves from light to dark (or
        one hue to another) for values that run from low to high. A <em>diverging</em> scheme has a neutral
        middle and two contrasting ends, for values that run above and below a meaningful reference, such as
        zero change. A <em>categorical</em> scheme uses distinct hues for unordered groups. Choosing the wrong
        type misleads: a rainbow palette on a sequential variable suggests false break points, and a diverging
        palette with no meaningful midpoint suggests a reference that is not there.
      </p>
      <p>
        Accessibility is not an optional extra. A commonly cited estimate is that around 8% of men have some form
        of colour vision deficiency, and the most common forms affect the discrimination of red from green. Three
        habits help. Use palettes that stay distinguishable in greyscale. Pair colour with a second cue, such as
        shape, a direct label or a line pattern. And check the contrast of text and lines against the background.
        A chart that works for only the majority of readers is a chart that excludes some of them.
      </p>

      <DecisionScenario
        scenario="A product team wants to compare average load times across four regions. The regional averages are 2.1, 2.3, 2.2 and 2.6 seconds, and the team will present the chart to a steering group that is deciding whether to invest in one region. Which display should you lead with?"
        choices={[
          {
            label: 'Four bars starting at zero, with no uncertainty shown',
            explanation: 'A zero baseline is the right instinct for bars, and it keeps the comparison honest. But bars alone hide how sure the team can be about each average. Two regions that differ by 0.1 seconds might not differ at all, and the chart would not say so. It is a reasonable baseline, not the strongest lead.',
            isRecommended: false,
          },
          {
            label: 'Dot plot of the four averages with 95% intervals, on a labelled axis, with a caption that defines the interval',
            explanation: 'This is the strongest choice. Dots encode position on a scale that can be narrowed to the data, so a zero baseline is not required. The intervals show how precise each average is, and the caption states what they mean. The steering group can see whether the gap to the slowest region is clear or within noise. Colour and direct labels can be added for accessibility.',
            isRecommended: true,
          },
          {
            label: 'A 3D bar chart with a truncated axis, so the differences are easier to see',
            explanation: 'This combines two distortions. The 3D perspective changes the apparent heights of the bars, and a truncated axis inflates the visual gaps. The steering group would likely read a difference of a few tenths of a second as a large one. The request was for an honest comparison, so this option works against the team\'s own goal.',
            isRecommended: false,
          },
        ]}
      />

      <RunningCase dataset="labor" title="Showing every bandwidth of the scholarship discontinuity">
        <p>
          The jump in log wage at the scholarship cutoff (test score 70) is estimated at {S.labor.rd.h5.jump},{' '}
          {S.labor.rd.h10.jump} and {S.labor.rd.h20.jump} with bandwidths 5, 10 and 20, with standard errors{' '}
          {S.labor.rd.h5.se}, {S.labor.rd.h10.se} and {S.labor.rd.h20.se}. The 95% intervals are about
          (&minus;0.068, 0.213), (0.039, 0.250) and (0.036, 0.199). A dot plot of all three, bandwidth on the
          horizontal axis and a line at zero, shows at a glance that the estimates agree and that the narrowest{' '}
          <ConceptLink conceptId="rd-bandwidth">bandwidth</ConceptLink> is the noisiest. Because the data are
          synthetic we know the true effect, {S.labor.trueDgp.scholarshipTotalEffect}, and all three intervals
          contain it.
        </p>
        <p>
          <strong>What it cannot show:</strong> the figure says nothing about workers far from a score of 70, and
          showing only the largest estimate, 0.1446, would be a specification-level winner&apos;s curse (Problem 6).
        </p>
      </RunningCase>

      <ExpandableReading title="Deep dive: anatomy of an honest results figure">
        <p>
          A results figure should be readable without the text around it. A checklist: (1) the title states the
          finding in words; (2) the axes name the quantity and its units, including log points versus percent; (3)
          the estimand is clear, for example &ldquo;intention-to-treat effect on endline score&rdquo;; (4) every
          interval states its level and its standard error (&ldquo;95% CI, clustered by school&rdquo;); (5) a
          reference line marks zero or the policy-relevant threshold; (6) sample sizes and the data source appear in
          the caption; (7) every specification that was run is shown, or the caption says where the others are.
        </p>
        <p>
          Item 7 connects display to research practice: a{' '}
          <ConceptLink conceptId="des-pre-analysis-plan">pre-analysis plan</ConceptLink> (Chapter 20) fixes the
          headline specification before the data arrive, so the figure cannot be chosen after seeing which version
          looks best.
        </p>
      </ExpandableReading>

      {/* ── Failure cases ── */}
      <h2>How Charts Go Wrong</h2>
      <p>
        Most misleading charts are not invented. They are ordinary charts that drifted from the rules above.
        The common failures are listed here with the diagnostic that catches each one.
      </p>
      <ul>
        <li>
          <strong>Truncated bar baseline.</strong> Diagnostic: compute <MathBlock inline math="(b - L)/(a - L)" /> from the axis
          and compare it with <MathBlock inline math="b / a" />. If the two disagree by more than your tolerance, the baseline
          is doing the arguing.
        </li>
        <li>
          <strong>Dual axes.</strong> Two series on left and right axes with different scales can be made to cross or
          to coincide at will. Diagnostic: rescale both to a common reference (for example, index both to 100 at a
          stated date) and see whether the story survives.
        </li>
        <li>
          <strong>Estimates without intervals.</strong> Sorting bars by value and showing only the point estimates
          invites the winner's curse. With 20 groups whose true means are identical and whose standard error is 0.2,
          the largest estimate is typically far above the true mean, about 0.37 above it. Diagnostic: ask for the
          interval of the top-ranked item. If it is wide, the ranking is mostly noise.
        </li>
        <li>
          <strong>Cherry-picked windows.</strong> A time axis that starts at a convenient low point creates a trend
          where a longer series shows none. Diagnostic: plot the full available series and state the window in the
          caption.
        </li>
        <li>
          <strong>Area and volume distortion.</strong> Doubling linear dimensions quadruples area and multiplies
          volume by eight. Diagnostic: check that the encoded area is proportional to the value.
        </li>
        <li>
          <strong>Colour misuse.</strong> A rainbow palette on continuous data, or red and green as the only cue for a
          two-group contrast. Diagnostic: convert the chart to greyscale and check whether the groups are still
          distinguishable.
        </li>
      </ul>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: the tallest bar in a ranked chart is partly luck.</p>
        <ul className="list-disc list-inside text-sm text-sky-900 dark:text-sky-100 mt-2 space-y-1">
          <li><strong>Picture.</strong> Twenty schools of identical true quality: whichever had a lucky year tops the league table.</li>
          <li><strong>Why it works.</strong> Each estimate is unbiased, but the top one is the maximum of noisy draws, an{' '}
            <ConceptLink conceptId="order-statistic">order statistic</ConceptLink>. The largest of 20 standard normals averages about 1.87, so the winner sits about 1.87 standard errors above the truth.</li>
          <li><strong>Common mistake.</strong> Reading the winner&apos;s estimate as its true value. Counterexample: even with only two equal groups and standard error 0.3, the winner averages about 0.17 above the truth (Problem 7).</li>
        </ul>
      </div>

      <h3>Where a display fails and why</h3>
      <p>
        The failures share one root cause: the visual channel is asked to carry a quantity it does not encode
        faithfully. A length channel needs a zero baseline. An area channel needs area proportional to value. A
        position channel can drop the zero, but then the scale must be labelled. And any channel that shows an
        estimate needs an interval, or the reader will treat the estimate as exact. When a chart looks wrong,
        ask which channel is misrepresenting which quantity.
      </p>

      {/* ── Practice ── */}
      <div className="bg-emerald-50 dark:bg-emerald-900/20 border-l-4 border-emerald-500 p-4 rounded-r-lg mt-6">
        <h3 className="font-semibold text-emerald-800 dark:text-emerald-200">Practice: the R lab</h3>
        <p className="text-sm text-emerald-900 dark:text-emerald-200 mt-2">
          Work through <code>labs/ch21/ch21_lab.R</code>. The lab simulates a synthetic two-group experiment with a
          known true difference. You will compute the difference and its interval, compare the interval with the
          truth, draw the same data with a zero baseline and with a truncated baseline and measure the distortion,
          and check the coverage of the interval across repeated samples. The assessment block at the end asks you to
          redesign one misleading chart and justify each change.
        </p>
      </div>

      {/* ── Case study ── */}
      <h2>Case Studies</h2>
      <p>
        A well-known historical example is Charles Joseph Minard's 1869 map of Napoleon's 1812 campaign in Russia.
        It draws the width of the army's path to represent the number of soldiers, with the return route and
        temperature shown along a second axis, so several variables are read from one picture. It is widely cited
        as an example of a graphic that carries a lot of information without distorting the main quantity. A
        hypothetical contrast: a city council bar chart of two budget items, 100 and 104, drawn on an axis that
        starts at 98. Its bars suggest a threefold difference, which is the distortion computed earlier in this
        chapter.
      </p>

      {/* ── Key takeaways ── */}
      <KeyTakeaways items={[
        'Bars encode value by length, so they need a zero baseline; with a baseline L the eye reads (b minus L) over (a minus L), not b over a',
        'Show the estimand as a difference with its own 95% interval, computed as the difference plus or minus 1.96 times the square root of the sum of squared standard errors',
        'Overlapping individual intervals do not establish no difference, and non-overlap is not required for a clear difference; draw the interval for the quantity being compared',
        'Check every chart for truncated baselines, dual axes, estimates shown without intervals, area distortion and colour that fails in greyscale or for colour vision deficiency',
      ]} />

      {/* ── Review Questions ── */}
      <h2>Review Questions</h2>
      <ol>
        <li>Two bars show values 50 and 52 on an axis starting at 48. Compute the perceived ratio and the true ratio, and explain which the chart should show.</li>
        <li>Two groups have means 5.0 and 5.4, each with standard error 0.15. Compute the 95% interval for the difference and say whether it excludes zero.</li>
        <li>Explain, in your own words, why two individual 95% intervals can overlap while their difference is clearly non-zero.</li>
        <li>A chart encodes a value by the area of a circle, and the value doubles. By what factor does the area change, and how should the radius change instead?</li>
        <li>Name one accessibility fix for a categorical chart that uses red and green lines, and say how you would check that the fix works.</li>
      </ol>

      <ProblemSet chapterId="ch21" />

      <QuizSection chapterId="ch21" />
    </ChapterLayout>
  )
}
