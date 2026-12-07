import { ChapterLayout } from '../components/content/ChapterLayout'
import { MathBlock } from '../components/content/MathBlock'
import { ExpandableReading } from '../components/content/ExpandableReading'
import { KeyTakeaways } from '../components/content/KeyTakeaways'
import { DecisionScenario } from '../components/content/DecisionScenario'
import { QuizSection } from '../components/content/QuizSection'
import { ConceptLink } from '../components/tooltip/ConceptLink'
import { ProblemSet } from '../components/content/ProblemSet'
import { ChapterBridge } from '../components/content/ChapterBridge'
import { RDBandwidthWidget } from '../components/widgets/RDBandwidthWidget'
import { RunningCase } from '../components/content/RunningCase'
import { datasetStats as S } from '../data/datasets/stats'

export default function Ch18() {
  return (
    <ChapterLayout title="Regression Discontinuity" subtitle="Module 18">

      {/* ── Independence notice ── */}
      <div className="bg-slate-50 dark:bg-slate-800/40 border border-slate-300 dark:border-slate-600 rounded-lg p-4 my-4 text-sm">
        <p className="font-semibold">
          Independently authored. This chapter now follows the regression discontinuity sections of the official
          course: lecture 19 lists RD as the example that puts the practical regression tools together, lecture 20
          develops it (with the minimum legal drinking age example), and lecture 21 lists it among the control
          strategies that come before instrumental variables. It is not endorsed by MIT, and the slides are not
          reproduced; the lecture&apos;s example is described in our own words and credited to its published source.
        </p>
        <p className="mt-2">
          Every number in this chapter is either exact arithmetic on a small hypothetical table or the output of a
          synthetic simulation with a known data-generating process. None is a real empirical finding.
        </p>
      </div>

      {/* ── Learning Objectives ── */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-r-lg">
        <h3 className="font-semibold text-blue-800 dark:text-blue-200">Learning Objectives</h3>
        <ul className="list-disc list-inside text-sm text-blue-700 dark:text-blue-300 mt-2 space-y-1">
          <li>Identify the running variable and the cutoff in a design, and write the treatment indicator D = 1 when X is at or above the cutoff</li>
          <li>Define the sharp regression discontinuity estimand as a difference of one-sided limits, and state the continuity assumption that identifies it</li>
          <li>Compute a local linear RD estimate by hand from a small table, showing every step</li>
          <li>Explain how the bandwidth trades bias against variance, and run a bandwidth sensitivity check</li>
          <li>Diagnose manipulation of the running variable with a density check and a covariate balance check</li>
          <li>Explain why one global polynomial across the cutoff is not a safe default</li>
          <li>Write the lecture&apos;s dummy-shift RD regression and its interacted version, and read the jump from each</li>
        </ul>
      </div>

      <ChapterBridge
        builtOn={[
          { to: '/ch15', label: 'Ch 15: Nonparametric regression', why: 'Local linear fits and the bandwidth trade-off are the estimator RD uses at the cutoff.' },
          { to: '/ch17', label: 'Ch 17: Regression practice and OVB', why: 'RD is a regression with a cutoff dummy and its interaction, designed so no omitted variable jumps at the cutoff.' },
        ]}
        leadsTo={[
          { to: '/ch19', label: 'Ch 19: Instrumental variables', why: 'A fuzzy RD is an instrumental variables estimate with the cutoff as the instrument.' },
        ]}
      />

      {/* ── Prerequisites ── */}
      <h2>Before You Start</h2>

      <p>
        This chapter uses ideas from the probability chapters (Chapters 1 to 10), especially the{' '}
        <ConceptLink conceptId="normal-distribution">normal distribution</ConceptLink>, and the least-squares
        idea of fitting a line to data, which Modules 16 and 17 develop in full. The estimator is the{' '}
        <ConceptLink conceptId="np-local-linear">local linear regression</ConceptLink> of Chapter 15, used at the edge of
        each side of a cutoff, where its advantage over a local mean (less{' '}
        <ConceptLink conceptId="np-boundary-bias">boundary bias</ConceptLink>) matters most. The causal language is the{' '}
        <ConceptLink conceptId="exp-potential-outcomes">potential outcomes</ConceptLink> framework of Chapter 14, and the
        reason a naive comparison fails is the{' '}
        <ConceptLink conceptId="reg-omitted-variable-bias">omitted variable bias</ConceptLink> of Chapter 17. The key
        new notation is the running variable <MathBlock inline math="X" />, the cutoff{' '}
        <MathBlock inline math="c" />, and the treatment indicator <MathBlock inline math="D" />. The lecture writes the
        running variable as <MathBlock inline math="a" /> (age in its example), the cutoff as <MathBlock inline math="a_0" />,
        and the dummy as <MathBlock inline math="D_a = \mathbf{1}\{a \ge a_0\}" />; most RD texts use{' '}
        <MathBlock inline math="X" />, <MathBlock inline math="c" /> and <MathBlock inline math="D" />, as this chapter does after the
        next section.
      </p>

      {/* ── 1. Research Question ── */}
      <h2>A Research Question and a Prediction</h2>

      <p>
        A university gives a merit scholarship to first-year students whose entrance score is at least 70.
        Suppose we want to know whether the scholarship raises students&apos; grades in their second year.
        Students who receive it are not a random sample of applicants, so a simple comparison of recipients
        with non-recipients may be misleading. Strong students are more likely to both win scholarships and
        earn high grades.
      </p>

      <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-300 dark:border-amber-700 rounded-lg p-4 my-4">
        <p className="font-semibold text-amber-800 dark:text-amber-200 mb-1">Prediction (answer before reading on)</p>
        <p className="text-sm">
          Would you trust a comparison between students who scored 69 and students who scored 70? What else,
          apart from the scholarship, is likely to differ between them?
        </p>
      </div>

      <p>
        Here is the intuition. A student who scored 69 and one who scored 70 are, on average, almost equally
        able and prepared. The only systematic thing that changes at 70 is the offer. So for students close to
        the threshold, the award behaves much like a lottery. Comparing outcomes just above and just below the
        line is a way to estimate the effect of the award, and this is the core idea of a regression
        discontinuity design.
      </p>

      {/* ── 1b. Lecture's model ── */}
      <h2>The Lecture&apos;s Starting Point: a Dummy That Shifts the Intercept</h2>
      <p>
        RD fits any situation where a treatment switches on when a running variable crosses a threshold: a scholarship
        for everyone with at least a given number of points, an election won with more than 50% of the vote, or a legal
        right that starts at an age. The outcome may change smoothly with the running variable; the assumption is that it
        would <em>not</em> change abruptly at the threshold <MathBlock inline math="a_0" /> if the treatment did not change there.
        The simplest analysis uses the cutoff dummy to shift the intercept (Chapter 17):
      </p>
      <MathBlock math="Y_i = \beta_0 + \beta_1 D_{ai} + \beta_2 a_i + E_i, \qquad D_{ai} = \mathbf{1}\{a_i \ge a_0\}" />
      <p>
        and <MathBlock inline math="\hat\beta_1" /> is the estimated jump. The lecture&apos;s example is the minimum legal
        drinking age of 21 in the United States, from Carpenter and Dobkin&apos;s study as presented in Angrist and
        Pischke&apos;s <em>Mastering &rsquo;Metrics</em> (chapter 4): death rates by month of age jump visibly at 21, and the
        regression above, with Y the death rate and a age in months, measures that jump.
      </p>
      <p>
        The simple model can get it wrong, because a nonlinearity can disguise itself as a discontinuity. If the true curve
        bends steeply near the cutoff, a straight line on each side misses it, and the gap between the lines at the cutoff
        picks up the bend. The lecture gives two remedies:
      </p>
      <ol className="list-decimal list-inside text-sm space-y-1">
        <li>
          <strong>More flexible control on each side:</strong> add a quadratic (or higher) term in age and interact it with the
          over-21 dummy, so each side has its own curve:{' '}
          <MathBlock inline math="Y = \beta_0 + \beta_1 D + \beta_2 (a - a_0) + \beta_3 (a - a_0)^2 + \beta_4 D(a - a_0) + \beta_5 D(a - a_0)^2 + E" />.
        </li>
        <li>
          <strong>Narrow the window:</strong> use only observations within a bandwidth of the cutoff. If the bandwidth shrinks as the
          sample grows, this is a nonparametric RD, with the usual bias-variance trade-off.
        </li>
      </ol>
      <p>
        In the drinking-age study, as reported by Angrist and Pischke, the all-cause estimate is about 7.7 more deaths per
        100,000 with linear age controls on ages 19&ndash;22, and between about 9.5 and 9.8 with the interacted quadratic, the
        narrower 20&ndash;21 window, or both. Estimates that hold up across specifications and windows are what make an RD
        result credible.
      </p>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: the cutoff dummy is the only thing allowed to jump</p>
        <p className="text-sm mt-1">
          <strong>Picture:</strong> draw the outcome against the running variable. Smooth curves on both sides, and a vertical
          step exactly at the threshold. The step is the effect; the slopes are background.
        </p>
        <p className="text-sm mt-1">
          <strong>Why it works:</strong> everything else that affects Y, observed or not, varies smoothly with the running variable,
          so near the cutoff it is (almost) the same on both sides. That is how RD avoids omitted variable bias without
          measuring the omitted variables.
        </p>
        <p className="text-sm mt-1">
          <strong>Common mistake:</strong> forcing one common slope, or one straight line, when the curve bends. With hypothetical
          data whose left side follows <MathBlock inline math="Y = 13 + X" /> and right side <MathBlock inline math="Y = 16 + 2X" />, the
          common-slope model reports a jump of 2.5 instead of 3 (Problem 3 below).
        </p>
      </div>

      {/* ── 2. Setup ── */}
      <h2>Setup and Notation</h2>

      <p>
        Each unit <MathBlock inline math="i" /> has a <ConceptLink conceptId="rd-running-variable">running variable</ConceptLink>{' '}
        <MathBlock inline math="X_i" />, measured before treatment and used to assign it. A fixed{' '}
        <ConceptLink conceptId="rd-cutoff">cutoff</ConceptLink> <MathBlock inline math="c" /> determines the
        treatment. We shift the running variable so the cutoff is zero, which we can always do by subtracting{' '}
        <MathBlock inline math="c" /> from every <MathBlock inline math="X_i" />. Then:
      </p>

      <MathBlock math="D_i = \mathbf{1}\{X_i \ge 0\}" />

      <p>
        Each unit has two potential outcomes, <MathBlock inline math="Y_i(1)" /> with treatment and{' '}
        <MathBlock inline math="Y_i(0)" /> without. We observe only{' '}
        <MathBlock inline math="Y_i = D_i Y_i(1) + (1 - D_i) Y_i(0)" />. Define the two conditional mean curves:
      </p>

      <MathBlock math="m_1(x) = E[Y(1) \mid X = x], \qquad m_0(x) = E[Y(0) \mid X = x]" />

      <p>
        Because the design is <em>sharp</em>, treatment is a deterministic function of{' '}
        <MathBlock inline math="X" />. Every unit at or above the cutoff is treated, and no unit below it is.
        There is no non-compliance in the sharp case; the fuzzy case is mentioned at the end.
      </p>

      {/* ── 3. Estimand ── */}
      <h2>The Estimand Comes First</h2>

      <p>
        The <strong>estimand</strong> is the quantity we want to know. The <strong>estimator</strong> is the rule
        we apply to data. The <strong>estimate</strong> is the number that rule produces. In a sharp RD, the
        estimand is the jump in the conditional mean at the cutoff:
      </p>

      <MathBlock math="\tau_{SRD} = \lim_{x \downarrow 0} E[Y \mid X = x] - \lim_{x \uparrow 0} E[Y \mid X = x]" />

      <p>
        The arrows mean we approach zero from above (<MathBlock inline math="x \downarrow 0" />) and from below
        (<MathBlock inline math="x \uparrow 0" />). Because of the{' '}
        <ConceptLink conceptId="rd-continuity-assumption">continuity assumption</ConceptLink> introduced below, both
        limits exist, and we can write the estimand in terms of potential outcomes.
      </p>

      <h3>Deriving the Estimand Step by Step</h3>

      <ol className="list-decimal list-inside text-sm space-y-2 ml-2">
        <li>
          For any <MathBlock inline math="x \ge 0" />, every unit has <MathBlock inline math="D = 1" />, so the
          observed outcome is <MathBlock inline math="Y = Y(1)" />. Therefore{' '}
          <MathBlock inline math="E[Y \mid X = x] = m_1(x)" />.
        </li>
        <li>
          For any <MathBlock inline math="x < 0" />, every unit has <MathBlock inline math="D = 0" />, so{' '}
          <MathBlock inline math="E[Y \mid X = x] = m_0(x)" />.
        </li>
        <li>
          Taking limits, the jump in observed means equals{' '}
          <MathBlock inline math="\lim_{x \downarrow 0} m_1(x) - \lim_{x \uparrow 0} m_0(x)" />.
        </li>
        <li>
          If <MathBlock inline math="m_1" /> and <MathBlock inline math="m_0" /> are continuous at zero, these
          limits equal <MathBlock inline math="m_1(0)" /> and <MathBlock inline math="m_0(0)" />. So{' '}
          <MathBlock inline math="\tau_{SRD} = m_1(0) - m_0(0) = E[Y(1) - Y(0) \mid X = 0]" />, the average
          effect for units whose running variable is exactly at the cutoff.
        </li>
      </ol>

      <p className="mt-3">The assumptions used in this derivation, stated explicitly, are:</p>

      <ol className="list-decimal list-inside text-sm space-y-2 ml-2">
        <li>
          <strong>Sharp assignment.</strong> <MathBlock inline math="D_i = \mathbf{1}\{X_i \ge 0\}" /> for every unit.
        </li>
        <li>
          <strong>Continuity.</strong> <MathBlock inline math="m_0" /> and <MathBlock inline math="m_1" /> are
          continuous at zero. Nothing else changes in the population at the cutoff except treatment.
        </li>
        <li>
          <strong>No precise manipulation.</strong> Units cannot control <MathBlock inline math="X" /> well
          enough to sort themselves across the cutoff. This is what makes the local comparison credible.
        </li>
        <li>
          <strong>No interference.</strong> One unit&apos;s treatment does not change another&apos;s outcome,
          the standard SUTVA assumption from the experiments chapter.
        </li>
      </ol>

      <p className="mt-3">
        Two features of this estimand matter in practice. First, it is <strong>local</strong>: it describes units
        at the cutoff, not all units. If the effect differs across the range of <MathBlock inline math="X" />,
        the result says nothing directly about students who scored 40 or 95. Second, continuity is an assumption
        about unobservables, so it cannot be tested directly. We check it indirectly, as described later.
      </p>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: continuity turns a jump into a causal effect</p>
        <p className="text-sm mt-1">
          <strong>Picture:</strong> imagine the untreated curve <MathBlock inline math="m_0" /> drawn across the whole range, even
          above the cutoff where we never see it. Continuity says this invisible curve has no step at the cutoff, so the observed
          step must come from switching to <MathBlock inline math="m_1" />.
        </p>
        <p className="text-sm mt-1">
          <strong>Why it works:</strong> just below the cutoff we see <MathBlock inline math="m_0(0)" />, just above we see{' '}
          <MathBlock inline math="m_1(0)" />; their difference is the effect at the cutoff, because both are evaluated at the same{' '}
          <MathBlock inline math="X" />.
        </p>
        <p className="text-sm mt-1">
          <strong>Common mistake:</strong> generalizing the estimate. A scholarship effect at a score of 70 says nothing direct about
          students who scored 40, for whom the effect could be larger, smaller or zero.
        </p>
      </div>

      {/* ── 4. Estimator ── */}
      <h2>From Estimand to Estimator: Local Linear Regression</h2>

      <p>
        Since the estimand is a difference of two limits, we estimate each limit by fitting a line on each side
        of the cutoff, using only observations close to it. Choose a{' '}
        <ConceptLink conceptId="rd-bandwidth">bandwidth</ConceptLink> <MathBlock inline math="h > 0" /> and keep
        the observations with <MathBlock inline math="|X_i| \le h" />. Give each a kernel weight, such as the
        triangular weight <MathBlock inline math="w_i = 1 - |X_i|/h" />, which is largest at the cutoff and zero at
        the edge of the window. On the right side, fit a weighted line:
      </p>

      <MathBlock math="(\hat a_+, \hat b_+) = \arg\min_{a,b} \sum_{i:\,0 \le X_i \le h} w_i \,(Y_i - a - b X_i)^2" />

      <p>
        and on the left side the same with <MathBlock inline math="-h \le X_i < 0" />, giving{' '}
        <MathBlock inline math="(\hat a_-, \hat b_-)" />. The intercept of a line evaluated at zero is exactly the
        estimate of that side&apos;s limit, so the RD estimate is:
      </p>

      <MathBlock math="\hat\tau = \hat a_+ - \hat a_-" />

      <p>
        For one side, the weighted intercept has the closed form
        <MathBlock inline math="\hat a = (S_2 T_0 - S_1 T_1)/(S_0 S_2 - S_1^2)" />, where{' '}
        <MathBlock inline math="S_k = \sum w_i X_i^k" /> and <MathBlock inline math="T_k = \sum w_i X_i^k Y_i" />.
        This is the calculation the R lab and the check script use.
      </p>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: extrapolate each side to the line, then compare</p>
        <p className="text-sm mt-1">
          <strong>Picture:</strong> no observation sits exactly at the cutoff from the left. A line through the nearby left points,
          extended to zero, says where the left curve would arrive; the same from the right. The RD estimate is the vertical gap
          between the two arrival points.
        </p>
        <p className="text-sm mt-1">
          <strong>Why it works:</strong> a local mean (kernel regression of Chapter 15) averages points that all lie on one side of
          the boundary, so on a sloped curve it is pulled away from the limit by about half the window times the slope. A line
          follows the slope, so its intercept removes that first-order bias.
        </p>
        <p className="text-sm mt-1">
          <strong>Common mistake:</strong> comparing raw means within the window. In the six-point table below, the right mean (16.33)
          minus the left mean (8.33) is 8, more than twice the local linear estimate of 3.33, because both sides slope upward.
        </p>
      </div>

      <ExpandableReading title="Deep dive: the interacted regression is the local linear estimator">
        <p>
          Fitting separate lines on each side is the same as one regression on the observations inside the window:
        </p>
        <MathBlock math="Y_i = \beta_0 + \beta_1 D_i + \beta_2 X_i + \beta_3 D_i X_i + E_i, \qquad |X_i| \le h" />
        <p>
          With <MathBlock inline math="X" /> centred at the cutoff, <MathBlock inline math="\beta_0" /> is the left intercept,{' '}
          <MathBlock inline math="\beta_0 + \beta_1" /> the right intercept, and <MathBlock inline math="\beta_3" /> the change in slope, so{' '}
          <MathBlock inline math="\hat\beta_1 = \hat a_+ - \hat a_-" /> exactly (uniform kernel; weighted least squares for other
          kernels). This links the lecture&apos;s dummy-shift model to local linear regression: the lecture&apos;s first model is
          this regression with <MathBlock inline math="\beta_3 = 0" /> imposed and no bandwidth, and its two remedies are to free the
          slopes (and curvature) on each side and to shrink <MathBlock inline math="h" />. Centring matters: with an uncentred running
          variable, <MathBlock inline math="\beta_1" /> would be the gap between the lines at <MathBlock inline math="X = 0" />, far from the
          cutoff. Robust standard errors from this regression are the usual reported uncertainty.
        </p>
      </ExpandableReading>

      {/* ── 5. Worked example ── */}
      <h2>A Worked Numerical Example</h2>

      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-2">Hypothetical six-point table</p>
        <p className="text-sm">
          Left of the cutoff: <MathBlock inline math="(X, Y) = (-2, 6), (-1, 9), (-0.5, 10)" />. Right of the
          cutoff: <MathBlock inline math="(X, Y) = (0, 15), (0.5, 16), (1, 18)" />. The window is{' '}
          <MathBlock inline math="h = 2" />, so all six points are used. For this hand calculation we use equal
          weights (a uniform kernel), so the weighted formulas reduce to ordinary least squares. The numbers are
          invented for arithmetic practice.
        </p>
      </div>

      <p className="font-semibold mt-4">Left side</p>
      <MathBlock math="n = 3, \quad \sum X = -3.5, \quad \sum Y = 25" />
      <MathBlock math="\bar X = -\tfrac{7}{6}, \qquad \bar Y = \tfrac{25}{3}" />
      <p className="text-sm">
        The sum of squared deviations of X is{' '}
        <MathBlock inline math="\sum (X - \bar X)^2 = \tfrac{25}{36} + \tfrac{1}{36} + \tfrac{16}{36} = \tfrac{7}{6}" />.
        The cross-product is{' '}
        <MathBlock inline math="\sum (X - \bar X)(Y - \bar Y) = \tfrac{35}{18} + \tfrac{2}{18} + \tfrac{20}{18} = \tfrac{19}{6}" />.
      </p>
      <MathBlock math="\hat b_- = \frac{19/6}{7/6} = \frac{19}{7}, \qquad \hat a_- = \bar Y - \hat b_- \bar X = \frac{25}{3} + \frac{19}{7}\cdot\frac{7}{6} = \frac{25}{3} + \frac{19}{6} = \frac{23}{2} = 11.5" />

      <p className="font-semibold mt-4">Right side</p>
      <MathBlock math="n = 3, \quad \sum X = 1.5, \quad \sum Y = 49, \quad \bar X = 0.5, \quad \bar Y = \tfrac{49}{3}" />
      <p className="text-sm">
        The deviations of X are <MathBlock inline math="-0.5, 0, 0.5" />, so{' '}
        <MathBlock inline math="\sum (X - \bar X)^2 = 0.5" />. The deviations of Y are{' '}
        <MathBlock inline math="-\tfrac{4}{3}, -\tfrac{1}{3}, \tfrac{5}{3}" />, and the cross-product is{' '}
        <MathBlock inline math="(-0.5)(-\tfrac{4}{3}) + 0 + (0.5)(\tfrac{5}{3}) = \tfrac{2}{3} + \tfrac{5}{6} = \tfrac{3}{2}" />.
      </p>
      <MathBlock math="\hat b_+ = \frac{3/2}{1/2} = 3, \qquad \hat a_+ = \frac{49}{3} - 3(0.5) = \frac{89}{6} \approx 14.833" />

      <p className="font-semibold mt-4">The estimate</p>
      <MathBlock math="\hat\tau = \hat a_+ - \hat a_- = \frac{89}{6} - \frac{23}{2} = \frac{89}{6} - \frac{69}{6} = \frac{20}{6} = \frac{10}{3} \approx 3.33" />

      <p className="mt-3">
        Read the result carefully. The estimated jump is about 3.33 units at the cutoff, but six points give an
        extremely noisy answer and no uncertainty is reported here. Use this table to check the arithmetic, not
        to draw a conclusion about any real program.
      </p>

      {/* ── 6. Bandwidth ── */}
      <h2>Choosing the Bandwidth: Bias Against Variance</h2>

      <p>
        The bandwidth <MathBlock inline math="h" /> controls how much of the data the estimator uses, and it
        creates a trade-off. A narrow window keeps observations very close to the cutoff, where the true curves
        are approximately linear, so the line&apos;s intercept is close to the target limit. This lowers{' '}
        <strong>bias</strong>. But fewer points remain, so the estimate is more variable. A wide window uses more
        data and lowers <strong>variance</strong>, but the true curves may bend over that range, and a straight
        line then misses the limit. The bias comes from the curvature of <MathBlock inline math="m_0" /> and{' '}
        <MathBlock inline math="m_1" /> inside the window, and it shrinks as the window narrows.
      </p>

      <p>
        In practice, the right response is a <strong>sensitivity analysis</strong>: report the estimate for
        several bandwidths and check whether the story holds. Data-driven bandwidth selectors and robust
        bias-corrected confidence intervals exist; Calonico, Cattaneo and Titiunik (2014) is a standard reference.
        Their details are beyond this chapter, but the principle is the same: the bandwidth is a choice with
        consequences, and it should be shown, not hidden.
      </p>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: a narrow window buys honesty with noise</p>
        <p className="text-sm mt-1">
          <strong>Picture:</strong> zoom in on the cutoff. Close up, any smooth curve looks straight, so a line fits well; but only a
          handful of points remain in view.
        </p>
        <p className="text-sm mt-1">
          <strong>Why it works:</strong> the curvature bias of a line grows with the window (like <MathBlock inline math="h^2" /> for a
          quadratic bend, <MathBlock inline math="h^3" /> in the cubic example below), while the variance falls roughly like{' '}
          <MathBlock inline math="1/(nh)" /> as more points enter. The best bandwidth balances the two and shrinks slowly as the
          sample grows.
        </p>
        <p className="text-sm mt-1">
          <strong>Common mistake:</strong> picking the bandwidth whose estimate you like, or reading the movement between bandwidths as
          bias when it is within sampling noise. The running case below shows estimates of 0.07, 0.14 and 0.12 that are all
          compatible with a true effect of 0.10.
        </p>
      </div>

      <RunningCase dataset="labor" title="The scholarship at a test score of 70, three bandwidths">
        <p>
          In the synthetic Labor Market Study every worker with a test score of {S.labor.trueDgp.cutoff} or more received a
          scholarship. We estimate the jump in log wage at the cutoff with the interacted regression above (uniform kernel,
          robust standard errors):
        </p>
        <ul className="list-disc list-inside">
          <li>h = 5: jump {S.labor.rd.h5.jump} (SE {S.labor.rd.h5.se}), n = {S.labor.rd.h5.n}; 95% CI about [&minus;0.068, 0.213]</li>
          <li>h = 10: jump {S.labor.rd.h10.jump} (SE {S.labor.rd.h10.se}), n = {S.labor.rd.h10.n}; 95% CI about [0.039, 0.250]</li>
          <li>h = 20: jump {S.labor.rd.h20.jump} (SE {S.labor.rd.h20.se}), n = {S.labor.rd.h20.n}; 95% CI about [0.036, 0.199]</li>
        </ul>
        <p>
          The true total effect built into the data is {S.labor.trueDgp.scholarshipTotalEffect}: one extra year of schooling worth{' '}
          {S.labor.trueDgp.returnToSchooling} plus a direct effect of {S.labor.trueDgp.scholarshipDirectEffect}. All three intervals
          contain it. The standard error falls by a factor of about 1.7 from h = 5 to h = 20 as the sample more than triples.
        </p>
        <p>
          What it shows: a positive effect of roughly 0.1 log points at the cutoff, robust in sign across windows, with the
          narrow window too noisy to say much. What it cannot show: the effect for workers far from 70, or how much of the jump
          runs through schooling. The RD jump is the total effect of the scholarship, not the return to a year of schooling
          (Problem 7 below).
        </p>
      </RunningCase>

      {/* ── 7. Failure cases ── */}
      <RDBandwidthWidget />

      <h2>How the Method Goes Wrong</h2>

      <h3>Failure 1: Bias from curvature inside the window</h3>

      <p>
        Take a smooth outcome curve with no jump except treatment, and add a cubic term to the baseline:{' '}
        <MathBlock inline math="m_0(x) = 1 + 0.5x + 2x^3" /> with <MathBlock inline math="\tau = 1.5" />. Let{' '}
        <MathBlock inline math="X" /> be uniform on <MathBlock inline math="[-1, 1]" /> and use equal weights in a
        window of half-width <MathBlock inline math="h" />. On the right, the best straight line through{' '}
        <MathBlock inline math="2x^3" /> has intercept <MathBlock inline math="-0.4h^3" />. On the left, by the
        oddness of <MathBlock inline math="x^3" />, the intercept is <MathBlock inline math="+0.4h^3" />. The
        estimated jump is therefore biased by <MathBlock inline math="-0.8h^3" />:
      </p>

      <MathBlock math="\text{bias}(h) = -0.8\,h^{3}: \qquad \text{bias}(0.5) = -0.10, \qquad \text{bias}(0.25) = -0.0125" />

      <p>
        Halving the bandwidth cuts this bias by a factor of eight. This scaling holds for any kernel, because the
        cubic term behaves the same way at any scale. The diagnosis is to compare estimates across bandwidths: if
        the estimate moves a lot as <MathBlock inline math="h" /> changes, the curvature is doing the work and the
        straight-line approximation is poor.
      </p>

      <h3>Failure 2: Manipulation of the running variable</h3>

      <p>
        The estimand assumes that units cannot sort themselves precisely across the cutoff. This fails when people
        can influence <MathBlock inline math="X" />: a student who narrowly misses 70 may retake the test, or an
        applicant may report a slightly higher income to qualify. Those who manage to sort are often different in
        unobserved ways, so the units just above the cutoff are no longer comparable to those just below. The
        estimate then mixes the treatment effect with a selection effect.
      </p>

      <p>
        The usual diagnostic is a <ConceptLink conceptId="rd-manipulation-test">density test</ConceptLink>. If
        units were sorting, the number of observations would pile up on one side of the cutoff. Plot a histogram
        of <MathBlock inline math="X" /> around the cutoff. A sudden jump in the count at the threshold is a warning
        sign. McCrary (2008) proposed a formal test for such a discontinuity in the density, and it is a standard
        starting point. A smooth density does not prove that no one sorted, but a visible jump is strong evidence
        that something is wrong.
      </p>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: if people can choose their side, the sides stop being comparable</p>
        <p className="text-sm mt-1">
          <strong>Picture:</strong> a histogram of scores with a dip just below 70 and a heap just above it, as if students who would
          have scored 68 or 69 found a way to reach 70.
        </p>
        <p className="text-sm mt-1">
          <strong>Why it works:</strong> the local-lottery argument needs the side a unit lands on to be close to chance near the
          cutoff. Sorting makes it a choice, and those who choose differ (in motivation, resources, connections), which brings back
          exactly the omitted variable bias RD was meant to avoid.
        </p>
        <p className="text-sm mt-1">
          <strong>Common mistake:</strong> calling any drop in counts at the cutoff manipulation. If the running variable has a
          bell-shaped distribution, counts fall smoothly on its upper tail; the test asks whether the density is continuous at the
          cutoff, not whether it is flat (Problem 5 below).
        </p>
      </div>

      <h3>Failure 3: Predetermined covariates jump at the cutoff</h3>

      <p>
        Variables determined before treatment, such as age or prior test scores, should not change discontinuously
        at the cutoff. If they do, continuity is suspect. This check is called <em>covariate balance</em>. A
        second check is a <em>placebo cutoff</em>: run the same estimator at a point where no treatment changes. The
        estimate there should be close to zero. The lab demonstrates both.
      </p>

      <RunningCase dataset="labor" title="Checking the scholarship design">
        <p>
          <strong>Density.</strong> Counts of workers by test score are 566 (60&ndash;65), 488 (65&ndash;70), 257 (70&ndash;75) and 126
          (75&ndash;80). Test scores in the data-generating process are Normal with mean 60 and sd 10, which predicts about 574, 450,
          276 and 132: the fall at 70 is the bell curve&apos;s tail, not sorting.
        </p>
        <p>
          <strong>Covariates.</strong> With the same local linear estimator at h = 10, the female share jumps by &minus;0.048 (SE 0.054)
          and distance to college by 0.22 km (SE 1.28): no sign of imbalance. Schooling, which the scholarship should change, jumps by
          0.96 years (SE 0.19), close to the one extra year built in.
        </p>
        <p>
          <strong>Placebo cutoffs.</strong> At h = 5, fake cutoffs at 50, 55, 60 and 65 give jumps of &minus;0.042, 0.077, 0.116 and
          &minus;0.012 (SEs 0.071, 0.054, 0.053, 0.059). The one at 60 is about two standard errors from zero even though nothing
          happens there: with several placebo tests at 5%, one rejection by chance is not unusual, and it is a reminder of how noisy
          narrow windows are.
        </p>
        <p>
          What it shows: the design passes the standard checks. What it cannot show: continuity of unobservables itself; these checks
          can only fail to find a problem.
        </p>
      </RunningCase>

      <h3>Failure 4: One global polynomial across the cutoff</h3>

      <p>
        A tempting shortcut is to fit a single high-degree polynomial in <MathBlock inline math="X" /> to all the
        data, with a dummy for <MathBlock inline math="D" />, and read the jump from the dummy&apos;s coefficient.
        This makes the answer depend heavily on the polynomial degree, and it forces the fitted curve to describe
        units far from the cutoff, where the local argument does not apply. Gelman and Imbens (2019) argue against
        using high-order global polynomials in RD designs. The local linear approach above is the usual safer
        default.
      </p>

      <ExpandableReading title="Deep dive: polynomials on each side versus one global polynomial">
        <p>
          The lecture&apos;s first remedy, a quadratic in age interacted with the over-21 dummy, is not the global polynomial
          criticised here: the interaction gives each side its own curve, and the drinking-age application uses only ages 19
          to 22 (or 20 to 21), so the fit is local. The danger lies in a single curve of high degree over the whole range: points
          far from the cutoff, which carry no information about the jump, can bend the curve near it, and high-degree fits
          oscillate at the edges of the data, which is exactly where the cutoff sits for each side.
        </p>
        <p>
          A flexible fit can also err the other way. In Problem 6 a smooth cubic with no jump is fitted with one line per side over
          the full range and shows a fake jump of &minus;0.4; one quadratic per side cuts it to +0.10; halving the window cuts the
          linear error to &minus;0.05. Narrowing the window is the more reliable lever, which is why local linear regression with a
          bandwidth sensitivity check is the default, and polynomial terms are a robustness check.
        </p>
      </ExpandableReading>

      {/* ── 8. Practice ── */}
      <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-300 dark:border-emerald-700 rounded-lg p-4 my-6">
        <p className="font-semibold text-emerald-800 dark:text-emerald-200 mb-2">Practice: the R lab</p>
        <p className="text-sm">
          The file <code>labs/ch18/ch18_lab.R</code> uses base R and a synthetic data set with a known jump of 1.5.
          Its tasks are to: (1) write your prediction before running the code, then compare it with the truth;
          (2) compute the local linear estimate at several bandwidths; (3) run a placebo cutoff and explain why it
          should be near zero; (4) simulate manipulation by moving some units across the cutoff and watch the bias
          appear; (5) describe in words which assumption each failure breaks.
        </p>
      </div>

      {/* ── 9. Decision ── */}
      <h2>Putting It Together</h2>

      <p>
        Designing an RD study is mostly about judgment. Here is a realistic situation, with invented details.
      </p>

      <DecisionScenario
        title="Evaluating a transit pass for older residents"
        scenario="A city gives a free transit pass to residents aged 65 or older. You want to estimate the effect of the pass on monthly trips. Residents cannot change their birth date, but the city's records might be imperfect. Which plan is most defensible?"
        options={[
          {
            label: 'Compare all residents aged 65 and over with all residents under 65',
            feedback: 'This is an understandable plan, and it would be natural to want to use all the data. But the two groups differ in many ways beyond the pass, such as employment and health. Without a local comparison at the age cutoff, the difference mixes the pass with those other differences.',
            isCorrect: false,
          },
          {
            label: 'Compare residents just above and just below 65, check that other characteristics and the number of residents change smoothly at 65, and report estimates for several bandwidths',
            feedback: 'Well reasoned. The age cutoff is a clean running variable, and comparing people near it is the local logic of RD. The balance and density checks protect you from manipulation or record errors, and the bandwidth sensitivity shows how much the answer depends on your window. Your result would then be a local estimate for people near 65.',
            isCorrect: true,
          },
          {
            label: 'Fit one high-degree polynomial in age across all ages and read the jump at 65 from the curve',
            feedback: 'The instinct to use every observation is kind, and polynomials can look flexible. But a single global curve makes the jump depend on the degree you choose, and it pulls in information from ages far from 65. Local comparisons near the cutoff are the safer design.',
            isCorrect: false,
          },
        ]}
      />

      {/* ── 10. Fuzzy note ── */}
      <ExpandableReading title="Deep dive: the fuzzy design">
        <p>
          In a fuzzy RD, crossing the cutoff changes the <em>probability</em> of treatment rather than guaranteeing
          it. Then the jump in <MathBlock inline math="E[Y \mid X]" /> is diluted by the jump in{' '}
          <MathBlock inline math="E[D \mid X]" />, and the natural estimator is a ratio of two local linear jumps, the
          same logic as an instrumental variable estimate with the cutoff indicator as the instrument. Its estimand
          is local to units whose treatment status actually changes at the cutoff, a{' '}
          <ConceptLink conceptId="iv-late">local average treatment effect</ConceptLink>. Lecture 21 opens the instrumental
          variables topic by listing RD among the control strategies that may not be enough, and the same ratio logic (a
          reduced form over a first stage) is its Wald estimator. The ratio is only valid if crossing the cutoff affects the
          outcome solely through the treatment: in the running case the scholarship also has a direct effect, so the wage jump
          divided by the schooling jump is not the return to schooling (Problem 7). The details belong to Chapter 19.
        </p>
      </ExpandableReading>

      {/* ── 11. Summary ── */}
      <h2>Chapter Summary</h2>

      <p>
        A regression discontinuity design uses a sharp rule, based on a running variable crossing a cutoff, to
        create comparable groups near the threshold. The estimand is a local jump in conditional means, identified
        under continuity and no precise manipulation. The estimator fits a line on each side of the cutoff within a
        bandwidth. The bandwidth trades bias against variance, and manipulation or covariate jumps should be checked
        before the estimate is trusted.
      </p>

      <KeyTakeaways items={[
        'The lecture’s basic RD regression is Y = b0 + b1 D + b2 a + E with D = 1{a >= a0}; letting the slope (or a quadratic) differ on each side and narrowing the window guard against curvature posing as a jump',
        'The sharp RD estimand is the jump in the conditional mean at the cutoff, which equals the effect for units exactly at the cutoff under continuity',
        'The local linear estimator takes the difference of two weighted intercepts, one fitted on each side within a bandwidth h',
        'Narrow bandwidths reduce bias but raise variance; always report a bandwidth sensitivity analysis',
        'Check the design with a density test for manipulation, covariate balance at the cutoff, and placebo cutoffs before believing the jump',
      ]} />

      <h2>Review Questions</h2>

      <ol className="list-decimal list-inside space-y-2 text-sm">
        <li>
          Write the sharp RD estimand as a difference of one-sided limits, and explain why, under continuity, it
          equals <MathBlock inline math="E[Y(1) - Y(0) \mid X = 0]" />.
        </li>
        <li>
          State the four assumptions used in the derivation. Which one is most often violated when people can choose
          their running variable?
        </li>
        <li>
          Using the six-point table in the worked example, explain in your own words why the right-side intercept
          is 89/6 and not 15.
        </li>
        <li>
          Explain why halving the bandwidth in the cubic example reduces the bias by a factor of eight, and why a
          narrow window with few observations can still give an unreliable estimate.
        </li>
        <li>
          Describe one density check and one placebo check, and say what result from each would make you doubt the
          design.
        </li>
      </ol>

      <ProblemSet chapterId="ch18" />

      <QuizSection chapterId="ch18" />

    </ChapterLayout>
  )
}
