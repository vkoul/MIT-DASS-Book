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
import { OVBWidget } from '../components/widgets/OVBWidget'

export default function Ch17() {
  return (
    <ChapterLayout title="Regression Inference, Practical Issues, and Omitted Variable Bias" subtitle="Module 17">

      {/* ── Independence notice ── */}
      <div className="bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 p-4 rounded-r-lg text-sm">
        <p className="text-amber-900 dark:text-amber-200">
          <strong>Independently authored.</strong> This chapter now follows the topics and notation of lectures 19
          (inference in the linear model; practical issues in running regressions) and 20 (functional form and omitted
          variable bias) of the official course. It is not endorsed by MIT, and the slides are not reproduced: their
          examples are described in our own words and credited to their published sources. All other numbers come from
          synthetic data with a known data-generating process, and any company or case example is a labelled hypothetical.
        </p>
      </div>

      {/* ── Learning Objectives ── */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-r-lg mt-6">
        <h3 className="font-semibold text-blue-800 dark:text-blue-200">Learning Objectives</h3>
        <ul className="list-disc list-inside text-sm text-blue-700 dark:text-blue-300 mt-2 space-y-1">
          <li>Compute a t statistic for one coefficient or a linear combination of coefficients, and relate it to the F test</li>
          <li>Interpret dummy variables, a reference group, and an interaction between two dummies</li>
          <li>Read coefficients after log, polynomial, step and piecewise-linear transformations</li>
          <li>Derive the omitted variable bias formula and state each assumption it uses</li>
          <li>Sign the bias from the sign of the omitted coefficient and the sign of the auxiliary slope</li>
          <li>Identify a bad control (a post-treatment variable or a collider) and explain why adding it changes the estimand</li>
          <li>Decide when heteroscedasticity-robust (HC) or clustered standard errors are needed</li>
        </ul>
      </div>

      <ChapterBridge
        builtOn={[
          { to: '/ch9', label: 'Ch 9: Moments', why: 'The omitted variable bias formula is covariance algebra on the population model.' },
          { to: '/ch16', label: 'Ch 16: The linear model', why: 'OLS, the normal equations and partialling out are the machinery this chapter puts to work.' },
        ]}
        leadsTo={[
          { to: '/ch18', label: 'Ch 18: Regression discontinuity', why: 'An RD design is a regression with a cutoff dummy, its interaction, and a local functional form.' },
          { to: '/ch19', label: 'Ch 19: Instrumental variables', why: 'When no available control removes the omitted variable bias, an instrument is the next tool.' },
        ]}
      />

      {/* ── Prerequisites ── */}
      <h2>Prerequisites</h2>
      <p>
        This chapter builds on the linear model and multiple regression from Chapter 16, including the
        idea of partialling out one regressor while holding others fixed (the{' '}
        <ConceptLink conceptId="lin-frisch-waugh-lovell">Frisch&ndash;Waugh&ndash;Lovell result</ConceptLink>) and the{' '}
        <ConceptLink conceptId="lin-classical-inference">classical inference</ConceptLink> formulas for OLS. It uses
        the <ConceptLink conceptId="inf-hypothesis-test">hypothesis test</ConceptLink> logic of Chapter 13, the algebra of{' '}
        <ConceptLink conceptId="covariance-and-correlation">covariance</ConceptLink> from Chapter 9, and the distinction
        between an <ConceptLink conceptId="est-estimand">estimand</ConceptLink> and an estimator from Chapter 12. The concept{' '}
        <ConceptLink conceptId="reg-omitted-variable-bias">omitted variable bias</ConceptLink> is defined here, and{' '}
        <ConceptLink conceptId="reg-bad-control">bad controls</ConceptLink> is the companion idea.
      </p>

      {/* ── 1. Inference in the linear model ── */}
      <h2>Inference in the Linear Model: the t Test</h2>
      <p>
        Every regression printout has a column of t statistics. The lecture starts by asking where they come from. Recall
        from Chapter 16 that if the errors are normal, the OLS coefficients are normal too, with a variance matrix{' '}
        <MathBlock inline math="\sigma^2 (X^\top X)^{-1}" /> that depends on the unknown error variance{' '}
        <MathBlock inline math="\sigma^2" />. Replacing <MathBlock inline math="\sigma^2" /> by its estimate{' '}
        <MathBlock inline math="\hat\sigma^2" /> adds a second source of noise, and the standardized coefficient then has a t
        distribution with <MathBlock inline math="n - k - 1" /> degrees of freedom instead of a normal one.
      </p>
      <p>For a single coefficient and the null hypothesis <MathBlock inline math="H_0: \beta_j = c" />:</p>
      <MathBlock math="T = \frac{\hat\beta_j - c}{SE(\hat\beta_j)}, \qquad SE(\hat\beta_j) = \sqrt{\hat\sigma^2 \big[(X^\top X)^{-1}\big]_{jj}}" />
      <p>
        The subscript <MathBlock inline math="jj" /> picks the <MathBlock inline math="j" />th diagonal element of the estimated
        variance matrix. The same idea tests one linear restriction that involves several coefficients,{' '}
        <MathBlock inline math="H_0: R\beta = c" />, where <MathBlock inline math="R" /> is a <MathBlock inline math="1 \times (k+1)" /> row
        of weights and <MathBlock inline math="c" /> a number:
      </p>
      <MathBlock math="T = \frac{R\hat\beta - c}{SE(R\hat\beta)}, \qquad SE(R\hat\beta) = \sqrt{\hat\sigma^2 R (X^\top X)^{-1} R^\top}" />
      <p>
        In practice we rarely believe the errors are exactly normal. We still use the t reference distribution: in large
        samples it is almost the normal anyway, and in small samples its fatter tails make the test a little more
        conservative.
      </p>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: a t statistic counts standard errors</p>
        <p className="text-sm mt-1">
          <strong>Picture:</strong> an estimate of 0.8 with a standard error of 0.12 sits 2.5 standard errors above a
          hypothesised value of 0.5. Values more than about 2 standard errors away are rarely produced by noise alone.
        </p>
        <p className="text-sm mt-1">
          <strong>Why it works:</strong> under the null, <MathBlock inline math="\hat\beta_j - c" /> is centred at zero, and dividing
          by its standard error puts it on a scale whose distribution we know (t, or approximately normal).
        </p>
        <p className="text-sm mt-1">
          <strong>Common mistake:</strong> using the printed t statistic for a null other than zero. The printout tests{' '}
          <MathBlock inline math="\beta_j = 0" />; for <MathBlock inline math="\beta_j = 0.5" /> you must subtract 0.5 first. A second
          mistake, for a combination such as <MathBlock inline math="\beta_1 - 2\beta_2" />, is to forget the covariance term in its
          variance.
        </p>
      </div>

      <h3>t or F?</h3>
      <p>
        For a single restriction, the F test and the two-sided t test are the same test: the F statistic is the square of the t
        statistic, and the F critical value is the square of the t critical value. Use whichever is convenient; for{' '}
        <MathBlock inline math="\beta_j = 0" /> the t statistic is already printed. A one-sided test, such as{' '}
        <MathBlock inline math="H_0: \beta_j \le 0" /> against <MathBlock inline math="H_A: \beta_j > 0" />, needs the t statistic,
        because squaring throws away the sign. The F statistic that software prints by default tests that all slope
        coefficients (not the intercept) are zero together. The lecture illustrates the equivalence with a regression on a
        single time trend, where the printed t statistic squared equals the printed F statistic.
      </p>

      <ExpandableReading title="Deep dive: why squaring a t gives an F">
        <p>
          A t variable with <MathBlock inline math="d" /> degrees of freedom is a standard normal divided by the square root of an
          independent chi-squared over <MathBlock inline math="d" />. Squaring it gives a chi-squared with one degree of freedom over
          a chi-squared over <MathBlock inline math="d" />, which is the definition of an <MathBlock inline math="F(1, d)" /> variable. So{' '}
          <MathBlock inline math="P(|T| > t^*) = P(T^2 > t^{*2})" />: the two-sided t test and the F test reject for exactly the same
          samples. With several restrictions at once (for example, all region dummies are zero) only the F test is available,
          because a single t statistic can only test one combination.
        </p>
      </ExpandableReading>

      {/* ── 2. Dummy variables ── */}
      <h2>Dummy Variables</h2>
      <p>
        A dummy (indicator) variable <MathBlock inline math="D_i" /> equals 1 if observation <MathBlock inline math="i" /> is in group A
        and 0 if it is in group B: treated or control in a randomized trial, before or after a law, a house with or without a
        deck. In the regression <MathBlock inline math="Y_i = \alpha + \beta D_i + \varepsilon_i" /> with no other regressors, OLS gives
      </p>
      <MathBlock math="\hat\alpha = \bar Y_B, \qquad \hat\beta = \bar Y_A - \bar Y_B" />
      <p>
        So a randomized experiment can always be analysed with a regression. The standard error OLS reports is slightly
        different from the Neyman standard error of Chapter 14, because OLS pools one error variance across both groups
        while Neyman&apos;s formula uses each group&apos;s own variance and size. With large and similar-sized groups the
        difference is small.
      </p>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: a dummy coefficient is a difference in means</p>
        <p className="text-sm mt-1">
          <strong>Picture:</strong> plot Y against a variable that only takes the values 0 and 1. The best line through two vertical
          clouds of points passes through each cloud&apos;s mean, so its slope is the gap between the means.
        </p>
        <p className="text-sm mt-1">
          <strong>Why it works:</strong> the normal equations force the residuals to average zero within each group, which means
          the fitted values are the group means.
        </p>
        <p className="text-sm mt-1">
          <strong>Common mistake:</strong> reading the coefficient as an effect when the groups were not randomly formed. The
          gender dummy below is a difference in means, not the effect of being a woman.
        </p>
      </div>

      <RunningCase dataset="labor" title="A gender dummy is a difference in means">
        <p>
          Regressing log wage on a female dummy alone gives a coefficient of &minus;0.122 (standard error 0.018, t &asymp; &minus;6.8).
          The mean log wage is 2.660 for the 1,499 women and 2.782 for the 1,501 men, and 2.660 &minus; 2.782 = &minus;0.122, exactly
          the coefficient. Adding schooling and a quadratic in experience (the Mincer regression of Chapter 16) gives{' '}
          {S.labor.mincer.female}, close to the gap of {S.labor.trueDgp.femaleGap} built into the data.
        </p>
        <p>
          What it shows: the dummy reproduces the raw gap, and controls barely change it here because schooling and experience
          were generated independently of gender. What it cannot show: why the gap exists. In real data a gap that survives
          controls can still reflect omitted variables, such as occupation, which may themselves be bad controls.
        </p>
      </RunningCase>

      <h3>From a categorical variable to dummies</h3>
      <p>
        A variable with many categories, such as 50 states coded 1 to 50, should not enter a regression as a number: that
        would assume state 50 differs from state 1 by 49 times the difference between states 2 and 1. Instead create one
        dummy per state. Including all 50 dummies and a constant fails, because the dummies add to 1 for every observation
        and duplicate the constant column (perfect multicollinearity, the &ldquo;dummy trap&rdquo;). Drop one category. Each
        remaining coefficient is then the difference between that state and the omitted <em>reference</em> group. With other
        regressors, <MathBlock inline math="Y_i = \alpha + \beta D_i + X_i\gamma + \varepsilon_i" />, the dummy shifts the intercept;
        this is the usual way to analyse a randomized trial with baseline controls.
      </p>

      <h3>Interactions</h3>
      <p>With a treatment dummy <MathBlock inline math="D_i" /> and a male dummy <MathBlock inline math="M_i" />, the lecture runs</p>
      <MathBlock math="Y_i = \alpha + \beta D_i + \gamma M_i + \delta\, M_i D_i + \varepsilon_i" />
      <ul className="list-disc list-inside text-sm space-y-1">
        <li><MathBlock inline math="\hat\alpha" />: mean for women in the control group.</li>
        <li><MathBlock inline math="\hat\beta" />: treatment minus control for women (the treatment main effect).</li>
        <li><MathBlock inline math="\hat\gamma" />: men minus women in the control group (the gender main effect).</li>
        <li><MathBlock inline math="\hat\delta" />: the treatment effect for men minus the treatment effect for women (the interaction).</li>
      </ul>
      <p>
        Sums of coefficients answer the other questions: the control mean for men is{' '}
        <MathBlock inline math="\hat\alpha + \hat\gamma" />, and the treatment effect for men is{' '}
        <MathBlock inline math="\hat\beta + \hat\delta" />. More generally, interacting a dummy with any regressor{' '}
        <MathBlock inline math="X" /> lets the slope on <MathBlock inline math="X" /> differ between the groups; Chapter 18 uses exactly
        this to fit a separate line on each side of a cutoff.
      </p>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: four cells, four coefficients</p>
        <p className="text-sm mt-1">
          <strong>Picture:</strong> a two-by-two table of means (treatment by gender). The saturated model fits all four cells
          exactly, and each coefficient is a step from the reference cell (control women) to a neighbouring cell.
        </p>
        <p className="text-sm mt-1">
          <strong>Why it works:</strong> setting the dummies to 0 or 1 switches terms on and off, so each cell mean is a sum of
          the coefficients that are switched on.
        </p>
        <p className="text-sm mt-1">
          <strong>Common mistake:</strong> reporting <MathBlock inline math="\hat\beta" /> as &ldquo;the&rdquo; treatment effect. It is the
          effect for women only. If women gain 6 and men gain 3, <MathBlock inline math="\hat\beta = 6" /> and{' '}
          <MathBlock inline math="\hat\delta = -3" />.
        </p>
      </div>

      <h3>Difference in differences</h3>
      <p>
        When a law or event affects one group but not another, the interaction of a &ldquo;post&rdquo; dummy with a
        &ldquo;treated group&rdquo; dummy is the difference-in-differences estimate: the change over time in the treated group
        minus the change in the comparison group. It is causal under the assumption that, without the event, the gap between
        the groups would have stayed the same (parallel trends). The lecture mentions classic applications by Card (the Mariel
        boatlift) and Card and Krueger (the New Jersey and Pennsylvania minimum wage study).
      </p>

      <ExpandableReading title="Deep dive: the lecture's school construction example">
        <p>
          The lecture&apos;s main example is Duflo (2001, <em>American Economic Review</em>), on a large primary-school building
          program in Indonesia in the 1970s, which placed more schools in districts with low enrollment. Two sources of variation
          set a person&apos;s exposure: year of birth (children young enough to attend the new schools versus those already too old)
          and region of birth (high versus low program intensity). A two-by-two table of mean education and log wages by cohort
          and program intensity gives a difference in differences, and a placebo comparison of two cohorts that were both too old
          should show nothing.
        </p>
        <p>
          The regression version replaces the two-by-two table with region-of-birth fixed effects, cohort-of-birth fixed effects,
          and the interaction of a young-cohort dummy with the number of schools built per 1,000 children. The coefficient on the
          interaction reads as: the education gap between young and old cohorts grows by that many years for each additional
          school per 1,000 children. The paper reports about one-eighth of a year. Fixed effects here are exactly the
          sets of dummies described above, one per region and one per cohort, each with an omitted category.
        </p>
      </ExpandableReading>

      {/* ── 3. Functional form ── */}
      <h2>Functional Form</h2>
      <p>
        A linear regression is linear in the coefficients, not necessarily in the raw variables. Transforming the outcome or the
        regressors lets OLS describe many curved relationships, but each transformation changes what a coefficient means.
      </p>
      <h3>Transforming the dependent variable</h3>
      <ul className="list-disc list-inside text-sm space-y-1">
        <li>
          <strong>Log-log.</strong> If <MathBlock inline math="Y = A X_1^{\beta_1} X_2^{\beta_2} e" />, then{' '}
          <MathBlock inline math="\log Y = \beta_0 + \beta_1 \log X_1 + \beta_2 \log X_2 + \varepsilon" />, and each slope is an
          elasticity: a 1% rise in <MathBlock inline math="X_1" /> changes Y by about <MathBlock inline math="\beta_1" />%.
        </li>
        <li>
          <strong>Log-level.</strong> In the returns-to-education form <MathBlock inline math="\log Y = \beta_0 + \beta_1 S + \varepsilon" />, one
          more year of schooling raises wages by about <MathBlock inline math="100\beta_1" />% (exactly{' '}
          <MathBlock inline math="100(e^{\beta_1} - 1)" />%).
        </li>
        <li>
          <strong>Box&ndash;Cox.</strong> A power transformation of Y, chosen so that the model is linear on the transformed scale.
        </li>
        <li>
          <strong>Shares.</strong> If the share choosing an option follows a logistic curve, the log odds{' '}
          <MathBlock inline math="\log(P/(1-P))" /> is linear in the regressors, so OLS on the log odds recovers the coefficients.
        </li>
      </ul>

      <h3>Transforming the regressors</h3>
      <p>
        When a kernel regression (Chapter 15) suggests a curve, OLS can still be used. Options from the lecture: a polynomial{' '}
        <MathBlock inline math="Y = \beta_0 + \beta_1 X + \beta_2 X^2 + \dots + \beta_k X^k + E" />; logs of X; interactions, so the
        slope of one variable depends on another; and dummies for intervals of X. If you believe the polynomial is the true
        model, this is ordinary OLS. If not, it is a nonparametric method called series regression: any finite polynomial has some
        bias, more terms reduce the bias but add variance, and you promise to add terms as the sample grows.
      </p>
      <p>
        <strong>Step dummies.</strong> Partition the range of X into intervals with cut points{' '}
        <MathBlock inline math="X_0 < X_1 < \dots < X_J" /> and define <MathBlock inline math="D_{ji} = \mathbf{1}\{X_{j-1} \le X_i < X_j\}" />.
        The regression <MathBlock inline math="Y_i = \beta_1 D_{1i} + \dots + \beta_J D_{Ji} + E_i" /> has no intercept, because the
        dummies already add to 1; each coefficient is the mean of Y in its interval (the binning estimator of Chapter 15).{' '}
        <strong>Piecewise linear</strong> terms, such as <MathBlock inline math="\mathbf{1}\{X_i \ge X_1\}(X_i - X_1)" />, let the slope
        change at each cut point while keeping the line connected.
      </p>
      <p>
        How wide should the intervals be? If you know the shape, cut where it changes. If not, the bias-variance trade-off returns,
        and the natural method is{' '}
        <ConceptLink conceptId="np-local-linear">local linear regression</ConceptLink>: around each point of interest, run a
        kernel-weighted regression of Y on X within a bandwidth and keep the fitted value. It behaves better than a local mean at
        the edges of the data, and its slope is often of interest in itself. That boundary property is why regression
        discontinuity (Chapter 18), which the lecture introduces at this point as a way of &ldquo;putting it all together&rdquo;,
        uses local linear fits.
      </p>
      <p>
        <ConceptLink conceptId="reg-fixed-effects">Fixed effects</ConceptLink> are another practical form. In a panel of
        workers observed over several years, adding a dummy for each worker absorbs all stable differences between workers,
        such as innate ability or family background, as long as those differences do not change over time. Estimation works by
        demeaning each variable within unit, which is numerically equivalent to including the dummies. Fixed effects remove
        time-invariant confounders only. A variable that changes over time and is correlated with the regressor still biases the
        estimate.
      </p>

      {/* ── 4. OVB ── */}
      <h2>A Research Question</h2>
      <p>
        Suppose a labour economist asks: <em>what is the effect of one more year of schooling on
        hourly wages?</em> The estimand is a causal quantity, the wage change a given person would
        experience from an extra year of schooling, averaged over a population. The estimator is the
        slope on schooling from an ordinary least squares (OLS) regression of log wages on schooling.
      </p>

      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-2">Prediction before the reveal</p>
        <p className="text-sm">
          Hypothetical setting: some unobserved ability raises both years of schooling and wages. If
          you regress wages only on schooling, will the slope be too large, too small, or about right
          as an estimate of the causal effect? Write down your answer and the reason, before reading on.
        </p>
      </div>

      <h2>Omitted Variable Bias: Estimand, Estimator, Estimate</h2>

      <h3>Intuition first</h3>
      <p>
        Imagine two people who differ in schooling, and the one with more schooling also has more
        ability. Their wage gap reflects both schooling and ability. A regression that ignores ability
        credits schooling for some of the ability premium, so its slope overstates the causal return
        to schooling. The short regression is not wrong about the data it sees. It is answering a
        different question, because the variable it leaves out is doing some of the work.
      </p>

      <h3>The lecture&apos;s three regressions</h3>
      <p>The lecture names three regressions. The correct (long) model is</p>
      <MathBlock math="Y_i = \beta_0 + \beta_1 X_{1i} + \beta_2 X_{2i} + E_i" />
      <p>the estimated (short) model leaves out <MathBlock inline math="X_2" />,</p>
      <MathBlock math="Y_i = \alpha_0 + \alpha_1 X_{1i} + w_i" />
      <p>and the auxiliary (ancillary) regression projects the omitted variable on the included one,</p>
      <MathBlock math="X_{2i} = \delta_0 + \delta_1 X_{1i} + \nu_i" />
      <p>
        Here <MathBlock inline math="\beta_1" /> is the estimand: the partial effect of <MathBlock inline math="X_1" /> holding{' '}
        <MathBlock inline math="X_2" /> fixed. The estimator we actually compute is the short slope. (The symbols on the slides
        did not survive text extraction cleanly; this chapter uses <MathBlock inline math="\alpha" /> for the short regression and{' '}
        <MathBlock inline math="\delta" /> for the auxiliary one. Other books write the short slope as{' '}
        <MathBlock inline math="\tilde\beta_1" />, the long coefficient on the omitted variable as <MathBlock inline math="\gamma" />, or the
        auxiliary slope as <MathBlock inline math="\pi" />.)
      </p>

      <h3>Derivation and assumptions</h3>
      <p>Assumptions used below:</p>
      <ol className="list-decimal list-inside text-sm space-y-1">
        <li>The long model is linear in <MathBlock inline math="X_1" /> and <MathBlock inline math="X_2" />, with an error uncorrelated with both.</li>
        <li><MathBlock inline math="\operatorname{Var}(X_1) > 0" />, so the short slope is defined.</li>
        <li><MathBlock inline math="X_2" /> is excluded from the short regression, and we work with population moments.</li>
      </ol>
      <p>
        The population slope from regressing <MathBlock inline math="Y" /> on <MathBlock inline math="X_1" /> alone is{' '}
        <MathBlock inline math="\operatorname{Cov}(Y, X_1)/\operatorname{Var}(X_1)" /> (Chapter 16). Substitute the long model for{' '}
        <MathBlock inline math="Y" /> and use the rule that covariance is linear in each argument (Chapter 9):
      </p>
      <MathBlock math="\operatorname{Cov}(Y, X_1) = \beta_1 \operatorname{Var}(X_1) + \beta_2 \operatorname{Cov}(X_2, X_1) + \operatorname{Cov}(E, X_1)" />
      <p>The last term is zero by assumption 1. Dividing by <MathBlock inline math="\operatorname{Var}(X_1)" />:</p>
      <MathBlock math="\alpha_1 = \beta_1 + \beta_2\,\delta_1, \qquad \delta_1 = \frac{\operatorname{Cov}(X_2, X_1)}{\operatorname{Var}(X_1)}, \qquad \text{OVB} = \alpha_1 - \beta_1 = \delta_1 \beta_2" />
      <p>
        The bias depends on two things: how important <MathBlock inline math="X_2" /> is in the long model (<MathBlock inline math="\beta_2" />)
        and how strongly it is related to <MathBlock inline math="X_1" /> (<MathBlock inline math="\delta_1" />). It is zero if either is
        zero. Both conditions must fail for bias to arise.
      </p>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: the short slope borrows credit from what it leaves out</p>
        <p className="text-sm mt-1">
          <strong>Picture:</strong> raise <MathBlock inline math="X_1" /> by one unit. On average <MathBlock inline math="X_2" /> also moves,
          by <MathBlock inline math="\delta_1" />, and that move changes Y by <MathBlock inline math="\beta_2\delta_1" />. The short
          regression sees both changes and attributes all of them to <MathBlock inline math="X_1" />.
        </p>
        <p className="text-sm mt-1">
          <strong>Why it works:</strong> the short regression&apos;s slope is a covariance ratio, and covariance splits linearly over the
          terms of the long model.
        </p>
        <p className="text-sm mt-1">
          <strong>Common mistake:</strong> thinking that a big sample or a large t statistic protects against OVB. More data shrink
          the standard error around <MathBlock inline math="\alpha_1" />, not around <MathBlock inline math="\beta_1" />. In the running
          case below, a slope with t &asymp; 27 is still about 40% too large.
        </p>
      </div>

      <OVBWidget />

      <h3>Worked numerical example (synthetic population numbers)</h3>
      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-2">Small numbers, every step shown</p>
        <p className="text-sm">
          Take <MathBlock inline math="\beta_1 = 2" />, <MathBlock inline math="\beta_2 = 3" />,{' '}
          <MathBlock inline math="\operatorname{Var}(X_1) = 1" />, and <MathBlock inline math="\operatorname{Cov}(X_1, X_2) = 0.5" />.
          These numbers are invented for illustration.
        </p>
        <p className="text-sm mt-2">Step 1, the auxiliary slope: <MathBlock inline math="\delta_1 = 0.5 / 1 = 0.5" />.</p>
        <p className="text-sm">Step 2, the bias: <MathBlock inline math="\delta_1 \beta_2 = 0.5 \times 3 = 1.5" />.</p>
        <p className="text-sm">Step 3, the short slope: <MathBlock inline math="\alpha_1 = 2 + 1.5 = 3.5" />.</p>
        <p className="text-sm">
          Check by direct arithmetic: <MathBlock inline math="\operatorname{Cov}(Y, X_1) = 2(1) + 3(0.5) = 3.5" />,
          and dividing by <MathBlock inline math="\operatorname{Var}(X_1) = 1" /> gives 3.5. The short
          regression overstates the true effect of 2 by 1.5.
        </p>
      </div>

      <h3>Reading the sign of the bias</h3>
      <p>
        Because the bias is <MathBlock inline math="\delta_1 \beta_2" />, its sign is the product of two
        signs. If the omitted variable raises the outcome (<MathBlock inline math="\beta_2 > 0" />) and
        is positively related to the regressor (<MathBlock inline math="\delta_1 > 0" />), the short
        slope is too large. A negative relation with a positive effect pushes it down. Before
        running a regression, write both signs down. This habit turns a vague worry into a testable
        direction.
      </p>

      <ExpandableReading title="Deep dive: the matrix proof, and why the auxiliary regression is the right lens">
        <p>
          In matrix form, with <MathBlock inline math="X_1" /> the included regressors (with a constant) and{' '}
          <MathBlock inline math="Y = X_1\beta_1 + X_2\beta_2 + E" />:
        </p>
        <MathBlock math="\hat\alpha_1 = (X_1^\top X_1)^{-1} X_1^\top Y = \beta_1 + (X_1^\top X_1)^{-1} X_1^\top X_2\, \beta_2 + (X_1^\top X_1)^{-1} X_1^\top E" />
        <p>
          The middle factor <MathBlock inline math="(X_1^\top X_1)^{-1} X_1^\top X_2" /> is exactly the OLS coefficient from regressing{' '}
          <MathBlock inline math="X_2" /> on <MathBlock inline math="X_1" />, the auxiliary slope <MathBlock inline math="\hat\delta_1" />. The last
          term has expectation zero when <MathBlock inline math="E" /> is mean-independent of the regressors. With fitted coefficients
          in place of <MathBlock inline math="\beta" />s, the identity short = long + auxiliary &times; omitted coefficient holds exactly
          in any sample, because OLS residuals are orthogonal to the regressors. The same logic extends to several omitted
          variables, where <MathBlock inline math="\delta_1\beta_2" /> becomes a sum, and it connects to the Frisch&ndash;Waugh&ndash;Lovell
          idea of Chapter 16: the short slope absorbs the part of the omitted effect that lines up with <MathBlock inline math="X_1" />.
        </p>
      </ExpandableReading>

      <RunningCase dataset="labor" title="Short and long wage regressions, and the OVB identity">
        <p>
          In the synthetic Labor Market Study, the short regression of log wage on schooling gives a slope of{' '}
          {S.labor.shortRegression.slope} (standard error {S.labor.shortRegression.se}). Adding ability, which the data include for
          teaching only, gives a schooling slope of {S.labor.longRegression.slopeEduc} and an ability coefficient of{' '}
          {S.labor.longRegression.slopeAbility}. The regression of ability on schooling has slope {S.labor.abilityOnEduc}.
        </p>
        <MathBlock math={`\\hat\\delta_1 \\hat\\beta_2 = ${S.labor.abilityOnEduc} \\times ${S.labor.longRegression.slopeAbility} = ${S.labor.ovbIdentity.gammaTimesDelta}, \\qquad \\hat\\alpha_1 - \\hat\\beta_1 = ${S.labor.shortRegression.slope} - ${S.labor.longRegression.slopeEduc} = ${S.labor.ovbIdentity.shortMinusLong}`} />
        <p>
          What it shows: the identity holds exactly, and the long slope is close to the true return of{' '}
          {S.labor.trueDgp.returnToSchooling}. The short slope&apos;s t statistic is about 27 and its 95% interval, roughly
          [0.102, 0.118], excludes 0.08: precise, and wrong. What it cannot show: in real data ability is not observed, so you
          could not compute the bias, only argue its sign. With heteroskedastic errors built into these data, the robust standard
          error of the Mincer schooling coefficient ({S.labor.mincer.seEducRobust}) is barely larger than the classical
          one ({S.labor.mincer.seEducClassical}); robust errors fix inference, never bias.
        </p>
      </RunningCase>

      <h3>The lecture&apos;s example: does a private college pay?</h3>
      <p>
        The lecture follows Dale and Krueger&apos;s study of students who entered college in 1976, as presented in Angrist and
        Pischke&apos;s <em>Mastering &rsquo;Metrics</em> (chapter 2). The question is the effect on later earnings of attending a
        private rather than a public college. The full model controls for SAT score, parental income, demographics, and
        &ldquo;selectivity group&rdquo; dummies: fixed effects for the set of colleges a student applied to and was admitted by.
        These controls are there to remove selection bias: the claim is that, once they are held fixed, students who went private
        and those who did not would have had the same potential earnings.
      </p>
      <p>
        Running the model with fewer and fewer controls shows a private-school premium that is sizable with no controls, shrinks
        when SAT score and demographics are added, and falls to roughly zero once the application-group controls are included. The
        formula checks out on the published numbers. Treat the model with SAT as the only control as the &ldquo;long&rdquo;
        model for illustration: with no controls the premium is 0.212, with SAT it is 0.152, a difference of 0.06. The auxiliary
        regression shows private-college students have SAT scores (in hundreds) 1.165 higher, and the SAT coefficient in the long
        model is 0.051, so <MathBlock inline math="1.165 \times 0.051 \approx 0.06" />.
        Why do the application dummies matter so much? Students who aim at and get into selective colleges differ in ambition and
        ability; once those choices are held fixed, SAT scores are barely related to going private, so leaving SAT out causes little
        bias. Exercises like this are called regression sensitivity analysis: stable estimates as controls are added give some
        confidence, but they cannot prove that nothing important is still omitted.
      </p>

      <h3>Using the formula when the variable is missing</h3>
      <p>
        Usually we do not observe the omitted variable; otherwise we would include it. The formula still guides thinking: is the
        omitted factor an important determinant of the outcome, and is it likely to be related to the regressor of interest? The
        lecture&apos;s example is a reported observational study linking a high-fat diet to daytime sleepiness: even with controls,
        unmeasured factors such as self-control or exercise could both shape diet and affect sleepiness, so the association need
        not match what an experiment would find.
      </p>

      <ExpandableReading title="Deep dive: matching and double post-LASSO">
        <p>
          The lecture points to more advanced ways of choosing controls. <strong>Matching</strong> controls as flexibly as possible
          for a fixed set of covariates known to relate to treatment: with categorical covariates, a dummy for every combination;
          with many covariates, a flexible function of the <em>propensity score</em>, the predicted probability of treatment.
        </p>
        <p>
          <strong>Double post-LASSO</strong> (the lecture credits Chernozhukov and Hansen; the method is published with Belloni) handles many candidate controls in three steps: use
          LASSO to pick the variables that predict the regressor of interest <MathBlock inline math="X_1" />; use LASSO again to pick the
          variables that predict the outcome Y; then run OLS of Y on <MathBlock inline math="X_1" /> and the union of both sets. Selecting
          on both equations matters because a variable that strongly predicts <MathBlock inline math="X_1" /> but only weakly predicts Y
          can still create large bias (large <MathBlock inline math="\delta_1" />, small <MathBlock inline math="\beta_2" />). Chapter 22
          introduces regularization. None of these methods helps with variables you do not observe, which is where experiments,
          discontinuities and instruments come in.
        </p>
      </ExpandableReading>

      {/* ── Bad controls ── */}
      <h2>Bad Controls</h2>
      <p>
        Adding variables is not always an improvement. Suppose a job training program raises wages
        partly by changing a worker&apos;s job title. If the goal is the <em>total</em> effect of the
        program on wages, controlling for the job title removes the very channel the program works
        through. The coefficient on training then answers a different question: the effect of training
        among people who hold the same title. This is a post-treatment variable, also called a
        mediator, and it is a bad control for the total effect.
      </p>
      <p>
        A second bad control is a <em>collider</em>: a variable caused by both the regressor and the
        outcome. Conditioning on a collider opens a path between them that was closed before, so the
        regression can show a relationship that does not exist. The lesson is that a control should
        be chosen by the causal structure of the question, not by a wish to make the model fit better.
        Fit statistics such as R-squared will almost always rise when you add variables, and they
        cannot tell you whether the new variable is a confounder, a mediator, or a collider.
      </p>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: the formula is algebra; the question decides what is &ldquo;bias&rdquo;</p>
        <p className="text-sm mt-1">
          <strong>Picture:</strong> training raises a job title score by 0.2, and each point of title raises log wage by 0.5, while
          training also has a direct effect of 0.05. The short regression gives 0.05 + 0.2 &times; 0.5 = 0.15, the total effect. The
          long regression with the title gives 0.05, the direct effect.
        </p>
        <p className="text-sm mt-1">
          <strong>Why it works:</strong> the OVB identity relates the two slopes whatever the causal order; only the causal order says
          which one matches your estimand.
        </p>
        <p className="text-sm mt-1">
          <strong>Common mistake:</strong> &ldquo;more controls is always safer.&rdquo; Controlling for the title here cuts the
          estimate by two thirds and answers a different question.
        </p>
      </div>

      {/* ── Robust SE ── */}
      <h2>Heteroscedasticity and Robust Standard Errors</h2>
      <p>
        The t test above used the classical standard error, which assumes a constant error variance,{' '}
        <MathBlock inline math="\operatorname{Var}(e \mid x) = \sigma^2" />. (Lectures 19 and 20 do not cover this topic; it is
        included because every applied regression meets it.) If the variance changes with <MathBlock inline math="x" />, the
        coefficient is still unbiased and consistent, but the classical standard error is wrong, and the confidence intervals and
        tests built from it are wrong too. The usual fix is a heteroscedasticity-robust (HC) sandwich estimator, which estimates the
        variance of the errors observation by observation.
      </p>
      <MathBlock math="\widehat{\operatorname{Var}}(\hat\beta) = (X^\top X)^{-1} \Big(\sum_i x_i x_i^\top \hat e_i^2\Big) (X^\top X)^{-1}" />
      <p>
        This is the HC0 form. Variants HC1 through HC3 adjust the residuals for degrees of freedom or
        leverage, which matters most in small samples.
      </p>

      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-2">Worked example (synthetic design)</p>
        <p className="text-sm">
          Let <MathBlock inline math="y = 1 + 2x + e" /> with <MathBlock inline math="x \sim N(0,1)" /> and{' '}
          <MathBlock inline math="e = x\,\varepsilon" />, where <MathBlock inline math="\varepsilon \sim N(0,1)" />{' '}
          is independent of <MathBlock inline math="x" />. The error variance is{' '}
          <MathBlock inline math="\operatorname{Var}(e \mid x) = x^2" />, which depends on <MathBlock inline math="x" />.
        </p>
        <p className="text-sm mt-2">
          The classical asymptotic variance of the slope uses <MathBlock inline math="\sigma^2 = \mathbb{E}[e^2] = \mathbb{E}[x^2] = 1" />,
          giving <MathBlock inline math="1/n" />. The true asymptotic variance is{' '}
          <MathBlock inline math="\mathbb{E}[x^2 e^2] / (\mathbb{E}[x^2])^2 / n = \mathbb{E}[x^4]/n = 3/n" />, because{' '}
          <MathBlock inline math="\mathbb{E}[x^4] = 3" /> for a standard normal. The ratio of standard
          deviations is <MathBlock inline math="\sqrt{3} \approx 1.73" />. The classical standard error
          is about 0.58 times the true sampling standard deviation, so it is too small by a large margin.
        </p>
      </div>

      <h3>Failure case and diagnosis</h3>
      <p>
        Robust standard errors are not a cure for every problem. In small samples the sandwich estimate
        is itself noisy and tends to be too small, which is why HC2 or HC3 and a t reference
        distribution are often recommended. Robust errors also do not fix bias from an omitted variable
        or a wrong functional form. A useful diagnostic is to plot residuals against fitted values or
        against each regressor. A fan shape, where the spread grows with the fitted value, is the
        visual signal. A formal Breusch&ndash;Pagan style test can supplement the plot, but it
        assumes a particular form of heteroscedasticity.
      </p>

      {/* ── Clustering ── */}
      <h2>Clustered Errors</h2>
      <p>
        Errors are often correlated within groups: students in one school, workers in one firm, or
        households in one village share shocks. If the regressor is constant within a group, ignoring
        the correlation understates the variance. For a common setup with <MathBlock inline math="m" />{' '}
        observations per group and an intraclass correlation <MathBlock inline math="\rho" /> in the
        error, the variance inflation factor is the design effect{' '}
        <MathBlock inline math="1 + (m-1)\rho" /> of Chapter 11, and the standard error is inflated by its square root.
        Cluster-robust standard errors estimate this directly by summing score contributions within
        clusters, and they require enough clusters to be reliable, usually dozens rather than a handful.
        Chapter 20 returns to clustering in experimental design.
      </p>
      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-2">Arithmetic (illustrative)</p>
        <p className="text-sm">
          With <MathBlock inline math="m = 10" /> and <MathBlock inline math="\rho = 0.2" />:{' '}
          <MathBlock inline math="1 + (10-1)(0.2) = 1 + 1.8 = 2.8" />. The standard error is inflated by{' '}
          <MathBlock inline math="\sqrt{2.8} \approx 1.67" />. A naive standard error that ignores
          clustering would be too small by that factor.
        </p>
      </div>

      {/* ── Diagnostics ── */}
      <h2>A Diagnostic Checklist</h2>
      <p>
        Before reporting a coefficient, ask five questions. Which variables are controls and why? Does
        the sign and size of the estimate change when a plausible confounder is added, and does it
        change when a plausible mediator is added? Is the functional form checked with residual plots?
        Are the standard errors robust to heteroscedasticity and clustering in the way the design
        requires? Are any observations with high leverage or large Cook&apos;s distance driving the
        result? A coefficient that survives these questions is still an estimate, not a proof, but it
        has earned more trust.
      </p>

      {/* ── Decision scenario ── */}
      <DecisionScenario
        title="A model with a suspicious control"
        scenario="A hypothetical study estimates the effect of a training course on earnings. A colleague suggests adding the employee&apos;s job title, which is recorded after the course and is strongly related to earnings. The coefficient on training falls by half. What should you do?"
        options={[
          {
            label: 'Keep the job title, because the coefficient drop shows the model is now more accurate',
            feedback: 'Your instinct to look for a better model is good, and a lower coefficient deserves attention. But a fall in the coefficient is not proof of accuracy. The job title is recorded after training and may be a channel through which training works. Controlling for it would estimate a different effect. Think about the question before the statistic.',
            isCorrect: false,
          },
          {
            label: 'Drop the job title for the total effect, and report both models with a clear note on what each estimates',
            feedback: 'Well reasoned. If the question is the total effect of training, a post-treatment variable is a bad control. Reporting both models makes the difference transparent, and a reader can see that the coefficient depends on which question you are answering. This is a careful response to an understandable suggestion.',
            isCorrect: true,
          },
          {
            label: 'Add every variable you can find so that no omitted variable can bias the estimate',
            feedback: 'The goal is understandable: nobody wants a biased estimate. But adding every variable includes bad controls and can create collider bias. Controls must be chosen by the causal structure of the question, not by quantity.',
            isCorrect: false,
          },
        ]}
      />

      {/* ── Practice ── */}
      <h2>Practice: The Lab</h2>
      <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4 my-4">
        <p className="text-sm">
          The R lab is in <code>labs/ch17/ch17_lab.R</code>. It uses a synthetic dataset with a known
          data-generating process, so each estimate can be checked against the true parameter. You will
          compare the short and long regressions, verify the omitted variable bias formula, see a bad
          control remove a total effect, compute HC and clustered standard errors by hand, and finish
          with a set of assessment tasks. The lab uses only base R.
        </p>
      </div>

      {/* ── Conclusion ── */}
      <p>
        The lecture&apos;s conclusion is worth keeping. Because we cannot run experiments for everything, we often try to reach
        causal answers by controlling for what we observe. Sometimes that gets close, but it always rests on the argument that
        nothing important is left out, and the omitted variable bias formula is the tool for judging what bias may remain. When
        that argument is not credible, we need other designs: the discontinuities of Chapter 18, the instruments of Chapter 19, or
        an experiment.
      </p>

      {/* ── Takeaways ── */}
      <KeyTakeaways items={[
        'A t statistic is (estimate minus null value) over its standard error; for one restriction F = t squared, and one-sided tests need t',
        'A dummy coefficient is a difference in group means relative to the omitted reference group; in an interacted model each main effect belongs to the reference group',
        'Logs give elasticities (log-log) or approximate percentage effects (log-level); step dummies, polynomials and local linear fits handle curves',
        'Omitted variable bias: alpha1 - beta1 = delta1 times beta2, the auxiliary slope times the omitted coefficient; its sign is the product of their signs',
        'Controls must be chosen by the causal question: post-treatment variables and colliders are bad controls even when they raise R-squared',
        'Robust and clustered standard errors fix inference under heteroscedasticity or within-group correlation; they never fix bias',
      ]} />

      {/* ── Review ── */}
      <h2>Review Questions</h2>
      <ol className="list-decimal list-inside space-y-2 text-sm">
        <li>
          A coefficient is 1.2 with standard error 0.5. Test <MathBlock inline math="\beta_j = 1" /> and{' '}
          <MathBlock inline math="\beta_j = 0" />, and explain why the printed t statistic answers only the second.
        </li>
        <li>
          In <MathBlock inline math="Y = \alpha + \beta D + \gamma M + \delta MD + \varepsilon" />, write the treatment effect for men and
          the mean for treated women in terms of the coefficients.
        </li>
        <li>
          Using the population moments in the worked example, recompute the short slope if{' '}
          <MathBlock inline math="\operatorname{Cov}(X_1, X_2)" /> is changed to <MathBlock inline math="-0.5" />.
          Which way does the bias move, and why?
        </li>
        <li>
          Explain why adding a post-treatment variable can change the coefficient on the treatment even
          when the variable is not a confounder.
        </li>
        <li>
          With <MathBlock inline math="m = 20" /> observations per cluster and <MathBlock inline math="\rho = 0.05" />,
          compute the design effect and the factor by which the standard error is inflated.
        </li>
      </ol>

      <ProblemSet chapterId="ch17" />
      <QuizSection chapterId="ch17" />
    </ChapterLayout>
  )
}
