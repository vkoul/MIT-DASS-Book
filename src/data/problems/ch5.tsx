import type { Problem } from '../types'
import { MathBlock } from '../../components/content/MathBlock'

// Exam-style problems for Chapter 5 (Lecture 5: exploratory data analysis).
// Every numeric answer is verified in scripts/checks/problems-ch5.mjs.
export const problems: Problem[] = [
  {
    id: 'ch5-p1',
    title: 'Density heights with unequal bins',
    level: 'core',
    topic: 'Plotting histograms',
    points: 4,
    statement: (
      <>
        <p>
          A sample of <MathBlock inline math="n = 20" /> commute times (minutes) is grouped into three bins:
          <MathBlock inline math="[0,10)" /> holds 4 observations, <MathBlock inline math="[10,20)" /> holds 10, and{' '}
          <MathBlock inline math="[20,40)" /> holds 6. Compute the density height of each bar, and say which bar
          a raw-count histogram would make look misleadingly tall.
        </p>
      </>
    ),
    solution: (
      <>
        <p>The density height of bin <MathBlock inline math="i" /> is <MathBlock inline math="m_i/(n\,h_i)" />, where <MathBlock inline math="h_i" /> is the bin width.</p>
        <MathBlock math="\frac{4}{20\cdot 10} = 0.02,\qquad \frac{10}{20\cdot 10} = 0.05,\qquad \frac{6}{20\cdot 20} = 0.015" />
        <p>
          Check: the areas are <MathBlock inline math="0.2 + 0.5 + 0.3 = 1" />. The last bin holds more observations
          than the first (6 versus 4), so a count plot draws it taller. Per minute, though, it is the least
          crowded bin, because its 6 observations are spread over 20 minutes.
        </p>
        <p>
          <strong>Classic mistake:</strong> plotting counts when bins have unequal widths. Counts compare bins
          only when all widths are equal. The density scale makes area, not height alone, equal probability.
        </p>
        <p>Meaning: commutes are most concentrated between 10 and 20 minutes; long commutes are spread thin.</p>
      </>
    ),
    answer: 'Heights 0.02, 0.05, 0.015 per minute; the [20,40) bar looks too tall on a count scale.',
  },
  {
    id: 'ch5-p2',
    title: 'Reading an empirical CDF',
    level: 'core',
    topic: 'Plotting estimates of CDFs',
    points: 4,
    statement: (
      <>
        <p>
          The data are 3, 5, 5, 8, 12. The empirical CDF is{' '}
          <MathBlock inline math="\hat F_n(t) = \frac{1}{n}\#\{i : x_i \le t\}" />. Find{' '}
          <MathBlock inline math="\hat F_n(2.9)" />, <MathBlock inline math="\hat F_n(5)" />,{' '}
          <MathBlock inline math="\hat F_n(7)" /> and <MathBlock inline math="\hat F_n(12)" />, and read the median off the ECDF.
        </p>
      </>
    ),
    solution: (
      <>
        <p>Count the observations at or below each value and divide by <MathBlock inline math="n = 5" />.</p>
        <ul className="list-disc list-inside">
          <li><MathBlock inline math="\hat F_n(2.9) = 0/5 = 0" /> (nothing is that small)</li>
          <li><MathBlock inline math="\hat F_n(5) = 3/5 = 0.6" /> (3, 5 and 5; the jump at 5 has size 2/5 because of the tie)</li>
          <li><MathBlock inline math="\hat F_n(7) = 3/5 = 0.6" /> (the ECDF is flat between data points)</li>
          <li><MathBlock inline math="\hat F_n(12) = 1" /></li>
        </ul>
        <p>
          The median is the smallest <MathBlock inline math="t" /> with <MathBlock inline math="\hat F_n(t) \ge 0.5" />, which is 5.
        </p>
        <p>Meaning: the ECDF is a step function that jumps by <MathBlock inline math="1/n" /> at each observation, and quantiles are read horizontally off it.</p>
      </>
    ),
    answer: '0, 0.6, 0.6, 1; median 5.',
  },
  {
    id: 'ch5-p3',
    title: 'A kernel density estimate by hand',
    level: 'exam',
    topic: 'Kernel density estimation',
    points: 10,
    statement: (
      <>
        <p>
          The data are 2, 3, 6. Use the Epanechnikov kernel{' '}
          <MathBlock inline math="K(u) = \tfrac34(1-u^2)" /> for <MathBlock inline math="|u| \le 1" /> (zero otherwise) and
          bandwidth <MathBlock inline math="h = 2" />, so{' '}
          <MathBlock inline math="\hat f_h(x) = \frac{1}{nh}\sum_i K\!\left(\frac{x - x_i}{h}\right)" />.
        </p>
        <p>(a) Compute <MathBlock inline math="\hat f_2(3)" />.</p>
        <p>(b) Compute <MathBlock inline math="\hat f_2(4.5)" /> and <MathBlock inline math="\hat f_2(6)" />. Does the estimate have one mode or two?</p>
        <p>(c) Without computing, what happens to the shape as <MathBlock inline math="h" /> grows to 10? Which feature is at risk?</p>
      </>
    ),
    solution: (
      <>
        <p>(a) The scaled distances from 3 are <MathBlock inline math="(3-2)/2 = 0.5" />, <MathBlock inline math="0" /> and{' '}
          <MathBlock inline math="(3-6)/2 = -1.5" />. The kernel values are{' '}
          <MathBlock inline math="0.75(1-0.25) = 0.5625" />, <MathBlock inline math="0.75" /> and <MathBlock inline math="0" /> (outside the window).
        </p>
        <MathBlock math="\hat f_2(3) = \frac{0.5625 + 0.75 + 0}{3\cdot 2} = \frac{1.3125}{6} = 0.21875" />
        <p>(b) At 4.5 the scaled distances are 1.25, 0.75, -0.75, giving kernel values 0, 0.328125, 0.328125:</p>
        <MathBlock math="\hat f_2(4.5) = \frac{0.65625}{6} = 0.109375" />
        <p>
          At 6 only the observation at 6 is inside the window: <MathBlock inline math="\hat f_2(6) = 0.75/6 = 0.125" />.
          The estimate is high near 2-3 (about 0.22), dips to about 0.11 at 4.5, and rises again to 0.125 at 6:
          two modes, with a valley between them.
        </p>
        <p>
          (c) A bandwidth of 10 makes every bump wider than the whole data range, so all three bumps overlap
          almost completely and the estimate becomes one broad hump. The valley, and so the second mode, is
          smoothed away. This is the oversmoothing side of the bandwidth trade-off; a very small <MathBlock inline math="h" />{' '}
          would do the opposite and give three separate spikes.
        </p>
        <p>Meaning: a KDE is a sum of bumps, one per observation; whether separate groups show up depends on the bandwidth.</p>
      </>
    ),
    answer: '(a) 0.21875 (b) 0.109375 and 0.125, two modes (c) one broad hump; the second mode disappears.',
  },
  {
    id: 'ch5-p4',
    title: 'Riverton incomes: mean, median and the log scale',
    level: 'exam',
    topic: 'Plotting histograms; reading the shape of a distribution',
    points: 10,
    statement: (
      <>
        <p>
          In the synthetic Riverton Household Survey, monthly household income (all 2,000 households, true
          incomes) has mean 849.8, median 698.2, 10th percentile 325.3 and 90th percentile 1,569.3. Among the
          1,928 households that reported income, 61.8% report less than the reported mean. On the log scale,
          the reported incomes have mean 6.545 and median 6.542.
        </p>
        <p>(a) What shape do these numbers imply for the income histogram? Use two separate pieces of evidence.</p>
        <p>(b) A report says &ldquo;the typical household earns 850 a month&rdquo;. Is that a good summary? What would you report instead?</p>
        <p>(c) Compute <MathBlock inline math="e^{6.545}" /> and compare it with the median. Why is the log scale a better place to draw the histogram?</p>
      </>
    ),
    solution: (
      <>
        <p>
          (a) Evidence 1: the mean exceeds the median by about 22% (<MathBlock inline math="849.8/698.2 \approx 1.217" />). A few
          large incomes pull the mean up but leave the median alone. Evidence 2: the upper quantile gap is
          much larger than the lower one, <MathBlock inline math="1569.3 - 698.2 = 871.1" /> versus{' '}
          <MathBlock inline math="698.2 - 325.3 = 372.9" />. Both point to a right-skewed distribution: a peak at
          moderate incomes and a long right tail.
        </p>
        <p>
          (b) No. Because of the skew, most households (61.8% of reporters) earn less than the mean, so the
          mean does not describe a typical household. Report the median (about 700) as the typical value, and
          give the mean separately if total income matters (for example for a tax base).
        </p>
        <p>
          (c) <MathBlock inline math="e^{6.545} \approx 695.6" />, close to the median of reported incomes (694.0).
          On the log scale the mean and median nearly coincide, so the distribution of log income is close to
          symmetric. A histogram of log income spreads the crowded low incomes out and pulls in the long tail,
          so the bins are used evenly and the shape is easy to read. (In the data-generating process log income
          is in fact a sum of normal terms, which is why it looks symmetric.)
        </p>
        <p>
          What the numbers cannot show: they describe synthetic data, and the reported incomes miss 72
          households who refused, disproportionately rich ones, so the reported mean understates the true mean.
        </p>
        <p>Meaning: in skewed data the mean and the typical value differ; a log transformation often makes the shape readable.</p>
      </>
    ),
    answer: '(a) right-skewed (mean > median; upper gap 871.1 > lower gap 372.9) (b) no, report the median (c) about 695.6, close to the median, so log income is roughly symmetric.',
  },
  {
    id: 'ch5-p5',
    title: 'Urban and rural income ECDFs',
    level: 'exam',
    topic: 'Comparing distributions; stochastic dominance',
    points: 10,
    statement: (
      <>
        <p>
          The empirical CDFs of reported income in the synthetic Riverton survey (761 urban, 1,167 rural reporters) take these values:
        </p>
        <table className="text-sm border border-gray-300 dark:border-gray-600 my-2">
          <thead><tr><th className="px-2">t</th><th className="px-2">500</th><th className="px-2">750</th><th className="px-2">1000</th><th className="px-2">1500</th></tr></thead>
          <tbody>
            <tr><td className="px-2">Urban <MathBlock inline math="\hat F_U(t)" /></td><td className="px-2">0.071</td><td className="px-2">0.233</td><td className="px-2">0.480</td><td className="px-2">0.779</td></tr>
            <tr><td className="px-2">Rural <MathBlock inline math="\hat F_R(t)" /></td><td className="px-2">0.435</td><td className="px-2">0.753</td><td className="px-2">0.897</td><td className="px-2">0.975</td></tr>
          </tbody>
        </table>
        <p>(a) Interpret the two values at <MathBlock inline math="t = 1000" /> in words.</p>
        <p>(b) What share of each group earns more than 750? What is the urban median roughly?</p>
        <p>(c) Do the values support the claim that urban incomes first-order stochastically dominate rural incomes? What would you need to check to be sure?</p>
        <p>(d) Does this show that moving a household to a town would raise its income? Explain.</p>
      </>
    ),
    solution: (
      <>
        <p>
          (a) 48.0% of urban reporters and 89.7% of rural reporters earn 1,000 or less. The vertical gap,
          about 42 percentage points, is the difference in the share below 1,000.
        </p>
        <p>
          (b) Above 750: urban <MathBlock inline math="1 - 0.233 = 0.767" />, rural <MathBlock inline math="1 - 0.753 = 0.247" />.
          The urban ECDF crosses 0.5 just above 1,000 (it is 0.480 at 1,000), so the urban median is a little
          over 1,000 (the data give about 1,031).
        </p>
        <p>
          (c) Dominance of urban over rural means <MathBlock inline math="F_U(t) \le F_R(t)" /> for every <MathBlock inline math="t" />:
          the urban curve lies below and to the right. At all four values the urban ECDF is lower, so the
          evidence is consistent with dominance. To be sure you must check every <MathBlock inline math="t" /> (plot both
          ECDFs on one axis and look for a crossing, especially in the tails), and remember that sample ECDFs
          are noisy, so a small crossing in a thin tail may be sampling error.
        </p>
        <p>
          (d) No. The comparison is descriptive. Urban households differ in other ways (for example, heads in
          urban villages have more schooling in these data), so the gap mixes the effect of place with who lives
          there. The data are also synthetic.
        </p>
        <p>Meaning: CDFs turn &ldquo;who tends to earn more&rdquo; into a vertical gap you can read at every income level.</p>
      </>
    ),
    answer: '(a) 48.0% vs 89.7% earn at most 1,000 (b) 76.7% vs 24.7%; urban median just above 1,000 (c) consistent with dominance at these points; check all t (d) no, descriptive only.',
  },
  {
    id: 'ch5-p6',
    title: 'Higher mean is not dominance',
    level: 'exam',
    topic: 'Stochastic dominance',
    points: 10,
    statement: (
      <>
        <p>
          A takes values 1, 2, 3 with probabilities 0.2, 0.3, 0.5. B takes the same values with probabilities 0.4, 0.4, 0.2.
        </p>
        <p>(a) Write both CDFs at 1, 2, 3 and decide whether one distribution first-order stochastically dominates the other.</p>
        <p>(b) Compute both means. Is the ordering of the means consistent with (a)?</p>
        <p>
          (c) Now C equals 0 or 10 with probability 1/2 each, and D equals 4 for sure. Which has the higher mean?
          Does either dominate? Evaluate both CDFs at 1 and at 5.
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          (a) <MathBlock inline math="F_A" />: 0.2, 0.5, 1. <MathBlock inline math="F_B" />: 0.4, 0.8, 1. Since{' '}
          <MathBlock inline math="F_A(t) \le F_B(t)" /> at every value (and both CDFs are flat in between), A dominates B.
        </p>
        <p>
          (b) <MathBlock inline math="E[A] = 0.2 + 0.6 + 1.5 = 2.3" /> and <MathBlock inline math="E[B] = 0.4 + 0.8 + 0.6 = 1.8" />.
          Consistent: dominance implies a higher mean (indeed a higher value of any increasing summary, such as the median).
        </p>
        <p>
          (c) <MathBlock inline math="E[C] = 5 > E[D] = 4" />. But <MathBlock inline math="F_C(1) = 0.5 > F_D(1) = 0" /> while{' '}
          <MathBlock inline math="F_C(5) = 0.5 < F_D(5) = 1" />. The CDFs cross, so neither dominates: C has a
          50% chance of the worst outcome.
        </p>
        <p>
          <strong>Classic mistake:</strong> reading a higher mean as &ldquo;one group is better off across the
          distribution&rdquo;. Dominance implies a higher mean, but not the reverse.
        </p>
        <p>Meaning: dominance is a statement about every threshold, which is why we compare whole CDFs rather than means.</p>
      </>
    ),
    answer: '(a) A dominates B (b) 2.3 > 1.8, consistent (c) C has the higher mean but the CDFs cross, so no dominance.',
  },
  {
    id: 'ch5-p7',
    title: 'What a kernel density estimate preserves',
    level: 'stretch',
    topic: 'Kernel density estimation',
    points: 8,
    statement: (
      <>
        <p>
          Let <MathBlock inline math="K" /> be a kernel that integrates to 1, has mean 0 and variance{' '}
          <MathBlock inline math="\sigma_K^2" />. Show that the KDE <MathBlock inline math="\hat f_h" /> (a) integrates to 1,
          (b) has mean equal to the sample mean <MathBlock inline math="\bar x" />, and (c) has variance{' '}
          <MathBlock inline math="\hat\sigma^2 + h^2\sigma_K^2" />, where{' '}
          <MathBlock inline math="\hat\sigma^2 = \frac1n\sum_i (x_i - \bar x)^2" />. (d) For the data 2, 3, 6 with the
          normal kernel and <MathBlock inline math="h = 1" />, compute the KDE&apos;s variance.
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          Key step: substitute <MathBlock inline math="u = (x - x_i)/h" />, so <MathBlock inline math="x = x_i + hu" /> and{' '}
          <MathBlock inline math="dx = h\,du" />. Each term of the KDE is the density of{' '}
          <MathBlock inline math="x_i + hU" />, where <MathBlock inline math="U" /> has density <MathBlock inline math="K" />.
        </p>
        <MathBlock math="\text{(a)}\quad \int \hat f_h(x)\,dx = \frac1n\sum_i \int \frac1h K\!\left(\frac{x-x_i}{h}\right)dx = \frac1n\sum_i \int K(u)\,du = 1" />
        <MathBlock math="\text{(b)}\quad \int x\,\hat f_h(x)\,dx = \frac1n\sum_i \int (x_i + hu)K(u)\,du = \frac1n\sum_i x_i = \bar x" />
        <p>
          (c) The KDE is the density of a two-stage draw: pick one observation at random, then add{' '}
          <MathBlock inline math="hU" />. By the same substitution,{' '}
          <MathBlock inline math="\int (x-\bar x)^2 \hat f_h(x)\,dx = \frac1n\sum_i \int (x_i - \bar x + hu)^2 K(u)\,du" />.
          The cross term vanishes because <MathBlock inline math="\int uK(u)\,du = 0" />, leaving{' '}
          <MathBlock inline math="\hat\sigma^2 + h^2\sigma_K^2" />.
        </p>
        <p>
          (d) <MathBlock inline math="\bar x = 11/3" />, <MathBlock inline math="\hat\sigma^2 = \frac{(5/3)^2 + (2/3)^2 + (7/3)^2}{3} = \frac{26}{9} \approx 2.889" />.
          The normal kernel has <MathBlock inline math="\sigma_K^2 = 1" />, so the variance is{' '}
          <MathBlock inline math="26/9 + 1 = 35/9 \approx 3.889" />.
        </p>
        <p>Meaning: smoothing keeps the total probability and the center, but always adds spread, more so for a larger bandwidth.</p>
      </>
    ),
    answer: '(a)-(c) by the substitution u = (x - x_i)/h (d) 35/9 ≈ 3.889',
  },
]
