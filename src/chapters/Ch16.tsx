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

export default function Ch16() {
  return (
    <ChapterLayout title="The Linear Model and Multiple Regression" subtitle="Module 16">

      {/* ── Independence notice ── */}
      <div className="bg-slate-50 dark:bg-slate-800/40 border border-slate-300 dark:border-slate-600 p-4 rounded-lg text-sm">
        <p className="text-slate-700 dark:text-slate-300">
          Independently authored; not endorsed by MIT. This chapter now follows the topics and notation of
          lectures 17 (the linear model, bivariate) and 18 (the linear model in matrix form, and inference): the classical
          linear regression model and its assumptions, least squares and its alternatives, the distribution of the
          estimators, analysis of variance and R-squared, dummy variables, the matrix formula, collinearity, and F-tests of
          H0: R&beta; = c. The explanations, examples and numbers are our own; the slides are not reproduced here.
        </p>
      </div>

      {/* ── Learning Objectives ── */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-r-lg mt-6">
        <h3 className="font-semibold text-blue-800 dark:text-blue-200">Learning Objectives</h3>
        <ul className="list-disc list-inside text-sm text-blue-700 dark:text-blue-300 mt-2 space-y-1">
          <li>Write the linear model in scalar and matrix form, and name the estimand it targets</li>
          <li>Derive the ordinary least squares (OLS) normal equations from the sum of squared residuals</li>
          <li>Compute OLS coefficients, fitted values and residuals for a small dataset with every step shown</li>
          <li>State the Frisch-Waugh-Lovell result and use it to explain what one coefficient means</li>
          <li>Compute a classical standard error and a 95% confidence interval from a fitted regression</li>
          <li>Compute R-squared, and explain why it cannot show that a model is correct or causal</li>
          <li>List the assumptions of the classical linear regression model and say what each one rules out</li>
          <li>Decompose SST into SSM and SSR, and test a set of linear restrictions with an F-test that compares restricted and unrestricted fits</li>
          <li>Interpret a dummy-variable coefficient as a difference in means, and avoid the dummy-variable trap</li>
        </ul>
      </div>

      <ChapterBridge
        builtOn={[
          { to: '/ch9', label: 'Ch 9: Moments', why: 'The slope is a covariance divided by a variance, and the model targets the conditional mean E[Y | X].' },
          { to: '/ch12', label: 'Ch 12: Estimation', why: 'OLS is judged by the same criteria as any estimator: bias, variance, consistency and efficiency.' },
          { to: '/ch15', label: 'Ch 15: Nonparametric regression', why: 'Kernel regression estimates E[Y | X] with no shape; the linear model assumes a shape and gains precision.' },
        ]}
        leadsTo={[
          { to: '/ch17', label: 'Ch 17: Practical regression', why: 'Omitted variables, robust standard errors and clustering relax the classical assumptions stated here.' },
          { to: '/ch19', label: 'Ch 19: Instrumental variables', why: 'When a regressor is correlated with the error, OLS is biased and an instrument is needed.' },
        ]}
      />

      <div className="bg-slate-50 dark:bg-slate-800/40 border border-slate-300 dark:border-slate-600 p-4 rounded-lg text-sm my-4">
        <p className="font-semibold">Notation (as in the lectures)</p>
        <p className="mt-1">
          The bivariate model is <MathBlock inline math="Y_i = \beta_0 + \beta_1 X_i + \varepsilon_i" />, with Y the dependent
          variable (regressand), X the regressor (explanatory variable) and <MathBlock inline math="\varepsilon_i" /> the unobserved error.
          In matrix form <MathBlock inline math="Y = X\beta + \varepsilon" />, where X is <MathBlock inline math="n \times (k+1)" /> with a
          first column of ones. SSR is the sum of squared residuals, SSM the model (explained) sum of squares and SST the total sum
          of squares. Other books write RSS or SSE for the residual sum and ESS for the explained sum, and use lowercase{' '}
          <MathBlock inline math="\mathbf{y}, \mathbf{X}" /> as we do in the derivations below; the objects are the same.
        </p>
      </div>

      {/* ── Prerequisites ── */}
      <h2>Before We Start</h2>

      <p>
        This chapter assumes the basic vocabulary of means, variances and covariances from the earlier
        chapters, and the idea of looking at data first, as in Chapter 5 on{' '}
        <ConceptLink conceptId="exploratory-data-analysis">exploratory data analysis</ConceptLink>.
        The multivariate version uses matrix notation at an introductory level: a matrix times a vector,
        the transpose, and the inverse of a square matrix. Each matrix step is also written out in
        scalar form, so you can follow the argument either way. The idea of a{' '}
        <ConceptLink conceptId="joint-distribution">joint distribution</ConceptLink> of two variables
        is the background for the covariance terms that appear below.
      </p>

      {/* ── Research question and prediction ── */}
      <h2>The Research Question</h2>

      <p>
        A common question sounds simple: when one variable changes, how much does another change, if we
        keep the other things the same? A retailer may ask how weekly sales change with advertising spend
        while price and store size are held fixed. A public-health team may ask how a blood-pressure
        reading changes with age while body weight is held fixed. The linear model is the most common
        tool for this kind of question, and it is the starting point for almost every regression you will
        meet later.
      </p>

      <div className="bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 p-4 rounded-r-lg my-4">
        <h4 className="font-semibold text-amber-800 dark:text-amber-200">Predict before you read on</h4>
        <p className="text-sm text-amber-700 dark:text-amber-300 mt-1">
          Suppose you have a dataset where two regressors, <MathBlock inline math="x_1" /> and{' '}
          <MathBlock inline math="x_2" />, are positively correlated, and the true effect of{' '}
          <MathBlock inline math="x_2" /> on the outcome is negative. If you regress the outcome on{' '}
          <MathBlock inline math="x_1" /> alone, will the slope be bigger than the true partial effect of{' '}
          <MathBlock inline math="x_1" />, smaller, or the same? Write down your answer and a one-line reason.
          The answer comes out of the algebra in the sections below.
        </p>
      </div>

      {/* ── Why joint distributions ── */}
      <h2>Why Model a Joint Distribution?</h2>

      <p>
        Most of the estimation so far targeted a parameter of one distribution, such as a mean or a variance. Chapter 14&apos;s
        experiments were already a joint distribution in disguise: an outcome paired with a coin flip, where we compared the
        outcome&apos;s conditional distribution for heads and for tails. The linear model asks the same question when the second
        variable is continuous: how does the conditional distribution of Y, and especially its{' '}
        <ConceptLink conceptId="conditional-expectation">conditional mean</ConceptLink>, change with X? The lecture gives three
        reasons to care, each with its own example: <strong>prediction</strong> (will a reader of a particular web comic click an ad
        for a literary t-shirt?), <strong>causality</strong> (will rewarding a dog for staying quiet stop it barking at passing dogs?),
        and <strong>understanding</strong> (do car buyers respond to the weather on the day they shop, not just to price and
        expected weather, as a 2014 study of convertible purchases asked?). The same regression machinery serves all three, but
        what a coefficient can be trusted to mean differs between them.
      </p>

      {/* ── Intuition ── */}
      <h2>Intuition: Fitting a Line Through a Cloud</h2>

      <p>
        Picture a scatter of points. For one regressor, the linear model says that the points scatter
        around a straight line. The line is chosen so that the vertical distances from the points to the
        line are as small as possible, in a specific sense: we square each vertical distance, add them up,
        and make the total as small as we can. Squaring stops positive and negative errors from cancelling,
        and it gives the calculus a smooth target. With two regressors the same idea gives a flat plane
        through a three-dimensional cloud, and with more regressors it gives a hyperplane that we cannot
        draw but can still compute.
      </p>

      <p>
        The other intuition matters just as much. The coefficient on one regressor is not the slope of a
        plain scatter plot. It is the slope <em>after the other regressors have been accounted for</em>.
        That idea is the heart of multiple regression, and we will make it exact with a result called
        Frisch-Waugh-Lovell.
      </p>

      {/* ── Model and estimand ── */}
      <h2>The Model and the Estimand</h2>

      <p>
        Let the outcome for observation <MathBlock inline math="i" /> be <MathBlock inline math="y_i" />, and
        let there be <MathBlock inline math="k" /> regressors <MathBlock inline math="x_{i1}, \ldots, x_{ik}" />.
        The linear model is
      </p>

      <MathBlock math="y_i = \beta_0 + \beta_1 x_{i1} + \beta_2 x_{i2} + \cdots + \beta_k x_{ik} + \varepsilon_i" />

      <p>
        The term <MathBlock inline math="\varepsilon_i" /> collects everything the regressors do not explain.
        Stacking the observations, with <MathBlock inline math="n" /> rows, gives the matrix form. Let{' '}
        <MathBlock inline math="\mathbf{y}" /> be the <MathBlock inline math="n \times 1" /> vector of outcomes,
        and <MathBlock inline math="\mathbf{X}" /> the <MathBlock inline math="n \times (k+1)" /> design matrix
        whose first column is all ones (for the intercept). Then
      </p>

      <MathBlock math="\mathbf{y} = \mathbf{X}\boldsymbol{\beta} + \boldsymbol{\varepsilon}, \qquad \boldsymbol{\beta} = (\beta_0, \beta_1, \ldots, \beta_k)^\top" />

      <p>
        The <strong>estimand</strong> is the thing we want to learn about. Here it is the vector{' '}
        <MathBlock inline math="\boldsymbol{\beta}" />, and in particular the single number{' '}
        <MathBlock inline math="\beta_j" /> that says how the best linear prediction of the outcome changes
        when <MathBlock inline math="x_j" /> rises by one unit with the other regressors held fixed. The
        estimand is defined by the population, before any data are collected. It is not a formula and it is
        not a number from a sample.
      </p>

      <p>
        The <strong>estimator</strong> is a rule that turns data into a guess of that estimand. The OLS
        estimator is the rule defined in the next section. The <strong>estimate</strong> is the number that
        results when the rule is applied to one particular sample. Keeping these three apart prevents a lot
        of confusion later: the estimand is fixed, the estimator is a recipe, and the estimate changes from
        sample to sample.
      </p>

      {/* ── OLS objective and normal equations ── */}
      <h2>The OLS Objective and the Normal Equations</h2>

      <p>
        For a candidate coefficient vector <MathBlock inline math="\mathbf{b}" />, the residual vector is{' '}
        <MathBlock inline math="\mathbf{e}(\mathbf{b}) = \mathbf{y} - \mathbf{X}\mathbf{b}" />. The
        <ConceptLink conceptId="lin-ols-objective"> ordinary least squares</ConceptLink> estimator chooses{' '}
        <MathBlock inline math="\mathbf{b}" /> to make the sum of squared residuals as small as possible:
      </p>

      <MathBlock math="S(\mathbf{b}) = (\mathbf{y} - \mathbf{X}\mathbf{b})^\top(\mathbf{y} - \mathbf{X}\mathbf{b}) = \sum_{i=1}^{n}\big(y_i - \mathbf{x}_i^\top \mathbf{b}\big)^2" />

      <p>
        Expand the product and differentiate with respect to <MathBlock inline math="\mathbf{b}" />. The
        assumptions we need are stated explicitly here: <MathBlock inline math="\mathbf{X}" /> has full column
        rank, meaning no regressor is an exact linear combination of the others and the intercept column is
        not duplicated. Under that assumption the problem has a unique minimum at a point where the gradient
        is zero:
      </p>

      <MathBlock math="\frac{\partial S}{\partial \mathbf{b}} = -2\mathbf{X}^\top(\mathbf{y} - \mathbf{X}\mathbf{b}) = \mathbf{0} \quad\Longrightarrow\quad \mathbf{X}^\top\mathbf{X}\,\mathbf{b} = \mathbf{X}^\top\mathbf{y}" />

      <p>
        These are the <ConceptLink conceptId="lin-normal-equations">normal equations</ConceptLink>. Because{' '}
        <MathBlock inline math="\mathbf{X}^\top\mathbf{X}" /> is invertible under full rank, the solution is
      </p>

      <MathBlock math="\hat{\boldsymbol{\beta}} = (\mathbf{X}^\top\mathbf{X})^{-1}\mathbf{X}^\top\mathbf{y}" />

      <p>
        This is the estimator. Its fitted values are <MathBlock inline math="\hat{\mathbf{y}} = \mathbf{X}\hat{\boldsymbol{\beta}}" />,
        and its residuals are <MathBlock inline math="\hat{\mathbf{e}} = \mathbf{y} - \hat{\mathbf{y}}" />.
      </p>

      <p>
        The normal equations have a geometric reading that is worth keeping. Rewrite them as{' '}
        <MathBlock inline math="\mathbf{X}^\top \hat{\mathbf{e}} = \mathbf{0}" />. Each column of{' '}
        <MathBlock inline math="\mathbf{X}" /> is orthogonal to the residual vector. Because the first column is
        all ones, the residuals sum to zero, so they have mean zero. Because every regressor column is
        orthogonal to the residuals, no regressor carries any leftover linear information about the outcome.
        The fitted values are the projection of <MathBlock inline math="\mathbf{y}" /> onto the space spanned by
        the columns of <MathBlock inline math="\mathbf{X}" />, and the residuals are the part that falls
        perpendicular to that space.
      </p>

      <p>
        With one regressor the normal equations solve in closed form, and this is the version the lecture writes first:
      </p>
      <MathBlock math="\hat\beta_1 = \frac{\tfrac1n\sum_i (X_i - \bar X)(Y_i - \bar Y)}{\tfrac1n\sum_i (X_i - \bar X)^2} = \frac{\widehat{\text{Cov}}(X, Y)}{\widehat{\text{Var}}(X)}, \qquad \hat\beta_0 = \bar Y - \hat\beta_1 \bar X" />
      <p>
        The slope is the sample <ConceptLink conceptId="covariance-and-correlation">covariance</ConceptLink> of X and Y divided by the
        sample variance of X (Chapter 9), and the second equation says the fitted line passes through the point of means{' '}
        <MathBlock inline math="(\bar X, \bar Y)" />. The fitted value is <MathBlock inline math="\hat Y_i = \hat\beta_0 + \hat\beta_1 X_i" /> and the
        residual is <MathBlock inline math="\hat\varepsilon_i = Y_i - \hat Y_i" />; the residual is an estimate of the unobserved error, not the error itself.
      </p>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: OLS leaves residuals that carry no linear trace of any regressor.</p>
        <p className="text-sm text-sky-900 dark:text-sky-100 mt-1">
          <strong>Picture.</strong> Tilt a ruler through the scatter. If the residuals are mostly positive at high X and negative at
          low X, the ruler is too flat; tilt it until that pattern disappears. The normal equations are the statement that no such
          pattern remains: residuals average to zero and are uncorrelated with every regressor.
        </p>
        <p className="text-sm text-sky-900 dark:text-sky-100 mt-1">
          <strong>Why.</strong> If <MathBlock inline math="\sum_i X_i\hat\varepsilon_i" /> were positive, increasing the slope a little
          would lower the sum of squared residuals, so the original line could not have been the minimum. Setting each derivative to
          zero is exactly the orthogonality condition.
        </p>
        <p className="text-sm text-sky-900 dark:text-sky-100 mt-1">
          <strong>Common mistake.</strong> Concluding from <MathBlock inline math="\sum_i X_i\hat\varepsilon_i = 0" /> that the true errors
          are unrelated to X. The residuals are orthogonal to X <em>by construction</em>, whatever the truth. Counterexample: in the
          labor study, ability raises both schooling and wages; the residuals from regressing log wage on schooling are still exactly
          uncorrelated with schooling, yet the error (which contains ability) is not, and the slope overstates the return.
        </p>
      </div>

      <ExpandableReading title="Deep dive: least squares is a choice of criterion">
        <p>
          The lecture lists three ways to fit a line. <strong>Least squares</strong> minimises <MathBlock inline math="\sum_i (Y_i - \beta_0 - \beta_1X_i)^2" />,
          the squared vertical distances. <strong>Least absolute deviations</strong> minimises <MathBlock inline math="\sum_i |Y_i - \beta_0 - \beta_1X_i|" />,
          which is less sensitive to outliers and estimates a conditional median rather than a conditional mean.{' '}
          <strong>Reverse least squares</strong> regresses X on Y and solves back for the line, minimising squared <em>horizontal</em> distances;
          it gives a different line (steeper, unless the fit is perfect), which shows that &ldquo;the best line&rdquo; depends on which
          errors you choose to penalise.
        </p>
        <p className="mt-2">
          Why focus on OLS? Under the classical assumptions below it is unbiased with the smallest variance among linear unbiased
          estimators (the Gauss-Markov result), it is the maximum likelihood estimator when the errors are normal, and it is
          consistent and asymptotically normal. It also has the closed form above, so no numerical search is needed. These are the
          criteria of Chapter 12: <ConceptLink conceptId="est-bias-variance-mse">bias, variance and MSE</ConceptLink>.
        </p>
      </ExpandableReading>

      {/* ── Worked example 1 ── */}
      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-3">Worked Example 1: One Regressor, Five Points (synthetic, hypothetical numbers)</p>
        <p className="text-sm">
          Take five observations with <MathBlock inline math="x = 1, 2, 3, 4, 5" /> and{' '}
          <MathBlock inline math="y = 2, 4, 5, 4, 5" />. The model is{' '}
          <MathBlock inline math="y_i = \beta_0 + \beta_1 x_i + \varepsilon_i" />.
        </p>
        <p className="text-sm mt-3">
          <strong>Step 1: means.</strong> <MathBlock inline math="\bar{x} = 15/5 = 3" /> and{' '}
          <MathBlock inline math="\bar{y} = 20/5 = 4" />.
        </p>
        <p className="text-sm mt-3">
          <strong>Step 2: centred sums.</strong> With deviations <MathBlock inline math="x_i - 3" /> and{' '}
          <MathBlock inline math="y_i - 4" />:
        </p>
        <MathBlock math="S_{xx} = (-2)^2 + (-1)^2 + 0^2 + 1^2 + 2^2 = 10, \qquad S_{xy} = (-2)(-2) + (-1)(0) + 0(1) + (1)(0) + (2)(1) = 6" />
        <p className="text-sm mt-3">
          <strong>Step 3: slope and intercept.</strong>{' '}
          <MathBlock inline math="\hat\beta_1 = S_{xy}/S_{xx} = 6/10 = 0.6" />, and{' '}
          <MathBlock inline math="\hat\beta_0 = \bar{y} - \hat\beta_1\bar{x} = 4 - 0.6 \times 3 = 2.2" />.
        </p>
        <p className="text-sm mt-3">
          <strong>Step 4: fitted values and residuals.</strong> The fitted values are{' '}
          <MathBlock inline math="2.2 + 0.6x" />, namely 2.8, 3.4, 4.0, 4.6 and 5.2. The residuals{' '}
          <MathBlock inline math="y - \hat y" /> are <MathBlock inline math="-0.8,\; 0.6,\; 1.0,\; -0.6,\; -0.2" />.
          They sum to zero, and <MathBlock inline math="\sum x_i e_i = -0.8 + 1.2 + 3.0 - 2.4 - 1.0 = 0" />, as the
          normal equations require.
        </p>
        <p className="text-sm mt-3">
          <strong>Step 5: fit summaries.</strong> The residual sum of squares is{' '}
          <MathBlock inline math="\text{SSR} = 0.64 + 0.36 + 1.00 + 0.36 + 0.04 = 2.4" />. The total sum of squares
          around the mean is <MathBlock inline math="\text{SST} = 4 + 0 + 1 + 0 + 1 = 6" />. So{' '}
          <MathBlock inline math="R^2 = 1 - 2.4/6 = 0.6" />.
        </p>
      </div>

      {/* ── Multiple regression and FWL ── */}
      <h2>Several Regressors and the Partialling-Out Result</h2>

      <p>
        With two or more regressors, the matrix formula is still the answer, but the algebra is easier to
        read when we split the regressors into groups. Suppose we want the coefficient on one regressor,{' '}
        <MathBlock inline math="x_1" />, in a model that also contains a second block of regressors{' '}
        <MathBlock inline math="\mathbf{X}_2" /> (which includes the intercept). Partition the design matrix as{' '}
        <MathBlock inline math="\mathbf{X} = [\mathbf{x}_1 \;\; \mathbf{X}_2]" />, and write the coefficients as{' '}
        <MathBlock inline math="(b_1, \mathbf{b}_2)" />.
      </p>

      <p>
        Here is the <ConceptLink conceptId="lin-frisch-waugh-lovell">Frisch-Waugh-Lovell</ConceptLink> result.
        Let <MathBlock inline math="\tilde{\mathbf{x}}_1" /> be the residuals from regressing{' '}
        <MathBlock inline math="\mathbf{x}_1" /> on <MathBlock inline math="\mathbf{X}_2" />, and let{' '}
        <MathBlock inline math="\tilde{\mathbf{y}}" /> be the residuals from regressing{' '}
        <MathBlock inline math="\mathbf{y}" /> on <MathBlock inline math="\mathbf{X}_2" />. Then the OLS coefficient on{' '}
        <MathBlock inline math="x_1" /> in the full model equals the slope from regressing{' '}
        <MathBlock inline math="\tilde{\mathbf{y}}" /> on <MathBlock inline math="\tilde{\mathbf{x}}_1" /> with no
        intercept:
      </p>

      <MathBlock math="\hat b_1 = \frac{\tilde{\mathbf{x}}_1^\top \mathbf{y}}{\tilde{\mathbf{x}}_1^\top \tilde{\mathbf{x}}_1} = \frac{\tilde{\mathbf{x}}_1^\top \tilde{\mathbf{y}}}{\tilde{\mathbf{x}}_1^\top \tilde{\mathbf{x}}_1}" />

      <p>
        <strong>Derivation.</strong> Write the normal equations in blocks. Assume full rank, so the blocks can
        be inverted where needed. The first block gives{' '}
        <MathBlock inline math="\mathbf{x}_1^\top\mathbf{x}_1 b_1 + \mathbf{x}_1^\top\mathbf{X}_2\mathbf{b}_2 = \mathbf{x}_1^\top\mathbf{y}" />.
        Solve it for <MathBlock inline math="b_1" />:{' '}
        <MathBlock inline math="b_1 = (\mathbf{x}_1^\top\mathbf{x}_1)^{-1}\mathbf{x}_1^\top(\mathbf{y} - \mathbf{X}_2\mathbf{b}_2)" />.
        Substitute into the second block, <MathBlock inline math="\mathbf{X}_2^\top\mathbf{x}_1 b_1 + \mathbf{X}_2^\top\mathbf{X}_2\mathbf{b}_2 = \mathbf{X}_2^\top\mathbf{y}" />.
        Let <MathBlock inline math="\mathbf{M}_1 = \mathbf{I} - \mathbf{x}_1(\mathbf{x}_1^\top\mathbf{x}_1)^{-1}\mathbf{x}_1^\top" />,
        the matrix that removes the part of a vector explained by <MathBlock inline math="\mathbf{x}_1" />. The
        substitution simplifies to <MathBlock inline math="\mathbf{X}_2^\top\mathbf{M}_1\mathbf{X}_2\,\mathbf{b}_2 = \mathbf{X}_2^\top\mathbf{M}_1\mathbf{y}" />.
        The same algebra with the roles swapped shows that the coefficient on <MathBlock inline math="x_1" />{' '}
        comes from the residual-on-residual regression. Since <MathBlock inline math="\mathbf{M}_1" /> is symmetric and
        idempotent, the cross products are the ones written above.
      </p>

      <p>
        <strong>What the result says.</strong> The coefficient on <MathBlock inline math="x_1" /> is the
        relationship between the part of <MathBlock inline math="y" /> and the part of{' '}
        <MathBlock inline math="x_1" /> that the other regressors cannot explain. That is the exact meaning of
        &ldquo;holding the other variables fixed&rdquo;. It is also why the coefficient can differ from the simple
        slope.
      </p>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: a multiple-regression coefficient uses only the surprising part of its regressor.</p>
        <p className="text-sm text-sky-900 dark:text-sky-100 mt-1">
          <strong>Picture.</strong> Predict each worker&apos;s schooling from experience and gender. The prediction error is the part of
          schooling that those variables do not account for. Plot log wage against that error: the slope of the cloud is the
          schooling coefficient of the full regression.
        </p>
        <p className="text-sm text-sky-900 dark:text-sky-100 mt-1">
          <strong>Why.</strong> Whatever part of <MathBlock inline math="x_1" /> is a linear function of the other regressors is already
          represented by their columns, so it cannot help separate the effect of <MathBlock inline math="x_1" /> from theirs. Only the
          leftover variation identifies <MathBlock inline math="b_1" />, which is why its variance is <MathBlock inline math="\sigma^2/\tilde{\mathbf{x}}_1^\top\tilde{\mathbf{x}}_1" />.
        </p>
        <p className="text-sm text-sky-900 dark:text-sky-100 mt-1">
          <strong>Common mistake.</strong> Expecting that adding a control always changes a coefficient. Counterexample: if the control
          is uncorrelated with <MathBlock inline math="x_1" />, the residualised <MathBlock inline math="x_1" /> is just <MathBlock inline math="x_1" /> centred, and the coefficient
          does not move (it may still become more precise). The running case below shows exactly this.
        </p>
      </div>

      <RunningCase dataset="labor" title="A Mincer wage regression, and what partialling out does">
        <p>
          Regress log wage on schooling, experience, experience squared and a female dummy for all {S.labor.n.toLocaleString()} workers:
        </p>
        <MathBlock math={`\\widehat{\\log w} = 1.131 + ${S.labor.mincer.educ}\\,\\text{educ} + ${S.labor.mincer.exper}\\,\\text{exper} ${S.labor.mincer.experSq}\\,\\text{exper}^2 ${S.labor.mincer.female}\\,\\text{female}`} />
        <p>
          The fit has <MathBlock inline math="R^2 = 0.290" /> and <MathBlock inline math="\hat\sigma = 0.419" />. Holding experience and gender fixed,
          a year of schooling goes with log wages {S.labor.mincer.educ} higher (about 11%). The experience profile is concave: one more year
          is worth about 0.021 at 10 years of experience, and the fitted quadratic would peak at 33 years, beyond the 0 to 30 years in
          the data, so that peak should not be reported.
        </p>
        <p>
          <strong>Partialling out.</strong> Regress schooling on the other regressors: <MathBlock inline math="R^2 = 0.0002" />, because in this design
          schooling is almost unrelated to experience and gender. Regressing log wage on the residuals gives {S.labor.mincer.educ} again, exactly
          as Frisch-Waugh-Lovell says, and the bivariate slope of log wage on schooling alone is {S.labor.shortRegression.slope}, almost the same.
          The classical standard error {S.labor.mincer.seEducClassical} equals <MathBlock inline math="\hat\sigma" /> divided by the square root of the
          residual sum of squares of schooling.
        </p>
        <p>
          <strong>What it cannot show.</strong> The data were generated with a true return to schooling of {S.labor.trueDgp.returnToSchooling}. The
          regression coefficient is precise but centred on the wrong number, because ability, which is not in the regression, raises both
          schooling and wages. Partialling out only removes variables that are included. Chapter 17 measures this gap. The data are synthetic.
        </p>
      </RunningCase>

      {/* ── Worked example 2 ── */}
      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-3">Worked Example 2: Two Regressors, Four Points (synthetic, hypothetical numbers)</p>
        <p className="text-sm">
          Take four observations with <MathBlock inline math="x_1 = 1, 2, 3, 4" />,{' '}
          <MathBlock inline math="x_2 = 1, 0, 1, 0" /> and <MathBlock inline math="y = 2, 3, 5, 7" />. The model is{' '}
          <MathBlock inline math="y_i = b_0 + b_1 x_{i1} + b_2 x_{i2} + e_i" />.
        </p>
        <p className="text-sm mt-3">
          <strong>Step 1: centre the data.</strong> The means are <MathBlock inline math="\bar x_1 = 2.5" />,{' '}
          <MathBlock inline math="\bar x_2 = 0.5" /> and <MathBlock inline math="\bar y = 4.25" />. Deviations
          from the means give <MathBlock inline math="x_1 - \bar x_1 = (-1.5, -0.5, 0.5, 1.5)" />,{' '}
          <MathBlock inline math="x_2 - \bar x_2 = (0.5, -0.5, 0.5, -0.5)" /> and{' '}
          <MathBlock inline math="y - \bar y = (-2.25, -1.25, 0.75, 2.75)" />.
        </p>
        <p className="text-sm mt-3">
          <strong>Step 2: centred sums.</strong>{' '}
          <MathBlock math="S_{11} = 5,\quad S_{22} = 1,\quad S_{12} = -1,\quad S_{1y} = 8.5,\quad S_{2y} = -1.5" />
          For example <MathBlock inline math="S_{1y} = (-1.5)(-2.25) + (-0.5)(-1.25) + (0.5)(0.75) + (1.5)(2.75) = 8.5" />.
        </p>
        <p className="text-sm mt-3">
          <strong>Step 3: solve the 2 by 2 system.</strong> The normal equations for the slopes are{' '}
          <MathBlock math="\begin{pmatrix} 5 & -1 \\ -1 & 1 \end{pmatrix}\begin{pmatrix} b_1 \\ b_2 \end{pmatrix} = \begin{pmatrix} 8.5 \\ -1.5 \end{pmatrix}" />
          The determinant is <MathBlock inline math="5 \times 1 - (-1)(-1) = 4" />, so the inverse is{' '}
          <MathBlock inline math="\tfrac{1}{4}\begin{pmatrix} 1 & 1 \\ 1 & 5 \end{pmatrix}" />. Hence{' '}
          <MathBlock inline math="b_1 = \tfrac{1}{4}(8.5 - 1.5) = 1.75" /> and{' '}
          <MathBlock inline math="b_2 = \tfrac{1}{4}(8.5 - 7.5) = 0.25" />. The intercept is{' '}
          <MathBlock inline math="b_0 = 4.25 - 1.75(2.5) - 0.25(0.5) = -0.25" />.
        </p>
        <p className="text-sm mt-3">
          <strong>Step 4: residuals and orthogonality.</strong> The fitted values are{' '}
          <MathBlock inline math="(1.75, 3.25, 5.25, 6.75)" />, so the residuals are{' '}
          <MathBlock inline math="(0.25, -0.25, -0.25, 0.25)" />. They sum to zero. Against{' '}
          <MathBlock inline math="x_1" />: <MathBlock inline math="0.25 - 0.5 - 0.75 + 1.00 = 0" />. Against{' '}
          <MathBlock inline math="x_2" />: <MathBlock inline math="0.25 + 0 - 0.25 + 0 = 0" />.
        </p>
        <p className="text-sm mt-3">
          <strong>Step 5: partialling out.</strong> Regress <MathBlock inline math="x_1" /> on a constant and{' '}
          <MathBlock inline math="x_2" />. The slope is <MathBlock inline math="S_{12}/S_{22} = -1" /> and the
          intercept is <MathBlock inline math="2.5 - (-1)(0.5) = 3" />. The residuals are{' '}
          <MathBlock inline math="\tilde{x}_1 = (-1, -1, 1, 1)" />. Then{' '}
          <MathBlock inline math="\tilde{x}_1^\top\tilde{x}_1 = 4" />, which equals{' '}
          <MathBlock inline math="S_{11} - S_{12}^2/S_{22} = 5 - 1 = 4" />, and{' '}
          <MathBlock inline math="\tilde{x}_1^\top\mathbf{y} = -2 - 3 + 5 + 7 = 7" />. So the Frisch-Waugh-Lovell slope is{' '}
          <MathBlock inline math="7/4 = 1.75" />, matching <MathBlock inline math="b_1" />.
        </p>
      </div>

      {/* ── Interpretation ── */}
      <h2>Interpreting Coefficients Carefully</h2>

      <p>
        In the second example, <MathBlock inline math="b_1 = 1.75" /> means: among observations with the same
        value of <MathBlock inline math="x_2" />, a one-unit increase in <MathBlock inline math="x_1" /> goes with
        a rise of about 1.75 in the fitted outcome. That is a statement about fitted values in the sample, and
        about the best linear predictor in the population. It is not a statement that raising{' '}
        <MathBlock inline math="x_1" /> by one unit in the real world would raise <MathBlock inline math="y" /> by
        1.75. The second statement is causal. It needs an argument that the regressors are not picking up
        other influences on the outcome, and an OLS fit alone cannot supply that argument.
      </p>

      <p>
        We come back to this distinction in the chapters on experiments, instrumental variables and
        omitted-variable bias. For now, the rule is: state what is held fixed, and do not call a coefficient
        causal without a design that justifies it.
      </p>

      {/* ── Classical inference ── */}
      <h2>Classical Inference for Coefficients</h2>

      <h3>The classical linear regression model, bivariate version</h3>
      <p>
        The lecture states five assumptions for <MathBlock inline math="Y_i = \beta_0 + \beta_1X_i + \varepsilon_i" />, each with a picture of what it rules out:
      </p>
      <ol className="list-decimal list-inside space-y-1 text-sm">
        <li><strong>X and the error are uncorrelated.</strong> (Often replaced, for convenience, by treating the <MathBlock inline math="X_i" /> as fixed in repeated samples.)</li>
        <li><strong>Identification:</strong> <MathBlock inline math="\tfrac1n\sum_i(X_i - \bar X)^2 > 0" />. If every X is the same, the data say nothing about how the mean of Y changes with X: the picture is a vertical column of points.</li>
        <li><strong>Zero mean:</strong> <MathBlock inline math="E(\varepsilon_i) = 0" />. A nonzero error mean could not be told apart from a different intercept, so this is a normalisation.</li>
        <li><strong>Homoskedasticity:</strong> <MathBlock inline math="E(\varepsilon_i^2) = \sigma^2" /> for all i. It rules out a funnel-shaped scatter whose spread grows with X.</li>
        <li><strong>No serial correlation:</strong> <MathBlock inline math="E(\varepsilon_i\varepsilon_j) = 0" /> for <MathBlock inline math="i \ne j" />. It rules out runs of positive errors followed by runs of negative ones, common in time series.</li>
      </ol>
      <p className="mt-2">
        Assumptions 3 to 5 can be bundled into the stronger statement <MathBlock inline math="\varepsilon_i \sim \text{i.i.d. } N(0, \sigma^2)" />. Under them the model implies
        <MathBlock inline math="E(Y_i) = \beta_0 + \beta_1X_i" /> (the betas are parameters of the conditional mean function),{' '}
        <MathBlock inline math="\text{Var}(Y_i) = \sigma^2" /> and <MathBlock inline math="\text{Cov}(Y_i, Y_j) = 0" /> for <MathBlock inline math="i \ne j" />.
      </p>

      <h3>The matrix version</h3>
      <p>
        To quantify uncertainty about <MathBlock inline math="\hat\beta" />, we need assumptions about the
        errors. The
        <ConceptLink conceptId="lin-classical-inference"> classical linear model</ConceptLink> assumes:
      </p>

      <ol className="list-decimal list-inside space-y-1 text-sm">
        <li>The model is linear in the parameters, <MathBlock inline math="\mathbf{y} = \mathbf{X}\boldsymbol{\beta} + \boldsymbol{\varepsilon}" />.</li>
        <li><MathBlock inline math="\mathbf{X}" /> has full column rank.</li>
        <li>Exogeneity: <MathBlock inline math="E[\boldsymbol{\varepsilon} \mid \mathbf{X}] = \mathbf{0}" />, so the regressors carry no information about the errors.</li>
        <li>Homoskedasticity: <MathBlock inline math="\operatorname{Var}(\boldsymbol{\varepsilon}\mid\mathbf{X}) = \sigma^2\mathbf{I}" />, with a constant error variance.</li>
        <li>For exact finite-sample t intervals, normal errors. Without this, the results hold approximately for large samples.</li>
      </ol>

      <p className="mt-3">
        Under assumptions 1 to 4, the conditional variance of the estimator is{' '}
        <MathBlock inline math="\operatorname{Var}(\hat{\boldsymbol\beta}\mid\mathbf{X}) = \sigma^2(\mathbf{X}^\top\mathbf{X})^{-1}" />.
        Since <MathBlock inline math="\sigma^2" /> is unknown, we estimate it from the residuals:
      </p>

      <MathBlock math="\hat\sigma^2 = \frac{\text{SSR}}{n - k - 1}, \qquad \widehat{\operatorname{se}}(\hat\beta_j) = \hat\sigma\sqrt{\big[(\mathbf{X}^\top\mathbf{X})^{-1}\big]_{jj}}" />

      <p>
        The denominator <MathBlock inline math="n-k-1" /> counts the residual degrees of freedom: observations
        minus the number of estimated coefficients. Under normal errors, the statistic{' '}
        <MathBlock inline math="(\hat\beta_j - \beta_j)/\widehat{\operatorname{se}}(\hat\beta_j)" /> follows a
        t distribution with <MathBlock inline math="n-k-1" /> degrees of freedom, and a 95% interval is{' '}
        <MathBlock inline math="\hat\beta_j \pm t_{0.975,\,n-k-1}\,\widehat{\operatorname{se}}(\hat\beta_j)" />.
      </p>
      <p>
        The lecture writes the error assumption compactly as <MathBlock inline math="E(\varepsilon\varepsilon^\top) = \sigma^2 I_n" />. The matrix{' '}
        <MathBlock inline math="\varepsilon\varepsilon^\top" /> is <MathBlock inline math="n \times n" />; because the errors have mean zero, its expectation has the
        variances on the diagonal and the covariances off it, and it is called the variance-covariance matrix of the errors,{' '}
        <MathBlock inline math="\text{Cov}(\varepsilon)" />. Setting it to <MathBlock inline math="\sigma^2 I_n" /> is homoskedasticity (equal diagonal) plus no serial correlation (zero
        off-diagonal) in one line. Identification becomes: <MathBlock inline math="n > k + 1" /> and X has full column rank. With normal errors,{' '}
        <MathBlock inline math="\hat\beta \sim N(\beta, \sigma^2(X^\top X)^{-1})" />.
      </p>

      <h3>The bivariate formulas and what moves them</h3>
      <p>
        For one regressor the diagonal and off-diagonal of <MathBlock inline math="\sigma^2(X^\top X)^{-1}" /> are (Problem 7 derives them):
      </p>
      <MathBlock math="\text{Var}(\hat\beta_1) = \frac{\sigma^2}{\sum_i (X_i - \bar X)^2}, \qquad \text{Var}(\hat\beta_0) = \frac{\sigma^2\sum_i X_i^2}{n\sum_i (X_i - \bar X)^2}, \qquad \text{Cov}(\hat\beta_0, \hat\beta_1) = \frac{-\bar X\sigma^2}{\sum_i (X_i - \bar X)^2}" />
      <p>
        These match the lecture&apos;s comparative statics. A larger error variance <MathBlock inline math="\sigma^2" /> makes the estimates noisier. More spread in X
        makes them more precise, because the regressor has more leverage to reveal the slope. More observations make them more precise
        (consistency). And when <MathBlock inline math="\bar X > 0" />, the two estimates are negatively correlated: a sample that tilts the line too
        steeply must lower the intercept, since the line always passes through the point of means. Because <MathBlock inline math="\sigma^2" /> is unknown we
        use <MathBlock inline math="\hat\sigma^2 = \text{SSR}/(n - 2)" />, unbiased because two parameters were estimated; replacing the true variance with an
        estimate turns the normal into a t distribution, exactly as for a sample mean in Chapter 13.
      </p>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: a slope is easy to pin down when X is spread out and the noise is small.</p>
        <p className="text-sm text-sky-900 dark:text-sky-100 mt-1">
          <strong>Picture.</strong> Rest a ruler on two points one centimetre apart: a tiny vertical wobble in either point swings the ruler
          wildly. Put the points a metre apart and the same wobble barely moves it. The spread of X is the distance between your hands.
        </p>
        <p className="text-sm text-sky-900 dark:text-sky-100 mt-1">
          <strong>Why.</strong> <MathBlock inline math="\hat\beta_1 - \beta_1 = \sum_i (X_i - \bar X)\varepsilon_i / S_{xx}" />, a weighted sum of errors. Its variance is{' '}
          <MathBlock inline math="\sigma^2 S_{xx}/S_{xx}^2 = \sigma^2/S_{xx}" />, using the variance of a sum of uncorrelated terms from Chapter 9.
        </p>
        <p className="text-sm text-sky-900 dark:text-sky-100 mt-1">
          <strong>Common mistake.</strong> Reading a small standard error as evidence that the coefficient is the causal effect. Counterexample: the
          labor study&apos;s schooling coefficient has a standard error of {S.labor.mincer.seEducClassical}, yet it sits about 0.03 above the true return,
          because the standard error measures sampling noise around the regression coefficient, not omitted-variable bias.
        </p>
      </div>

      <ExpandableReading title="Deep dive: why OLS is unbiased and where the covariance formula comes from">
        <p>
          Substitute the model into the estimator: <MathBlock inline math="\hat\beta = (X^\top X)^{-1}X^\top(X\beta + \varepsilon) = \beta + (X^\top X)^{-1}X^\top\varepsilon" />.
          Treating X as fixed, the matrix <MathBlock inline math="A = (X^\top X)^{-1}X^\top" /> comes outside the expectation, so{' '}
          <MathBlock inline math="E(\hat\beta) = \beta + A\,E(\varepsilon) = \beta" />. Unbiasedness needs only the zero-mean (exogeneity) assumption.
        </p>
        <p className="mt-2">
          For the covariance, <MathBlock inline math="\text{Cov}(\hat\beta) = E[A\varepsilon\varepsilon^\top A^\top] = A\,\sigma^2 I\,A^\top = \sigma^2(X^\top X)^{-1}X^\top X(X^\top X)^{-1} = \sigma^2(X^\top X)^{-1}" />.
          This step uses homoskedasticity and no serial correlation. If instead <MathBlock inline math="\text{Cov}(\varepsilon) = \Omega" /> is not a multiple of the identity,
          the estimator is still unbiased but its covariance is <MathBlock inline math="A\Omega A^\top" />, and the classical standard errors are wrong; the robust
          sandwich estimator of Chapter 17 estimates <MathBlock inline math="A\Omega A^\top" /> instead. Because <MathBlock inline math="\hat\beta" /> is a linear function of{' '}
          <MathBlock inline math="\varepsilon" />, normal errors make it exactly normal; without normality the{' '}
          <ConceptLink conceptId="clt-central-limit-theorem">central limit theorem</ConceptLink> makes it approximately normal in large samples.
        </p>
      </ExpandableReading>

      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-3">Worked Example 3: A Standard Error and a Confidence Interval (synthetic, hypothetical numbers)</p>
        <p className="text-sm">
          Return to Worked Example 1, where <MathBlock inline math="n = 5" /> and <MathBlock inline math="k = 1" />, so
          the residual degrees of freedom are <MathBlock inline math="5 - 2 = 3" />.
        </p>
        <ul className="list-disc list-inside space-y-1 mt-2 ml-2 text-sm">
          <li><MathBlock inline math="\hat\sigma^2 = \text{SSR}/3 = 2.4/3 = 0.8" /></li>
          <li><MathBlock inline math="\big[(\mathbf{X}^\top\mathbf{X})^{-1}\big]_{22} = 1/S_{xx} = 1/10" />, so <MathBlock inline math="\widehat{\operatorname{Var}}(\hat\beta_1) = 0.8/10 = 0.08" /></li>
          <li><MathBlock inline math="\widehat{\operatorname{se}}(\hat\beta_1) = \sqrt{0.08} \approx 0.2828" /></li>
          <li>The t statistic is <MathBlock inline math="0.6/0.2828 \approx 2.121" />.</li>
          <li>The critical value for 3 degrees of freedom is <MathBlock inline math="t_{0.975,3} \approx 3.182" />, so the interval is{' '}
            <MathBlock inline math="0.6 \pm 3.182 \times 0.2828 = 0.6 \pm 0.900" />, which is about (-0.300, 1.500).</li>
        </ul>
        <p className="text-sm mt-3">
          The interval includes zero, and the t statistic is below the critical value. With five observations the
          data cannot separate a slope of 0.6 from zero at the 5% level. That is an honest statement of
          uncertainty, not evidence that the slope is zero.
        </p>
      </div>

      <p>
        The formula for the interval depends on the assumptions. In particular, if the error variance changes
        with the regressors, the classical standard error is wrong, even though the coefficient is still a
        valid estimate. Robust standard errors, covered in the chapter on practical regression issues, handle
        that case.
      </p>

      {/* ── Collinearity ── */}
      <h2>Collinearity and the Variance Inflation Factor</h2>

      <p>
        The formula <MathBlock inline math="\operatorname{Var}(\hat\beta_j) = \sigma^2 \times [(\mathbf{X}^\top\mathbf{X})^{-1}]_{jj}" />
        shows what happens when regressors are strongly related. Using Frisch-Waugh-Lovell, the variance of{' '}
        <MathBlock inline math="\hat b_1" /> can be written as <MathBlock inline math="\sigma^2 / \tilde{\mathbf{x}}_1^\top\tilde{\mathbf{x}}_1" />.
        When <MathBlock inline math="x_1" /> is almost explained by the other regressors, the residual sum of squares{' '}
        <MathBlock inline math="\tilde{\mathbf{x}}_1^\top\tilde{\mathbf{x}}_1" /> is small, and the variance is large.
        The <strong>variance inflation factor</strong> measures this:
      </p>

      <MathBlock math="\text{VIF}_j = \frac{1}{1 - R_j^2}, \qquad \operatorname{Var}(\hat\beta_j) = \frac{\sigma^2}{S_{jj}}\,\text{VIF}_j" />

      <p>
        Here <MathBlock inline math="R_j^2" /> comes from regressing <MathBlock inline math="x_j" /> on the other
        regressors, and <MathBlock inline math="S_{jj}" /> is the centred sum of squares of <MathBlock inline math="x_j" />.
        In Worked Example 2, the residual sum of squares of <MathBlock inline math="x_1" /> on the other regressors is 4
        and <MathBlock inline math="S_{11} = 5" />, so <MathBlock inline math="R_1^2 = 1 - 4/5 = 0.2" />, and{' '}
        <MathBlock inline math="\text{VIF}_1 = 1/0.8 = 1.25" />. With <MathBlock inline math="\hat\sigma^2 = 0.25" /> from
        that example, <MathBlock inline math="\operatorname{Var}(\hat b_1) = (0.25/5)(1.25) = 0.0625" />. A VIF near 10 or
        more is a common warning sign, although the right threshold depends on the question.
      </p>
      <p>
        At the extreme, <MathBlock inline math="R_j^2 = 1" /> and the VIF is infinite: this is <strong>perfect collinearity</strong>, and the identification
        assumption fails. The lecture&apos;s first example: a salary regression on years of schooling, years of work experience and age, in a sample where
        everyone started school at six and went straight to work, so that age = schooling + experience + 6 for every person. Age adds no information
        beyond the other two plus the intercept, <MathBlock inline math="X^\top X" /> cannot be inverted, and the three coefficients cannot be separated. Its second
        example is the most common in practice, the <strong>dummy-variable trap</strong>: with categories that are exhaustive and mutually exclusive (in the
        lecture, pets that are each a dog, a cat or a fish), a dummy for every category sums to a column of ones, duplicating the intercept. Leave one
        category out; its group becomes the baseline. Software will refuse or silently drop a column, so read the output.
      </p>

      {/* ── R-squared ── */}
      <h2>R-squared: What It Does and Does Not Say</h2>

      <p>
        The <ConceptLink conceptId="lin-r-squared">R-squared</ConceptLink> is the share of the variation in the
        outcome that the fitted values capture:
      </p>

      <MathBlock math="R^2 = 1 - \frac{\text{SSR}}{\text{SST}} = 1 - \frac{\sum_i \hat e_i^2}{\sum_i (y_i - \bar y)^2}" />

      <p>
        In Worked Example 1, <MathBlock inline math="R^2 = 0.6" />. In Worked Example 2, the residual sum of squares is{' '}
        <MathBlock inline math="0.25" /> and the total is <MathBlock inline math="14.75 = 59/4" />, so{' '}
        <MathBlock inline math="R^2 = 1 - 0.25/14.75 = 58/59 \approx 0.983" />.
      </p>

      <p>
        <strong>Analysis of variance.</strong> SSR on its own measures fit, but it is in the squared units of Y, which is why the lecture divides by SST.
        The ratio lies between 0 and 1 because both sums are nonnegative and the least squares line can do no worse than the flat line at{' '}
        <MathBlock inline math="\bar Y" />. The total also splits exactly into an explained and an unexplained part:
      </p>
      <MathBlock math="\underbrace{\sum_i (Y_i - \bar Y)^2}_{\text{SST}} = \underbrace{\sum_i (\hat Y_i - \bar Y)^2}_{\text{SSM}} + \underbrace{\sum_i \hat\varepsilon_i^2}_{\text{SSR}}" />
      <p>
        Expanding <MathBlock inline math="(Y_i - \bar Y) = (\hat Y_i - \bar Y) + \hat\varepsilon_i" /> produces a cross term{' '}
        <MathBlock inline math="2\sum_i (\hat Y_i - \bar Y)\hat\varepsilon_i" />, which is zero because the residuals sum to zero and are orthogonal to the fitted
        values (the normal equations, with an intercept). So <MathBlock inline math="R^2 = \text{SSM}/\text{SST}" /> as well. In Worked Example 1, SSM = 6 - 2.4 = 3.6
        and <MathBlock inline math="R^2 = 3.6/6 = 0.6" />. With one regressor, <MathBlock inline math="R^2 = r_{XY}^2" />, the squared sample correlation, and the statistic{' '}
        <MathBlock inline math="(n-2)R^2/(1 - R^2)" /> has an <MathBlock inline math="F_{1,n-2}" /> distribution under <MathBlock inline math="H_0: \beta_1 = 0" />; it equals the
        squared t statistic (Problem 3).
      </p>

      <p>Three facts are useful.</p>

      <ol className="list-decimal list-inside space-y-1 text-sm">
        <li>
          With an intercept, adding a regressor never lowers R-squared, because the larger model contains the smaller
          one and OLS minimises the residual sum of squares. So R-squared always rewards extra variables, even
          useless ones. Adjusted R-squared and out-of-sample checks exist for this reason.
        </li>
        <li>
          A high R-squared does not show that the model is correct, that a coefficient is causal, or that the
          relationship will hold elsewhere. A badly specified model can fit well in-sample.
        </li>
        <li>
          A low R-squared does not make a coefficient wrong or useless. In a noisy setting, a precisely estimated
          effect can sit beside a small R-squared, and what matters is the question being asked.
        </li>
      </ol>

      {/* ── Practicalities ── */}
      <h2>Reading Output, Dummy Variables and Nonlinearity</h2>

      <p>
        <strong>Regression output.</strong> A standard table (the lecture shows output from Stata for two bivariate regressions) lists, for each
        coefficient, the estimate, its standard error, the t statistic for the null that it is zero, the p-value and a 95% interval. Above the table
        sit the sums of squares, <MathBlock inline math="R^2" />, and an F statistic for the null that all slopes are zero, with its p-value. For a bivariate
        regression that F statistic and the slope&apos;s t statistic tell the same story. The lecture&apos;s examples read off one regression where the
        null of a zero slope cannot be rejected at any usual level, and another where it is rejected at 5% but not at 1%.
      </p>
      <p>
        <strong>Interpretation.</strong> <MathBlock inline math="\hat\beta_1" /> is the estimated change in Y associated with a one-unit increase in X, in the units of
        both: the lecture&apos;s baseball example reads a coefficient as one extra win being associated with about 31,000 more fans over a season. Whether
        &ldquo;associated with&rdquo; may be upgraded to &ldquo;causes&rdquo; depends on the design, not on the regression.
      </p>
      <p>
        <strong>Dummy variables.</strong> Nothing in the model restricts the values X may take, so X can be a dummy (indicator) equal to 0 or 1. Then the
        fitted line joins the two group means: <MathBlock inline math="\hat\beta_0" /> is the mean for the X = 0 group and <MathBlock inline math="\hat\beta_1" /> is the difference
        in means. This is how a regression analyses a randomized experiment: with a{' '}
        <ConceptLink conceptId="exp-random-assignment">randomly assigned</ConceptLink> treatment dummy, <MathBlock inline math="\hat\beta_1" /> is the estimated treatment
        effect of Chapter 14. A dummy need not come from randomization; any characteristic present for some observations and not others can be coded
        this way, and multiple regression uses dummies for groups, periods and categories.
      </p>
      <p>
        <strong>Is a linear model too restrictive?</strong> &ldquo;Linear&rdquo; means linear in the parameters, not in X. Including <MathBlock inline math="X^2" />, logs or
        interactions lets the fitted conditional mean bend, as the experience-squared term does in the running case. The alternative is the{' '}
        <ConceptLink conceptId="np-kernel-smoothing">kernel regression</ConceptLink> of Chapter 15, which assumes no shape at all; the price, as the lecture notes,
        is efficiency: it needs much more data for the same precision.
      </p>

      {/* ── F test ── */}
      <h2>Testing Several Restrictions at Once: H0: R&beta; = c</h2>

      <p>
        Questions about the conditional mean are questions about the coefficients, and some involve several at once. The lecture&apos;s general framework writes
        a null hypothesis as <MathBlock inline math="H_0: R\beta = c" /> against <MathBlock inline math="H_A: R\beta \ne c" />, where R is an{' '}
        <MathBlock inline math="r \times (k+1)" /> matrix of restrictions and c a vector of constants. Examples:
      </p>
      <ul className="list-disc list-inside space-y-1 text-sm">
        <li><MathBlock inline math="R = (0\;1\;0\;\cdots\;0)" />, <MathBlock inline math="c = 0" />: the single restriction <MathBlock inline math="\beta_1 = 0" />.</li>
        <li>R with rows picking out <MathBlock inline math="\beta_1" /> to <MathBlock inline math="\beta_k" />, <MathBlock inline math="c = 0" />: all slopes are zero (k restrictions at once).</li>
        <li>Rows <MathBlock inline math="(0\;1\;{-1}\;0\cdots)" />, a row picking <MathBlock inline math="\beta_3" />, and a row picking <MathBlock inline math="\beta_k" />, with <MathBlock inline math="c = (0, 5, -2)^\top" />: <MathBlock inline math="\beta_1 = \beta_2" />, <MathBlock inline math="\beta_3 = 5" /> and <MathBlock inline math="\beta_k = -2" /> jointly.</li>
      </ul>
      <p className="mt-2">
        The test is the <ConceptLink conceptId="lin-f-test">F-test</ConceptLink>: (1) estimate the unrestricted model, (2) estimate the model with the null
        imposed, (3) compare the fits.
      </p>
      <MathBlock math="T = \frac{(\text{SSR}_R - \text{SSR}_U)/r}{\text{SSR}_U/(n - (k+1))} \sim F_{r,\;n-(k+1)} \quad \text{under } H_0" />
      <p>
        Reject for large T. To impose a restriction: for <MathBlock inline math="\beta_j = 0" />, drop that regressor; for <MathBlock inline math="\beta_1 = \beta_2" />, replace
        the two regressors by their sum, so they share one coefficient; for <MathBlock inline math="\beta_j = c" />, move the known part to the left and regress{' '}
        <MathBlock inline math="Y - cX_j" /> on the remaining regressors. One thing the framework cannot do is test a one-sided hypothesis such as{' '}
        <MathBlock inline math="\beta_1 > 0" />: the statistic measures the size of the departure, not its direction, so use a one-sided t-test for that.
      </p>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: the F-test asks how much fit you lose by believing the null.</p>
        <p className="text-sm text-sky-900 dark:text-sky-100 mt-1">
          <strong>Picture.</strong> Fit the model freely, then fit it with your hands tied by the null. Tied hands can only fit worse, so{' '}
          <MathBlock inline math="\text{SSR}_R \ge \text{SSR}_U" />. If the knots barely matter, the null is plausible; if the fit collapses, the null is fighting the data.
        </p>
        <p className="text-sm text-sky-900 dark:text-sky-100 mt-1">
          <strong>Why it has an F distribution.</strong> Under the null and normal errors, the loss of fit divided by <MathBlock inline math="\sigma^2" /> is a chi-square
          with r degrees of freedom, the unrestricted SSR divided by <MathBlock inline math="\sigma^2" /> is an independent chi-square with <MathBlock inline math="n - (k+1)" />{' '}
          degrees of freedom, and the ratio of two independent chi-squares, each divided by its degrees of freedom, is an F variable (Chapter 10&apos;s
          special distributions). The unknown <MathBlock inline math="\sigma^2" /> cancels in the ratio.
        </p>
        <p className="text-sm text-sky-900 dark:text-sky-100 mt-1">
          <strong>Common mistake.</strong> Testing a joint null with separate t-tests. Counterexample: two highly collinear regressors can each have a small t
          statistic (each looks unnecessary given the other) while dropping both raises SSR enormously and the F-test rejects decisively.
        </p>
      </div>

      <RunningCase dataset="labor" title="Does experience matter? An F-test, and a dummy as a difference in means">
        <p>
          In the Mincer regression above, SSR is 525.24 with <MathBlock inline math="n - (k+1) = 3000 - 5 = 2995" /> degrees of freedom. Dropping experience and experience
          squared (r = 2 restrictions) raises SSR to 584.77, so
        </p>
        <MathBlock math="T = \frac{(584.77 - 525.24)/2}{525.24/2995} = 169.7 \;\sim\; F_{2,\,2995}" />
        <p>
          far beyond the 5% critical value of about 3.00. The overall F-test that all four slopes are zero gives 306.5. A regression of log wage on the female
          dummy alone gives a coefficient of -0.1221, exactly the difference between the women&apos;s and men&apos;s mean log wages (2.6600 and 2.7821). In the Mincer
          regression the gap is {S.labor.mincer.female}, close to the generating value of {S.labor.trueDgp.femaleGap}.
        </p>
        <p>
          <strong>What it cannot show.</strong> The F-test says experience improves the fit of the conditional mean; it does not say why. The female coefficient compares
          men and women with the same schooling and experience in a synthetic sample; it is not evidence about any real labor market.
        </p>
      </RunningCase>

      {/* ── Failure case ── */}
      <ExpandableReading title="Failure case: a coefficient that changes sign when a variable is added">
        <p>
          Suppose the true model has two regressors, and you fit it with and without a third that is strongly
          related to the first. The coefficient on the first regressor can move a lot, and it can even change
          sign. This is not a bug in OLS. The coefficient answers a different question in each model: the effect
          holding different things fixed. With a strongly related third variable, the two answers can differ
          sharply, and the variance of the estimate grows, so both coefficients look unstable.
        </p>
        <p className="mt-2">
          <strong>Why it happens.</strong> Frisch-Waugh-Lovell says that the coefficient depends on the residual
          variation of the regressor after the other regressors are removed. If that residual variation is small,
          the estimate is noisy and sensitive to small changes in the sample.
        </p>
        <p className="mt-2">
          <strong>How to diagnose it.</strong> Compute the correlation matrix of the regressors, the VIFs, and the
          standard errors. Refit the model with and without each suspect regressor and look for sign flips or large
          jumps. A high R-squared alone will not reveal the problem.
        </p>
        <p className="mt-2">
          <strong>A second failure.</strong> When the error variance grows with a regressor, the classical standard
          errors can be too small or too large, even though the coefficient estimates are still unbiased under
          exogeneity. Plot the residuals against the fitted values. A funnel shape is the usual warning, and a
          robust standard error is the usual fix.
        </p>
      </ExpandableReading>

      {/* ── Practice box ── */}
      <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-lg p-4 my-6">
        <p className="font-semibold text-emerald-800 dark:text-emerald-200 mb-2">Practice: the Chapter 16 R lab</p>
        <p className="text-sm text-emerald-700 dark:text-emerald-300">
          The companion script is <code>labs/ch16/ch16_lab.R</code>. It uses base R only and a synthetic dataset with a
          known data-generating process, so every estimate can be checked against the true coefficients. Its tasks:
          (A) predict the simple-regression slope before fitting; (B) compute the OLS coefficients by solving the
          normal equations and compare them with <code>lm()</code>; (C) verify Frisch-Waugh-Lovell numerically;
          (D) estimate the coverage of 95% intervals over repeated samples; (E) compute a VIF by hand; (F) construct a
          heteroskedasticity-robust standard error from the sandwich formula; and (G) write a short memo on what
          the coefficients do and do not show. The lab&apos;s status note says it was written but not executed, so run
          it top to bottom before relying on its output.
        </p>
      </div>

      {/* ── Decision scenario ── */}
      <h2>Putting It Together</h2>

      <p>Here is a realistic decision to test your reading of a regression table.</p>

      <DecisionScenario
        scenario="A product analyst regresses weekly sales on advertising spend, price and store size. The coefficient on advertising is 0.8, and R-squared is 0.91. A colleague wants to write that advertising causes the sales increase. Which response is best?"
        options={[
          {
            label: 'Report the coefficient as the change in fitted sales associated with advertising, holding price and store size fixed, and say that a causal claim needs a design that justifies it',
            feedback: 'This is the careful reading. The coefficient is a conditional association in the data, which is what OLS measures. Saying so keeps the claim honest, and it points the team toward the next step, such as a test or a stronger design, without overstating what the regression shows. Good instinct to slow down here.',
            isCorrect: true,
          },
          {
            label: 'Say the R-squared of 0.91 proves the model is right, so advertising causes the rise',
            feedback: 'A high R-squared measures how much variation the fitted values capture. It does not show the model is correctly specified, and it says nothing about causation. A model that leaves out an important confounder can still reach a high R-squared. Your colleague is not careless, but this inference goes one step too far.',
            isCorrect: false,
          },
          {
            label: 'Drop the advertising variable, since a coefficient cannot be interpreted without a randomized test',
            feedback: 'That goes too far in the other direction. The coefficient is a valid description of the conditional relationship in the data, and you can report it with a standard error and interval. What is missing is a causal argument, not an interpretation. Keep the variable, and be precise about what the coefficient means.',
            isCorrect: false,
          },
        ]}
      />

      {/* ── Summary ── */}
      <h2>Chapter Summary</h2>

      <p>
        The linear model describes an outcome as a weighted sum of regressors plus an error. The estimand is the
        vector of coefficients in the population, the OLS estimator chooses coefficients that minimise the squared
        residuals, and the normal equations give a closed-form solution under full rank. The residuals are
        orthogonal to every regressor. Frisch-Waugh-Lovell shows that each coefficient is the relationship between
        the outcome and that regressor after the others have been partialled out. Classical inference adds
        assumptions to turn the estimate into a standard error and an interval. R-squared summarises fit, but it
        cannot certify correctness or causation.
      </p>

      <KeyTakeaways items={[
        'OLS chooses coefficients that minimise the sum of squared residuals; under full rank the normal equations give a unique solution, and residuals are orthogonal to every regressor',
        'The Frisch-Waugh-Lovell result says the coefficient on one regressor equals the slope from regressing the residualized outcome on the residualized regressor, which is the exact meaning of holding other variables fixed',
        'Classical standard errors and 95% intervals rely on exogeneity and homoskedasticity; the variance grows with the variance inflation factor when regressors are strongly related',
        'SST splits into SSM plus SSR; a joint null R beta = c is tested by how much the restricted model raises SSR (an F-test), and a dummy regressor estimates a difference in means',
        'R-squared never falls when a regressor is added and does not establish causation or correct specification, so interpret coefficients as conditional associations unless a design supports more',
      ]} />

      {/* ── Review Questions ── */}
      <h2>Review Questions</h2>

      <ol className="list-decimal list-inside space-y-2">
        <li>State the estimand, the estimator and the estimate for the slope in a simple regression, and say which of the three changes from sample to sample.</li>
        <li>Starting from the sum of squared residuals, derive the normal equations and explain why full column rank is needed for a unique solution.</li>
        <li>In Worked Example 2, show that the residuals are orthogonal to <MathBlock inline math="x_1" /> and to <MathBlock inline math="x_2" />, and explain what that orthogonality means.</li>
        <li>Explain the Frisch-Waugh-Lovell result in words, and use it to say why the coefficient on one regressor can differ from its simple slope.</li>
        <li>Why is a high R-squared not evidence that a regression coefficient is causal? Give a reason that does not depend on the sample size.</li>
      </ol>

      <ProblemSet chapterId="ch16" />

      <QuizSection chapterId="ch16" />

    </ChapterLayout>
  )
}
