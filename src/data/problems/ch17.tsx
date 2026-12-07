import type { Problem } from '../types'
import { MathBlock } from '../../components/content/MathBlock'

// Exam-style problems for Chapter 17 (lectures 19 and 20). Numbers are checked in
// scripts/checks/problems-ch17.mjs.
export const problems: Problem[] = [
  {
    id: 'ch17-p1',
    title: 'A t statistic against a non-zero null',
    level: 'core',
    topic: 'Inference in the linear model: the t-test',
    statement: (
      <div>
        <p>
          A regression reports <MathBlock inline math="\hat\beta_j = 0.8" /> with{' '}
          <MathBlock inline math="SE(\hat\beta_j) = 0.12" />. Compute the t statistic for{' '}
          <MathBlock inline math="H_0: \beta_j = 0.5" /> and say whether you reject at the 5% level (two-sided, large sample).
        </p>
      </div>
    ),
    solution: (
      <div>
        <p>
          The t statistic subtracts the null value, not zero:{' '}
          <MathBlock inline math="T = (\hat\beta_j - c)/SE(\hat\beta_j) = (0.8 - 0.5)/0.12 = 2.5" />.
        </p>
        <p>
          With a large sample the t distribution is close to the standard normal, so the 5% two-sided
          critical value is about 1.96. Since 2.5 &gt; 1.96, reject. The t statistic the software prints
          (0.8/0.12 &asymp; 6.7) tests <MathBlock inline math="\beta_j = 0" />, a different null.
        </p>
        <p>Meaning: the data are hard to reconcile with a true coefficient of 0.5.</p>
      </div>
    ),
    answer: 'T = 2.5; reject at 5%',
    points: 4,
  },
  {
    id: 'ch17-p2',
    title: 'Size and sign of an omitted variable bias',
    level: 'core',
    topic: 'Omitted variable bias formula',
    statement: (
      <div>
        <p>
          In the long model <MathBlock inline math="Y = \beta_0 + \beta_1 X_1 + \beta_2 X_2 + E" />, the true values are{' '}
          <MathBlock inline math="\beta_1 = 0.08" /> and <MathBlock inline math="\beta_2 = 0.10" />. The auxiliary regression of{' '}
          <MathBlock inline math="X_2" /> on <MathBlock inline math="X_1" /> has slope <MathBlock inline math="\delta_1 = 0.30" />.
          What slope <MathBlock inline math="\alpha_1" /> does the short regression of <MathBlock inline math="Y" /> on{' '}
          <MathBlock inline math="X_1" /> alone estimate?
        </p>
      </div>
    ),
    solution: (
      <div>
        <p>
          The omitted variable bias formula is <MathBlock inline math="\alpha_1 - \beta_1 = \delta_1 \beta_2" />. The bias is{' '}
          <MathBlock inline math="0.30 \times 0.10 = 0.03" />, so <MathBlock inline math="\alpha_1 = 0.08 + 0.03 = 0.11" />.
        </p>
        <p>
          Assumption: the long model is the correct linear model, with an error uncorrelated with both regressors. Both
          ingredients are positive, so the bias is upward.
        </p>
        <p>Meaning: the short regression credits <MathBlock inline math="X_1" /> with part of the effect of the omitted variable.</p>
      </div>
    ),
    answer: 'alpha1 = 0.11 (upward bias 0.03)',
    points: 4,
  },
  {
    id: 'ch17-p3',
    title: 'Dummies and an interaction from four cell means',
    level: 'exam',
    topic: 'Dummy variables and interactions',
    statement: (
      <div>
        <p>
          A hypothetical training trial reports mean outcomes by group: women in control 20, women treated 26, men in
          control 24, men treated 27. You run <MathBlock inline math="Y_i = \alpha + \beta D_i + \gamma M_i + \delta M_i D_i + \varepsilon_i" />,
          where <MathBlock inline math="D_i" /> is treatment and <MathBlock inline math="M_i" /> is male.
        </p>
        <p>(a) Find <MathBlock inline math="\hat\alpha, \hat\beta, \hat\gamma, \hat\delta" />.</p>
        <p>(b) Give the mean for men in control and the treatment effect for men, in terms of the coefficients.</p>
        <p>(c) A colleague also adds a female dummy <MathBlock inline math="F_i = 1 - M_i" />. What happens?</p>
        <p>(d) A report says &ldquo;the treatment effect is 6.&rdquo; What is wrong with this reading?</p>
      </div>
    ),
    solution: (
      <div>
        <p>
          (a) The model has four parameters and four cells, so it fits each cell mean exactly. Women in control:{' '}
          <MathBlock inline math="\hat\alpha = 20" />. Women treated: <MathBlock inline math="\hat\alpha + \hat\beta = 26" />, so{' '}
          <MathBlock inline math="\hat\beta = 6" />. Men in control: <MathBlock inline math="\hat\alpha + \hat\gamma = 24" />, so{' '}
          <MathBlock inline math="\hat\gamma = 4" />. Men treated: <MathBlock inline math="20 + 6 + 4 + \hat\delta = 27" />, so{' '}
          <MathBlock inline math="\hat\delta = -3" />.
        </p>
        <p>
          (b) Mean for men in control: <MathBlock inline math="\hat\alpha + \hat\gamma = 24" />. Treatment effect for men:{' '}
          <MathBlock inline math="\hat\beta + \hat\delta = 6 - 3 = 3" />. The interaction <MathBlock inline math="\hat\delta" /> is the
          difference between the effect for men and for women.
        </p>
        <p>
          (c) <MathBlock inline math="M_i + F_i = 1" /> equals the constant column, so the regressors are perfectly collinear and{' '}
          <MathBlock inline math="X^\top X" /> cannot be inverted. Software drops one variable. One category must be the omitted
          (reference) group.
        </p>
        <p>
          (d) The classic mistake is reading a main effect in an interacted model as the overall effect. Here 6 is the effect for
          the reference group (women) only. Men gain 3. With equal cell sizes the average effect would be 4.5.
        </p>
        <p>Meaning: in an interacted model every coefficient is defined relative to the omitted group.</p>
      </div>
    ),
    answer: 'alpha=20, beta=6, gamma=4, delta=-3; men: control mean 24, effect 3',
    points: 10,
  },
  {
    id: 'ch17-p4',
    title: 'Running case: short and long wage regressions',
    level: 'exam',
    topic: 'Omitted variable bias and inference in the linear model',
    statement: (
      <div>
        <p>
          In the synthetic Labor Market Study (3,000 workers), the short regression of log wage on years of schooling gives a slope
          of 0.110 with standard error 0.0041. The long regression adding ability gives a schooling slope of 0.079 (standard error
          0.0048) and an ability coefficient of 0.1111. The regression of ability on schooling has slope 0.2789. The true return to
          schooling in the data-generating process is 0.08.
        </p>
        <p>(a) Compute the omitted variable bias predicted by the formula and compare it with short minus long.</p>
        <p>(b) Compute the t statistic and a 95% confidence interval for the short slope. Does the interval contain 0.08?</p>
        <p>(c) &ldquo;The short slope has t = 27, so it is a reliable estimate of the return to schooling.&rdquo; Evaluate.</p>
        <p>(d) Why could you not do part (a) with real data?</p>
      </div>
    ),
    solution: (
      <div>
        <p>
          (a) <MathBlock inline math="\delta_1 \beta_2 = 0.2789 \times 0.1111 = 0.0310" />. Short minus long is{' '}
          <MathBlock inline math="0.110 - 0.079 = 0.031" />. They agree: in a sample the formula is an exact algebraic identity for OLS
          fits, not an approximation.
        </p>
        <p>
          (b) <MathBlock inline math="T = 0.110/0.0041 \approx 26.8" />. The interval is{' '}
          <MathBlock inline math="0.110 \pm 1.96 \times 0.0041 = [0.102, 0.118]" />. It does not contain 0.08. The long-regression
          interval, <MathBlock inline math="0.079 \pm 1.96 \times 0.0048 = [0.070, 0.088]" />, does.
        </p>
        <p>
          (c) This is the classic mistake of confusing precision with unbiasedness. The standard error measures sampling noise
          around the short-regression estimand <MathBlock inline math="\alpha_1" />, not around the causal return. A large sample makes
          the interval tight around the wrong number.
        </p>
        <p>
          (d) Ability is normally unobserved. The dataset includes it for teaching only. In real work you sign the bias by
          argument: ability likely raises wages (<MathBlock inline math="\beta_2 > 0" />) and is positively related to schooling
          (<MathBlock inline math="\delta_1 > 0" />), so the short slope is likely too high.
        </p>
        <p>Meaning: the short regression overstates the return by about 3 log points, and no amount of data fixes that.</p>
      </div>
    ),
    answer: 'Bias 0.031 = 0.110 - 0.079; t = 26.8; CI [0.102, 0.118] excludes 0.08',
    points: 10,
  },
  {
    id: 'ch17-p5',
    title: 'Testing a linear combination of coefficients',
    level: 'exam',
    topic: 'Inference in the linear model: H0: R beta = c, t and F',
    statement: (
      <div>
        <p>
          A wage regression gives <MathBlock inline math="\hat\beta_1 = 0.08" /> (schooling) and{' '}
          <MathBlock inline math="\hat\beta_2 = 0.03" /> (experience), with estimated{' '}
          <MathBlock inline math="\widehat{Var}(\hat\beta_1) = 0.0004" />, <MathBlock inline math="\widehat{Var}(\hat\beta_2) = 0.0001" />,
          and <MathBlock inline math="\widehat{Cov}(\hat\beta_1, \hat\beta_2) = -0.0001" />.
        </p>
        <p>(a) Write <MathBlock inline math="H_0: \beta_1 = 2\beta_2" /> as <MathBlock inline math="R\beta = c" /> (coefficients ordered intercept, schooling, experience).</p>
        <p>(b) Compute the t statistic for this hypothesis.</p>
        <p>(c) What is the F statistic for the same single restriction?</p>
        <p>(d) Test <MathBlock inline math="H_0: \beta_1 \le 0" /> against <MathBlock inline math="H_A: \beta_1 > 0" />. Why must this be a t test?</p>
      </div>
    ),
    solution: (
      <div>
        <p>(a) <MathBlock inline math="R = (0, 1, -2)" /> and <MathBlock inline math="c = 0" />.</p>
        <p>
          (b) <MathBlock inline math="R\hat\beta = 0.08 - 2(0.03) = 0.02" />. Its variance is{' '}
          <MathBlock inline math="R\,\widehat{V}\,R^\top = 0.0004 + 4(0.0001) - 4(-0.0001) = 0.0012" />, so{' '}
          <MathBlock inline math="SE = \sqrt{0.0012} \approx 0.0346" /> and <MathBlock inline math="T = 0.02/0.0346 \approx 0.58" />. Do not
          reject. A common slip is to drop the covariance term, which gives variance 0.0008 and T = 0.71.
        </p>
        <p>(c) For one restriction <MathBlock inline math="F = T^2 = 1/3 \approx 0.33" />, and the F critical value is the square of the t critical value, so the two tests agree.</p>
        <p>
          (d) <MathBlock inline math="T = 0.08/\sqrt{0.0004} = 4" />. Compare with the one-sided 5% critical value, about 1.645, and
          reject. F squares the statistic and loses its sign, so it cannot tell a positive from a negative deviation: one-sided
          tests need t.
        </p>
        <p>Meaning: the data are consistent with schooling being worth two years of experience, and clearly show a positive return.</p>
      </div>
    ),
    answer: 'R = (0,1,-2); T = 0.58; F = 0.33; one-sided T = 4, reject',
    points: 10,
  },
  {
    id: 'ch17-p6',
    title: 'Functional form: logs, bins and a difference in differences',
    level: 'exam',
    topic: 'Functional form and dummy variables',
    statement: (
      <div>
        <p>(a) In <MathBlock inline math="\log Y_i = \beta_0 + 0.07 S_i + \varepsilon_i" />, interpret 0.07, and give the exact percentage change for one more year.</p>
        <p>(b) In <MathBlock inline math="\log Y_i = \beta_0 + 0.4 \log X_i + \varepsilon_i" />, what happens to Y when X rises by 10%?</p>
        <p>
          (c) Five observations have X in bin 1 with Y = 4, 6 and X in bin 2 with Y = 7, 9, 11. You regress Y on the two bin dummies
          with no intercept. What are the coefficients, and why is there no intercept?
        </p>
        <p>
          (d) Hypothetical mean schooling: high-program regions, young cohort 9.0 and old cohort 8.0; low-program regions, young 9.5
          and old 8.8. Compute the difference in differences and state the assumption that makes it causal.
        </p>
      </div>
    ),
    solution: (
      <div>
        <p>
          (a) One more year raises Y by about 7%. Exactly, <MathBlock inline math="100(e^{0.07} - 1) \approx 7.25\%" />. The
          approximation <MathBlock inline math="100\beta" /> is good for small coefficients.
        </p>
        <p>
          (b) 0.4 is an elasticity: Y rises by about 4%. Exactly, <MathBlock inline math="100(1.1^{0.4} - 1) \approx 3.89\%" />.
        </p>
        <p>
          (c) With a full set of bin dummies and no intercept, each coefficient is the bin mean: 5 and 9. The dummies add to 1 for
          every observation, so adding an intercept would make the columns collinear (the dummy trap).
        </p>
        <p>
          (d) <MathBlock inline math="(9.0 - 8.0) - (9.5 - 8.8) = 1.0 - 0.7 = 0.3" /> years. The assumption is parallel trends: without
          the program, the gap between the regions would have stayed the same across cohorts. The old cohort, too old to benefit,
          measures that baseline gap.
        </p>
        <p>Meaning: each transformation changes what a coefficient means, so the units must be reported with the estimate.</p>
      </div>
    ),
    answer: '(a) 7.25%; (b) 3.89%; (c) 5 and 9; (d) 0.3 years',
    points: 10,
  },
  {
    id: 'ch17-p7',
    title: 'Deriving OVB, and when the short regression is the right one',
    level: 'stretch',
    topic: 'Omitted variable bias formula (derivation) and bad controls',
    statement: (
      <div>
        <p>
          (a) Starting from <MathBlock inline math="\alpha_1 = Cov(Y, X_1)/Var(X_1)" /> and the long model, derive{' '}
          <MathBlock inline math="\alpha_1 = \beta_1 + \delta_1 \beta_2" />.
        </p>
        <p>
          (b) Now suppose <MathBlock inline math="X_2" /> is caused by <MathBlock inline math="X_1" />:{' '}
          <MathBlock inline math="X_2 = 0.2 X_1 + u" /> with <MathBlock inline math="u" /> independent of <MathBlock inline math="X_1" />,
          and <MathBlock inline math="Y = 0.05 X_1 + 0.5 X_2 + E" />. What does the short regression estimate, and is that &ldquo;biased&rdquo;?
        </p>
      </div>
    ),
    solution: (
      <div>
        <p>
          (a) Substitute: <MathBlock inline math="Cov(Y, X_1) = \beta_1 Var(X_1) + \beta_2 Cov(X_2, X_1) + Cov(E, X_1)" />. The last term is
          zero by the long-model assumption. Divide by <MathBlock inline math="Var(X_1)" /> and note that{' '}
          <MathBlock inline math="Cov(X_2, X_1)/Var(X_1) = \delta_1" />, the auxiliary slope.
        </p>
        <p>
          (b) Here <MathBlock inline math="\delta_1 = 0.2" />, so <MathBlock inline math="\alpha_1 = 0.05 + 0.2 \times 0.5 = 0.15" />.
          Changing <MathBlock inline math="X_1" /> by one unit raises Y directly by 0.05 and through <MathBlock inline math="X_2" /> by 0.1:
          the total effect is 0.15. The short regression estimates the total effect without bias, and the long regression estimates
          the direct effect 0.05. The OVB formula is algebra; whether the difference is a bias depends on the estimand. Here{' '}
          <MathBlock inline math="X_2" /> is a mediator, a bad control for the total effect.
        </p>
        <p>Meaning: choose controls by the causal question, then use the formula to read the gap between models.</p>
      </div>
    ),
    answer: 'alpha1 = 0.15 = total effect; the long model gives the direct effect 0.05',
    points: 8,
  },
]
