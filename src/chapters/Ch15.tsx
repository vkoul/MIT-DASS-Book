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

export default function Ch15() {
  return (
    <ChapterLayout title="Nonparametric Regression" subtitle="Module 15">

      {/* ── Independence notice ── */}
      <div className="bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 p-4 rounded-r-lg text-sm">
        <p className="text-amber-900 dark:text-amber-100">
          Independently authored; not endorsed by MIT. This chapter now follows the topics and notation of lecture 16 (more exploratory data analysis: nonparametric comparisons and regressions): the Kolmogorov-Smirnov test, a first look at joint distributions, kernel regression of <em>y</em> on <em>x</em> written as <em>g(x)</em>, kernel choice, cross-validation, confidence bands and other nonparametric methods. The explanations, examples and numbers are our own; the lecture slides are not reproduced here.
        </p>
      </div>

      {/* ── Learning Objectives ── */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-r-lg mt-6">
        <h3 className="font-semibold text-blue-800 dark:text-blue-200">Learning Objectives</h3>
        <ul className="list-disc list-inside text-sm text-blue-700 dark:text-blue-300 mt-2 space-y-1">
          <li>State the estimand of a regression function as a conditional mean, and say what it means for a function to be nonparametric</li>
          <li>Compute a binning estimate of a conditional mean from a small dataset, showing each arithmetic step</li>
          <li>Compute a Nadaraya-Watson kernel estimate at a point with an Epanechnikov kernel and a stated bandwidth</li>
          <li>Compute a local linear fit at a boundary point and explain why it differs from the kernel average there</li>
          <li>Explain the bandwidth bias-variance trade-off using the leading-order approximations, and state their assumptions</li>
          <li>Recognize boundary bias and extrapolation as failure modes, and choose a diagnostic such as cross-validation to select a bandwidth</li>
          <li>Compute a two-sample Kolmogorov-Smirnov statistic, compare it with a critical value, and use the one-sided version to test first-order stochastic dominance</li>
          <li>Derive the kernel regression formula from kernel density estimates, and explain how a pointwise confidence band is built</li>
        </ul>
      </div>

      <ChapterBridge
        builtOn={[
          { to: '/ch5', label: 'Ch 5: Exploratory data analysis', why: 'The empirical CDF and the kernel density estimate are the two building blocks of this chapter: one for the KS test, one for kernel regression.' },
          { to: '/ch9', label: 'Ch 9: Moments and conditional expectation', why: 'Kernel regression estimates the conditional expectation E[Y | X = x] without assuming its shape.' },
        ]}
        leadsTo={[
          { to: '/ch16', label: 'Ch 16: The linear model', why: 'The linear model is the parametric alternative: it assumes the conditional mean is a line and gains precision in return.' },
          { to: '/ch18', label: 'Ch 18: Regression discontinuity', why: 'A regression discontinuity estimate is a local linear fit on each side of a cutoff, with the bandwidth trade-off from this chapter.' },
        ]}
      />

      <div className="bg-slate-50 dark:bg-slate-800/40 border border-slate-300 dark:border-slate-600 p-4 rounded-lg text-sm my-4">
        <p className="font-semibold">Notation used here (as in the lecture)</p>
        <p className="mt-1">
          The regression function is <MathBlock inline math="g(x) = E[Y \mid X = x]" />, so each observation satisfies <MathBlock inline math="y = g(x) + \varepsilon" /> with <MathBlock inline math="\varepsilon" /> the prediction error. The kernel is <MathBlock inline math="K" />, the bandwidth is <MathBlock inline math="h" />, and empirical CDFs are <MathBlock inline math="F_n" /> and <MathBlock inline math="G_m" />. Many textbooks write <MathBlock inline math="m(x)" /> for the regression function and call the kernel regression estimator the Nadaraya-Watson estimator; both names refer to the same objects.
        </p>
      </div>

      {/* ── Prerequisites ── */}
      <h2>Prerequisites</h2>
      <p>
        This chapter assumes you can compute a mean, a weighted mean, and a sample variance (Chapters 1 to 5), that you know the idea of an expected value and a conditional distribution (Chapters 6 to 8), and that you have met regression as a way of summarizing how one variable varies with another. The most useful concept to have in hand is{' '}
        <ConceptLink conceptId="np-conditional-mean">the conditional mean</ConceptLink>, which this chapter defines formally. For the general warning that an association is not a causal effect, revisit{' '}
        <ConceptLink conceptId="correlation-vs-causation">correlation vs. causation</ConceptLink>. Two tools from Chapter 5 come back: the{' '}
        <ConceptLink conceptId="empirical-cdf">empirical CDF</ConceptLink> and the{' '}
        <ConceptLink conceptId="kernel-density-estimation">kernel density estimate</ConceptLink>, together with the idea of{' '}
        <ConceptLink conceptId="conditional-expectation">conditional expectation</ConceptLink> from Chapter 9.
      </p>

      {/* ── Lecture 16 part 1: comparing distributions ── */}
      <h2>Exploration Before Models: Comparing Two Distributions</h2>
      <p>
        With a randomized experiment we usually arrive with a hypothesis to test. With observational data we often do not, so the first job is to look. The lecture starts where Chapter 5 left off: plotting one continuous variable separately for two groups (its example compares the shooting records of two basketball players) with overlaid densities, CDFs and box plots. A picture shows that two distributions differ; a test says whether the difference is larger than sampling noise would produce.
      </p>
      <p>
        Chapter 14 tested whether a treatment changes the <em>mean</em> outcome. Here the question is broader: are the whole distributions of two samples the same? Let <MathBlock inline math="X_1, \ldots, X_n" /> be a random sample with CDF <MathBlock inline math="F" />, and <MathBlock inline math="Y_1, \ldots, Y_m" /> an independent sample with CDF <MathBlock inline math="G" />. We test <MathBlock inline math="H_0: F = G" /> against <MathBlock inline math="H_a: F \ne G" /> with the{' '}
        <ConceptLink conceptId="np-ks-test">Kolmogorov-Smirnov (KS) statistic</ConceptLink>:
      </p>
      <MathBlock math="D_{nm} = \max_x \bigl|F_n(x) - G_m(x)\bigr|, \qquad F_n(x) = \frac{1}{n}\sum_{i=1}^{n} \mathbf{1}(X_i \le x)" />
      <p>
        Each empirical CDF counts the share of its sample at or below <MathBlock inline math="x" />. (The lecture counts the points strictly below <MathBlock inline math="x" />; the largest gap is the same either way.) Because both functions are step functions that jump only at data points, the maximum can be found by checking the pooled data points one by one.
      </p>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: the KS statistic is the widest vertical gap between two staircases.</p>
        <p className="text-sm text-sky-900 dark:text-sky-100 mt-1">
          <strong>Picture.</strong> Draw both empirical CDFs on one chart. Each climbs from 0 to 1. If the samples come from the same distribution, the staircases stay close; if one sample tends to be larger, its staircase climbs later and a gap opens. <MathBlock inline math="D_{nm}" /> is the length of the longest vertical line you can draw between them.
        </p>
        <p className="text-sm text-sky-900 dark:text-sky-100 mt-1">
          <strong>Why it works.</strong> Under the null, the value <MathBlock inline math="F(X_i)" /> of each observation is uniform on [0, 1] (the probability integral transform of Chapter 7). So the gap between the two staircases behaves the same way whatever the common distribution is, and the scaled statistic <MathBlock inline math="\sqrt{nm/(n+m)}\,D_{nm}" /> has one known limiting distribution. One table of critical values serves every continuous distribution: reject at level <MathBlock inline math="\alpha" /> if <MathBlock inline math="D_{nm} > c(\alpha)\sqrt{(n+m)/(nm)}" />, with <MathBlock inline math="c(0.05) \approx 1.36" /> and <MathBlock inline math="c(0.01) \approx 1.63" />. In R this is <code>ks.test</code>.
        </p>
        <p className="text-sm text-sky-900 dark:text-sky-100 mt-1">
          <strong>Common mistake.</strong> Reading a KS rejection as &ldquo;the means differ&rdquo;. Counterexample: one sample is centred at 0 with standard deviation 1 and the other is centred at 0 with standard deviation 3. The means are equal, yet with large samples the KS test rejects, because the wider distribution has more mass in both tails. Conversely, for a pure shift in the mean, a t-test usually has more power than KS.
        </p>
      </div>

      <h3>Worked example: a KS statistic with seven points</h3>
      <p>
        Take <MathBlock inline math="X = \{2, 4, 5\}" /> (n = 3) and <MathBlock inline math="Y = \{1, 3, 6, 7\}" /> (m = 4). Evaluate both empirical CDFs at the pooled points:
      </p>
      <MathBlock math="\begin{array}{c|ccccccc} x & 1 & 2 & 3 & 4 & 5 & 6 & 7 \\ \hline F_3(x) & 0 & 1/3 & 1/3 & 2/3 & 1 & 1 & 1 \\ G_4(x) & 0.25 & 0.25 & 0.5 & 0.5 & 0.5 & 0.75 & 1 \\ |F - G| & 0.25 & 0.083 & 0.167 & 0.167 & 0.5 & 0.25 & 0 \end{array}" />
      <p>
        The widest gap is at <MathBlock inline math="x = 5" />, where all of X but only half of Y lies at or below 5, so <MathBlock inline math="D_{34} = 0.5" />. The large-sample 5% cutoff would be <MathBlock inline math="1.36\sqrt{7/12} \approx 1.04" />, larger than any possible gap, which says that with seven points no difference could be declared significant by this approximation (exact small-sample tables are used in practice). The arithmetic, not the decision, is the point of the example.
      </p>

      <h3>One-sided version: testing stochastic dominance</h3>
      <p>
        Sometimes the question is directional: does the treated distribution sit to the right of the control distribution? Recall from Chapter 5 that <MathBlock inline math="G" /> first-order{' '}
        <ConceptLink conceptId="stochastic-dominance">stochastically dominates</ConceptLink> <MathBlock inline math="F" /> when <MathBlock inline math="G(x) \le F(x)" /> everywhere: at every level, the G population has a larger share above it. To test <MathBlock inline math="H_0: F = G" /> against <MathBlock inline math="H_a: F > G" />, drop the absolute value:
      </p>
      <MathBlock math="D^+_{nm} = \max_x \bigl[F_n(x) - G_m(x)\bigr]" />
      <p>
        Large values of <MathBlock inline math="D^+_{nm}" /> say that the first sample&apos;s CDF is above the second&apos;s somewhere by more than chance allows, which is evidence that <MathBlock inline math="G" /> dominates <MathBlock inline math="F" />.
      </p>
      <p>
        <strong>One sample.</strong> The same idea tests whether one sample follows a fully specified distribution <MathBlock inline math="F" /> (for example, a normal with given mean and variance): <MathBlock inline math="D_n = \max_x |F_n(x) - F(x)|" />, rejecting when <MathBlock inline math="\sqrt{n}\,D_n" /> exceeds the KS critical value. The lecture applies it to one player&apos;s shooting data. If the parameters of <MathBlock inline math="F" /> are estimated from the same sample, the usual critical values are too large and the test is conservative.
      </p>

      <RunningCase dataset="household" title="Do urban and rural incomes come from the same distribution?">
        <p>
          Of the {S.household.n.toLocaleString()} Riverton households, {S.household.missingIncome.count} did not report income, leaving 761 urban and 1,167 rural reports. The two empirical CDFs are furthest apart at a monthly income of 761.7: 76.9% of rural households are at or below it, against 24.2% of urban households. So <MathBlock inline math="D_{nm} = 0.528" />.
        </p>
        <p>
          The 5% critical value is <MathBlock inline math="1.36\sqrt{1928/(761 \times 1167)} \approx 0.063" />, so equality is rejected decisively. The rural ECDF is never below the urban one, so <MathBlock inline math="D^+ = D = 0.528" />: urban income first-order stochastically dominates rural income at every level, consistent with the urban and rural medians of the full (true) incomes, {S.household.incomeUrban.median} and {S.household.incomeRural.median}.
        </p>
        <p>
          <strong>What it cannot show.</strong> This describes two groups of households; it is not the effect of living in a town, since urban households also have more schooling. It uses reported incomes only, and refusals are concentrated at the top, so the true distributions differ slightly from the ones compared. The data are synthetic.
        </p>
      </RunningCase>

      <h3>From two groups to two continuous variables</h3>
      <p>
        When both variables are continuous, a first look is a picture of their{' '}
        <ConceptLink conceptId="joint-distribution">joint distribution</ConceptLink> (Chapter 6). The lecture&apos;s example plots the location of basketball shots by distance from the baseline and distance from the midline. Each margin on its own looks unremarkable, but a two-dimensional histogram of the pair reveals the shape of the court, with a visible bunching of attempts just behind the three-point line. The lesson: some patterns only appear in the joint distribution. The rest of the chapter asks a narrower question about a joint distribution: how does the <em>average</em> of one variable change with the other?
      </p>

      {/* ── Research question and prediction ── */}
      <h2>The Research Question</h2>
      <p>
        Suppose a team wants to know how a household's monthly energy use changes with the outdoor temperature. They have thousands of paired observations. A straight line is a convenient summary, but energy use may rise steeply in cold weather, flatten in mild weather, and rise again in heat. The question is: <em>what is the average energy use at each temperature, without forcing the curve to be a straight line?</em>
      </p>

      <ExpandableReading title="Prediction prompt (answer before reading on)">
        <p>
          Imagine you split the temperature range into two bins, below and above 15 degrees, and report the average energy use in each. Then you split it into ten narrower bins. Which summary do you expect to change more if you move the cutoff of one bin by a degree, and why? Write down your answer before continuing.
        </p>
      </ExpandableReading>

      {/* ── Intuition ── */}
      <h2>Intuition: Average Behavior at Each Point</h2>
      <p>
        A regression function describes the average of an outcome <em>Y</em> among units that share the same value of a regressor <em>X</em>. We do not need to assume that the average follows a line, a parabola, or any other fixed family. We only need the average to be a smooth function of <em>x</em>. Nonparametric regression means that the shape of this function is estimated from the data rather than chosen in advance.
      </p>
      <p>
        The simplest version of the idea is to look at nearby points. If you want the average energy use at 10 degrees, take the households whose temperature is close to 10 degrees and average their energy use. The closer the neighbors, the more the average describes the point you care about. The tension is that closer neighbors also mean fewer observations.
      </p>

      {/* ── Estimand before estimator ── */}
      <h2>Estimand Before Estimator</h2>
      <p>
        The estimand is the quantity we want to know. The estimator is the rule we apply to the data. The estimate is the number the rule produces from one particular sample. Keeping these separate prevents a common confusion: a bad estimate is not the same as a bad estimand.
      </p>
      <p>
        Let <em>X</em> be a continuous regressor with density <em>f(x)</em>, and let <em>Y</em> be the outcome. The estimand is the regression function:
      </p>
      <MathBlock math="g(x) = E[Y \mid X = x]" />
      <p>
        The estimator is a function of the sample <MathBlock inline math="(X_1, Y_1), \ldots, (X_n, Y_n)" /> that is evaluated at a chosen point <MathBlock inline math="x_0" />. Two estimators are developed below: binning and kernel smoothing. Each produces an estimate <MathBlock inline math="\hat g(x_0)" /> for one sample.
      </p>
      <p>
        Writing <MathBlock inline math="y = g(x) + \varepsilon" /> defines the prediction error <MathBlock inline math="\varepsilon = y - g(x)" />, and by the law of iterated expectations (Chapter 9) it has <MathBlock inline math="E[\varepsilon \mid X = x] = 0" /> automatically. Nothing in this equation says that <em>x</em> causes <em>y</em>: the relationship may be causal or not, and the estimation problem is the same either way.
      </p>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: g(x) is the average height of the scatter above each x.</p>
        <p className="text-sm text-sky-900 dark:text-sky-100 mt-1">
          <strong>Picture.</strong> Slice the scatter plot into thin vertical strips. Within each strip, mark the average of the y values. Join the marks: that curve is <MathBlock inline math="g" />. Every estimator in this chapter is a way of choosing how thick the strips are and how to weight points inside them.
        </p>
        <p className="text-sm text-sky-900 dark:text-sky-100 mt-1">
          <strong>Why it is the right target.</strong> Among all functions of <em>x</em>, the conditional mean minimises the expected squared prediction error <MathBlock inline math="E[(Y - q(X))^2]" />, because any other function adds the term <MathBlock inline math="E[(g(X) - q(X))^2] \ge 0" />. So a smoother that tracks <MathBlock inline math="g" /> is also the best predictor in squared-error terms.
        </p>
        <p className="text-sm text-sky-900 dark:text-sky-100 mt-1">
          <strong>Common mistake.</strong> Treating <MathBlock inline math="g" /> as a causal response curve. Counterexample: across Riverton households, average consumption rises with reported income, but part of that rise reflects other differences between richer and poorer households (location, schooling). The curve answers &ldquo;what is typical at this income?&rdquo;, not &ldquo;what happens if income changes?&rdquo;.
        </p>
      </div>

      {/* ── Binning ── */}
      <h2>Binning Estimator</h2>
      <p>
        Choose a set of bins that partition the range of <em>x</em>. Within each bin, average the outcomes. The estimator is a step function that is constant across each bin:
      </p>
      <MathBlock math="\hat g_{\text{bin}}(x) = \frac{1}{n_b} \sum_{i:\, X_i \in B(x)} Y_i" />
      <p>
        Here <MathBlock inline math="B(x)" /> is the bin containing <MathBlock inline math="x" />, and <MathBlock inline math="n_b" /> is the number of observations in that bin. The rule is easy to explain to a non-specialist, which is its main strength. Its weakness is that the step function jumps at the bin edges, and the choice of edges changes the answer.
      </p>

      <h3>Worked example: binning</h3>
      <p>
        Take six synthetic points, chosen only to make arithmetic easy:
      </p>
      <MathBlock math="(x, y): \; (0.1, 1),\ (0.2, 2),\ (0.4, 2),\ (0.6, 4),\ (0.8, 5),\ (0.9, 6)" />
      <p>Use two bins: <MathBlock inline math="[0, 0.5)" /> and <MathBlock inline math="[0.5, 1]" />.</p>
      <ol>
        <li>Bin 1 contains <MathBlock inline math="x = 0.1, 0.2, 0.4" />, with outcomes 1, 2, 2. Its sum is 5 and it has 3 observations, so <MathBlock inline math="\hat g_{\text{bin}} = 5/3 \approx 1.667" /> on that bin.</li>
        <li>Bin 2 contains <MathBlock inline math="x = 0.6, 0.8, 0.9" />, with outcomes 4, 5, 6. Its sum is 15 and it has 3 observations, so <MathBlock inline math="\hat g_{\text{bin}} = 15/3 = 5" /> on that bin.</li>
      </ol>
      <p>
        Now move the cutoff from 0.5 to 0.45. Bin 1 still contains 0.1, 0.2, 0.4, but bin 2 gains nothing new, so the answer is unchanged here. Move the cutoff to 0.7 instead, and the point 0.6 moves into bin 1: bin 1 has outcomes 1, 2, 2, 4 (mean 9/4 = 2.25), and bin 2 has 5, 6 (mean 5.5). The estimate at 0.6 jumped from 5 to 2.25 through a choice of edges, not through any change in the data. That sensitivity is the first warning sign of the method.
      </p>

      {/* ── Kernel smoothing ── */}
      <h2>Kernel Smoothing: The Nadaraya-Watson Estimator</h2>
      <p>
        A kernel removes the arbitrary edges. Instead of a hard bin, each observation receives a weight that declines smoothly with its distance from <MathBlock inline math="x_0" />. The weight is a kernel function <MathBlock inline math="K" /> evaluated at a scaled distance, controlled by a bandwidth <MathBlock inline math="h > 0" />.
      </p>
      <MathBlock math="\hat g_h(x_0) = \frac{\sum_{i=1}^{n} K\!\left(\frac{X_i - x_0}{h}\right) Y_i}{\sum_{i=1}^{n} K\!\left(\frac{X_i - x_0}{h}\right)}" />
      <p>
        We use the Epanechnikov kernel <MathBlock inline math="K(u) = 0.75\,(1 - u^2)" /> for <MathBlock inline math="|u| \le 1" /> and zero otherwise. It is symmetric, nonnegative, integrates to one, and gives zero weight to points farther than <MathBlock inline math="h" /> away. The bandwidth <em>h</em> is the half-width of the window.
      </p>
      <p>
        The lecture lists three common kernels, all densities on <MathBlock inline math="[-1, 1]" />: the <strong>histogram (uniform)</strong> kernel <MathBlock inline math="K(u) = 1/2" />, which gives a plain moving average; the <strong>Epanechnikov</strong> kernel above; and the <strong>quartic (biweight)</strong> kernel, proportional to <MathBlock inline math="(1 - u^2)^2" />, which falls off faster and puts more relative weight on the centre. With a normalising constant of <MathBlock inline math="15/16" /> the quartic kernel integrates to one; the constant cancels in the regression formula anyway, so only the shape matters. (The slide text we worked from prints the quartic constant in a garbled form, so we state the standard one.) In practice the choice of kernel changes little; the choice of bandwidth changes a lot.
      </p>
      <p>
        To draw the curve, choose a grid of evaluation points (say 50 values of <em>x</em> across the data range) and compute <MathBlock inline math="\hat g" /> at each. Its large-sample behaviour is the lecture&apos;s &ldquo;promise&rdquo;: as <MathBlock inline math="h \to 0" /> the bias goes to zero, and as <MathBlock inline math="nh \to \infty" /> the variance goes to zero. So with more data you shrink the bandwidth, but slowly enough that each window still holds more and more observations.
      </p>

      <ExpandableReading title="Deep dive: where the kernel regression formula comes from">
        <p>
          By Bayes&apos; rule, <MathBlock inline math="g(x) = \int y f(y \mid x)\,dy = \int y f(x, y)\,dy \,/\, f(x)" />. Kernel regression replaces both densities with their kernel estimates from Chapter 5. The denominator is the kernel density estimate <MathBlock inline math="\hat f(x) = \frac{1}{Nh}\sum_i K\left(\frac{x - x_i}{h}\right)" />, a weighted share of observations within distance <em>h</em> of <em>x</em>. For the numerator, use a product kernel for the joint density and integrate over <em>y</em>: because the kernel in the <em>y</em> direction is a symmetric density, <MathBlock inline math="\int y\,\tfrac1h K\left(\tfrac{y - y_i}{h}\right)dy = y_i" />, so the numerator becomes <MathBlock inline math="\frac{1}{Nh}\sum_i y_i K\left(\frac{x - x_i}{h}\right)" />.
        </p>
        <p className="mt-2">
          Dividing, the <MathBlock inline math="1/(Nh)" /> factors cancel and the formula above appears: a weighted average of the <MathBlock inline math="y_i" />, with weights that decline as <MathBlock inline math="x_i" /> moves away from <em>x</em>. Problem 7 below asks you to fill in each step.
        </p>
      </ExpandableReading>

      <h3>Worked example: kernel estimate at x0 = 0.4</h3>
      <p>
        Use the same six points and set <MathBlock inline math="h = 0.25" />. The scaled distances are <MathBlock inline math="u = (X_i - 0.4)/0.25" />:
      </p>
      <ol>
        <li><MathBlock inline math="x = 0.1" />: <MathBlock inline math="u = -1.2" />, outside the window, so weight 0.</li>
        <li><MathBlock inline math="x = 0.2" />: <MathBlock inline math="u = -0.8" />, weight <MathBlock inline math="0.75(1 - 0.64) = 0.27" />, outcome 2.</li>
        <li><MathBlock inline math="x = 0.4" />: <MathBlock inline math="u = 0" />, weight <MathBlock inline math="0.75" />, outcome 2.</li>
        <li><MathBlock inline math="x = 0.6" />: <MathBlock inline math="u = 0.8" />, weight <MathBlock inline math="0.27" />, outcome 4.</li>
        <li><MathBlock inline math="x = 0.8" />: <MathBlock inline math="u = 1.6" />, outside the window, so weight 0.</li>
      </ol>
      <p>
        The weights sum to <MathBlock inline math="0.27 + 0.75 + 0.27 = 1.29" />. The weighted sum of outcomes is <MathBlock inline math="0.27(2) + 0.75(2) + 0.27(4) = 0.54 + 1.50 + 1.08 = 3.12" />. Therefore
      </p>
      <MathBlock math="\hat g_{0.25}(0.4) = \frac{3.12}{1.29} = \frac{104}{43} \approx 2.419" />

      {/* ── Local linear ── */}
      <h2>Local Linear Regression</h2>
      <p>
        The kernel average implicitly fits a constant near <MathBlock inline math="x_0" />. If the regression function is sloped, a constant is wrong in a systematic way, and the error is largest where the window is lopsided, which happens at the edge of the data. The local linear estimator fits a straight line by weighted least squares near <MathBlock inline math="x_0" />, and reports the fitted value at that point:
      </p>
      <MathBlock math="(\hat a, \hat b) = \arg\min_{a,\, b} \sum_{i=1}^{n} K\!\left(\frac{X_i - x_0}{h}\right)\bigl(Y_i - a - b(X_i - x_0)\bigr)^2, \qquad \hat g_{\text{LL}}(x_0) = \hat a" />
      <p>
        Because the line is centered at <MathBlock inline math="x_0" />, the intercept <MathBlock inline math="\hat a" /> is the fitted value at <MathBlock inline math="x_0" />.
      </p>

      <h3>Worked example: local linear fit at the boundary x0 = 0.1</h3>
      <p>
        Keep <MathBlock inline math="h = 0.25" />. Now the window is <MathBlock inline math="[-0.15, 0.35]" />, which contains only two observations: <MathBlock inline math="(0.1, 1)" /> with <MathBlock inline math="u = 0" /> and weight 0.75, and <MathBlock inline math="(0.2, 2)" /> with <MathBlock inline math="u = 0.4" /> and weight <MathBlock inline math="0.75(1 - 0.16) = 0.63" />.
      </p>
      <ol>
        <li>The kernel average gives <MathBlock inline math="\hat g_{0.25}(0.1) = \dfrac{0.75(1) + 0.63(2)}{0.75 + 0.63} = \dfrac{2.01}{1.38} = \dfrac{67}{46} \approx 1.457" />.</li>
        <li>The local linear fit has two points to fit a line with two parameters. A line through two points is exact, so the weights do not matter. The slope is <MathBlock inline math="(2 - 1)/(0.2 - 0.1) = 10" /> and the fitted value at <MathBlock inline math="x_0 = 0.1" /> is <MathBlock inline math="1" />.</li>
      </ol>
      <p>
        The kernel average says about 1.46 and the local linear fit says 1.00. The kernel average is pulled up by the point at 0.2, which lies on the side of the window where the data rise. The local linear fit uses the slope to correct for that pull. This is the boundary problem in miniature, and it is discussed in more detail below.
      </p>
      <p>
        <strong>Other nonparametric methods.</strong> The lecture closes with two alternatives. <em>Series estimation</em> approximates <em>g</em> by a polynomial in <em>x</em> whose degree grows with the sample size; <em>splines</em> join low-degree polynomials at chosen knots so that the curve can bend in different places. Local linear regression (often called loess or lowess in software) is the version you will meet most, and it reappears in Chapter 18 as the standard way to estimate a jump at a cutoff. Each method has a smoothing choice playing the role of <em>h</em>: the polynomial degree or the number of knots.
      </p>

      {/* ── Bias-variance ── */}
      <h2>The Bandwidth Trade-off</h2>
      <p>
        The bandwidth controls the trade-off that defines this whole subject. A large <em>h</em> averages many observations, so the estimate is stable but may hide real curvature. A small <em>h</em> follows the data closely, so the estimate can track curvature but is noisy.
      </p>
      <p>
        We make this precise under the following assumptions:
      </p>
      <ul>
        <li>The regression function <MathBlock inline math="g" /> has a bounded second derivative near <MathBlock inline math="x_0" />, and <MathBlock inline math="f" /> is continuous and positive near <MathBlock inline math="x_0" />.</li>
        <li>The errors have mean zero and constant variance <MathBlock inline math="\sigma^2" />, and the observations are independent.</li>
        <li><MathBlock inline math="x_0" /> is an interior point, far enough from the edges of the support that the window does not leave the data range.</li>
        <li><MathBlock inline math="h \to 0" /> and <MathBlock inline math="nh \to \infty" /> as <MathBlock inline math="n \to \infty" />.</li>
      </ul>
      <p>
        For the Epanechnikov kernel, two constants matter: <MathBlock inline math="\kappa_2 = \int u^2 K(u)\,du = 0.2" /> and <MathBlock inline math="R(K) = \int K(u)^2\,du = 0.6" />. Under the assumptions, the leading-order approximations for the Nadaraya-Watson estimator at an interior point are:
      </p>
      <MathBlock math="\text{Bias}\bigl(\hat g_h(x_0)\bigr) \approx h^2 \kappa_2 \left[\tfrac{1}{2} g''(x_0) + \frac{g'(x_0) f'(x_0)}{f(x_0)}\right]" />
      <MathBlock math="\text{Var}\bigl(\hat g_h(x_0)\bigr) \approx \frac{\sigma^2 R(K)}{n h f(x_0)}" />
      <p>
        The bias grows with <MathBlock inline math="h^2" />: a wider window smears real curvature. The variance falls with <MathBlock inline math="nh" />: more effective neighbors means less noise. Mean squared error is the sum of squared bias and variance, so the best bandwidth balances the two. In the simplest case, where the density is flat and the curvature is constant, the bias term is proportional to <MathBlock inline math="h^2 g''(x_0)" />, and the variance term is proportional to <MathBlock inline math="1/(nh)" />.
      </p>

      <h3>Worked example: the trade-off at one point</h3>
      <p>
        Suppose <MathBlock inline math="g(x) = x^2" />, so <MathBlock inline math="g''(x) = 2" />, the design is uniform on <MathBlock inline math="[0,1]" /> so <MathBlock inline math="f' = 0" />, <MathBlock inline math="\sigma = 0.5" />, and <MathBlock inline math="n = 200" />. At <MathBlock inline math="x_0 = 0.5" />, the bias approximation is <MathBlock inline math="0.2 h^2 \cdot 1 = 0.2 h^2" />, and the variance approximation is <MathBlock inline math="0.25 \cdot 0.6 / (200 \cdot h) = 0.00075 / h" />.
      </p>
      <ul>
        <li>At <MathBlock inline math="h = 0.1" />: bias <MathBlock inline math="0.002" />, variance <MathBlock inline math="0.0075" />.</li>
        <li>At <MathBlock inline math="h = 0.4" />: bias <MathBlock inline math="0.032" />, variance <MathBlock inline math="0.001875" />.</li>
      </ul>
      <p>
        The mean squared error is squared bias plus variance. At <MathBlock inline math="h = 0.1" /> it is about <MathBlock inline math="0.000004 + 0.0075 = 0.0075" />, and at <MathBlock inline math="h = 0.4" /> it is about <MathBlock inline math="0.001024 + 0.001875 = 0.0029" />. In this setting the wider window has the smaller total error, because the variance dominates. The lesson is not that wide windows always win. The balance depends on the curvature, the noise, and the sample size, which is why the bandwidth should be chosen from the data. These are leading-order approximations, not exact values for finite samples.
      </p>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: the bandwidth decides how many neighbours vote, and how far away they may live.</p>
        <p className="text-sm text-sky-900 dark:text-sky-100 mt-1">
          <strong>Picture.</strong> A narrow window at income 1000 averages a few households with incomes near 1000: honest about the location, but jumpy. A wide window averages hundreds of households from 600 to 1400: smooth, but households far from 1000 drag the answer toward their own level.
        </p>
        <p className="text-sm text-sky-900 dark:text-sky-100 mt-1">
          <strong>Why.</strong> The variance of an average of about <MathBlock inline math="nhf(x)" /> neighbours is about <MathBlock inline math="\sigma^2" /> over that number, so it falls like <MathBlock inline math="1/(nh)" />. Points at distance up to <em>h</em> differ from <MathBlock inline math="g(x)" /> by a slope term (which cancels on average in a symmetric window) plus a curvature term of size about <MathBlock inline math="h^2 g''" />, which does not cancel. Squared bias grows like <MathBlock inline math="h^4" />, variance falls like <MathBlock inline math="1/(nh)" />, and the best <em>h</em> shrinks like <MathBlock inline math="n^{-1/5}" /> (Problem 6).
        </p>
        <p className="text-sm text-sky-900 dark:text-sky-100 mt-1">
          <strong>Common mistake.</strong> Picking the bandwidth that makes the fit to the sample best. Counterexample: with a window narrower than the gap between data points, each point is averaged only with itself, so every in-sample error is zero, yet the curve is pure noise. This is why cross-validation leaves the point out.
        </p>
      </div>

      <ExpandableReading title="Deep dive: choosing the bandwidth by cross-validation">
        <p>
          For each observation define the in-sample prediction error <MathBlock inline math="e_i = y_i - \hat g(x_i)" /> and the leave-one-out error <MathBlock inline math="e_{i,-i} = y_i - \hat g_{-i}(x_i)" />, where <MathBlock inline math="\hat g_{-i}" /> is the kernel regression computed without observation <em>i</em>. The cross-validation criterion is
        </p>
        <MathBlock math="CV(h) = \frac{1}{N}\sum_{i=1}^{N} e_{i,-i}^2 \qquad \text{or, trimmed,} \qquad \frac{1}{N}\sum_{i=1}^{N} e_{i,-i}^2\, M(x_i)" />
        <p className="mt-2">
          Compute it over a grid of bandwidths and pick the minimiser. The trimming function <MathBlock inline math="M(x)" /> sets the weight to zero (or small) near the edges of the data, so that boundary points, where every kernel estimate is poor, do not dominate the choice. Cross-validation targets prediction error directly and does not need the unknown curvature, but it can be unstable in small samples or when a few observations have high leverage. The lecture&apos;s example uses it to choose the bandwidth for a kernel regression of yearly earnings on age for US men.
        </p>
      </ExpandableReading>

      <ExpandableReading title="Deep dive: pointwise confidence bands">
        <p>
          The variance approximation above contains the error variance, which may itself change with <em>x</em>. Write <MathBlock inline math="y_i = g(x_i) + e_i" /> with <MathBlock inline math="E[e_i \mid x_i] = 0" />, and then <MathBlock inline math="e_i^2 = \sigma^2(x_i) + \eta_i" /> with <MathBlock inline math="E[\eta_i \mid x_i] = 0" />. So <MathBlock inline math="\sigma^2(x)" /> is the conditional mean of the squared error, and the same kernel regression estimates it:
        </p>
        <MathBlock math="\hat\sigma^2(x) = \frac{\sum_i \hat e_i^2\, K\!\left(\frac{x - x_i}{h}\right)}{\sum_i K\!\left(\frac{x - x_i}{h}\right)}" />
        <p className="mt-2">
          Plugging it into the variance formula gives <MathBlock inline math="\widehat{\text{Var}}(\hat g(x)) \approx \hat\sigma^2(x) R(K)/(nh\hat f(x))" />, and a pointwise 95% band is <MathBlock inline math="\hat g(x) \pm 1.96\sqrt{\widehat{\text{Var}}}" />. Two cautions. The band is pointwise: it covers <MathBlock inline math="g" /> at each <em>x</em> with probability about 0.95, not the whole curve at once. And it is centred on <MathBlock inline math="\hat g" />, so it ignores the smoothing bias; it widens where data are thin (at the edges of the age range in the lecture&apos;s earnings example) precisely because <MathBlock inline math="\hat f(x)" /> is small there.
        </p>
      </ExpandableReading>

      {/* ── Boundary and extrapolation ── */}
      <h2>Boundary Bias and Extrapolation</h2>
      <p>
        The bias approximation above requires <MathBlock inline math="x_0" /> to be interior. Near the edge of the data, the window is one-sided. A standard result is that the Nadaraya-Watson estimator then has bias of order <MathBlock inline math="h" /> rather than <MathBlock inline math="h^2" />, and the bias depends on the slope of <MathBlock inline math="g" /> rather than its curvature. The worked example above shows the effect: a sloped function is pulled toward the interior.
      </p>
      <p>
        A further trap is extrapolation. A kernel estimate at <MathBlock inline math="x_0" /> uses only observations within <MathBlock inline math="h" /> of <MathBlock inline math="x_0" />. If no data lie in that window, the estimator is undefined or unstable. Software often hides this by returning a flat line, which looks like an answer but is only a default. Do not read a nonparametric curve past the range of the data.
      </p>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: at an edge, all the neighbours stand on one side.</p>
        <p className="text-sm text-sky-900 dark:text-sky-100 mt-1">
          <strong>Picture.</strong> At the lowest income in the data, every household in the window is richer than the point of interest. If consumption rises with income, their average is too high. A local linear fit draws a short line through the window and reads its height at the edge, so the slope no longer pushes the answer up.
        </p>
        <p className="text-sm text-sky-900 dark:text-sky-100 mt-1">
          <strong>Why.</strong> In a symmetric window the slope term <MathBlock inline math="g'(x)(x_i - x)" /> averages to roughly zero; in a one-sided window it averages to something of order <MathBlock inline math="h\,g'(x)" />. Fitting a local slope removes exactly that term, and it also removes the <MathBlock inline math="g'f'/f" /> term in the interior when the density is uneven.
        </p>
        <p className="text-sm text-sky-900 dark:text-sky-100 mt-1">
          <strong>Common mistake.</strong> Assuming boundary bias only matters at the literal edge. Counterexample: in the Riverton running case below, income 1000 is well inside the data, yet the income density falls steeply there, so the kernel average with a wide window is about 40 too low while the local linear fit is close to the truth.
        </p>
      </div>

      <RunningCase dataset="household" title="Is consumption concave in income? Binning, kernel and local linear">
        <p>
          Using the 1,928 households that reported income, bin monthly income at 500, 1000, 1500 and 2000. Mean consumption in the five bins is 390.0, 628.9, 921.2, 1170.4 and 1622.6, at mean incomes 357.8, 721.6, 1211.5, 1671.4 and 2598.6 (562, 850, 319, 117 and 80 households). The slopes between neighbouring bins are 0.66, 0.60, 0.54 and 0.49: each extra unit of income goes with less extra consumption as income rises, a concave curve (in the generating process, the slope is <MathBlock inline math="0.7 - 0.0001x" />).
        </p>
        <p>
          At income 1000 (true <MathBlock inline math="g(1000) = 800" />), the Epanechnikov kernel average is 797.5 with <MathBlock inline math="h = 100" /> (203 households in the window) but 759.9 with <MathBlock inline math="h = 400" /> (908 households). The wide window is biased down because the income density is falling at 1000, so most neighbours are poorer, exactly the <MathBlock inline math="g'f'/f" /> term. A local linear fit with <MathBlock inline math="h = 400" /> gives 796.4 and a local slope of 0.59. At income 3000, a window of 200 contains only 8 households, so any curve drawn there deserves a wide band or a warning.
        </p>
        <p>
          <strong>What it cannot show.</strong> The curve describes average consumption across households with different incomes; it is not the effect of giving a household more income, and it uses reported incomes only. The data are synthetic.
        </p>
      </RunningCase>

      <h3>Failure case: the wiggly and the flat estimate</h3>
      <p>
        A bandwidth that is too small produces a curve that follows every bump in the sample, including noise. The curve looks detailed, but the bumps will not reappear in a new sample. A bandwidth that is too large produces a nearly straight line that hides a real turning point. Both failures can look plausible to a reader who does not see the bandwidth.
      </p>
      <p>
        <strong>Diagnosis.</strong> Plot the estimate for three bandwidths, one smaller and one larger than your choice. Compare residuals against <em>x</em> to see whether a pattern remains. Use cross-validation, and report an interval (for example, a bootstrap band) so the reader sees how much the curve could move. Check the number of observations inside each window, and mark regions where that number is small.
      </p>

      {/* ── Practice ── */}
      <h2>Practice: The R Lab</h2>
      <div className="bg-emerald-50 dark:bg-emerald-900/20 border-l-4 border-emerald-500 p-4 rounded-r-lg">
        <p className="text-sm text-emerald-900 dark:text-emerald-100">
          The base-R lab at <code>labs/ch15/ch15_lab.R</code> generates a synthetic dataset from a known regression function, so the true curve is known. It builds a binning estimator and a Nadaraya-Watson estimator with the Epanechnikov kernel, compares the two with the truth, selects a bandwidth by leave-one-out cross-validation, and shows a boundary failure. The assessment block asks you to reproduce the worked examples above, to vary the bandwidth, and to explain why the boundary estimate differs from the interior one. The data are synthetic and must not be read as evidence about any real population.
        </p>
      </div>

      {/* ── Decision ── */}
      <h2>Decision: Which Smoother to Report?</h2>
      <DecisionScenario
        scenario="A product team wants the average session length at each age from 18 to 80, with no assumption that the curve is linear. They have 40,000 observations, and many of the youngest and oldest users are sparse. Which approach should you report?"
        options={[
          {
            label: 'Fit a straight line and report the slope',
            feedback: 'A line answers a different question. It assumes the average is linear, which is exactly what the team did not want to assume. The slope may be a fair summary if the curve is nearly straight, but you cannot know that without looking at a nonparametric fit first.',
            isCorrect: false,
          },
          {
            label: 'Report a local linear smoother with a cross-validated bandwidth, plus an interval, and flag the sparse ages',
            feedback: 'This matches the question. The local linear fit is less biased at the edges of the age range, where the sparse users sit. Cross-validation chooses the smoothness from the data. Reporting an interval and flagging thin regions tells the team where the curve is trustworthy.',
            isCorrect: true,
          },
          {
            label: 'Use the smallest possible bandwidth so the curve matches every point',
            feedback: 'This is the most tempting mistake, and it is understandable: a curve through every point looks precise. But the curve will follow random noise, and the wiggles will not repeat in new data. Overfitting of this kind is the main hazard of nonparametric methods, so the bandwidth should be chosen to predict well, not to fit perfectly.',
            isCorrect: false,
          },
        ]}
      />

      {/* ── Case studies ── */}
      <h2>Illustrative Cases</h2>
      <p>
        The two cases below are hypothetical and are labelled as such. They use no real numbers and are included only to practice reading a nonparametric curve.
      </p>
      <ExpandableReading title="Hypothetical: energy use and temperature">
        <p>
          A utility records daily energy use and mean temperature for a city. The fitted curve is U-shaped, with the lowest use near mild temperatures. A straight line would miss the rise in both directions and would report a misleading near-zero slope. The takeaway: when a relationship can bend, a nonparametric fit reveals the shape, and the bandwidth decides how much of that shape is trusted.
        </p>
      </ExpandableReading>

      {/* ── Key Takeaways ── */}
      <h2>Key Takeaways</h2>
      <KeyTakeaways items={[
        'The Kolmogorov-Smirnov statistic is the largest vertical gap between two empirical CDFs; it tests whether two whole distributions are equal, and its one-sided version tests first-order stochastic dominance',
        'The estimand is the conditional mean g(x) = E[Y given X = x]; the estimator is the rule that averages nearby outcomes to estimate it at a point',
        'Binning is simple but its estimates jump when bin edges move; kernel smoothing removes the arbitrary edges by weighting observations by distance',
        'The bandwidth trades bias (which grows like h squared) against variance (which falls like one over nh); select it from the data by cross-validation, not by eye',
        'Near the edge of the data the kernel average is biased toward the interior, and a local linear fit corrects for slope; never read a curve past the range where data exist',
      ]} />

      {/* ── Review Questions ── */}
      <h2>Review Questions</h2>
      <ol>
        <li>Define the estimand <MathBlock inline math="g(x)" /> in words, and explain why the estimator is evaluated at a point.</li>
        <li>Using the six points in the binning example, recompute the estimate at 0.6 if the cutoff is at 0.65 instead of 0.7.</li>
        <li>Using the Epanechnikov kernel, compute the Nadaraya-Watson estimate at <MathBlock inline math="x_0 = 0.4" /> with <MathBlock inline math="h = 0.5" />, showing every weight.</li>
        <li>Explain in your own words why the bias of the kernel estimate grows with <MathBlock inline math="h^2" /> at an interior point, and what changes at the boundary.</li>
        <li>Describe one diagnostic you would run before reporting a nonparametric curve, and say what result would make you distrust the bandwidth you chose.</li>
      </ol>

      <ProblemSet chapterId="ch15" />

      <QuizSection chapterId="ch15" />
    </ChapterLayout>
  )
}
