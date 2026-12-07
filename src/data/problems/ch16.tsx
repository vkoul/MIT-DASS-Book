import type { Problem } from '../types'
import { MathBlock } from '../../components/content/MathBlock'

// Exam-style problems for Chapter 16 (lectures 17-18: the linear model, bivariate and multivariate).
// Every number is verified in scripts/checks/problems-ch16.mjs.
export const problems: Problem[] = [
  {
    id: 'ch16-p1',
    title: 'OLS by hand with four points',
    level: 'core',
    topic: 'The bivariate linear model: least squares estimates',
    statement: (
      <p>
        Data: <MathBlock inline math="X = (0, 1, 2, 3)" />, <MathBlock inline math="Y = (1, 3, 2, 6)" />. Compute{' '}
        <MathBlock inline math="\hat\beta_1" />, <MathBlock inline math="\hat\beta_0" />, the residuals, SSR, SST and{' '}
        <MathBlock inline math="R^2" />, and confirm that <MathBlock inline math="R^2" /> equals the squared sample correlation.
      </p>
    ),
    solution: (
      <div className="space-y-2">
        <p>
          Means: <MathBlock inline math="\bar X = 1.5" />, <MathBlock inline math="\bar Y = 3" />. Deviations of X: -1.5, -0.5,
          0.5, 1.5; of Y: -2, 0, -1, 3. So <MathBlock inline math="S_{xx} = 5" />,{' '}
          <MathBlock inline math="S_{xy} = 3 + 0 - 0.5 + 4.5 = 7" /> and <MathBlock inline math="S_{yy} = 14" />.
        </p>
        <MathBlock math="\hat\beta_1 = \frac{S_{xy}}{S_{xx}} = 1.4, \qquad \hat\beta_0 = \bar Y - \hat\beta_1 \bar X = 3 - 2.1 = 0.9" />
        <p>
          Fitted values 0.9, 2.3, 3.7, 5.1; residuals 0.1, 0.7, -1.7, 0.9 (they sum to zero). SSR = 0.01 + 0.49 + 2.89 +
          0.81 = 4.2 and SST = <MathBlock inline math="S_{yy}" /> = 14, so <MathBlock inline math="R^2 = 1 - 4.2/14 = 0.7" />.
          The correlation is <MathBlock inline math="r = 7/\sqrt{5 \cdot 14} = 0.837" />, and <MathBlock inline math="r^2 = 49/70 = 0.7" />.
        </p>
        <p>Meaning: the fitted line explains 70% of the variation of Y around its mean in this sample; with one regressor that share is exactly the squared correlation.</p>
      </div>
    ),
    answer: 'b1 = 1.4, b0 = 0.9, SSR = 4.2, R2 = 0.7',
    points: 4,
  },
  {
    id: 'ch16-p2',
    title: 'A dummy regressor is a difference in means',
    level: 'core',
    topic: 'Dummy variables in the linear model',
    statement: (
      <p>
        In the synthetic labor study, mean log wage is 2.7821 for men and 2.6600 for women. You regress log wage on a
        constant and <MathBlock inline math="\text{female}" /> (1 for women, 0 for men). What are{' '}
        <MathBlock inline math="\hat\beta_0" /> and <MathBlock inline math="\hat\beta_1" />? A colleague also adds a{' '}
        <MathBlock inline math="\text{male}" /> dummy to the same regression. What goes wrong?
      </p>
    ),
    solution: (
      <div className="space-y-2">
        <p>
          With a 0/1 regressor the fitted line passes through the two group means:{' '}
          <MathBlock inline math="\hat\beta_0 = \bar Y_{\text{men}} = 2.7821" /> and{' '}
          <MathBlock inline math="\hat\beta_1 = \bar Y_{\text{women}} - \bar Y_{\text{men}} = -0.1221" />. (Check with the slope
          formula: for a dummy, <MathBlock inline math="S_{xy}/S_{xx}" /> reduces to the difference in group means.)
        </p>
        <p>
          Adding <MathBlock inline math="\text{male}" /> is the dummy-variable trap: female + male = 1 for everyone, which equals
          the intercept column, so <MathBlock inline math="X^\top X" /> is singular and the coefficients are not identified.
          Drop one category (or the intercept).
        </p>
        <p>Meaning: women earn about 12 log points less on average in this synthetic sample; this is a raw gap, not a comparison of otherwise similar workers.</p>
      </div>
    ),
    answer: 'b0 = 2.7821, b1 = -0.1221; adding a male dummy makes X perfectly collinear',
    points: 4,
  },
  {
    id: 'ch16-p3',
    title: 'Standard errors, covariance and the F-test in the bivariate model',
    level: 'exam',
    topic: 'Distribution of the OLS estimators and analysis of variance',
    statement: (
      <div className="space-y-2">
        <p>
          A bivariate regression on <MathBlock inline math="n = 27" /> observations gives{' '}
          <MathBlock inline math="\hat\beta_1 = 0.6" />, <MathBlock inline math="\bar X = 2" />,{' '}
          <MathBlock inline math="\sum_i (X_i - \bar X)^2 = 50" /> and SSR = 100. Assume the classical linear regression
          model holds with normal errors.
        </p>
        <p>(a) Estimate <MathBlock inline math="\sigma^2" />, compute <MathBlock inline math="\widehat{\text{se}}(\hat\beta_1)" /> and the t statistic for <MathBlock inline math="H_0: \beta_1 = 0" />. Reject at 5% (<MathBlock inline math="t_{0.975, 25} = 2.060" />)?</p>
        <p>(b) Compute <MathBlock inline math="\widehat{\text{Var}}(\hat\beta_0)" />.</p>
        <p>(c) Compute <MathBlock inline math="\widehat{\text{Cov}}(\hat\beta_0, \hat\beta_1)" /> and explain its sign.</p>
        <p>(d) Compute SSM, SST and <MathBlock inline math="R^2" />, then the statistic <MathBlock inline math="(n-2)R^2/(1-R^2)" />. How does it relate to the t statistic?</p>
      </div>
    ),
    solution: (
      <div className="space-y-2">
        <p>
          <strong>(a)</strong> Two parameters are estimated, so <MathBlock inline math="\hat\sigma^2 = \text{SSR}/(n-2) = 100/25 = 4" />.
          Then <MathBlock inline math="\widehat{\text{Var}}(\hat\beta_1) = \hat\sigma^2/S_{xx} = 0.08" />, se = 0.2828, and{' '}
          <MathBlock inline math="t = 0.6/0.2828 = 2.12 > 2.060" />: reject at 5%, barely.
        </p>
        <p>
          <strong>(b)</strong> <MathBlock inline math="\text{Var}(\hat\beta_0) = \sigma^2\sum X_i^2/(nS_{xx})" />. Since{' '}
          <MathBlock inline math="\sum X_i^2 = S_{xx} + n\bar X^2 = 50 + 108 = 158" />, the estimate is{' '}
          <MathBlock inline math="4 \cdot 158/(27 \cdot 50) = 0.468" />.
        </p>
        <p>
          <strong>(c)</strong> <MathBlock inline math="\text{Cov}(\hat\beta_0, \hat\beta_1) = -\bar X\sigma^2/S_{xx} = -2 \cdot 4/50 = -0.16" />.
          With <MathBlock inline math="\bar X > 0" />, a sample whose slope comes out too steep must have an intercept that
          comes out too low, because the line always passes through <MathBlock inline math="(\bar X, \bar Y)" />: the two
          errors offset each other mechanically.
        </p>
        <p>
          <strong>(d)</strong> <MathBlock inline math="\text{SSM} = \hat\beta_1^2 S_{xx} = 0.36 \cdot 50 = 18" />, SST = SSM + SSR = 118,{' '}
          <MathBlock inline math="R^2 = 18/118 = 0.153" />. Then <MathBlock inline math="25 \cdot 0.153/0.847 = 4.5" />, which equals{' '}
          <MathBlock inline math="t^2 = 2.12^2 = 4.5" />. With one regressor the F-test and the two-sided t-test are the same test.
        </p>
        <p>Meaning: the slope is just distinguishable from zero at 5%, even though the regressor explains only about 15% of the variation in Y.</p>
      </div>
    ),
    answer: '(a) 4, 0.2828, t = 2.12: reject (b) 0.468 (c) -0.16 (d) SSM = 18, SST = 118, R2 = 0.153, F = 4.5 = t^2',
    points: 10,
  },
  {
    id: 'ch16-p4',
    title: 'Reading the Mincer regression in the labor study',
    level: 'exam',
    topic: 'Interpreting multiple regression coefficients',
    statement: (
      <div className="space-y-2">
        <p>
          In the synthetic labor study (n = 3,000; experience ranges from 0 to 30 years), OLS of log wage on a constant,
          education, experience, experience squared and a female dummy gives
        </p>
        <MathBlock math="\widehat{\log w} = 1.131 + 0.1104\,\text{educ} + 0.0293\,\text{exper} - 0.00044\,\text{exper}^2 - 0.1128\,\text{female}" />
        <p>with classical <MathBlock inline math="\widehat{\text{se}}(\hat\beta_{\text{educ}}) = 0.00382" />.</p>
        <p>(a) Interpret the education coefficient, and convert it to an exact percentage.</p>
        <p>(b) What is the predicted gain in log wage from one more year of experience at 10 years? At what experience level does the fitted profile peak, and should you report that peak?</p>
        <p>(c) Compute a 95% confidence interval for the education coefficient. The data were generated with a true return to schooling of 0.08. A student says the interval &ldquo;fails&rdquo; because it misses 0.08. What is wrong with that reasoning?</p>
        <p>(d) Regressing education on the other regressors gives <MathBlock inline math="R^2 = 0.0002" />. Use the partialling-out result to predict how much the education coefficient changes if experience and female are dropped.</p>
      </div>
    ),
    solution: (
      <div className="space-y-2">
        <p>
          <strong>(a)</strong> Holding experience and gender fixed, one more year of schooling goes with log wages 0.1104
          higher, about 11%. Exactly, <MathBlock inline math="e^{0.1104} - 1 = 11.7\%" />.
        </p>
        <p>
          <strong>(b)</strong> The derivative is <MathBlock inline math="0.0293 + 2(-0.00044)\,\text{exper}" />; at 10 years it is
          0.0205, about 2% per year. It is zero at <MathBlock inline math="0.0293/0.00088 = 33.3" /> years, outside the 0 to 30
          range of the data. Reporting a peak there is extrapolation: the quadratic is only a local approximation.
        </p>
        <p>
          <strong>(c)</strong> <MathBlock inline math="0.1104 \pm 1.96 \times 0.00382 = (0.1029, 0.1179)" />. The classic mistake is to
          read a regression CI as an interval for a causal effect. The interval targets the population coefficient of
          this regression (the best linear predictor given these regressors). Ability raises both schooling and wages and
          is omitted, so that coefficient is above the causal 0.08. A tighter interval would not help: more data shrink the
          standard error around the wrong target. Chapter 17 quantifies this as omitted variable bias.
        </p>
        <p>
          <strong>(d)</strong> By Frisch-Waugh-Lovell the coefficient uses only the part of education not explained by the
          other regressors. With <MathBlock inline math="R^2 = 0.0002" />, that part is almost all of education, so dropping
          experience and female barely moves the coefficient. Indeed the bivariate slope is 0.110.
        </p>
        <p>Meaning: holding other regressors fixed only changes a coefficient when those regressors are correlated with it; precision is not the same as unbiasedness.</p>
      </div>
    ),
    answer: '(a) about 11% (exactly 11.7%) (b) 0.0205; peak at 33.3 years is outside the data (c) (0.1029, 0.1179); it estimates the regression coefficient, not the causal 0.08 (d) almost no change (0.110)',
    points: 10,
  },
  {
    id: 'ch16-p5',
    title: 'An F-test by restricting the model',
    level: 'exam',
    topic: 'Inference in the multivariate linear model: H0: R beta = c',
    statement: (
      <div className="space-y-2">
        <p>
          Continue with the Mincer regression (n = 3,000, k = 4 regressors plus the intercept). Its SSR is 525.24. Dropping
          experience and experience squared gives SSR = 584.77.
        </p>
        <p>(a) Write the null hypothesis in the form <MathBlock inline math="R\beta = c" />: give R and c.</p>
        <p>(b) Compute the F statistic and its degrees of freedom. The 5% critical value is about 3.00. Conclusion?</p>
        <p>(c) How would you estimate the restricted model for <MathBlock inline math="H_0: \beta_{\text{educ}} = 0.08" />? For <MathBlock inline math="H_0: \beta_{\text{exper}} = \beta_{\text{female}}" />?</p>
        <p>(d) Can this F framework test <MathBlock inline math="H_0: \beta_{\text{educ}} \le 0.08" /> against <MathBlock inline math="\beta_{\text{educ}} > 0.08" />? What would you use instead?</p>
      </div>
    ),
    solution: (
      <div className="space-y-2">
        <p>
          <strong>(a)</strong> With <MathBlock inline math="\beta = (\beta_0, \beta_{\text{educ}}, \beta_{\text{exper}}, \beta_{\text{exper}^2}, \beta_{\text{female}})^\top" />,
        </p>
        <MathBlock math="R = \begin{pmatrix} 0 & 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 & 0 \end{pmatrix}, \qquad c = \begin{pmatrix} 0 \\ 0 \end{pmatrix}, \qquad r = 2" />
        <p>
          <strong>(b)</strong>
        </p>
        <MathBlock math="T = \frac{(584.77 - 525.24)/2}{525.24/(3000 - 5)} = \frac{29.77}{0.1754} = 169.7 \sim F_{2,\,2995}" />
        <p>
          169.7 is far above 3.00: reject. Restricting experience out of the model raises the residual sum of squares by
          much more than noise would.
        </p>
        <p>
          <strong>(c)</strong> For <MathBlock inline math="\beta_{\text{educ}} = 0.08" />, move the known part to the left:
          regress <MathBlock inline math="\log w - 0.08\,\text{educ}" /> on the remaining regressors, and compare its SSR with the
          unrestricted SSR (r = 1). For equal coefficients, replace the two regressors by their sum, exper + female, which forces
          them to share one coefficient (r = 1).
        </p>
        <p>
          <strong>(d)</strong> No. The F statistic squares the departures from the null, so it treats too high and too low the
          same. For a one-sided hypothesis about one coefficient use the t statistic{' '}
          <MathBlock inline math="(\hat\beta_{\text{educ}} - 0.08)/\widehat{\text{se}}" /> with a one-sided critical value.
        </p>
        <p>Meaning: the experience profile matters jointly; the restricted-versus-unrestricted comparison asks whether imposing the null costs much fit.</p>
      </div>
    ),
    answer: '(a) R selects the two experience coefficients, c = (0, 0) (b) F = 169.7 on (2, 2995): reject (c) subtract 0.08 educ from Y; replace exper and female by their sum (d) no; use a one-sided t-test',
    points: 10,
  },
  {
    id: 'ch16-p6',
    title: 'Matrix OLS and the dummy trap',
    level: 'exam',
    topic: 'The linear model in matrix notation',
    statement: (
      <div className="space-y-2">
        <p>Four observations: <MathBlock inline math="x = (0, 0, 1, 1)" />, <MathBlock inline math="Y = (2, 4, 5, 9)" />. The design matrix has an intercept column and x.</p>
        <p>(a) Compute <MathBlock inline math="X^\top X" />, its inverse, and <MathBlock inline math="X^\top Y" />.</p>
        <p>(b) Compute <MathBlock inline math="\hat\beta = (X^\top X)^{-1}X^\top Y" /> and interpret both entries.</p>
        <p>(c) Compute the residuals, <MathBlock inline math="\hat\sigma^2" />, and the estimated covariance matrix <MathBlock inline math="\hat\sigma^2(X^\top X)^{-1}" />.</p>
        <p>(d) Add a third column <MathBlock inline math="z = 1 - x" />. Show that <MathBlock inline math="X^\top X" /> is singular. Which identification assumption fails?</p>
      </div>
    ),
    solution: (
      <div className="space-y-2">
        <p><strong>(a)</strong></p>
        <MathBlock math="X^\top X = \begin{pmatrix} 4 & 2 \\ 2 & 2 \end{pmatrix}, \quad (X^\top X)^{-1} = \frac14\begin{pmatrix} 2 & -2 \\ -2 & 4 \end{pmatrix} = \begin{pmatrix} 0.5 & -0.5 \\ -0.5 & 1 \end{pmatrix}, \quad X^\top Y = \begin{pmatrix} 20 \\ 14 \end{pmatrix}" />
        <p>
          <strong>(b)</strong> <MathBlock inline math="\hat\beta_0 = 0.5(20) - 0.5(14) = 3" /> and{' '}
          <MathBlock inline math="\hat\beta_1 = -0.5(20) + 1(14) = 4" />. The intercept is the mean of Y when x = 0, (2 + 4)/2 = 3;
          the slope is the difference in means, 7 - 3 = 4.
        </p>
        <p>
          <strong>(c)</strong> Fitted values 3, 3, 7, 7; residuals -1, 1, -2, 2; SSR = 10. With n - (k + 1) = 2 degrees of freedom,{' '}
          <MathBlock inline math="\hat\sigma^2 = 5" />, so
        </p>
        <MathBlock math="\widehat{\text{Cov}}(\hat\beta) = 5\begin{pmatrix} 0.5 & -0.5 \\ -0.5 & 1 \end{pmatrix} = \begin{pmatrix} 2.5 & -2.5 \\ -2.5 & 5 \end{pmatrix}" />
        <p>so se(<MathBlock inline math="\hat\beta_1" />) = 2.236 and se(<MathBlock inline math="\hat\beta_0" />) = 1.581.</p>
        <p>
          <strong>(d)</strong> The new column satisfies <MathBlock inline math="z = \text{intercept} - x" />, an exact linear function of
          the other columns. Then <MathBlock inline math="X^\top X = \begin{pmatrix} 4 & 2 & 2 \\ 2 & 2 & 0 \\ 2 & 0 & 2 \end{pmatrix}" />, whose
          determinant is <MathBlock inline math="4(4) - 2(4) + 2(-4) = 0" />. Full column rank fails, so no unique{' '}
          <MathBlock inline math="\hat\beta" /> exists: any coefficient can be shifted between the intercept, x and z without
          changing the fit.
        </p>
        <p>Meaning: the matrix formula reproduces the group means, and it breaks exactly when one regressor carries no information beyond the others.</p>
      </div>
    ),
    answer: '(b) beta-hat = (3, 4) (c) sigma2-hat = 5; Var(b0) = 2.5, Var(b1) = 5, Cov = -2.5 (d) det = 0: full column rank fails',
    points: 10,
  },
  {
    id: 'ch16-p7',
    title: 'Unbiasedness and the covariance matrix of OLS',
    level: 'stretch',
    topic: 'Distribution of the OLS estimator in matrix form',
    statement: (
      <div className="space-y-2">
        <p>
          Treat X as fixed, assume <MathBlock inline math="E(\varepsilon) = 0" /> and <MathBlock inline math="E(\varepsilon\varepsilon^\top) = \sigma^2 I_n" />,
          and that <MathBlock inline math="X^\top X" /> is invertible.
        </p>
        <p>(a) Show that <MathBlock inline math="E(\hat\beta) = \beta" /> and <MathBlock inline math="\text{Cov}(\hat\beta) = \sigma^2(X^\top X)^{-1}" />.</p>
        <p>(b) For the bivariate model, show that the (2,2) entry of <MathBlock inline math="(X^\top X)^{-1}" /> is <MathBlock inline math="1/\sum_i (X_i - \bar X)^2" />, recovering the summation formula for <MathBlock inline math="\text{Var}(\hat\beta_1)" />.</p>
        <p>(c) Twist: suppose instead <MathBlock inline math="E(\varepsilon\varepsilon^\top) = \Omega" /> with unequal diagonal entries. Which result in (a) survives?</p>
      </div>
    ),
    solution: (
      <div className="space-y-2">
        <p>
          <strong>(a)</strong> Substitute <MathBlock inline math="Y = X\beta + \varepsilon" />:{' '}
          <MathBlock inline math="\hat\beta = (X^\top X)^{-1}X^\top(X\beta + \varepsilon) = \beta + (X^\top X)^{-1}X^\top\varepsilon" />. Let{' '}
          <MathBlock inline math="A = (X^\top X)^{-1}X^\top" />, a fixed matrix. Then <MathBlock inline math="E(\hat\beta) = \beta + A\,E(\varepsilon) = \beta" />, and
        </p>
        <MathBlock math="\text{Cov}(\hat\beta) = E[A\varepsilon\varepsilon^\top A^\top] = A(\sigma^2 I)A^\top = \sigma^2 (X^\top X)^{-1}X^\top X(X^\top X)^{-1} = \sigma^2(X^\top X)^{-1}" />
        <p>
          <strong>(b)</strong> <MathBlock inline math="X^\top X = \begin{pmatrix} n & \sum X_i \\ \sum X_i & \sum X_i^2 \end{pmatrix}" />, with
          determinant <MathBlock inline math="n\sum X_i^2 - (\sum X_i)^2 = nS_{xx}" />. The (2,2) entry of the inverse is{' '}
          <MathBlock inline math="n/(nS_{xx}) = 1/S_{xx}" />, so <MathBlock inline math="\text{Var}(\hat\beta_1) = \sigma^2/S_{xx}" />. The (1,1) entry gives{' '}
          <MathBlock inline math="\sigma^2\sum X_i^2/(nS_{xx})" /> and the off-diagonal gives <MathBlock inline math="-\bar X\sigma^2/S_{xx}" />.
        </p>
        <p>
          <strong>(c)</strong> Unbiasedness used only <MathBlock inline math="E(\varepsilon) = 0" />, so it survives. The covariance becomes{' '}
          <MathBlock inline math="A\Omega A^\top" />, which does not simplify to <MathBlock inline math="\sigma^2(X^\top X)^{-1}" />; the classical
          standard errors are then wrong and robust (sandwich) standard errors are needed (Chapter 17).
        </p>
        <p>Meaning: OLS is centred on the truth under mean-zero errors alone, but its textbook standard errors also need constant, uncorrelated errors.</p>
      </div>
    ),
    answer: 'beta-hat = beta + (XtX)^-1 Xt eps gives E = beta and Cov = sigma^2 (XtX)^-1; the (2,2) entry is 1/Sxx; under heteroskedasticity only unbiasedness survives',
    points: 8,
  },
]
