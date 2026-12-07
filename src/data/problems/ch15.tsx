import type { Problem } from '../types'
import { MathBlock } from '../../components/content/MathBlock'

// Exam-style problems for Chapter 15 (lecture 16: nonparametric comparisons and regressions).
// Every number is verified in scripts/checks/problems-ch15.mjs.
export const problems: Problem[] = [
  {
    id: 'ch15-p1',
    title: 'A two-sample Kolmogorov-Smirnov statistic by hand',
    level: 'core',
    topic: 'Comparing two distributions: the Kolmogorov-Smirnov test',
    statement: (
      <div className="space-y-2">
        <p>
          Sample 1 is <MathBlock inline math="X = \{1, 2, 4, 6\}" /> and sample 2 is{' '}
          <MathBlock inline math="Y = \{3, 5, 7, 8\}" />. Compute the empirical CDFs{' '}
          <MathBlock inline math="F_n" /> and <MathBlock inline math="G_m" /> at every data point and the two-sample
          statistic <MathBlock inline math="D_{nm} = \max_x |F_n(x) - G_m(x)|" />. Also give the one-sided statistic{' '}
          <MathBlock inline math="D^+_{nm} = \max_x [F_n(x) - G_m(x)]" />.
        </p>
      </div>
    ),
    solution: (
      <div className="space-y-2">
        <p>
          An empirical CDF is the share of the sample at or below <MathBlock inline math="x" />. It only changes at data
          points, so it is enough to evaluate both functions at the eight pooled values. (Using &ldquo;below&rdquo; instead
          of &ldquo;at or below&rdquo; shifts each jump by an instant but gives the same maximum gap.)
        </p>
        <MathBlock math="\begin{array}{c|cccccccc} x & 1 & 2 & 3 & 4 & 5 & 6 & 7 & 8 \\ \hline F_4(x) & 0.25 & 0.5 & 0.5 & 0.75 & 0.75 & 1 & 1 & 1 \\ G_4(x) & 0 & 0 & 0.25 & 0.25 & 0.5 & 0.5 & 0.75 & 1 \\ F - G & 0.25 & 0.5 & 0.25 & 0.5 & 0.25 & 0.5 & 0.25 & 0 \end{array}" />
        <p>
          The largest absolute gap is 0.5 (reached at 2, 4 and 6), so <MathBlock inline math="D_{44} = 0.5" />. Every gap is
          nonnegative, so <MathBlock inline math="D^+_{44} = 0.5" /> as well.
        </p>
        <p>
          Meaning: the X sample&apos;s CDF lies on or above the Y sample&apos;s everywhere, so X values tend to be smaller; with
          only four points per sample a gap of 0.5 is not unusual, so it would not by itself reject equality.
        </p>
      </div>
    ),
    answer: 'D = 0.5, D+ = 0.5',
    points: 4,
  },
  {
    id: 'ch15-p2',
    title: 'The histogram (uniform) kernel is a local average',
    level: 'core',
    topic: 'Kernel regression: choice of kernel',
    statement: (
      <p>
        Data: <MathBlock inline math="(x, y) = (1, 2), (2, 3), (3, 7), (4, 6), (6, 10)" />. Use the histogram kernel{' '}
        <MathBlock inline math="K(u) = 1/2" /> for <MathBlock inline math="|u| \le 1" /> (zero otherwise) and bandwidth{' '}
        <MathBlock inline math="h = 1.5" />. Compute the kernel regression estimate <MathBlock inline math="\hat g(3)" />.
      </p>
    ),
    solution: (
      <div className="space-y-2">
        <p>
          The scaled distances <MathBlock inline math="u_i = (x_i - 3)/1.5" /> are -1.33, -0.67, 0, 0.67 and 2. Only the
          points at 2, 3 and 4 have <MathBlock inline math="|u| \le 1" />, and each gets the same weight 1/2.
        </p>
        <MathBlock math="\hat g(3) = \frac{\tfrac12(3) + \tfrac12(7) + \tfrac12(6)}{\tfrac12 + \tfrac12 + \tfrac12} = \frac{16}{3} \approx 5.33" />
        <p>
          The constant 1/2 cancels between numerator and denominator, so the estimate is just the plain mean of the
          outcomes in the window. A histogram kernel is a moving bin centred at the point of interest.
        </p>
      </div>
    ),
    answer: 'g-hat(3) = 16/3, about 5.33',
    points: 4,
  },
  {
    id: 'ch15-p3',
    title: 'Two kernels, one point, and the cross-validation trap',
    level: 'exam',
    topic: 'Kernel regression and cross-validation',
    statement: (
      <div className="space-y-2">
        <p>Use the five points of the previous problem, <MathBlock inline math="(1, 2), (2, 3), (3, 7), (4, 6), (6, 10)" />, and bandwidth <MathBlock inline math="h = 2" />.</p>
        <p>(a) Compute <MathBlock inline math="\hat g(3)" /> with the Epanechnikov kernel <MathBlock inline math="K(u) = \tfrac34(1 - u^2)" /> on <MathBlock inline math="|u| \le 1" />.</p>
        <p>(b) Repeat with the quartic kernel <MathBlock inline math="K(u) = \tfrac{15}{16}(1 - u^2)^2" /> on <MathBlock inline math="|u| \le 1" />, and say why the answer moves toward 7.</p>
        <p>(c) Compute the in-sample prediction error <MathBlock inline math="e_i = y_i - \hat g(x_i)" /> and the leave-one-out error <MathBlock inline math="e_{i,-i} = y_i - \hat g_{-i}(x_i)" /> for the observation at <MathBlock inline math="x = 3" /> (Epanechnikov kernel).</p>
        <p>(d) A student proposes choosing <MathBlock inline math="h" /> to minimise <MathBlock inline math="\tfrac1N\sum_i e_i^2" />. What bandwidth does this rule pick, and why is it wrong?</p>
      </div>
    ),
    solution: (
      <div className="space-y-2">
        <p>
          <strong>(a)</strong> <MathBlock inline math="u = (x - 3)/2" /> gives -1, -0.5, 0, 0.5, 1.5. The point at 1 sits
          exactly on the edge and gets <MathBlock inline math="\tfrac34(1-1) = 0" />; the point at 6 is outside. Weights:
          0.5625, 0.75, 0.5625 for outcomes 3, 7, 6.
        </p>
        <MathBlock math="\hat g(3) = \frac{0.5625(3) + 0.75(7) + 0.5625(6)}{1.875} = \frac{10.3125}{1.875} = 5.5" />
        <p>
          <strong>(b)</strong> Quartic weights: <MathBlock inline math="\tfrac{15}{16}(0.75)^2 = 0.5273" /> at the neighbours
          and <MathBlock inline math="\tfrac{15}{16} = 0.9375" /> at the centre. Then{' '}
          <MathBlock inline math="\hat g(3) = (0.5273 \cdot 9 + 0.9375 \cdot 7)/1.9922 = 193/34 \approx 5.68" />. The quartic
          kernel falls off faster away from the centre, so the centre point (outcome 7) gets relatively more weight. With
          a fixed bandwidth, the choice of kernel matters much less than the choice of h.
        </p>
        <p>
          <strong>(c)</strong> In sample, <MathBlock inline math="e_3 = 7 - 5.5 = 1.5" />. Leaving the point out, only the
          points at 2 and 4 remain in the window with equal weights 0.5625, so{' '}
          <MathBlock inline math="\hat g_{-3}(3) = (3 + 6)/2 = 4.5" /> and <MathBlock inline math="e_{3,-3} = 2.5" />.
        </p>
        <p>
          <strong>(d)</strong> This is the classic mistake of scoring a smoother on the data it was fitted to. As{' '}
          <MathBlock inline math="h" /> shrinks below the spacing of the x values, each window contains only its own point,
          so <MathBlock inline math="\hat g(x_i) = y_i" /> and every <MathBlock inline math="e_i = 0" /> (for example, with{' '}
          <MathBlock inline math="h = 0.5" />, <MathBlock inline math="\hat g(3) = 7" /> exactly). The rule picks the smallest
          possible bandwidth, which is pure variance. Cross-validation uses <MathBlock inline math="e_{i,-i}" /> instead, so a
          point cannot predict itself, and the minimiser balances bias against variance.
        </p>
        <p>Meaning: the leave-one-out error (2.5) is larger than the in-sample error (1.5) because it measures how well the curve predicts a point it has not seen.</p>
      </div>
    ),
    answer: '(a) 5.5 (b) 193/34, about 5.68 (c) e = 1.5, leave-one-out e = 2.5 (d) h tends to 0; use leave-one-out errors',
    points: 10,
  },
  {
    id: 'ch15-p4',
    title: 'Riverton: is consumption concave in income?',
    level: 'exam',
    topic: 'Nonparametric regression: binning versus kernel',
    statement: (
      <div className="space-y-2">
        <p>
          In the synthetic Riverton survey (1,928 households with a reported income), binning monthly income gives:
        </p>
        <MathBlock math="\begin{array}{lccc} \text{income bin} & n & \text{mean income} & \text{mean consumption} \\ \hline [0, 500) & 562 & 357.8 & 390.0 \\ [500, 1000) & 850 & 721.6 & 628.9 \\ [1000, 1500) & 319 & 1211.5 & 921.2 \\ [1500, 2000) & 117 & 1671.4 & 1170.4 \\ 2000+ & 80 & 2598.6 & 1622.6 \end{array}" />
        <p>(a) Compute the slope of mean consumption between each pair of adjacent bins. What shape do they suggest?</p>
        <p>(b) The data were generated with <MathBlock inline math="g(x) = 150 + 0.7x - 0.00005x^2" />. Compute the true slope <MathBlock inline math="g'(x)" /> at the midpoint of the first two bins&apos; mean incomes and at the midpoint of the third and fourth. Compare with (a).</p>
        <p>(c) At income 1000 with an Epanechnikov kernel and <MathBlock inline math="h = 400" />, the kernel average is 759.9 while a local linear fit gives 796.4. The truth is <MathBlock inline math="g(1000) = 800" />. Use the bias approximation <MathBlock inline math="h^2\kappa_2[\tfrac12 g''(x) + g'(x)f'(x)/f(x)]" /> to explain the sign of the kernel average&apos;s error, given that the income density is falling at 1000.</p>
        <p>(d) State one thing this analysis cannot show.</p>
      </div>
    ),
    solution: (
      <div className="space-y-2">
        <p>
          <strong>(a)</strong> Slope = change in mean consumption over change in mean income:{' '}
          <MathBlock inline math="(628.9 - 390.0)/(721.6 - 357.8) = 0.657" />, then 0.597, 0.542 and 0.488. Each extra unit
          of income goes with less extra consumption as income rises: the curve is concave.
        </p>
        <p>
          <strong>(b)</strong> <MathBlock inline math="g'(x) = 0.7 - 0.0001x" />. At{' '}
          <MathBlock inline math="(357.8 + 721.6)/2 = 539.7" /> it is 0.646; at 1441.5 it is 0.556. The binned slopes
          (0.657 and 0.542) are close. A chord between two bin means estimates the derivative near the middle of the
          interval, which is why we compare at the midpoints.
        </p>
        <p>
          <strong>(c)</strong> Both terms are negative: <MathBlock inline math="g''(x) = -0.0001 < 0" />, and{' '}
          <MathBlock inline math="g'(1000) = 0.6 > 0" /> times <MathBlock inline math="f'(1000) < 0" /> is negative. So the
          kernel average is biased down. In words: the window contains more households to the left of 1000 (the density
          is falling), and those households consume less, so the plain weighted average is pulled down to 759.9. The
          local linear fit absorbs the slope, which removes the <MathBlock inline math="g'f'/f" /> term and leaves only the
          small curvature term, so it lands at 796.4.
        </p>
        <p>
          <strong>(d)</strong> It describes how average consumption varies across households with different incomes. It
          does not show that giving a household one more unit of income would raise its consumption by 0.6: households
          with higher income also differ in schooling, location and more. The data are synthetic, so none of this is a
          finding about real households.
        </p>
        <p>Meaning: binning and local linear smoothing both recover the concave shape, and the kernel average&apos;s downward error is exactly what the bias formula predicts.</p>
      </div>
    ),
    answer: '(a) 0.657, 0.597, 0.542, 0.488: concave (b) 0.646 and 0.556 (c) both bias terms negative, so the kernel average is too low (d) not a causal marginal propensity',
    points: 10,
  },
  {
    id: 'ch15-p5',
    title: 'Riverton: urban and rural income distributions',
    level: 'exam',
    topic: 'Kolmogorov-Smirnov test and first-order stochastic dominance',
    statement: (
      <div className="space-y-2">
        <p>
          Among the households that reported income, 761 are urban and 1,167 are rural. The largest gap between the two
          empirical CDFs is at income 761.7, where the rural ECDF is 0.769 and the urban ECDF is 0.242. The rural ECDF is
          never below the urban ECDF.
        </p>
        <p>(a) Compute <MathBlock inline math="D_{nm}" /> and the 5% critical value <MathBlock inline math="1.358\sqrt{(n+m)/(nm)}" />. Do you reject <MathBlock inline math="H_0: F = G" />?</p>
        <p>(b) Let <MathBlock inline math="F" /> be the rural CDF and <MathBlock inline math="G" /> the urban CDF. What is <MathBlock inline math="D^+_{nm}" />, and which distribution first-order stochastically dominates the other?</p>
        <p>(c) Why might a KS test reject even if the two means were equal? Why might a t-test of means reject when a KS test of the same data looks weaker?</p>
        <p>(d) About 3.6% of incomes are missing, mostly at the top. Name one way this could affect the comparison.</p>
      </div>
    ),
    solution: (
      <div className="space-y-2">
        <p>
          <strong>(a)</strong> <MathBlock inline math="D = 0.769 - 0.242 = 0.528" />. The critical value is{' '}
          <MathBlock inline math="1.358\sqrt{1928/(761 \cdot 1167)} = 0.0633" />. Since 0.528 is more than eight times
          that, reject equality. Equivalently, the scaled statistic <MathBlock inline math="\sqrt{nm/(n+m)}\,D = 11.33" /> is far
          above 1.358.
        </p>
        <p>
          <strong>(b)</strong> Because the rural ECDF is never below the urban one,{' '}
          <MathBlock inline math="D^+ = \max_x[F(x) - G(x)] = 0.528" />, the same as D. A higher CDF means more mass at low
          incomes, so the urban distribution first-order stochastically dominates the rural one: at every income level, a
          larger share of urban households is above it.
        </p>
        <p>
          <strong>(c)</strong> The KS test compares whole distributions, so it can detect differences in spread or shape
          that leave the mean unchanged (for example, a mean-preserving spread). A t-test aims all its power at the mean,
          so for a pure shift in location it is usually more powerful than KS, which spreads its attention over every x.
        </p>
        <p>
          <strong>(d)</strong> Missing high incomes cut the top of the observed distributions. If urban households refuse
          more often (they are richer), the observed urban ECDF is pushed up at high incomes and the measured gap shrinks
          there. The KS result is about reported incomes, not true incomes.
        </p>
        <p>Meaning: urban and rural income distributions differ decisively in this synthetic sample, with urban incomes higher at every quantile; this is a description, not the effect of moving to a town.</p>
      </div>
    ),
    answer: '(a) D = 0.528 > 0.0633: reject (b) D+ = 0.528; urban FSD rural (c) KS sees shape, t-test targets the mean (d) truncation of the top can shrink the gap',
    points: 10,
  },
  {
    id: 'ch15-p6',
    title: 'Choosing the bandwidth that minimises mean squared error',
    level: 'exam',
    topic: 'Bandwidth choice: bias and variance',
    statement: (
      <div className="space-y-2">
        <p>
          In the chapter&apos;s example (<MathBlock inline math="g(x) = x^2" />, uniform design, <MathBlock inline math="\sigma = 0.5" />, <MathBlock inline math="n = 200" />, Epanechnikov kernel, interior point), the leading-order approximations are bias <MathBlock inline math="\approx 0.2h^2" /> and variance <MathBlock inline math="\approx 0.00075/h" />.
        </p>
        <p>(a) Write MSE(h) and find the bandwidth <MathBlock inline math="h^*" /> that minimises it.</p>
        <p>(b) Compute the MSE at <MathBlock inline math="h^*" /> and compare it with the MSE at <MathBlock inline math="h = 0.1" /> and <MathBlock inline math="h = 0.4" />.</p>
        <p>(c) If the sample size quadruples, by what factor does <MathBlock inline math="h^*" /> change, and by what factor does the minimum MSE change?</p>
        <p>(d) For a correctly specified parametric model, MSE falls like 1/n. Compare, and connect to the lecture&apos;s remark that kernel regression trades flexibility for efficiency.</p>
      </div>
    ),
    solution: (
      <div className="space-y-2">
        <p>
          <strong>(a)</strong> <MathBlock inline math="\text{MSE}(h) = (0.2h^2)^2 + 0.00075/h = 0.04h^4 + 0.00075/h" />. Set the
          derivative to zero: <MathBlock inline math="0.16h^3 = 0.00075/h^2" />, so <MathBlock inline math="h^5 = 0.0046875" /> and{' '}
          <MathBlock inline math="h^* \approx 0.342" />.
        </p>
        <p>
          <strong>(b)</strong> <MathBlock inline math="\text{MSE}(h^*) \approx 0.000548 + 0.002192 = 0.00274" />, below 0.0075 at
          h = 0.1 and 0.0029 at h = 0.4. At the optimum the variance is four times the squared bias, a general feature
          of the <MathBlock inline math="h^4" /> versus <MathBlock inline math="1/h" /> balance.
        </p>
        <p>
          <strong>(c)</strong> In general <MathBlock inline math="h^* = (C_V/(4C_B))^{1/5} n^{-1/5}" />, so quadrupling n
          multiplies <MathBlock inline math="h^*" /> by <MathBlock inline math="4^{-1/5} = 0.758" />. Plugging back in,
          minimum MSE scales like <MathBlock inline math="n^{-4/5}" />, so it falls by <MathBlock inline math="4^{-4/5} = 0.330" />.
          This is the lecture&apos;s &ldquo;promise&rdquo;: as n grows, h shrinks, but slowly enough that{' '}
          <MathBlock inline math="nh \to \infty" />.
        </p>
        <p>
          <strong>(d)</strong> A parametric MSE would fall by a factor of 4 (to 0.25), faster than 0.330. The kernel estimator
          pays for not assuming a functional form with a slower rate: it needs more data for the same precision.
        </p>
        <p>Meaning: the best bandwidth is a balance point that moves with the sample size, which is why it should be chosen from the data rather than fixed in advance.</p>
      </div>
    ),
    answer: '(a) h* = (0.0046875)^(1/5), about 0.342 (b) 0.00274 (c) x0.758 for h*, x0.330 for MSE (d) n^(-4/5) is slower than 1/n',
    points: 10,
  },
  {
    id: 'ch15-p7',
    title: 'Deriving the kernel regression formula from Bayes’ rule',
    level: 'stretch',
    topic: 'Kernel regression: derivation from density estimates',
    statement: (
      <div className="space-y-2">
        <p>
          Start from <MathBlock inline math="g(x) = E[Y \mid X = x] = \int y f(x, y)\,dy \,/\, f(x)" />. Estimate the joint density
          with a product kernel and the marginal density with the same kernel:
        </p>
        <MathBlock math="\hat f(x, y) = \frac{1}{Nh^2}\sum_{i=1}^N K\!\left(\frac{x - x_i}{h}\right)K\!\left(\frac{y - y_i}{h}\right), \qquad \hat f(x) = \frac{1}{Nh}\sum_{i=1}^N K\!\left(\frac{x - x_i}{h}\right)" />
        <p>
          where K is a symmetric density (it integrates to 1 and has mean 0). Show that plugging these in gives the
          Nadaraya-Watson formula. Then explain why the same argument with <MathBlock inline math="e_i^2" /> in place of{' '}
          <MathBlock inline math="y_i" /> estimates the conditional variance used for confidence bands.
        </p>
      </div>
    ),
    solution: (
      <div className="space-y-2">
        <p><strong>Step 1: the numerator.</strong> Swap the sum and the integral:</p>
        <MathBlock math="\int y \hat f(x, y)\,dy = \frac{1}{Nh}\sum_i K\!\left(\tfrac{x - x_i}{h}\right) \int y \,\frac1h K\!\left(\tfrac{y - y_i}{h}\right) dy" />
        <p>
          <strong>Step 2: the inner integral.</strong> Substitute <MathBlock inline math="y = y_i + hv" />, so{' '}
          <MathBlock inline math="dy = h\,dv" />:{' '}
          <MathBlock inline math="\int (y_i + hv) K(v)\,dv = y_i \int K + h\int vK = y_i \cdot 1 + h \cdot 0 = y_i" />. This uses
          both assumptions on K: it integrates to one, and it is symmetric so its mean is zero.
        </p>
        <p><strong>Step 3: divide.</strong></p>
        <MathBlock math="\hat g(x) = \frac{\tfrac{1}{Nh}\sum_i y_i K\!\left(\tfrac{x - x_i}{h}\right)}{\tfrac{1}{Nh}\sum_i K\!\left(\tfrac{x - x_i}{h}\right)} = \frac{\sum_i y_i K\!\left(\tfrac{x - x_i}{h}\right)}{\sum_i K\!\left(\tfrac{x - x_i}{h}\right)}" />
        <p>
          The <MathBlock inline math="1/(Nh)" /> factors cancel, and the bandwidth in the y direction has disappeared: only
          the x bandwidth matters.
        </p>
        <p>
          <strong>Step 4: the variance.</strong> Write <MathBlock inline math="e_i = y_i - g(x_i)" /> with{' '}
          <MathBlock inline math="E[e_i \mid X_i] = 0" />. Then <MathBlock inline math="E[e_i^2 \mid X_i = x] = \sigma^2(x)" />,
          so <MathBlock inline math="\sigma^2(x)" /> is itself a conditional mean, of the new outcome <MathBlock inline math="e_i^2" />.
          Running the same kernel regression with <MathBlock inline math="\hat e_i^2" /> as the outcome estimates it, and a
          pointwise band is <MathBlock inline math="\hat g(x) \pm 1.96\,\widehat{\text{se}}(x)" /> with the standard error built
          from <MathBlock inline math="\hat\sigma^2(x)" />.
        </p>
        <p>Meaning: kernel regression is not an ad hoc recipe; it is the conditional mean computed from kernel density estimates, which is why the same tool also estimates the conditional variance.</p>
      </div>
    ),
    answer: 'g-hat(x) = sum of y_i K((x - x_i)/h) over sum of K((x - x_i)/h); the y-direction kernel integrates to y_i',
    points: 8,
  },
]
