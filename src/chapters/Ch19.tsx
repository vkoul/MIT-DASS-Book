import { ChapterLayout } from '../components/content/ChapterLayout'
import { MathBlock } from '../components/content/MathBlock'
import { ExpandableReading } from '../components/content/ExpandableReading'
import { KeyTakeaways } from '../components/content/KeyTakeaways'
import { DecisionScenario } from '../components/content/DecisionScenario'
import { QuizSection } from '../components/content/QuizSection'
import { ConceptLink } from '../components/tooltip/ConceptLink'

export default function Ch19() {
  return (
    <ChapterLayout title="Endogeneity and Instrumental Variables" subtitle="Module 19">

      {/* ── Independence notice ── */}
      <div className="bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 p-4 rounded-r-lg text-sm">
        <p className="text-amber-800 dark:text-amber-200">
          Independently authored. Aligned to the official course topic endogeneity, IV and
          two-stage least squares, instrument validity (lecture 21). The lecture slides are not
          reproduced here.
        </p>
      </div>

      {/* ── Learning Objectives ── */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-r-lg mt-6">
        <h3 className="font-semibold text-blue-800 dark:text-blue-200">Learning Objectives</h3>
        <ul className="list-disc list-inside text-sm text-blue-700 dark:text-blue-300 mt-2 space-y-1">
          <li>Compute the probability limit of the OLS slope when the regressor and the error have a known covariance</li>
          <li>Compute an instrumental variable (IV) slope from sample covariances, and name the relevance and exclusion conditions it needs</li>
          <li>Carry out a two-stage least squares (2SLS) calculation by hand with one instrument, and show that it equals the IV ratio</li>
          <li>Compute a first-stage F statistic and decide whether an instrument is weak</li>
          <li>Explain what an IV estimate identifies when the effect differs across people (a local average treatment effect)</li>
        </ul>
      </div>

      {/* ── Prerequisites ── */}
      <h2>Prerequisites</h2>
      <p>
        You should be comfortable with sample covariances and regression slopes, the idea of an
        estimator as a rule applied to data, and the notion of a probability limit. Chapters 1 to 10
        cover these. The habit of looking at scatterplots before fitting a line, from
        {' '}<ConceptLink conceptId="exploratory-data-analysis">exploratory data analysis</ConceptLink>{' '}
        in Chapter 5, will help you see when two variables move together for reasons other than the
        one we want to measure.
      </p>

      {/* ── 1. Research question ── */}
      <h2>A Question That Comparing Groups Cannot Answer</h2>
      <p>
        <strong>Research question.</strong> Does one more year of schooling raise a person&apos;s
        wage? Suppose we collect data on wages and years of schooling for many workers and fit a
        straight line. The slope looks positive. Does that slope tell us what a single worker
        would gain from one more year?
      </p>

      <div className="bg-violet-50 dark:bg-violet-900/20 border border-violet-200 dark:border-violet-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-violet-800 dark:text-violet-200">Prediction prompt</p>
        <p className="text-sm mt-2">
          Before reading on, write down one sentence. Suppose a worker&apos;s underlying ability
          raises both their schooling and their wage. Do you expect the regression slope of wage on
          schooling to be larger or smaller than the effect of schooling on wage for a typical
          worker? Say why in one line. We will check your answer in Section 2.
        </p>
      </div>

      <p>
        The purpose of this chapter is to separate two things that are easy to blur together. The
        <strong> estimand</strong> is the quantity we want to know. The <strong>estimator</strong>
        {' '}is the formula we apply to data. The <strong>estimate</strong> is the number that comes
        out for one particular sample. For the schooling question, the estimand is the causal
        slope <MathBlock inline math="\beta_1" /> in the model below, and the estimator is ordinary
        least squares (OLS) or, as we will see, something else. Estimators are judged by what they
        converge to, so we must fix the estimand first.
      </p>

      {/* ── 2. Intuition and model ── */}
      <h2>Intuition: When the Regressor Is Tangled with the Error</h2>
      <p>
        Write the structural relationship as a line plus an unobserved term:
      </p>
      <MathBlock math="y_i = \beta_0 + \beta_1 x_i + u_i" />
      <p>
        Here <MathBlock inline math="y_i" /> is the wage, <MathBlock inline math="x_i" /> the
        years of schooling, and <MathBlock inline math="u_i" /> everything else that affects the
        wage, including ability. The estimand <MathBlock inline math="\beta_1" /> is the change in
        the wage from a one-unit change in <MathBlock inline math="x" />, holding the rest of
        <MathBlock inline math="u" /> fixed. OLS works well if <MathBlock inline math="x" /> is
        unrelated to <MathBlock inline math="u" />. If ability raises both schooling and wages,
        then <MathBlock inline math="x" /> and <MathBlock inline math="u" /> move together. The
        regression then attributes part of ability&apos;s effect to schooling. This is the problem
        of <strong>endogeneity</strong>: the regressor is correlated with the error.
      </p>

      <p>
        Assumptions for the model in this section, stated explicitly:
      </p>
      <ul className="list-disc list-inside text-sm space-y-1">
        <li>(A1) The linear model above holds, and <MathBlock inline math="\beta_1" /> is the estimand.</li>
        <li>(A2) The observations are an independent and identically distributed random sample.</li>
        <li>(A3) <MathBlock inline math="\operatorname{Var}(x) \neq 0" />, so the slope is defined.</li>
        <li>(A4) Finite second moments, so the law of large numbers applies to sample averages.</li>
        <li>(A5) Endogeneity is <em>allowed</em> in this section: <MathBlock inline math="\operatorname{Cov}(x,u)" /> need not be zero.</li>
      </ul>

      {/* ── 3. OLS probability limit ── */}
      <h2>Why OLS Fails: The Probability Limit</h2>
      <p>
        The OLS slope is the sample covariance of <MathBlock inline math="x" /> and{' '}
        <MathBlock inline math="y" /> divided by the sample variance of <MathBlock inline math="x" />.
        Substitute the model for <MathBlock inline math="y" />:
      </p>
      <MathBlock math="\hat\beta_1 = \frac{\sum_i (x_i-\bar x)(y_i-\bar y)}{\sum_i (x_i-\bar x)^2} = \frac{\sum_i (x_i-\bar x)(\beta_1 (x_i-\bar x) + u_i - \bar u)}{\sum_i (x_i-\bar x)^2}" />
      <p>
        The first term in the numerator reduces to <MathBlock inline math="\beta_1" /> times the
        denominator, so
      </p>
      <MathBlock math="\hat\beta_1 = \beta_1 + \frac{\sum_i (x_i-\bar x)(u_i-\bar u)}{\sum_i (x_i-\bar x)^2}" />
      <p>
        Divide the numerator and denominator by <MathBlock inline math="n" />. Under (A2) to (A4),
        the sample averages converge to their population counterparts, so
      </p>
      <MathBlock math="\operatorname{plim}\,\hat\beta_1 = \beta_1 + \frac{\operatorname{Cov}(x,u)}{\operatorname{Var}(x)}" />
      <p>
        This is the central formula of the chapter. It says that OLS is consistent for the causal
        slope only if <MathBlock inline math="\operatorname{Cov}(x,u)=0" />. The second term is the
        <strong> endogeneity bias</strong>.
      </p>

      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-2">
          Worked example (hypothetical numbers, not an empirical finding)
        </p>
        <p className="text-sm">
          Let <MathBlock inline math="\beta_1 = 2" />, <MathBlock inline math="\operatorname{Var}(x) = 4" />,
          and <MathBlock inline math="\operatorname{Cov}(x,u) = 1" />. Then:
        </p>
        <ul className="list-disc list-inside text-sm space-y-1 mt-2 ml-2">
          <li>Bias term: <MathBlock inline math="\operatorname{Cov}(x,u)/\operatorname{Var}(x) = 1/4 = 0.25" /></li>
          <li>Probability limit: <MathBlock inline math="2 + 0.25 = 2.25" /></li>
        </ul>
        <p className="text-sm mt-3">
          OLS converges to 2.25, not 2. Because the covariance is positive, OLS overstates the
          effect. This answers the prediction prompt: if ability raises both schooling and wages,
          the schooling slope picks up part of the ability effect, so it is typically larger than the
          causal effect.
        </p>
      </div>

      <h3>Other sources of endogeneity</h3>
      <p>
        <strong>Omitted variables</strong> are the case above: a relevant factor sits in
        <MathBlock inline math="u" /> and is correlated with <MathBlock inline math="x" />.{' '}
        <strong>Classical measurement error</strong> is a second source. Suppose the true regressor
        <MathBlock inline math="x^*" /> is observed with noise, <MathBlock inline math="x = x^* + e" />,
        and <MathBlock inline math="y = \beta_1 x^* + \varepsilon" /> with <MathBlock inline math="\varepsilon" />
        uncorrelated with everything. Rewrite the model in terms of the observed <MathBlock inline math="x" />:
        <MathBlock math="y = \beta_1 x + (\varepsilon - \beta_1 e)" />
        The composite error contains <MathBlock inline math="-\beta_1 e" />, and{' '}
        <MathBlock inline math="\operatorname{Cov}(x, \varepsilon - \beta_1 e) = -\beta_1 \operatorname{Var}(e)" />.
        Applying the formula above gives
        <MathBlock math="\operatorname{plim}\,\hat\beta_1 = \beta_1 \frac{\operatorname{Var}(x^*)}{\operatorname{Var}(x^*)+\operatorname{Var}(e)}" />
        so the slope is attenuated toward zero. With <MathBlock inline math="\operatorname{Var}(x^*)=4" />,
        <MathBlock inline math="\operatorname{Var}(e)=1" />, and <MathBlock inline math="\beta_1=2" />:
        the factor is <MathBlock inline math="4/5 = 0.8" />, so the limit is <MathBlock inline math="1.6" />.
        Simultaneity, where <MathBlock inline math="y" /> also causes <MathBlock inline math="x" />, is a third source.
      </p>

      {/* ── 4. Instrument ── */}
      <h2>The Instrument: Relevance, Exclusion, and Independence</h2>
      <p>
        An <strong>instrument</strong> is a variable <MathBlock inline math="z" /> that moves
        <MathBlock inline math="x" /> but affects <MathBlock inline math="y" /> only through
        <MathBlock inline math="x" />. A typical example is a rule that changes schooling for
        reasons unrelated to ability. The conditions are:
      </p>
      <ul className="list-disc list-inside text-sm space-y-1">
        <li>
          <strong>Relevance:</strong> <MathBlock inline math="\operatorname{Cov}(z,x) \neq 0" />. The
          instrument must move the regressor. This part can be checked in data.
        </li>
        <li>
          <strong>Exclusion:</strong> <MathBlock inline math="\operatorname{Cov}(z,u) = 0" />. The
          instrument is uncorrelated with the structural error. This is an assumption, not a test
          result.
        </li>
        <li>
          <strong>Independence (as good as random):</strong> the variation in <MathBlock inline math="z" />
          comes from a source unrelated to the omitted factors. In practice this is the argument
          that supports exclusion.
        </li>
      </ul>

      <p>
        Derivation. Take the covariance of <MathBlock inline math="z" /> with the structural equation:
      </p>
      <MathBlock math="\operatorname{Cov}(z,y) = \beta_1 \operatorname{Cov}(z,x) + \operatorname{Cov}(z,u) = \beta_1 \operatorname{Cov}(z,x)" />
      <p>
        Under exclusion, the last term is zero. Dividing by <MathBlock inline math="\operatorname{Cov}(z,x)" />,
        which is nonzero by relevance, gives the population identity
      </p>
      <MathBlock math="\beta_1 = \frac{\operatorname{Cov}(z,y)}{\operatorname{Cov}(z,x)}" />
      <p>
        The IV estimator replaces each covariance with its sample version: <MathBlock inline math="\hat\beta_{IV} = S_{zy}/S_{zx}" />,
        where <MathBlock inline math="S_{zy} = \sum_i (z_i-\bar z)(y_i-\bar y)" /> and
        <MathBlock inline math="S_{zx} = \sum_i (z_i-\bar z)(x_i-\bar x)" />. The common factor of
        <MathBlock inline math="n" /> cancels, so the ratio of sums is the same as the ratio of covariances.
      </p>

      {/* ── 5. Worked example ── */}
      <h2>Worked Example: Five Hypothetical Observations</h2>
      <p>
        <strong>Estimand:</strong> the causal slope <MathBlock inline math="\beta_1" />.{' '}
        <strong>Estimators:</strong> OLS and IV. <strong>Estimates:</strong> the numbers below. The
        data are invented for arithmetic practice. They do not describe any real population.
      </p>
      <p>Take five observations of an instrument <MathBlock inline math="z" />, a regressor <MathBlock inline math="x" />, and an outcome <MathBlock inline math="y" />:</p>
      <ul className="list-disc list-inside text-sm space-y-1">
        <li>z = 1, 2, 3, 4, 5</li>
        <li>x = 2, 3, 5, 5, 7</li>
        <li>y = 3, 6, 6, 9, 11</li>
      </ul>
      <p className="mt-2">
        Step 1, means. <MathBlock inline math="\bar z = 15/5 = 3" />,{' '}
        <MathBlock inline math="\bar x = 22/5 = 4.4" />, <MathBlock inline math="\bar y = 35/5 = 7" />.
      </p>
      <p>
        Step 2, deviations. The deviations of z from 3 are <MathBlock inline math="-2, -1, 0, 1, 2" />.
        The deviations of x from 4.4 are <MathBlock inline math="-2.4, -1.4, 0.6, 0.6, 2.6" />.
        The deviations of y from 7 are <MathBlock inline math="-4, -1, -1, 2, 4" />.
      </p>
      <p>
        Step 3, cross products. <MathBlock inline math="S_{zz} = 4+1+0+1+4 = 10" />.{' '}
        <MathBlock inline math="S_{zx} = (-2)(-2.4)+(-1)(-1.4)+(0)(0.6)+(1)(0.6)+(2)(2.6) = 4.8+1.4+0+0.6+5.2 = 12" />.{' '}
        <MathBlock inline math="S_{zy} = (-2)(-4)+(-1)(-1)+0+(1)(2)+(2)(4) = 8+1+0+2+8 = 19" />.
      </p>
      <p>
        Step 4, the IV estimate: <MathBlock inline math="\hat\beta_{IV} = S_{zy}/S_{zx} = 19/12 \approx 1.583" />.
      </p>
      <p>
        Step 5, the OLS estimate for comparison. <MathBlock inline math="S_{xx} = 5.76+1.96+0.36+0.36+6.76 = 15.2" />,{' '}
        <MathBlock inline math="S_{xy} = 9.6+1.4-0.6+1.2+10.4 = 22" />, so{' '}
        <MathBlock inline math="\hat\beta_{OLS} = 22/15.2 \approx 1.447" />.
      </p>
      <p>
        The two estimates differ, as they should when the regressor is not exogenous in this sample.
        Neither is &ldquo;the truth&rdquo;: with five points we have no way to know
        <MathBlock inline math="\beta_1" />.
      </p>

      {/* ── 6. 2SLS ── */}
      <h2>Two-Stage Least Squares</h2>
      <p>
        Two-stage least squares (2SLS) is the same idea written as a regression procedure. It is
        useful when the model has several instruments or controls.
      </p>
      <ul className="list-disc list-inside text-sm space-y-1">
        <li>
          <strong>First stage.</strong> Regress the endogenous regressor on the instrument:{' '}
          <MathBlock inline math="x_i = \pi_0 + \pi_1 z_i + v_i" />. Keep the fitted values{' '}
          <MathBlock inline math="\hat x_i = \hat\pi_0 + \hat\pi_1 z_i" />. These are the part of
          <MathBlock inline math="x" /> that moves with <MathBlock inline math="z" />.
        </li>
        <li>
          <strong>Second stage.</strong> Regress <MathBlock inline math="y" /> on{' '}
          <MathBlock inline math="\hat x" />. The slope is the 2SLS estimate.
        </li>
      </ul>
      <p>
        With one instrument and an intercept, the first-stage slope is{' '}
        <MathBlock inline math="\hat\pi_1 = S_{zx}/S_{zz}" />. In the example, that is{' '}
        <MathBlock inline math="12/10 = 1.2" />. Then <MathBlock inline math="\hat\pi_0 = \bar x - 1.2 \bar z = 4.4 - 3.6 = 0.8" />,
        so the fitted values are <MathBlock inline math="\hat x = 0.8 + 1.2 z" />. For z = 1, 2, 3, 4, 5 these are
        2.0, 3.2, 4.4, 5.6, 6.8. Their deviations from the mean 4.4 are exactly 1.2 times the deviations of z,
        so the second-stage slope is
      </p>
      <MathBlock math="\hat\beta_{2SLS} = \frac{\sum_i (\hat x_i - \bar{\hat x})(y_i-\bar y)}{\sum_i (\hat x_i - \bar{\hat x})^2} = \frac{1.2 \cdot 19}{1.2^2 \cdot 10} = \frac{19}{12}" />
      <p>
        This equals the IV ratio. With one instrument, 2SLS and IV are the same number. The
        equivalence is a useful check when you compute by hand.
      </p>

      <ExpandableReading title="Standard errors after 2SLS (for the curious)">
        <p className="text-sm">
          The second-stage regression uses <MathBlock inline math="\hat x" />, so the residuals it
          reports are <MathBlock inline math="y - \hat\beta \hat x" />, not the correct residuals{' '}
          <MathBlock inline math="y - \hat\beta x" />. Software that uses the correct residuals
          computes valid standard errors. Hand-running the second stage gives wrong standard
          errors. Use a 2SLS routine for inference.
        </p>
      </ExpandableReading>

      {/* ── 7. Validity ── */}
      <h2>Checking Instrument Validity</h2>
      <p>
        The two conditions play different roles in practice.
      </p>
      <p>
        <strong>Relevance is testable.</strong> With one instrument, the first-stage F statistic is
        the square of the t-statistic on <MathBlock inline math="\hat\pi_1" />. A common rule of
        thumb, from Staiger and Stock (1997), treats an F below about 10 as a warning sign of a weak
        instrument. Stock and Yogo (2005) give more formal critical values; consult them for a real
        analysis.
      </p>
      <p>
        <strong>Exclusion is not testable with one instrument.</strong> If there are more
        instruments than endogenous regressors, the overidentification test (Sargan or Hansen&apos;s
        J) checks whether the instruments give consistent answers. It can only reject if some
        instruments are invalid, and it assumes at least one is valid. A passing test is weak
        comfort. The main defence of exclusion is argument: why would the instrument affect the
        outcome through some other route?
      </p>

      {/* ── 8. Weak instruments: failure ── */}
      <h2>Failure Case: Weak Instruments</h2>
      <p>
        A valid but weak instrument, one with a small <MathBlock inline math="\pi_1" />, produces a
        problem that is easy to miss. The IV estimator is a ratio{' '}
        <MathBlock inline math="S_{zy}/S_{zx}" />. When the denominator is near zero, the ratio is
        dominated by noise. The sampling distribution becomes wide and heavy-tailed, and normal
        approximations fail. In finite samples the IV estimator can also be biased, in the direction
        of the OLS estimate; see Bound, Jaeger and Baker (1995) for the classic demonstration.
      </p>
      <p>
        <strong>Why it happens.</strong> The expected first-stage F is approximately
        <MathBlock inline math="1 + n\pi_1^2 \operatorname{Var}(z)/\sigma_v^2" />, where{' '}
        <MathBlock inline math="\sigma_v^2" /> is the first-stage residual variance. Small{' '}
        <MathBlock inline math="n\pi_1^2" /> means small F.
      </p>
      <p>
        <strong>How to diagnose it.</strong> Report the first-stage F. If it is small, do not rely
        on the usual IV confidence interval. Use weak-instrument-robust methods, such as the
        Anderson-Rubin confidence set, and show the results of both robust and conventional
        inference. Do not present a tight interval from a weak first stage as precise knowledge.
      </p>

      {/* ── 9. LATE ── */}
      <h2>What IV Identifies When Effects Differ (brief)</h2>
      <p>
        If the effect of <MathBlock inline math="x" /> varies across people, IV does not usually
        recover the average effect for everyone. Under monotonicity, which says the instrument
        pushes everyone&apos;s treatment in the same direction, IV identifies a local average
        treatment effect (LATE) for the compliers, the people whose treatment changes because of
        the instrument (Imbens and Angrist, 1994). For a binary instrument and binary treatment,
        the IV estimate is the Wald ratio: the difference in outcomes by instrument value divided by
        the difference in treatment rates.
      </p>
      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-2">
          Wald ratio (hypothetical numbers)
        </p>
        <ul className="list-disc list-inside text-sm space-y-1">
          <li>Outcome difference: <MathBlock inline math="E[Y \mid Z=1] - E[Y \mid Z=0] = 0.6 - 0.4 = 0.2" /></li>
          <li>Treatment difference: <MathBlock inline math="E[D \mid Z=1] - E[D \mid Z=0] = 0.5 - 0.1 = 0.4" /></li>
          <li>Wald ratio: <MathBlock inline math="0.2 / 0.4 = 0.5" /></li>
        </ul>
        <p className="text-sm mt-3">
          The estimate 0.5 is the effect for compliers, the 40 percent of this made-up population who
          take treatment only when the instrument says so. It is not the effect for everyone.
        </p>
      </div>

      {/* ── 10. Case study ── */}
      <h2>Case Study: Compulsory Schooling as an Instrument</h2>
      <p>
        Angrist and Krueger (1991) used the quarter of birth as an instrument for years of schooling.
        Compulsory schooling laws in the United States let students leave school at a certain age,
        so students born at different times of the year completed different amounts of schooling.
        The instrument is relevant if birth quarter moves schooling. Its exclusion is debated,
        because birth quarter may relate to other things, such as family or season effects. The paper
        is widely discussed for both its design and its weaknesses. We do not reproduce its numbers
        here.
      </p>

      {/* ── 11. Decision scenario ── */}
      <h2>Decision: Choosing an Instrument</h2>
      <p>
        You are a research analyst. A colleague proposes distance to the nearest college as an
        instrument for schooling, and reports that distance is correlated with schooling. What should
        you do next?
      </p>
      <DecisionScenario
        title="What is the right next step?"
        scenario="The first stage looks promising. Choose the response you would give."
        options={[
          {
            label: 'Accept the instrument, because it is correlated with schooling, and report the IV estimate.',
            feedback: 'This is understandable: correlation with the regressor is an appealing signal. But relevance is only half the story. Correlation with schooling says nothing about exclusion, and that is the assumption a skeptical reader will attack first.',
            isCorrect: false,
          },
          {
            label: 'Check the first-stage F, then argue exclusion on substantive grounds and show how the estimate changes under plausible violations.',
            feedback: 'This is the right direction. Relevance is checked in data, exclusion is defended with argument, and sensitivity analysis shows how fragile the conclusion is. Asking these questions is what good empirical work looks like, even when the answer is uncomfortable.',
            isCorrect: true,
          },
          {
            label: 'Run an overidentification test with this single instrument, and keep it if the test passes.',
            feedback: 'A single instrument gives no overidentification test, so this route is not available. Even with several instruments, a passing test would not prove exclusion. It is a tempting shortcut that does not do the job.',
            isCorrect: false,
          },
        ]}
      />

      {/* ── Practice box ── */}
      <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-lg p-4 my-6">
        <p className="font-semibold text-emerald-800 dark:text-emerald-200">Practice: the R lab</p>
        <p className="text-sm mt-2">
          Open <code>labs/ch19/ch19_lab.R</code>. It builds a synthetic dataset from a stated
          data-generating process with a true causal slope of 0.5. It then compares OLS and IV, runs
          a manual two-stage calculation, computes the first-stage F, and shows what a weak
          instrument does to the estimate. Complete the assessment tasks at the end of the file.
        </p>
      </div>

      {/* ── Takeaways ── */}
      <h2>Key Takeaways</h2>
      <KeyTakeaways items={[
        'OLS converges to the causal slope plus Cov(x,u)/Var(x), so any correlation between the regressor and the error biases the estimate.',
        'An instrument must satisfy relevance (checkable in data) and exclusion (a substantive assumption). The IV slope is Cov(z,y)/Cov(z,x).',
        'With one instrument, 2SLS equals the IV ratio; always use software that corrects the second-stage standard errors.',
        'A small first-stage F signals a weak instrument. Then the usual confidence intervals are unreliable, so use robust inference and report the first stage.',
      ]} />

      {/* ── Review Questions ── */}
      <h2>Review Questions</h2>
      <ol className="list-decimal list-inside text-sm space-y-2">
        <li>State the estimand, estimator and estimate for the schooling question. Which one is random?</li>
        <li>Derive the probability limit of the OLS slope. Under what condition is it equal to the causal slope?</li>
        <li>Using the five hypothetical observations, reproduce the IV estimate 19/12 and explain why the first-stage slope 1.2 appears in the 2SLS calculation.</li>
        <li>Explain why exclusion cannot be verified in a just-identified model, and what evidence supports it instead.</li>
        <li>A first-stage F of 3 is reported. Describe what it means for the reliability of the IV confidence interval and what you would do next.</li>
      </ol>

      <QuizSection chapterId="ch19" />
    </ChapterLayout>
  )
}
