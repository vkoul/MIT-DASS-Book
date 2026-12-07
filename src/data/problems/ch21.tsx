import type { Problem } from '../types'
import { MathBlock } from '../../components/content/MathBlock'
import { datasetStats as S } from '../datasets/stats'

// Exam-style problems for Chapter 21 (Principles of data visualization).
// Every number is verified in scripts/checks/problems-ch21.mjs.
export const problems: Problem[] = [
  {
    id: 'ch21-p1',
    title: 'How tall does the bar look?',
    level: 'core',
    topic: 'Principles of data visualization: baselines',
    points: 4,
    statement: (
      <p>
        A bar chart shows two averages, 40 and 50, on a vertical axis that starts at 30. What ratio of bar
        lengths does the reader see, and what is the true ratio of the two averages?
      </p>
    ),
    solution: (
      <div className="space-y-2">
        <p>
          Bars are read by length, and the drawn length of a bar with value <MathBlock inline math="v" /> on
          baseline <MathBlock inline math="L" /> is <MathBlock inline math="v - L" />.
        </p>
        <MathBlock math="\text{perceived ratio} = \frac{50 - 30}{40 - 30} = \frac{20}{10} = 2, \qquad \text{true ratio} = \frac{50}{40} = 1.25" />
        <p>
          Assumption: both bars share the baseline and the reader compares lengths. Meaning: the chart
          suggests the second group is double the first, while it is 25% larger; starting the bars at zero
          removes the gap between the two ratios.
        </p>
      </div>
    ),
    answer: 'Perceived 2, true 1.25',
  },
  {
    id: 'ch21-p2',
    title: 'Interval for a difference',
    level: 'core',
    topic: 'Showing uncertainty: intervals for a comparison',
    points: 4,
    statement: (
      <p>
        Group A has mean score 72 with standard error 1.2; group B has mean 75 with standard error 1.6. The
        groups are independent. Compute an approximate 95% interval for the difference B minus A. Does it
        exclude zero?
      </p>
    ),
    solution: (
      <div className="space-y-2">
        <p>For independent means the variances add, so the standard error of the difference is</p>
        <MathBlock math="\text{se}(\hat\delta) = \sqrt{1.2^2 + 1.6^2} = \sqrt{1.44 + 2.56} = \sqrt{4} = 2." />
        <MathBlock math="\hat\delta \pm 1.96 \times 2 = 3 \pm 3.92 = (-0.92,\ 6.92)." />
        <p>
          Assumptions: large enough samples for the normal approximation; independent groups. Classic slip:
          adding the standard errors (1.2 + 1.6 = 2.8) instead of their squares overstates the uncertainty.
          Meaning: the data are compatible with no difference, so a chart that shows only the two bars, with no
          interval for the gap, would overstate what we know.
        </p>
      </div>
    ),
    answer: '(−0.92, 6.92); it contains zero',
  },
  {
    id: 'ch21-p3',
    title: 'Riverton incomes on a truncated axis',
    level: 'exam',
    topic: 'Principles of data visualization: baselines and skew',
    points: 10,
    statement: (
      <div className="space-y-2">
        <p>
          In the synthetic Riverton Household Survey, mean monthly income is {S.household.incomeUrban.mean} in
          urban households and {S.household.incomeRural.mean} in rural households. A report draws them as two
          bars on an axis starting at 500.
        </p>
        <ol className="list-[lower-alpha] list-inside space-y-1">
          <li>Compute the perceived ratio and the true ratio.</li>
          <li>For what baseline would the urban bar look exactly three times the rural bar?</li>
          <li>
            Overall mean income is {S.household.income.mean} and the median is {S.household.income.median}.
            Which summary would you put on the bars, and why?
          </li>
          <li>Name the chart mistake in this report and give the fix.</li>
        </ol>
      </div>
    ),
    solution: (
      <div className="space-y-2">
        <p>(a) Lengths are value minus 500:</p>
        <MathBlock math={`\\frac{${S.household.incomeUrban.mean} - 500}{${S.household.incomeRural.mean} - 500} = \\frac{708.7}{110.6} \\approx 6.41, \\qquad \\frac{${S.household.incomeUrban.mean}}{${S.household.incomeRural.mean}} \\approx 1.98.`} />
        <p>
          (b) Set <MathBlock inline math="(b - L)/(a - L) = 3" /> with <MathBlock inline math="a" /> rural and{' '}
          <MathBlock inline math="b" /> urban. Then <MathBlock inline math="b - L = 3a - 3L" />, so{' '}
          <MathBlock inline math="L = (3a - b)/2 = (1831.8 - 1208.7)/2 = 311.55" />. Any baseline can manufacture
          any ratio, which is why the baseline must be zero for bars.
        </p>
        <p>
          (c) The mean exceeds the median by about 22%, the sign of a long right tail (Chapter 5). The median
          describes the typical household; the mean is pulled up by a few high earners. Either can be shown, but
          the caption must say which, and a dot plot or box plot of the two distributions shows more than two
          bars.
        </p>
        <p>
          (d) Mistake: a truncated bar baseline. Fix: start the bars at zero (urban looks about twice rural, which
          is true) or switch to dots on a labelled scale. Meaning: the honest chart still shows a large urban
          premium, but it is a descriptive gap, not the causal effect of living in a town (Chapter 1).
        </p>
      </div>
    ),
    answer: '(a) 6.41 vs 1.98; (b) L = 311.55; (c) median, labelled; (d) truncated baseline, start at zero',
  },
  {
    id: 'ch21-p4',
    title: 'Error bars that ignore clustering',
    level: 'exam',
    topic: 'Showing uncertainty: which standard error to draw',
    points: 10,
    statement: (
      <div className="space-y-2">
        <p>
          In the synthetic Reading Boost Trial, the estimated intention-to-treat effect is{' '}
          {S.rct.ittObserved} points. The naive standard error (treating 2,400 students as independent) is{' '}
          {S.rct.ittSeNaive}; the standard error clustered by school is {S.rct.ittSeCluster}.
        </p>
        <ol className="list-[lower-alpha] list-inside space-y-1">
          <li>Compute both 95% intervals.</li>
          <li>A slide shows the effect with the naive error bar. What fraction of the honest interval width does the bar show?</li>
          <li>What variance ratio (design effect) do the two standard errors imply?</li>
          <li>Both intervals exclude zero. Why does the choice still matter for the chart?</li>
        </ol>
      </div>
    ),
    solution: (
      <div className="space-y-2">
        <p>(a) Naive and clustered intervals:</p>
        <MathBlock math={`${S.rct.ittObserved} \\pm 1.96(${S.rct.ittSeNaive}) = (2.88,\\ 4.48), \\qquad ${S.rct.ittObserved} \\pm 1.96(${S.rct.ittSeCluster}) = (1.59,\\ 5.76).`} />
        <p>
          (b) Widths scale with the standard error: <MathBlock inline math={`${S.rct.ittSeNaive}/${S.rct.ittSeCluster} \\approx 0.38`} />.
          The slide shows about 38% of the honest uncertainty.
        </p>
        <p>
          (c) <MathBlock inline math={`(${S.rct.ittSeCluster}/${S.rct.ittSeNaive})^2 \\approx 6.79`} />: the
          clustered sampling variance is almost seven times the naive one, because treatment was assigned to
          whole schools and students in a school share shocks (Chapter 20).
        </p>
        <p>
          (d) The reader uses the bar to judge the plausible range of the effect, not only its sign. The naive
          bar says the effect is very likely between about 2.9 and 4.5 points; the honest one allows anything from
          about 1.6 to 5.8. Classic mistake: drawing an error bar with a standard error that ignores the unit of
          randomization. Assumption: the clustered standard error is reliable with 60 schools. Meaning: the
          caption should say “95% CI, clustered by school”.
        </p>
      </div>
    ),
    answer: '(a) (2.88, 4.48) and (1.59, 5.76); (b) about 38%; (c) about 6.8',
  },
  {
    id: 'ch21-p5',
    title: 'Overlapping intervals',
    level: 'exam',
    topic: 'Showing uncertainty: comparing two intervals',
    points: 10,
    statement: (
      <div className="space-y-2">
        <p>Two independent groups have means 20 and 23, each with standard error 0.8.</p>
        <ol className="list-[lower-alpha] list-inside space-y-1">
          <li>Compute each group’s 95% interval. Do they overlap?</li>
          <li>Compute the 95% interval for the difference. Does it exclude zero?</li>
          <li>
            With equal standard errors <MathBlock inline math="s" />, find the gap between means at which the
            individual intervals stop overlapping, and the gap at which the difference becomes significant.
          </li>
          <li>A colleague concludes “the intervals overlap, so there is no difference”. Name the mistake.</li>
        </ol>
      </div>
    ),
    solution: (
      <div className="space-y-2">
        <p>
          (a) Half-width <MathBlock inline math="1.96 \times 0.8 = 1.568" />: intervals (18.43, 21.57) and
          (21.43, 24.57). They overlap, since 21.43 &lt; 21.57.
        </p>
        <p>(b) The difference has standard error <MathBlock inline math="\sqrt{0.8^2 + 0.8^2} = 0.8\sqrt2 \approx 1.131" />, so</p>
        <MathBlock math="3 \pm 1.96 \times 1.131 = 3 \pm 2.217 = (0.78,\ 5.22)," />
        <p>which excludes zero.</p>
        <p>
          (c) Non-overlap needs the gap to exceed the sum of the half-widths,{' '}
          <MathBlock inline math="2 \times 1.96 s = 3.92 s" /> (here 3.136). Significance needs the gap to exceed{' '}
          <MathBlock inline math="1.96\sqrt{2} s \approx 2.77 s" /> (here 2.217). The key step: standard errors
          combine as the square root of the sum of squares, which is smaller than their sum. A gap of 3 sits
          between the two thresholds.
        </p>
        <p>
          (d) The overlap fallacy: treating overlap of individual intervals as a test of the difference. It is too
          conservative. Meaning: when the comparison is the point of the chart, draw the interval of the
          difference.
        </p>
      </div>
    ),
    answer: '(a) overlap; (b) (0.78, 5.22); (c) 3.92s vs 2.77s; (d) overlap fallacy',
  },
  {
    id: 'ch21-p6',
    title: 'Showing every bandwidth',
    level: 'exam',
    topic: 'Communicating results: specification choices',
    points: 10,
    statement: (
      <div className="space-y-2">
        <p>
          In the synthetic Labor Market Study, local linear estimates of the jump in log wage at the
          scholarship cutoff (score 70) are: bandwidth 5, {S.labor.rd.h5.jump} (se {S.labor.rd.h5.se});
          bandwidth 10, {S.labor.rd.h10.jump} (se {S.labor.rd.h10.se}); bandwidth 20,{' '}
          {S.labor.rd.h20.jump} (se {S.labor.rd.h20.se}).
        </p>
        <ol className="list-[lower-alpha] list-inside space-y-1">
          <li>Compute the three 95% intervals.</li>
          <li>Which intervals exclude zero? Which contain the true effect {S.labor.trueDgp.scholarshipTotalEffect} built into the data?</li>
          <li>A press release shows only one bar, 0.1446, and calls it “a 14% wage gain”. What is misleading?</li>
          <li>Describe an honest figure.</li>
        </ol>
      </div>
    ),
    solution: (
      <div className="space-y-2">
        <p>(a) Estimate plus or minus 1.96 standard errors:</p>
        <MathBlock math="h=5:\ (-0.068,\ 0.213), \quad h=10:\ (0.039,\ 0.250), \quad h=20:\ (0.036,\ 0.199)." />
        <p>
          (b) Only the bandwidth-5 interval contains zero, because it uses fewer workers and is noisy. All
          three contain 0.10.
        </p>
        <p>
          (c) Three problems: the largest of three estimates was picked (a small winner’s curse), its interval is
          hidden, and a log-point gap of 0.14 is about a 15.6% wage gain, not 14%, since{' '}
          <MathBlock inline math="e^{0.1446} - 1 \approx 0.156" />. The specification choice is doing the
          arguing.
        </p>
        <p>
          (d) A dot plot with all three estimates and their intervals, bandwidth on the horizontal axis, a
          horizontal line at zero, and the caption stating the method and that the data are synthetic. Optionally
          the binned scatter around the cutoff (Chapter 18). Meaning: the reader sees that the estimate is stable
          at about 0.1 and that small bandwidths are imprecise.
        </p>
      </div>
    ),
    answer: '(a) (−0.068, 0.213), (0.039, 0.250), (0.036, 0.199); (b) h=10, 20 exclude 0; all contain 0.10',
  },
  {
    id: 'ch21-p7',
    title: 'The winner’s curse with two groups',
    level: 'stretch',
    topic: 'Showing uncertainty: ranked estimates',
    points: 8,
    statement: (
      <p>
        Two regions have the same true mean <MathBlock inline math="\mu" />. Each estimate is{' '}
        <MathBlock inline math="\mu + sZ_j" /> with <MathBlock inline math="Z_1, Z_2" /> independent standard
        normals. A chart highlights the larger estimate as “the top region”. Show that the highlighted
        estimate is on average <MathBlock inline math="s/\sqrt{\pi}" /> above the truth, and evaluate it for{' '}
        <MathBlock inline math="s = 0.3" />.
      </p>
    ),
    solution: (
      <div className="space-y-2">
        <p>Use the identity for the maximum of two numbers:</p>
        <MathBlock math="\max(Z_1, Z_2) = \frac{Z_1 + Z_2}{2} + \frac{|Z_1 - Z_2|}{2}." />
        <p>
          The first term has mean 0. The difference <MathBlock inline math="D = Z_1 - Z_2" /> is normal with mean
          0 and variance 2 (variances add). For <MathBlock inline math="D \sim N(0, \sigma^2)" />,{' '}
          <MathBlock inline math="E|D| = \sigma\sqrt{2/\pi}" />. So
        </p>
        <MathBlock math="E[\max(Z_1,Z_2)] = \frac{1}{2}\sqrt{2}\sqrt{\frac{2}{\pi}} = \frac{1}{\sqrt{\pi}} \approx 0.564." />
        <p>
          The highlighted estimate has mean <MathBlock inline math="\mu + s/\sqrt\pi" />; with{' '}
          <MathBlock inline math="s = 0.3" /> it sits about 0.169 above the truth. Twist: the bias comes only from
          selecting on the estimate; each estimate on its own is unbiased. Meaning: a ranked bar chart without
          intervals overstates the winner, and the effect grows with more groups (about 1.87 standard errors for
          20 groups).
        </p>
      </div>
    ),
    answer: 'E[max] = s/√π ≈ 0.169 for s = 0.3',
  },
]
