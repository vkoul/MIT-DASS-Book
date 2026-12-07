import type { Problem } from '../types'
import { MathBlock } from '../../components/content/MathBlock'

// Exam-style problems for Chapter 18 (regression discontinuity, lectures 19-21).
// Numbers are checked in scripts/checks/problems-ch18.mjs.
export const problems: Problem[] = [
  {
    id: 'ch18-p1',
    title: 'Reading the jump from a dummy-shift RD model',
    level: 'core',
    topic: 'Regression discontinuity: the basic model',
    statement: (
      <div>
        <p>
          A hypothetical study of a benefit that starts at age 21 fits{' '}
          <MathBlock inline math="Y_i = \beta_0 + \beta_1 D_{ai} + \beta_2 (a_i - 21) + E_i" />, with{' '}
          <MathBlock inline math="D_{ai} = \mathbf{1}\{a_i \ge 21\}" /> and age in months measured from 21. The estimates are{' '}
          <MathBlock inline math="\hat\beta_0 = 92" />, <MathBlock inline math="\hat\beta_1 = 8" />,{' '}
          <MathBlock inline math="\hat\beta_2 = -0.5" />. Give the estimated jump, and the fitted value just above the cutoff.
        </p>
      </div>
    ),
    solution: (
      <div>
        <p>
          Just below 21 the fitted value approaches <MathBlock inline math="\hat\beta_0 = 92" />; just above it is{' '}
          <MathBlock inline math="\hat\beta_0 + \hat\beta_1 = 100" />. The jump is <MathBlock inline math="\hat\beta_1 = 8" />.
        </p>
        <p>
          Assumption built into this model: the slope in age is the same on both sides. Twelve months above the cutoff the fitted
          value is <MathBlock inline math="100 - 0.5 \times 12 = 94" />, but that number is not part of the RD estimate.
        </p>
        <p>Meaning: the coefficient on the cutoff dummy is the estimated effect for people right at age 21.</p>
      </div>
    ),
    answer: 'Jump = 8; fitted value just above = 100',
    points: 4,
  },
  {
    id: 'ch18-p2',
    title: 'Triangular kernel weights',
    level: 'core',
    topic: 'Regression discontinuity: bandwidth and kernel',
    statement: (
      <div>
        <p>
          With bandwidth <MathBlock inline math="h = 5" /> and triangular weights <MathBlock inline math="w_i = \max(0, 1 - |X_i|/h)" />,
          compute the weights of observations at distance 1, 2, 4, 5 and 6 from the cutoff.
        </p>
      </div>
    ),
    solution: (
      <div>
        <p>
          <MathBlock inline math="1 - 1/5 = 0.8" />, <MathBlock inline math="1 - 2/5 = 0.6" />, <MathBlock inline math="1 - 4/5 = 0.2" />,
          and 0 at distance 5. At distance 6 the formula would be negative, so the weight is 0: the point is outside the window.
        </p>
        <p>Meaning: points close to the cutoff count most, because they are most comparable to units at the cutoff.</p>
      </div>
    ),
    answer: '0.8, 0.6, 0.2, 0, 0',
    points: 4,
  },
  {
    id: 'ch18-p3',
    title: 'Separate lines or a common slope?',
    level: 'exam',
    topic: 'Regression discontinuity: local linear estimation',
    statement: (
      <div>
        <p>
          Hypothetical data, centred running variable X, cutoff 0. Left: (&minus;3, 10), (&minus;2, 11), (&minus;1, 12). Right: (0, 16),
          (1, 18), (2, 20). Use equal weights.
        </p>
        <p>(a) Fit a separate line on each side and compute the RD estimate.</p>
        <p>
          (b) Fit instead <MathBlock inline math="Y = \beta_0 + \beta_1 D + \beta_2 X" /> to all six points. The OLS solution is{' '}
          <MathBlock inline math="\hat\beta_0 = 14, \hat\beta_1 = 2.5, \hat\beta_2 = 1.5" />. Verify that these satisfy the
          normal equation for the constant.
        </p>
        <p>(c) Which estimate would you report, and how does the interacted model <MathBlock inline math="Y = \beta_0 + \beta_1 D + \beta_2 X + \beta_3 D X" /> relate to (a)?</p>
      </div>
    ),
    solution: (
      <div>
        <p>
          (a) Left points lie exactly on <MathBlock inline math="Y = 13 + X" />, so the left intercept is 13. Right points lie on{' '}
          <MathBlock inline math="Y = 16 + 2X" />, intercept 16. The estimate is <MathBlock inline math="16 - 13 = 3" />.
        </p>
        <p>
          (b) The residuals sum to zero: fitted values are 9.5, 11, 12.5 on the left and 16.5, 18, 19.5 on the right; residuals
          0.5, 0, &minus;0.5, &minus;0.5, 0, 0.5, which add to 0. The common-slope jump is 2.5.
        </p>
        <p>
          (c) The slopes clearly differ (1 versus 2). Forcing one slope of 1.5 tilts both lines and moves their meeting point at the
          cutoff, so the jump is misstated: this is the classic mistake of imposing a common slope. Report 3. The interacted model
          reproduces (a) exactly: <MathBlock inline math="\hat\beta_1 = 3" /> and <MathBlock inline math="\hat\beta_3 = 1" />, the
          change in slope.
        </p>
        <p>Meaning: let the curve on each side have its own shape, and read the jump only at the cutoff.</p>
      </div>
    ),
    answer: '(a) 3; (b) 2.5; (c) report 3 (interacted model: beta1 = 3, beta3 = 1)',
    points: 10,
  },
  {
    id: 'ch18-p4',
    title: 'Running case: the scholarship at score 70',
    level: 'exam',
    topic: 'Regression discontinuity: bandwidth sensitivity',
    statement: (
      <div>
        <p>
          In the synthetic Labor Market Study, a scholarship goes to everyone with a test score of 70 or more. Local linear RD
          estimates of the jump in log wage (robust standard errors) are: h = 5: 0.0724 (0.0717), n = 745; h = 10: 0.1446 (0.0537),
          n = 1,437; h = 20: 0.1175 (0.0414), n = 2,550. In the data-generating process the scholarship adds one year of schooling
          (worth 0.08) and has a direct effect of 0.02.
        </p>
        <p>(a) Compute a 95% confidence interval for each bandwidth. Do they contain the true effect?</p>
        <p>(b) Compare the ratio of the standard errors at h = 5 and h = 20 with the square root of the ratio of sample sizes.</p>
        <p>(c) The estimate at h = 10 is furthest from the truth. Is that bias?</p>
        <p>(d) A report reads 0.12 as &ldquo;the return to a year of schooling.&rdquo; What is the right reading?</p>
      </div>
    ),
    solution: (
      <div>
        <p>
          (a) True effect <MathBlock inline math="0.08 \times 1 + 0.02 = 0.10" />. Intervals: h = 5:{' '}
          <MathBlock inline math="0.0724 \pm 1.96(0.0717) = [-0.068, 0.213]" />; h = 10: [0.039, 0.250]; h = 20: [0.036, 0.199]. All
          three contain 0.10.
        </p>
        <p>
          (b) <MathBlock inline math="0.0717/0.0414 \approx 1.73" /> and <MathBlock inline math="\sqrt{2550/745} \approx 1.85" />. Standard
          errors scale roughly with one over the square root of the number of observations used: narrowing the window costs precision.
        </p>
        <p>
          (c) Not necessarily. Its distance from 0.10 (0.045) is less than one standard error. With these SEs the three estimates are
          compatible with each other and with the truth; differences of this size are what sampling noise produces.
        </p>
        <p>
          (d) The classic mistake is to treat the RD jump as the effect of schooling. It is the total effect of the scholarship at the
          cutoff, which works through extra schooling and directly. Only the h = 20 estimate is significant (t &asymp; 2.84).
        </p>
        <p>Meaning: report several bandwidths; the story (a positive effect near 0.1) survives, but the small windows are noisy.</p>
      </div>
    ),
    answer: 'CIs [-0.068, 0.213], [0.039, 0.250], [0.036, 0.199], all contain 0.10; SE ratio 1.73 vs 1.85',
    points: 10,
  },
  {
    id: 'ch18-p5',
    title: 'Is there manipulation at the cutoff?',
    level: 'exam',
    topic: 'Regression discontinuity: validity checks',
    statement: (
      <div>
        <p>
          (a) In the synthetic Labor Market Study, counts of workers by test score are 566 (60&ndash;65), 488 (65&ndash;70), 257
          (70&ndash;75) and 126 (75&ndash;80). A colleague says &ldquo;the count halves at 70, so people avoided the scholarship.&rdquo;
          Test scores are Normal with mean 60 and sd 10. Compute the expected counts out of 3,000 and evaluate the claim.
        </p>
        <p>
          (b) In a different, hypothetical program, one-point bins around a cutoff of 70 have counts 50, 49, 48, 30 (bins 66 to 69), then
          70 (bin 70), 46, 45. What does this pattern suggest?
        </p>
        <p>(c) Name one more check you would run in case (b), and one way to estimate the effect anyway.</p>
      </div>
    ),
    solution: (
      <div>
        <p>
          (a) Expected counts are <MathBlock inline math="3000[\Phi((b-60)/10) - \Phi((a-60)/10)]" />: about 574, 450, 276 and 132. The
          observed counts track this smooth bell shape. A falling density is not a discontinuity in the density. The classic mistake is
          to compare counts on the two sides without a model of how the density would decline anyway.
        </p>
        <p>
          (b) A deficit just below (30 in bin 69) and a heap just above (70 in bin 70, about 1.84 times the average of its neighbours,
          38) is the signature of units pushing themselves over the line. Continuity is in doubt.
        </p>
        <p>
          (c) Check whether predetermined covariates (prior scores, family background) jump at 70. A common workaround is a
          &ldquo;donut&rdquo; RD that drops the bins nearest the cutoff, at the cost of more extrapolation.
        </p>
        <p>Meaning: the density test asks whether the density is smooth at the cutoff, not whether it is flat.</p>
      </div>
    ),
    answer: '(a) Expected 574, 450, 276, 132: no evidence of manipulation; (b) heaping above 70 suggests sorting',
    points: 10,
  },
  {
    id: 'ch18-p6',
    title: 'A nonlinearity that looks like a jump',
    level: 'exam',
    topic: 'Regression discontinuity: functional form',
    statement: (
      <div>
        <p>
          Population setting with no treatment effect: <MathBlock inline math="E[Y \mid X] = 0.5 + X^3" />, X uniform on [&minus;1, 1],
          cutoff 0. Use <MathBlock inline math="E[X^k] = 1/(k+1)" /> for X uniform on [0, 1].
        </p>
        <p>(a) Fit a separate line on each side using all the data (h = 1). What jump do you estimate?</p>
        <p>(b) Repeat with h = 0.5.</p>
        <p>
          (c) With h = 1, fit a quadratic on each side. On [0, 1] the best quadratic approximation to{' '}
          <MathBlock inline math="X^3" /> is <MathBlock inline math="\tfrac{1}{20} - \tfrac{3}{5}X + \tfrac{3}{2}X^2" />. What jump results?
        </p>
      </div>
    ),
    solution: (
      <div>
        <p>
          (a) Right side: slope <MathBlock inline math="Cov(X, X^3)/Var(X) = (1/5 - 1/8)/(1/12) = 0.9" />, intercept{' '}
          <MathBlock inline math="1/4 - 0.9 \times 1/2 = -0.2" />, so the fitted limit is 0.5 &minus; 0.2 = 0.3. The left side is the mirror
          image, limit 0.5 + 0.2 = 0.7. Estimated jump: <MathBlock inline math="0.3 - 0.7 = -0.4" />, although the true jump is 0.
        </p>
        <p>
          (b) The fake jump scales with <MathBlock inline math="h^3" />: <MathBlock inline math="-0.4 \times 0.5^3 = -0.05" />.
        </p>
        <p>
          (c) Right intercept 1/20, left &minus;1/20, so the jump is +0.10: smaller in size, but still not zero, and of the opposite sign.
        </p>
        <p>
          Meaning: curvature can masquerade as a discontinuity. Narrower windows or more flexible fits on each side shrink the error;
          showing how the estimate moves across choices is the honest report.
        </p>
      </div>
    ),
    answer: '(a) -0.4; (b) -0.05; (c) +0.10 (true jump 0)',
    points: 10,
  },
  {
    id: 'ch18-p7',
    title: 'Why the ratio of two jumps is not the return to schooling here',
    level: 'stretch',
    topic: 'Regression discontinuity and instrumental variables (fuzzy logic)',
    statement: (
      <div>
        <p>
          Suppose near the cutoff <MathBlock inline math="Y = \beta S + \gamma D + g(X) + E" /> and{' '}
          <MathBlock inline math="S = \pi D + k(X) + V" />, with <MathBlock inline math="g, k" /> continuous at the cutoff.
        </p>
        <p>(a) Derive the jump in E[Y | X] and the ratio of the jump in Y to the jump in S.</p>
        <p>
          (b) In the running case <MathBlock inline math="\beta = 0.08, \gamma = 0.02, \pi = 1" />. Evaluate the ratio. The data give jumps
          of 0.1446 (log wage) and 0.9623 (schooling) at h = 10. What is their ratio?
        </p>
        <p>(c) If <MathBlock inline math="\pi" /> were 0.5, how large would the error in the ratio be?</p>
      </div>
    ),
    solution: (
      <div>
        <p>
          (a) Continuity removes <MathBlock inline math="g" /> and <MathBlock inline math="k" /> from the jumps. The schooling jump is{' '}
          <MathBlock inline math="\pi" />; the outcome jump is <MathBlock inline math="\beta\pi + \gamma" />. The ratio is{' '}
          <MathBlock inline math="\beta + \gamma/\pi" />.
        </p>
        <p>
          (b) <MathBlock inline math="0.08 + 0.02/1 = 0.10" />, not 0.08. In the data <MathBlock inline math="0.1446/0.9623 \approx 0.150" />,
          further from 0.08 again because of sampling noise in the numerator.
        </p>
        <p>
          (c) The error is <MathBlock inline math="\gamma/\pi = 0.02/0.5 = 0.04" />: a weak first stage magnifies any direct effect.
        </p>
        <p>
          Meaning: the ratio identifies the return to schooling only if crossing the cutoff affects wages through schooling alone (the
          exclusion restriction of Chapter 19).
        </p>
      </div>
    ),
    answer: 'Ratio = beta + gamma/pi = 0.10 (data 0.150); error 0.04 if pi = 0.5',
    points: 8,
  },
]
