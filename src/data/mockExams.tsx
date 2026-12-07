import type { Problem } from './types'
import { MathBlock } from '../components/content/MathBlock'

// Two cumulative mock final exams for the companion textbook. Independently authored:
// original problems, not taken from MIT homework or exams. Numbers that come from the
// running datasets are SYNTHETIC (generated with a known data-generating process).
// Every numeric answer is verified in scripts/checks/mock-exams.mjs.

export interface MockExam {
  id: string
  title: string
  durationMinutes: number
  instructions: string
  problems: Problem[]
}

const instructions =
  'Closed book. You may use one double-sided sheet of notes and a calculator. 180 minutes, 100 points. ' +
  'Show your work: most credit is for the setup and the reasoning, not the final number. ' +
  'Use z(0.975) = 1.96 and z(0.80) = 0.84 unless a part says otherwise; a table of the standard normal CDF is allowed. ' +
  'Numbers labelled as coming from the Riverton, Reading Boost or Labor Market datasets are synthetic. ' +
  'Work each problem on paper before opening its solution.'

// ---------------------------------------------------------------- Mock exam 1
const exam1: Problem[] = [
  {
    id: 'm1-p1',
    title: 'A two-step eligibility screen',
    level: 'exam',
    topic: 'Conditional probability and Bayes’ rule',
    points: 8,
    statement: (
      <>
        <p>
          A cash-transfer program screens households with a quick asset test. In the population, 20% of
          households are truly eligible (event <MathBlock inline math="E" />). The test is positive
          (event <MathBlock inline math="T" />) for 90% of eligible households and for 15% of ineligible ones.
        </p>
        <p><strong>(a)</strong> What share of households test positive?</p>
        <p><strong>(b)</strong> A household tests positive. What is the probability it is eligible?</p>
        <p>
          <strong>(c)</strong> The program re-tests every household with a second, conditionally independent test with
          the same accuracy (independent given eligibility status). What is the probability a household that is
          positive on both tests is eligible?
        </p>
        <p>
          <strong>(d)</strong> Are the two test results independent events in the population? Explain in one or two
          sentences.
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          <strong>(a)</strong> Law of total probability over the partition <MathBlock inline math="\{E, E^c\}" />:
        </p>
        <MathBlock math="P(T) = P(T\mid E)P(E) + P(T\mid E^c)P(E^c) = 0.9(0.2) + 0.15(0.8) = 0.18 + 0.12 = 0.30." />
        <p><strong>(b)</strong> Bayes’ rule:</p>
        <MathBlock math="P(E\mid T) = \frac{P(T\mid E)P(E)}{P(T)} = \frac{0.18}{0.30} = 0.60." />
        <p>
          A test that is right 90% of the time for the eligible still leaves 40% of positives ineligible, because
          ineligible households are four times as common. Forgetting the base rate (answering 0.9) is the classic mistake.
        </p>
        <p>
          <strong>(c)</strong> Conditional independence given status means <MathBlock inline math="P(T_1T_2\mid E) = 0.9^2 = 0.81" /> and{' '}
          <MathBlock inline math="P(T_1T_2\mid E^c) = 0.15^2 = 0.0225" />. Then
        </p>
        <MathBlock math="P(E\mid T_1T_2) = \frac{0.81(0.2)}{0.81(0.2) + 0.0225(0.8)} = \frac{0.162}{0.162+0.018} = 0.90." />
        <p>
          Equivalently, update the prior 0.2 to 0.6 after the first test, then use 0.6 as the new prior for the second.
        </p>
        <p>
          <strong>(d)</strong> No. <MathBlock inline math="P(T_1T_2) = 0.162 + 0.018 = 0.18" />, while{' '}
          <MathBlock inline math="P(T_1)P(T_2) = 0.3^2 = 0.09" />. A first positive raises the chance the household is
          eligible, which raises the chance of a second positive. Independence given a third variable does not imply
          independence unconditionally.
        </p>
      </>
    ),
    answer: '(a) 0.30; (b) 0.60; (c) 0.90; (d) no: P(both positive) = 0.18 ≠ 0.09',
  },
  {
    id: 'm1-p2',
    title: 'A joint density on a triangle',
    level: 'exam',
    topic: 'Joint, marginal and conditional distributions',
    points: 10,
    statement: (
      <>
        <p>Let <MathBlock inline math="X" /> and <MathBlock inline math="Y" /> have joint PDF</p>
        <MathBlock math="f_{XY}(x,y) = \begin{cases} c\,x & 0 < y < x < 1 \\ 0 & \text{otherwise.} \end{cases}" />
        <p><strong>(a)</strong> Sketch the support and find <MathBlock inline math="c" />.</p>
        <p><strong>(b)</strong> Find the marginal PDFs <MathBlock inline math="f_X(x)" /> and <MathBlock inline math="f_Y(y)" />.</p>
        <p>
          <strong>(c)</strong> Find the conditional PDF <MathBlock inline math="f_{Y\mid X}(y\mid x)" /> and{' '}
          <MathBlock inline math="E[Y\mid X=x]" />. Use the law of iterated expectations to find{' '}
          <MathBlock inline math="E[Y]" />.
        </p>
        <p>
          <strong>(d)</strong> Compute <MathBlock inline math="P(Y > 1/2)" /> and{' '}
          <MathBlock inline math="\operatorname{Cov}(X,Y)" />. Are <MathBlock inline math="X" /> and{' '}
          <MathBlock inline math="Y" /> independent?
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          <strong>(a)</strong> The support is the triangle below the 45-degree line inside the unit square. Integrate
          over <MathBlock inline math="y" /> first (from 0 to <MathBlock inline math="x" />):
        </p>
        <MathBlock math="1 = \int_0^1\!\int_0^x c\,x\,dy\,dx = c\int_0^1 x^2\,dx = \frac{c}{3} \;\Rightarrow\; c = 3." />
        <p><strong>(b)</strong> Integrate out the other variable, keeping the limits set by the support:</p>
        <MathBlock math="f_X(x) = \int_0^x 3x\,dy = 3x^2,\; 0<x<1; \qquad f_Y(y) = \int_y^1 3x\,dx = \tfrac{3}{2}(1-y^2),\; 0<y<1." />
        <p>Each integrates to 1, a useful check.</p>
        <p><strong>(c)</strong> Divide the joint by the marginal of the conditioning variable:</p>
        <MathBlock math="f_{Y\mid X}(y\mid x) = \frac{3x}{3x^2} = \frac{1}{x}, \quad 0<y<x." />
        <p>
          Given <MathBlock inline math="X=x" />, <MathBlock inline math="Y" /> is uniform on{' '}
          <MathBlock inline math="(0,x)" />, so <MathBlock inline math="E[Y\mid X=x] = x/2" />. With{' '}
          <MathBlock inline math="E[X] = \int_0^1 3x^3dx = 3/4" />:
        </p>
        <MathBlock math="E[Y] = E\big[E[Y\mid X]\big] = E[X]/2 = 3/8." />
        <p>
          (Direct check: <MathBlock inline math="\int_0^1 y\cdot\tfrac32(1-y^2)dy = \tfrac32(\tfrac12-\tfrac14) = 3/8" />.)
        </p>
        <p><strong>(d)</strong> From the marginal of <MathBlock inline math="Y" />:</p>
        <MathBlock math="P(Y>1/2) = \int_{1/2}^1 \tfrac32(1-y^2)\,dy = \tfrac32\Big[\tfrac12 - \tfrac{1 - 1/8}{3}\Big] = \tfrac32\cdot\tfrac{5}{24} = \tfrac{5}{16}." />
        <p>
          For the covariance, iterate again: <MathBlock inline math="E[XY] = E[X\,E[Y\mid X]] = E[X^2]/2" /> with{' '}
          <MathBlock inline math="E[X^2] = \int_0^1 3x^4dx = 3/5" />, so <MathBlock inline math="E[XY] = 3/10" /> and
        </p>
        <MathBlock math="\operatorname{Cov}(X,Y) = \tfrac{3}{10} - \tfrac34\cdot\tfrac38 = \tfrac{3}{160} \approx 0.019." />
        <p>
          Not independent: the support is not a rectangle (for example <MathBlock inline math="f_{XY}(0.2, 0.5) = 0" /> while
          both marginals are positive there), and the conditional distribution of <MathBlock inline math="Y" /> changes
          with <MathBlock inline math="x" />. A nonzero covariance confirms it, but a zero covariance would not have
          proved independence.
        </p>
      </>
    ),
    answer: 'c = 3; f_X = 3x², f_Y = 1.5(1 − y²); Y | X = x is U(0, x), E[Y] = 3/8; P(Y > 1/2) = 5/16; Cov = 3/160; not independent',
  },
  {
    id: 'm1-p3',
    title: 'Discounting a random waiting time',
    level: 'exam',
    topic: 'Functions of random variables',
    points: 8,
    statement: (
      <>
        <p>
          The time (in years) until a job seeker finds work is <MathBlock inline math="X \sim \text{Exponential}(\lambda=2)" />,
          with PDF <MathBlock inline math="f_X(x) = 2e^{-2x}" /> for <MathBlock inline math="x \ge 0" />. The present
          value of one unit of income received at the job start, at a continuous discount rate of 1, is{' '}
          <MathBlock inline math="Y = e^{-X}" />.
        </p>
        <p><strong>(a)</strong> What is the support of <MathBlock inline math="Y" />? Find the CDF and PDF of <MathBlock inline math="Y" /> by the CDF method.</p>
        <p>
          <strong>(b)</strong> Compute <MathBlock inline math="E[Y]" /> and compare it with{' '}
          <MathBlock inline math="e^{-E[X]}" />. Which is larger, and why must it be?
        </p>
        <p>
          <strong>(c)</strong> Two job seekers search independently, each with this waiting time. Find the
          distribution of the waiting time until the first of them finds work, its mean, and the probability that
          neither has found work after one year.
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          <strong>(a)</strong> As <MathBlock inline math="x" /> runs over <MathBlock inline math="[0,\infty)" />,{' '}
          <MathBlock inline math="e^{-x}" /> runs over <MathBlock inline math="(0,1]" />: the induced support. For{' '}
          <MathBlock inline math="0<y\le 1" />, the event <MathBlock inline math="\{e^{-X}\le y\}" /> is the event{' '}
          <MathBlock inline math="\{X \ge -\ln y\}" /> (the function is decreasing, so the inequality flips):
        </p>
        <MathBlock math="F_Y(y) = P(X \ge -\ln y) = e^{-2(-\ln y)} = y^2, \qquad f_Y(y) = \frac{dF_Y}{dy} = 2y, \quad 0<y\le 1." />
        <p>
          <strong>(b)</strong> <MathBlock inline math="E[Y] = \int_0^1 y\cdot 2y\,dy = 2/3 \approx 0.667" />. Since{' '}
          <MathBlock inline math="E[X] = 1/\lambda = 1/2" />, <MathBlock inline math="e^{-E[X]} = e^{-0.5} \approx 0.607" />.
          The function <MathBlock inline math="g(x)=e^{-x}" /> is convex, so Jensen’s inequality gives{' '}
          <MathBlock inline math="E[g(X)] \ge g(E[X])" />. Plugging the mean into a nonlinear function is the classic mistake:
          uncertainty about the waiting time raises the expected present value here.
        </p>
        <p>
          <strong>(c)</strong> Let <MathBlock inline math="M = \min(X_1,X_2)" />. By independence,
        </p>
        <MathBlock math="P(M > m) = P(X_1>m)P(X_2>m) = e^{-2m}e^{-2m} = e^{-4m}," />
        <p>
          so <MathBlock inline math="M \sim \text{Exponential}(4)" /> with mean <MathBlock inline math="1/4" /> year (3 months).
          Neither has found work after one year with probability <MathBlock inline math="P(M>1) = e^{-4} \approx 0.018" />.
          Rates of independent exponential clocks add.
        </p>
      </>
    ),
    answer: 'Support (0, 1]; F_Y = y², f_Y = 2y; E[Y] = 2/3 > e^(−1/2) ≈ 0.607 (Jensen, convex); min ~ Exp(4), mean 1/4, P(M > 1) = e^(−4) ≈ 0.018',
  },
  {
    id: 'm1-p4',
    title: 'Earnings, transfers, and the law of total variance',
    level: 'exam',
    topic: 'Moments: variance of sums and the law of total variance',
    points: 9,
    statement: (
      <>
        <p>
          A household’s monthly earnings <MathBlock inline math="A" /> have mean 500 and standard deviation 200;
          its transfers <MathBlock inline math="B" /> have mean 100 and standard deviation 50; and{' '}
          <MathBlock inline math="\operatorname{Corr}(A,B) = -0.4" /> (transfers are targeted at poorer households).
        </p>
        <p><strong>(a)</strong> Find the mean and standard deviation of total income <MathBlock inline math="A+B" />.</p>
        <p>
          <strong>(b)</strong> Earnings are taxed at 10% and transfers are untaxed. Find the variance of after-tax
          income <MathBlock inline math="0.9A + B" />, and <MathBlock inline math="\operatorname{Cov}(A, A+B)" />.
        </p>
        <p>
          <strong>(c)</strong> In a different region, 40% of households are urban, with income mean 1,200 and standard
          deviation 500; rural households have mean 600 and standard deviation 300. Find the mean and standard
          deviation of income across the region, and the share of the variance that is between the urban and rural
          groups.
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          <strong>(a)</strong> <MathBlock inline math="E[A+B] = 600" />. The covariance is{' '}
          <MathBlock inline math="\rho\,\sigma_A\sigma_B = -0.4(200)(50) = -4000" />, so
        </p>
        <MathBlock math="\operatorname{Var}(A+B) = 200^2 + 50^2 + 2(-4000) = 40000 + 2500 - 8000 = 34500," />
        <p>and the standard deviation is <MathBlock inline math="\sqrt{34500} \approx 185.7" />. Negative correlation makes total income less variable than earnings alone.</p>
        <p><strong>(b)</strong> Using <MathBlock inline math="\operatorname{Var}(aA+bB) = a^2\operatorname{Var}A + b^2\operatorname{Var}B + 2ab\operatorname{Cov}(A,B)" />:</p>
        <MathBlock math="\operatorname{Var}(0.9A+B) = 0.81(40000) + 2500 + 2(0.9)(-4000) = 32400 + 2500 - 7200 = 27700." />
        <p>
          Covariance is bilinear: <MathBlock inline math="\operatorname{Cov}(A, A+B) = \operatorname{Var}A + \operatorname{Cov}(A,B) = 40000 - 4000 = 36000" />.
        </p>
        <p>
          <strong>(c)</strong> Law of iterated expectations: <MathBlock inline math="E[Y] = 0.4(1200) + 0.6(600) = 840" />.
          Law of total variance, <MathBlock inline math="\operatorname{Var}(Y) = E[\operatorname{Var}(Y\mid G)] + \operatorname{Var}(E[Y\mid G])" />:
        </p>
        <MathBlock math="E[\operatorname{Var}(Y\mid G)] = 0.4(500^2) + 0.6(300^2) = 100000 + 54000 = 154000," />
        <MathBlock math="\operatorname{Var}(E[Y\mid G]) = 0.4(1200-840)^2 + 0.6(600-840)^2 = 51840 + 34560 = 86400." />
        <p>
          Total variance 240,400, standard deviation <MathBlock inline math="\approx 490.3" />. The between-group share is{' '}
          <MathBlock inline math="86400/240400 \approx 0.36" />. Averaging the two standard deviations (the classic
          mistake) ignores the spread between the group means.
        </p>
      </>
    ),
    answer: '(a) mean 600, sd ≈ 185.7 (variance 34,500); (b) variance 27,700, Cov = 36,000; (c) mean 840, sd ≈ 490.3 (variance 240,400), between share ≈ 0.36',
  },
  {
    id: 'm1-p5',
    title: 'Clinic visits: Poisson, the CLT, and overdispersion',
    level: 'exam',
    topic: 'Special distributions and the central limit theorem',
    points: 9,
    statement: (
      <>
        <p>
          Suppose the number of clinic visits a household makes in a year is{' '}
          <MathBlock inline math="X \sim \text{Poisson}(1.5)" />, independently across households.
        </p>
        <p>
          <strong>(a)</strong> Find <MathBlock inline math="P(X=0)" /> and <MathBlock inline math="P(X \ge 2)" />.
        </p>
        <p>
          <strong>(b)</strong> A survey samples 100 households. Use the CLT to approximate the probability that the
          sample mean <MathBlock inline math="\bar X_{100}" /> exceeds 1.7. What is the exact distribution of the
          total number of visits?
        </p>
        <p>
          <strong>(c)</strong> In the synthetic Riverton survey, clinic visits have mean 1.73 and variance 2.82. What does this
          say about the Poisson model? Redo the approximation in (b) using a mean of 1.5 but a variance of 2.82 per
          household, and explain which answer you would trust.
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          <strong>(a)</strong> <MathBlock inline math="P(X=k) = e^{-\lambda}\lambda^k/k!" />, so{' '}
          <MathBlock inline math="P(X=0) = e^{-1.5} \approx 0.223" /> and
        </p>
        <MathBlock math="P(X\ge 2) = 1 - e^{-1.5}(1 + 1.5) \approx 1 - 0.558 = 0.442." />
        <p>
          <strong>(b)</strong> <MathBlock inline math="E[\bar X] = 1.5" /> and{' '}
          <MathBlock inline math="\operatorname{Var}(\bar X) = \lambda/n = 1.5/100 = 0.015" /> (for a Poisson the variance
          equals the mean). By the CLT,
        </p>
        <MathBlock math="P(\bar X > 1.7) \approx P\Big(Z > \frac{1.7 - 1.5}{\sqrt{0.015}}\Big) = P(Z > 1.633) \approx 0.051." />
        <p>
          The total is exactly <MathBlock inline math="\text{Poisson}(150)" /> (sums of independent Poissons are Poisson,
          rates add); the exact tail <MathBlock inline math="P(S\ge 171)" /> is about 0.049, so the normal approximation is close.
        </p>
        <p>
          <strong>(c)</strong> A Poisson has variance equal to its mean; here the variance is about 1.6 times the mean,
          so visits are <em>overdispersed</em> (some households are much sicker than others: a mixture of Poissons). The
          CLT does not need the Poisson model, only a finite variance:
        </p>
        <MathBlock math="P(\bar X > 1.7) \approx P\Big(Z > \frac{0.2}{\sqrt{2.82/100}}\Big) = P(Z > 1.191) \approx 0.117." />
        <p>
          Trust this one: using the Poisson variance understates the sampling variability of the mean by a factor of
          about 1.9 in variance, which would make a test reject too often.
        </p>
      </>
    ),
    answer: '(a) 0.223 and 0.442; (b) ≈ 0.051 (total ~ Poisson(150)); (c) overdispersed; ≈ 0.117 with the observed variance',
  },
  {
    id: 'm1-p6',
    title: 'Two estimators of the top of a uniform',
    level: 'stretch',
    topic: 'Estimators: bias, variance, mean squared error, consistency',
    points: 10,
    statement: (
      <>
        <p>
          <MathBlock inline math="X_1,\dots,X_n" /> are i.i.d. <MathBlock inline math="U[0,\theta]" />. Consider{' '}
          <MathBlock inline math="\hat\theta_1 = 2\bar X_n" /> and <MathBlock inline math="\hat\theta_2 = \max_i X_i" />.
        </p>
        <p><strong>(a)</strong> Show <MathBlock inline math="\hat\theta_1" /> is unbiased and find its variance.</p>
        <p>
          <strong>(b)</strong> Find the CDF and mean of <MathBlock inline math="\hat\theta_2" />, its bias, and a
          rescaled version <MathBlock inline math="\hat\theta_3" /> that is unbiased. You may use{' '}
          <MathBlock inline math="\operatorname{Var}(\hat\theta_2) = \frac{n\theta^2}{(n+1)^2(n+2)}" />.
        </p>
        <p>
          <strong>(c)</strong> For <MathBlock inline math="n = 5" /> and <MathBlock inline math="\theta = 10" />, compute
          the MSE of all three estimators. Which would you use?
        </p>
        <p>
          <strong>(d)</strong> Evaluate the three estimators on the sample 2, 7, 4, 9, 3. Is any of them inconsistent?
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          <strong>(a)</strong> <MathBlock inline math="E[X_i] = \theta/2" /> and <MathBlock inline math="\operatorname{Var}(X_i) = \theta^2/12" />, so{' '}
          <MathBlock inline math="E[2\bar X] = \theta" /> and
        </p>
        <MathBlock math="\operatorname{Var}(2\bar X) = 4\cdot\frac{\theta^2}{12n} = \frac{\theta^2}{3n}." />
        <p>
          <strong>(b)</strong> By independence, <MathBlock inline math="F_{\max}(t) = P(\text{all } X_i \le t) = (t/\theta)^n" /> on{' '}
          <MathBlock inline math="[0,\theta]" />, with density <MathBlock inline math="n t^{n-1}/\theta^n" />. Then
        </p>
        <MathBlock math="E[\hat\theta_2] = \int_0^\theta t\cdot\frac{n t^{n-1}}{\theta^n}dt = \frac{n}{n+1}\theta, \qquad \text{bias} = -\frac{\theta}{n+1}." />
        <p>
          The maximum can never exceed <MathBlock inline math="\theta" />, so it is biased down. The unbiased rescaling is{' '}
          <MathBlock inline math="\hat\theta_3 = \frac{n+1}{n}\max_i X_i" />, with variance{' '}
          <MathBlock inline math="\frac{(n+1)^2}{n^2}\operatorname{Var}(\hat\theta_2) = \frac{\theta^2}{n(n+2)}" />.
        </p>
        <p>
          <strong>(c)</strong> MSE = variance + bias². With <MathBlock inline math="n=5, \theta=10" />:
        </p>
        <MathBlock math="\text{MSE}(\hat\theta_1) = \frac{100}{15} \approx 6.67,\quad \text{MSE}(\hat\theta_2) = \frac{5(100)}{36\cdot 7} + \Big(\frac{10}{6}\Big)^2 = \frac{2\theta^2}{(n+1)(n+2)} \approx 4.76,\quad \text{MSE}(\hat\theta_3) = \frac{100}{35} \approx 2.86." />
        <p>
          Use <MathBlock inline math="\hat\theta_3" />: unbiased and with the smallest MSE. The biased maximum still beats
          the unbiased <MathBlock inline math="2\bar X" />, a reminder that unbiasedness alone is not the criterion.
        </p>
        <p>
          <strong>(d)</strong> <MathBlock inline math="\bar x = 5" />, so <MathBlock inline math="\hat\theta_1 = 10" />;{' '}
          <MathBlock inline math="\hat\theta_2 = 9" />; <MathBlock inline math="\hat\theta_3 = 1.2(9) = 10.8" />. All
          three are consistent: their MSE goes to 0 as <MathBlock inline math="n\to\infty" /> (the bias of the maximum
          vanishes at rate <MathBlock inline math="1/n" />). Note that <MathBlock inline math="\hat\theta_1" /> can even
          fall below the largest observation, which is impossible for the true <MathBlock inline math="\theta" />.
        </p>
      </>
    ),
    answer: 'Var(2X̄) = θ²/(3n); E[max] = nθ/(n+1), unbiased (n+1)/n·max; MSEs at n = 5, θ = 10: 6.67, 4.76, 2.86; sample: 10, 9, 10.8; all consistent',
  },
  {
    id: 'm1-p7',
    title: 'Mean income: interval, test, power and sample size',
    level: 'exam',
    topic: 'Confidence intervals, hypothesis testing and power',
    points: 11,
    statement: (
      <>
        <p>
          A random sample of <MathBlock inline math="n = 400" /> households has mean monthly income{' '}
          <MathBlock inline math="\bar x = 850" /> and sample standard deviation <MathBlock inline math="s = 570" /> (numbers
          in the spirit of the synthetic Riverton survey). Treat <MathBlock inline math="s" /> as the true{' '}
          <MathBlock inline math="\sigma" /> and use the normal approximation.
        </p>
        <p><strong>(a)</strong> Construct a 95% confidence interval for the mean <MathBlock inline math="\mu" />. Interpret it correctly.</p>
        <p>
          <strong>(b)</strong> Test <MathBlock inline math="H_0:\mu = 800" /> against <MathBlock inline math="H_1:\mu\ne 800" /> at
          the 5% level. Report the test statistic, the p-value and your decision.
        </p>
        <p>
          <strong>(c)</strong> If the true mean were 880, what is the power of the test in (b)?
        </p>
        <p>
          <strong>(d)</strong> How large a sample is needed to have 80% power against a true mean 50 above the null
          (5% two-sided)?
        </p>
        <p>
          <strong>(e)</strong> The income distribution is strongly right-skewed. Why is the normal approximation still
          reasonable here, and what would make you worry?
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          <strong>(a)</strong> <MathBlock inline math="\text{SE} = s/\sqrt n = 570/20 = 28.5" />, so
        </p>
        <MathBlock math="850 \pm 1.96(28.5) = 850 \pm 55.9 = [794.1,\ 905.9]." />
        <p>
          Interpretation: the procedure produces intervals that cover the true <MathBlock inline math="\mu" /> in 95% of
          repeated samples. It is not a 95% probability statement about this fixed interval (the classic misreading),
          and it says nothing about where 95% of household incomes lie.
        </p>
        <p><strong>(b)</strong></p>
        <MathBlock math="z = \frac{850 - 800}{28.5} = 1.754, \qquad p = 2\big(1 - \Phi(1.754)\big) \approx 0.079." />
        <p>
          Since <MathBlock inline math="|z| < 1.96" /> (equivalently 800 is inside the interval in (a)), we do not reject{' '}
          <MathBlock inline math="H_0" /> at 5%. Failing to reject is not evidence that <MathBlock inline math="\mu = 800" />.
        </p>
        <p>
          <strong>(c)</strong> We reject when <MathBlock inline math="|\bar X - 800| > 1.96(28.5)" />. If{' '}
          <MathBlock inline math="\mu = 880" />, the statistic is centred at <MathBlock inline math="\delta = 80/28.5 = 2.807" />:
        </p>
        <MathBlock math="\text{power} = \Phi(\delta - 1.96) + \Phi(-1.96 - \delta) = \Phi(0.847) + \Phi(-4.77) \approx 0.80." />
        <p><strong>(d)</strong> Set the MDE equal to 50:</p>
        <MathBlock math="n = \Big(\frac{(z_{0.975} + z_{0.80})\,\sigma}{\Delta}\Big)^2 = \Big(\frac{(1.96 + 0.8416)(570)}{50}\Big)^2 \approx 1020.04 \;\Rightarrow\; n = 1021." />
        <p>
          (With the rounded 0.84 you get about 1019; any answer near 1,020 with the right formula earns full credit.)
          Halving the detectable effect roughly quadruples the sample.
        </p>
        <p>
          <strong>(e)</strong> The CLT applies to the sample mean, not to the data: with 400 independent draws from a
          distribution with finite variance, <MathBlock inline math="\bar X" /> is close to normal even though incomes are
          skewed. Worry if the sample is small, if the tail is extremely heavy (a few huge incomes dominate), or if
          observations are not independent (for example sampled in villages, which raises the true SE).
        </p>
      </>
    ),
    answer: '(a) [794.1, 905.9]; (b) z = 1.75, p ≈ 0.079, do not reject; (c) power ≈ 0.80; (d) n ≈ 1,021; (e) CLT for the mean',
  },
  {
    id: 'm1-p8',
    title: 'Six villages: Neyman and Fisher',
    level: 'exam',
    topic: 'Randomized experiments: potential outcomes, the Fisher exact test',
    points: 10,
    statement: (
      <>
        <p>
          Six villages are in a pilot; three are chosen completely at random to receive a savings-group program
          (<MathBlock inline math="W_i = 1" />). The outcome is the share of households with savings (in percent):
        </p>
        <p>Treated: 7, 9, 11. Control: 4, 6, 5.</p>
        <p>
          <strong>(a)</strong> Using potential outcomes <MathBlock inline math="Y_i(1), Y_i(0)" />, define the average
          treatment effect. Explain why the difference in observed means is unbiased for it here, and compute it.
        </p>
        <p>
          <strong>(b)</strong> Compute the conventional (Neyman) standard error{' '}
          <MathBlock inline math="\sqrt{s_t^2/N_t + s_c^2/N_c}" /> and the t-statistic.
        </p>
        <p>
          <strong>(c)</strong> Carry out the Fisher exact test of the sharp null that the program had no effect on any
          village, using the absolute difference in means. What is the p-value?
        </p>
        <p>
          <strong>(d)</strong> Could any outcome data have produced a two-sided Fisher p-value below 0.05 in this design?
          What does this imply for design, and how do the null hypotheses in (b) and (c) differ?
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          <strong>(a)</strong> <MathBlock inline math="\text{ATE} = \frac{1}{N}\sum_i \big(Y_i(1) - Y_i(0)\big)" />. We
          observe <MathBlock inline math="Y_i^{obs} = W_iY_i(1) + (1-W_i)Y_i(0)" />. Because assignment is random,{' '}
          <MathBlock inline math="W_i" /> is independent of the potential outcomes, so{' '}
          <MathBlock inline math="E[Y^{obs}\mid W=1] - E[Y^{obs}\mid W=0] = E[Y(1)] - E[Y(0)]" />: no selection bias. The
          estimate is <MathBlock inline math="\hat\tau = 9 - 5 = 4" /> percentage points.
        </p>
        <p>
          <strong>(b)</strong> <MathBlock inline math="s_t^2 = \frac{(-2)^2 + 0 + 2^2}{2} = 4" />,{' '}
          <MathBlock inline math="s_c^2 = \frac{1 + 1 + 0}{2} = 1" />, so
        </p>
        <MathBlock math="\text{SE} = \sqrt{4/3 + 1/3} = \sqrt{5/3} \approx 1.291, \qquad t = 4/1.291 \approx 3.10." />
        <p>
          With 3 units per arm the normal approximation behind this t-statistic is shaky, which motivates (c).
        </p>
        <p>
          <strong>(c)</strong> Under the sharp null every village’s outcome is fixed whatever its assignment, so we can
          recompute the statistic for all <MathBlock inline math="\binom{6}{3} = 20" /> equally likely assignments. The sum
          of all outcomes is 42, so the difference in means is <MathBlock inline math="(2S_T - 42)/3" /> where{' '}
          <MathBlock inline math="S_T" /> is the treated sum. The observed <MathBlock inline math="|\hat\tau| = 4" /> needs{' '}
          <MathBlock inline math="S_T \ge 27" /> or <MathBlock inline math="S_T \le 15" />. Only {'{'}7, 9, 11{'}'} (sum 27) and{' '}
          {'{'}4, 5, 6{'}'} (sum 15) qualify, so
        </p>
        <MathBlock math="p = 2/20 = 0.10." />
        <p>
          <strong>(d)</strong> No. The observed assignment and its mirror image always tie in absolute value, so the
          smallest possible two-sided p-value is <MathBlock inline math="2/20 = 0.10" />. A design with so few units
          cannot reject at 5% however large the effect: you need more units. The Neyman test in (b) is about the{' '}
          <em>average</em> effect being zero and relies on a large-sample approximation; the Fisher test is about the
          sharp null of <em>no effect for any unit</em> and is exact in any sample size.
        </p>
      </>
    ),
    answer: '(a) τ̂ = 4; (b) SE = √(5/3) ≈ 1.29, t ≈ 3.10; (c) p = 2/20 = 0.10; (d) no: the minimum two-sided p-value is 0.10',
  },
  {
    id: 'm1-p9',
    title: 'Least squares by hand, then omitted ability',
    level: 'exam',
    topic: 'The linear model, inference in regression, omitted variable bias',
    points: 13,
    statement: (
      <>
        <p>
          Part I. Five observations: <MathBlock inline math="x = (0,1,2,3,4)" />,{' '}
          <MathBlock inline math="y = (1,3,2,5,4)" />. Fit <MathBlock inline math="y_i = \beta_0 + \beta_1x_i + u_i" /> by OLS.
        </p>
        <p><strong>(a)</strong> Compute <MathBlock inline math="\hat\beta_1" />, <MathBlock inline math="\hat\beta_0" />, the residuals and <MathBlock inline math="R^2" />.</p>
        <p>
          <strong>(b)</strong> Under homoskedasticity, estimate <MathBlock inline math="\sigma^2" />, the standard error of{' '}
          <MathBlock inline math="\hat\beta_1" />, and the t-statistic for <MathBlock inline math="H_0:\beta_1 = 0" />. With 3
          degrees of freedom the 5% two-sided critical value is 3.18. Decide.
        </p>
        <p>
          Part II. In the synthetic Labor Market Study (3,000 workers), regressing log wage on years of education gives
          a slope of 0.110. Adding ability (normally unobserved) gives an education coefficient of 0.079 (SE 0.0048) and
          an ability coefficient of 0.1111. The slope from regressing ability on education is 0.2789.
        </p>
        <p><strong>(c)</strong> Interpret the short-regression slope in percentage terms.</p>
        <p>
          <strong>(d)</strong> State the omitted variable bias formula and verify it with these numbers. Explain the sign.
        </p>
        <p>
          <strong>(e)</strong> Give a 95% confidence interval for the education coefficient in the long regression. What
          assumption is needed to read it as the causal return to schooling?
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          <strong>(a)</strong> <MathBlock inline math="\bar x = 2, \bar y = 3" />. Deviations:{' '}
          <MathBlock inline math="x-\bar x = (-2,-1,0,1,2)" />, <MathBlock inline math="y - \bar y = (-2,0,-1,2,1)" />.
        </p>
        <MathBlock math="\hat\beta_1 = \frac{\sum(x_i-\bar x)(y_i-\bar y)}{\sum(x_i-\bar x)^2} = \frac{4+0+0+2+2}{10} = 0.8, \qquad \hat\beta_0 = \bar y - \hat\beta_1\bar x = 3 - 1.6 = 1.4." />
        <p>
          Fitted values 1.4, 2.2, 3.0, 3.8, 4.6; residuals −0.4, 0.8, −1.0, 1.2, −0.6 (they sum to zero, as OLS
          guarantees). <MathBlock inline math="\text{SSR} = 0.16+0.64+1+1.44+0.36 = 3.6" />,{' '}
          <MathBlock inline math="\text{SST} = 10" />, so <MathBlock inline math="R^2 = 1 - 3.6/10 = 0.64" /> (equal to{' '}
          <MathBlock inline math="r_{xy}^2 = 0.8^2" /> in a bivariate regression).
        </p>
        <p><strong>(b)</strong></p>
        <MathBlock math="\hat\sigma^2 = \frac{\text{SSR}}{n-2} = \frac{3.6}{3} = 1.2, \quad \text{SE}(\hat\beta_1) = \sqrt{\frac{\hat\sigma^2}{\sum(x_i-\bar x)^2}} = \sqrt{0.12} \approx 0.346, \quad t = \frac{0.8}{0.346} \approx 2.31." />
        <p>
          Since 2.31 &lt; 3.18, do not reject at 5%. Dividing by <MathBlock inline math="n-2" /> (two estimated
          parameters) makes <MathBlock inline math="\hat\sigma^2" /> unbiased; with tiny samples, use the t critical
          value, not 1.96.
        </p>
        <p>
          <strong>(c)</strong> One more year of education is associated with log wages 0.110 higher, about 11%
          higher wages (exactly <MathBlock inline math="e^{0.11} - 1 \approx 11.6\%" />). Associated, not caused: see (d).
        </p>
        <p>
          <strong>(d)</strong> If the long model is <MathBlock inline math="\log w = \beta_0 + \beta_1 S + \gamma A + u" /> and{' '}
          <MathBlock inline math="\delta" /> is the slope of <MathBlock inline math="A" /> on <MathBlock inline math="S" />, then
        </p>
        <MathBlock math="\beta_1^{short} = \beta_1^{long} + \gamma\,\delta = 0.079 + 0.1111(0.2789) = 0.079 + 0.031 = 0.110." />
        <p>
          In sample this is an identity of OLS, so it checks exactly. The bias is positive because ability raises
          wages (<MathBlock inline math="\gamma > 0" />) and more able people get more schooling (<MathBlock inline math="\delta > 0" />).
        </p>
        <p>
          <strong>(e)</strong> <MathBlock inline math="0.079 \pm 1.96(0.0048) = [0.0696,\ 0.0884]" />. It is causal only if,
          conditional on education and ability, the error is mean-independent of education:{' '}
          <MathBlock inline math="E[u\mid S, A] = 0" />, meaning no other omitted determinant of wages correlated with
          schooling (and ability measured without error). In this synthetic DGP the true return is 0.08, inside the
          interval; in real data ability is not observed, which is why Lecture 21’s instruments matter.
        </p>
      </>
    ),
    answer: '(a) β̂1 = 0.8, β̂0 = 1.4, R² = 0.64; (b) σ̂² = 1.2, SE ≈ 0.346, t ≈ 2.31, do not reject; (c) ≈ 11% (11.6%); (d) 0.079 + 0.1111·0.2789 = 0.110; (e) [0.070, 0.088]',
  },
  {
    id: 'm1-p10',
    title: 'Tutoring offers as an instrument',
    level: 'exam',
    topic: 'Noncompliance, instrumental variables and the Wald estimator',
    points: 12,
    statement: (
      <>
        <p>
          In the synthetic Reading Boost Trial, 30 of 60 schools were randomly offered after-school tutoring. Use these
          numbers (endline scores for everyone, as if nobody had left the study): the difference in mean endline score
          between offered and non-offered schools is 3.163 points; 68.42% of students in offered schools attended
          tutoring and 5.17% in control schools did. Among all students, those who attended score 7.219 points higher
          than those who did not.
        </p>
        <p><strong>(a)</strong> Compute the first stage and the Wald estimate of the effect of attending.</p>
        <p>
          <strong>(b)</strong> List the assumptions for the Wald estimate to be a local average treatment effect (LATE),
          and say for which students it is an effect. What shares of students are compliers, always-takers and
          never-takers?
        </p>
        <p><strong>(c)</strong> Why is the 7.219-point comparison not the effect of attending? Which direction is its bias?</p>
        <p>
          <strong>(d)</strong> In the actual data some students left the study, more of them weak students in offered
          schools. Using stayers only, the ITT is 3.678 and the first stage 0.6483. Compute the Wald estimate and
          explain why it moved.
        </p>
        <p>
          <strong>(e)</strong> In the Labor Market Study, a scholarship is given to everyone scoring at least 70 on a test. At
          the cutoff, years of education jump by 1.0 and log wages jump by 0.10. A student proposes 0.10/1.0 = 0.10 as
          the return to a year of schooling (a fuzzy-RD Wald estimate). The scholarship also raises wages by 0.02 directly
          (through networks). What is the true return, and which IV assumption fails?
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          <strong>(a)</strong> First stage <MathBlock inline math="= 0.6842 - 0.0517 = 0.6325" />. The Wald estimate is
          the reduced form (the ITT) over the first stage:
        </p>
        <MathBlock math="\hat\beta_{IV} = \frac{E[Y\mid Z=1] - E[Y\mid Z=0]}{E[D\mid Z=1] - E[D\mid Z=0]} = \frac{3.163}{0.6325} \approx 5.00." />
        <p>
          <strong>(b)</strong> (1) Independence: the offer <MathBlock inline math="Z" /> is randomly assigned (true by
          design). (2) Exclusion: the offer affects scores only through attending. (3) First stage: the offer changes
          attendance (0.63, very strong). (4) Monotonicity: no student attends because they were <em>not</em> offered
          (no defiers). Then 5.00 is the average effect of attending for <em>compliers</em>, students who attend if and
          only if offered. Shares: always-takers 0.0517 (attend even in control), never-takers{' '}
          <MathBlock inline math="1 - 0.6842 = 0.3158" />, compliers 0.6325.
        </p>
        <p>
          <strong>(c)</strong> Attendance is chosen. Students who attend differ from those who do not (more motivated,
          higher baseline scores), so the 7.219 gap mixes the effect of attending with selection bias,{' '}
          <MathBlock inline math="E[Y(0)\mid D=1] - E[Y(0)\mid D=0] > 0" />. It is biased up (7.2 against 5.0).
        </p>
        <p>
          <strong>(d)</strong> <MathBlock inline math="3.678 / 0.6483 \approx 5.67" />. Differential attrition breaks the
          randomization among stayers: removing weak treated students raises the treated mean, so the ITT among stayers
          is biased up (by about 0.5 points), and the Wald ratio inherits and amplifies that bias (dividing by 0.65
          scales it up by about 1.5).
        </p>
        <p>
          <strong>(e)</strong> The wage jump 0.10 is <MathBlock inline math="0.08 \times 1.0" /> through schooling plus 0.02
          directly, so the true return is 0.08. The Wald ratio 0.10 attributes the whole jump to schooling: the
          exclusion restriction fails because the instrument (crossing the cutoff) affects wages through a second
          channel. Bias = direct effect / first stage = 0.02.
        </p>
      </>
    ),
    answer: '(a) first stage 0.6325, Wald ≈ 5.00; (b) independence, exclusion, first stage, monotonicity; LATE for compliers (0.63; always 0.05, never 0.32); (c) selection, biased up; (d) ≈ 5.67, attrition bias; (e) 0.08, exclusion fails',
  },
]

// ---------------------------------------------------------------- Mock exam 2
const exam2: Problem[] = [
  {
    id: 'm2-p1',
    title: 'Pairs versus a coin for every school',
    level: 'exam',
    topic: 'Counting, probability and the hypergeometric distribution',
    points: 8,
    statement: (
      <>
        <p>
          A trial has 60 schools, of which 20 are large. Exactly 30 schools will be treated. Two designs are
          considered: <em>complete randomization</em> (every set of 30 schools equally likely) and <em>matched pairs</em>{' '}
          (the schools are grouped into 30 pairs, large schools paired with large ones, and one school in each pair is
          treated by a fair coin).
        </p>
        <p>
          <strong>(a)</strong> Under each design, what is the probability that two particular schools are both treated?
          (For pairs, consider both the case where they are in the same pair and the case where they are not.)
        </p>
        <p>
          <strong>(b)</strong> Under complete randomization, let <MathBlock inline math="L" /> be the number of large schools
          treated. Name its distribution, give its mean and variance, and write <MathBlock inline math="P(L = 10)" /> (it is
          about 0.215).
        </p>
        <p>
          <strong>(c)</strong> What is the distribution of <MathBlock inline math="L" /> under matched pairs? Why does this
          matter for the analysis?
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          <strong>(a)</strong> Complete randomization: <MathBlock inline math="P(\text{both}) = \frac{30}{60}\cdot\frac{29}{59} \approx 0.246" /> (sampling
          without replacement, so slightly below 1/4). Pairs, different pairs: the coins are independent, so{' '}
          <MathBlock inline math="\tfrac12\cdot\tfrac12 = 0.25" />. Pairs, same pair: exactly one is treated, so 0.
        </p>
        <p>
          <strong>(b)</strong> <MathBlock inline math="L" /> is hypergeometric (30 draws without replacement from 60 schools, 20 of them large):
        </p>
        <MathBlock math="E[L] = 30\cdot\frac{20}{60} = 10, \quad \operatorname{Var}(L) = 30\cdot\frac{20}{60}\cdot\frac{40}{60}\cdot\frac{60-30}{60-1} \approx 3.39, \quad P(L=10) = \frac{\binom{20}{10}\binom{40}{20}}{\binom{60}{30}} \approx 0.215." />
        <p>
          The last factor in the variance is the finite-population correction. So about 79% of the time the treated
          group does not have exactly its fair share of large schools, and about 17% of the time it is off by 3 or more.
        </p>
        <p>
          <strong>(c)</strong> Under pairs, <MathBlock inline math="L = 10" /> with probability 1 (each of the 10 large pairs
          contributes exactly one treated school). Pairing removes chance imbalance in the matching variable, so the
          estimate is more precise when size predicts outcomes. The analysis should respect the design: compare within
          pairs (pair fixed effects) and compute standard errors accordingly.
        </p>
      </>
    ),
    answer: '(a) complete: 30·29/(60·59) ≈ 0.246; pairs: 0.25 (different pairs), 0 (same pair); (b) hypergeometric, mean 10, var ≈ 3.39, P(L = 10) ≈ 0.215; (c) L = 10 always',
  },
  {
    id: 'm2-p2',
    title: 'Children in school and savings accounts',
    level: 'exam',
    topic: 'Discrete joint distributions, conditional expectation, covariance',
    points: 10,
    statement: (
      <>
        <p>
          For a household, let <MathBlock inline math="X" /> be the number of children enrolled in school and{' '}
          <MathBlock inline math="Y" /> an indicator for having a savings account. Their joint PF is:
        </p>
        <MathBlock math="\begin{array}{c|cc} & Y=0 & Y=1 \\ \hline X=0 & 0.20 & 0.05 \\ X=1 & 0.25 & 0.15 \\ X=2 & 0.15 & 0.20 \end{array}" />
        <p><strong>(a)</strong> Find the marginal PFs, <MathBlock inline math="E[X]" /> and <MathBlock inline math="\operatorname{Var}(X)" />.</p>
        <p>
          <strong>(b)</strong> Find the conditional PF of <MathBlock inline math="X" /> given <MathBlock inline math="Y=1" />,
          and <MathBlock inline math="E[X\mid Y=y]" /> for both values. Verify the law of iterated expectations.
        </p>
        <p>
          <strong>(c)</strong> Compute <MathBlock inline math="\operatorname{Cov}(X,Y)" /> and{' '}
          <MathBlock inline math="\operatorname{Corr}(X,Y)" />. Are they independent?
        </p>
        <p>
          <strong>(d)</strong> Show that the slope of the population regression of <MathBlock inline math="X" /> on{' '}
          <MathBlock inline math="Y" /> equals <MathBlock inline math="E[X\mid Y=1] - E[X\mid Y=0]" />. Does it tell us that
          opening a savings account raises enrolment?
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          <strong>(a)</strong> Row sums: <MathBlock inline math="P(X=0,1,2) = 0.25, 0.40, 0.35" />. Column sums:{' '}
          <MathBlock inline math="P(Y=1) = 0.40" />, <MathBlock inline math="P(Y=0) = 0.60" />.{' '}
          <MathBlock inline math="E[X] = 0.40 + 2(0.35) = 1.10" />, <MathBlock inline math="E[X^2] = 0.40 + 4(0.35) = 1.80" />, so{' '}
          <MathBlock inline math="\operatorname{Var}(X) = 1.80 - 1.21 = 0.59" />.
        </p>
        <p>
          <strong>(b)</strong> Divide the <MathBlock inline math="Y=1" /> column by 0.40:{' '}
          <MathBlock inline math="P(X=0,1,2\mid Y=1) = 0.125, 0.375, 0.50" />. Then
        </p>
        <MathBlock math="E[X\mid Y=1] = 0.375 + 2(0.5) = 1.375, \qquad E[X\mid Y=0] = \frac{0.25 + 2(0.15)}{0.60} = 0.917." />
        <p>
          LIE: <MathBlock inline math="0.6(0.917) + 0.4(1.375) = 0.55 + 0.55 = 1.10 = E[X]" />.
        </p>
        <p>
          <strong>(c)</strong> <MathBlock inline math="E[XY] = 1(0.15) + 2(0.20) = 0.55" />, so{' '}
          <MathBlock inline math="\operatorname{Cov} = 0.55 - 1.10(0.40) = 0.11" />. With{' '}
          <MathBlock inline math="\operatorname{Var}(Y) = 0.4(0.6) = 0.24" />,
        </p>
        <MathBlock math="\operatorname{Corr}(X,Y) = \frac{0.11}{\sqrt{0.59 \times 0.24}} \approx 0.29." />
        <p>
          Not independent: <MathBlock inline math="P(X=0,Y=0) = 0.20 \ne P(X=0)P(Y=0) = 0.15" />. One failing cell is enough.
        </p>
        <p>
          <strong>(d)</strong> The population slope is <MathBlock inline math="\operatorname{Cov}(X,Y)/\operatorname{Var}(Y) = 0.11/0.24 = 0.458" />, and{' '}
          <MathBlock inline math="1.375 - 0.917 = 0.458" />. In general, for binary <MathBlock inline math="Y" /> with{' '}
          <MathBlock inline math="p = P(Y=1)" />, <MathBlock inline math="\operatorname{Cov}(X,Y) = p(1-p)\big(E[X\mid Y=1] - E[X\mid Y=0]\big)" /> and{' '}
          <MathBlock inline math="\operatorname{Var}(Y) = p(1-p)" />, so a regression on a dummy is a difference in
          means. It is a descriptive comparison: richer or more forward-looking households may both save and send
          children to school. Without random assignment of accounts it is not a causal effect.
        </p>
      </>
    ),
    answer: '(a) P(X) = 0.25, 0.40, 0.35; E[X] = 1.10, Var = 0.59; (b) 0.125, 0.375, 0.5; E[X|Y=1] = 1.375, E[X|Y=0] ≈ 0.917; (c) Cov = 0.11, Corr ≈ 0.29, dependent; (d) slope 0.458 = difference in means; not causal',
  },
  {
    id: 'm2-p3',
    title: 'Lognormal income: density, moments, simulation',
    level: 'exam',
    topic: 'Functions of random variables; the normal and lognormal',
    points: 9,
    statement: (
      <>
        <p>
          Let household income be <MathBlock inline math="Y = e^{V}" /> with{' '}
          <MathBlock inline math="V \sim N(\mu, \sigma^2)" />, <MathBlock inline math="\mu = \ln 600" />,{' '}
          <MathBlock inline math="\sigma = 0.45" /> (close to the synthetic Riverton DGP for a rural head with 8 years of
          schooling, ignoring village effects).
        </p>
        <p><strong>(a)</strong> Derive the PDF of <MathBlock inline math="Y" /> by the CDF method.</p>
        <p>
          <strong>(b)</strong> Find the median and the mean of <MathBlock inline math="Y" /> (you may use{' '}
          <MathBlock inline math="E[e^V] = e^{\mu + \sigma^2/2}" />). Why do they differ?
        </p>
        <p><strong>(c)</strong> Find <MathBlock inline math="P(Y > 1000)" />.</p>
        <p>
          <strong>(d)</strong> To simulate incomes you draw <MathBlock inline math="U \sim U[0,1]" /> and set{' '}
          <MathBlock inline math="Y = F_Y^{-1}(U)" />. Write <MathBlock inline math="F_Y^{-1}" /> and compute the simulated
          income when <MathBlock inline math="U = 0.9" /> (<MathBlock inline math="\Phi^{-1}(0.9) = 1.2816" />). Why does
          this method work?
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          <strong>(a)</strong> For <MathBlock inline math="y>0" />, <MathBlock inline math="F_Y(y) = P(e^V \le y) = P(V \le \ln y) = \Phi\big(\tfrac{\ln y - \mu}{\sigma}\big)" />. Differentiating (chain rule):
        </p>
        <MathBlock math="f_Y(y) = \frac{1}{\sigma y}\,\phi\Big(\frac{\ln y - \mu}{\sigma}\Big) = \frac{1}{y\,\sigma\sqrt{2\pi}}\exp\Big(-\frac{(\ln y - \mu)^2}{2\sigma^2}\Big), \quad y > 0." />
        <p>
          <strong>(b)</strong> The exponential is increasing, so it preserves quantiles: median{' '}
          <MathBlock inline math="= e^{\mu} = 600" />. The mean is
        </p>
        <MathBlock math="E[Y] = 600\,e^{0.45^2/2} = 600\,e^{0.10125} \approx 663.9." />
        <p>
          The mean exceeds the median because the distribution is right-skewed (Jensen: <MathBlock inline math="e^v" /> is
          convex, so <MathBlock inline math="E[e^V] > e^{E[V]}" />). Exponentiating the mean of log income gives the
          median, not the mean: a frequent mistake.
        </p>
        <p><strong>(c)</strong></p>
        <MathBlock math="P(Y>1000) = 1 - \Phi\Big(\frac{\ln(1000/600)}{0.45}\Big) = 1 - \Phi(1.135) \approx 0.128." />
        <p>
          <strong>(d)</strong> Solving <MathBlock inline math="u = \Phi((\ln y - \mu)/\sigma)" /> gives{' '}
          <MathBlock inline math="F_Y^{-1}(u) = \exp\big(\mu + \sigma\Phi^{-1}(u)\big)" />. At{' '}
          <MathBlock inline math="u=0.9" />: <MathBlock inline math="600\,e^{0.45(1.2816)} = 600\,e^{0.5767} \approx 1068" />, the
          90th percentile. It works because <MathBlock inline math="P(F^{-1}(U)\le y) = P(U \le F(y)) = F(y)" />: the
          reverse of the probability integral transformation.
        </p>
      </>
    ),
    answer: 'f_Y = φ((ln y − μ)/σ)/(σy); median 600, mean ≈ 663.9; P(Y > 1000) ≈ 0.128; F⁻¹(u) = exp(μ + σΦ⁻¹(u)), at 0.9 ≈ 1,068',
  },
  {
    id: 'm2-p4',
    title: 'Why villages shrink your sample',
    level: 'stretch',
    topic: 'Variance of sums with correlation; design effects',
    points: 8,
    statement: (
      <>
        <p>
          A survey samples <MathBlock inline math="m" /> villages and <MathBlock inline math="k" /> households in each.
          Outcomes have variance <MathBlock inline math="\sigma^2" />; two households in the same village have correlation{' '}
          <MathBlock inline math="\rho" /> (the intraclass correlation), and households in different villages are
          independent.
        </p>
        <p>
          <strong>(a)</strong> Derive <MathBlock inline math="\operatorname{Var}(\bar X)" /> for the overall mean of the{' '}
          <MathBlock inline math="mk" /> households, and show it equals the i.i.d. variance times{' '}
          <MathBlock inline math="1 + (k-1)\rho" />.
        </p>
        <p>
          <strong>(b)</strong> In the synthetic Riverton survey (<MathBlock inline math="m = 40" />,{' '}
          <MathBlock inline math="k = 50" />), the ICC of log income across villages is 0.3597. Compute the design effect and
          the effective sample size.
        </p>
        <p>
          <strong>(c)</strong> Within urban/rural strata the ICC falls to 0.0753. Recompute. What does stratifying do?
        </p>
        <p>
          <strong>(d)</strong> Keeping 2,000 households, what is the design effect if you sample 5 households in each of 400
          villages (ICC 0.3597)? Why might a survey still choose fewer, larger clusters?
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          <strong>(a)</strong> For one village, the sum <MathBlock inline math="S_j" /> of <MathBlock inline math="k" /> outcomes has{' '}
          <MathBlock inline math="k" /> variance terms and <MathBlock inline math="k(k-1)" /> covariance terms, each{' '}
          <MathBlock inline math="\rho\sigma^2" />:
        </p>
        <MathBlock math="\operatorname{Var}(S_j) = k\sigma^2 + k(k-1)\rho\sigma^2 = k\sigma^2[1 + (k-1)\rho]." />
        <p>Village sums are independent, so</p>
        <MathBlock math="\operatorname{Var}(\bar X) = \frac{1}{(mk)^2}\sum_{j=1}^m \operatorname{Var}(S_j) = \frac{\sigma^2}{mk}\,[1 + (k-1)\rho]." />
        <p>
          <strong>(b)</strong> Design effect <MathBlock inline math="1 + 49(0.3597) \approx 18.6" />. Effective sample size{' '}
          <MathBlock inline math="2000/18.6 \approx 107" />: for estimating mean log income, the 2,000 households carry
          about as much information as 107 independent ones, because households in a village share a common shock.
        </p>
        <p>
          <strong>(c)</strong> <MathBlock inline math="1 + 49(0.0753) \approx 4.69" />, effective size about 426. Much of the
          between-village variation is the urban/rural gap; stratifying (sampling both strata in fixed proportions and
          comparing within them) removes that part from the sampling error.
        </p>
        <p>
          <strong>(d)</strong> <MathBlock inline math="1 + 4(0.3597) \approx 2.44" />, effective size about 820. Spreading the
          sample over more clusters buys far more precision. Surveys still use fewer, larger clusters because travel
          and listing costs are per village; the right design trades cost per cluster against the design effect.
        </p>
      </>
    ),
    answer: 'Var(X̄) = σ²[1 + (k − 1)ρ]/(mk); deff ≈ 18.6 (n_eff ≈ 107); stratified ≈ 4.69 (n_eff ≈ 426); 400 villages × 5: deff ≈ 2.44 (n_eff ≈ 820)',
  },
  {
    id: 'm2-p5',
    title: 'Test scores: normal sums and a t interval',
    level: 'exam',
    topic: 'The normal distribution, sample mean and the t distribution',
    points: 9,
    statement: (
      <>
        <p>Reading scores are <MathBlock inline math="N(50, 10^2)" />, independent across students.</p>
        <p><strong>(a)</strong> What share of students score above 65?</p>
        <p><strong>(b)</strong> What is the probability that the mean of 16 students exceeds 55?</p>
        <p>
          <strong>(c)</strong> Two students are drawn at random. What is the probability their scores differ by more than
          10 points?
        </p>
        <p>
          <strong>(d)</strong> Now suppose <MathBlock inline math="\sigma" /> is unknown. A class of 16 has mean 52 and
          sample standard deviation 12. Give a 95% confidence interval for the class’s population mean
          (<MathBlock inline math="t_{15,\,0.975} = 2.131" />) and compare it with the interval that wrongly uses 1.96.
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          <strong>(a)</strong> <MathBlock inline math="P(X>65) = 1 - \Phi(1.5) \approx 0.067" />.
        </p>
        <p>
          <strong>(b)</strong> <MathBlock inline math="\bar X_{16} \sim N(50, 10^2/16)" />, SD 2.5, so{' '}
          <MathBlock inline math="P(\bar X > 55) = 1 - \Phi(2) \approx 0.023" />. Averages are much less variable than
          individuals.
        </p>
        <p>
          <strong>(c)</strong> <MathBlock inline math="X_1 - X_2 \sim N(0, 100 + 100)" /> (variances add even for a
          difference), SD <MathBlock inline math="\sqrt{200} \approx 14.14" />:
        </p>
        <MathBlock math="P(|X_1-X_2| > 10) = 2\big(1 - \Phi(10/14.14)\big) = 2(1 - \Phi(0.707)) \approx 0.48." />
        <p>
          <strong>(d)</strong> <MathBlock inline math="(\bar X - \mu)/(S/\sqrt{n}) \sim t_{15}" /> for normal data. SE{' '}
          <MathBlock inline math="= 12/4 = 3" />:
        </p>
        <MathBlock math="52 \pm 2.131(3) = 52 \pm 6.39 = [45.61,\ 58.39], \qquad \text{vs. } 52 \pm 1.96(3) = [46.12,\ 57.88]." />
        <p>
          The t interval is wider because <MathBlock inline math="S" /> is itself estimated; with 16 observations,
          using 1.96 gives actual coverage below 95%.
        </p>
      </>
    ),
    answer: '(a) ≈ 0.067; (b) ≈ 0.023; (c) ≈ 0.48; (d) [45.61, 58.39] (z interval [46.12, 57.88] is too narrow)',
  },
  {
    id: 'm2-p6',
    title: 'Clustered standard errors, power and many outcomes',
    level: 'exam',
    topic: 'Hypothesis testing, standard errors, power and multiple testing',
    points: 11,
    statement: (
      <>
        <p>
          In the synthetic Reading Boost Trial (60 schools of 40 students, randomized by school), the estimated
          intention-to-treat effect is 3.678 points. The standard error that treats students as independent is 0.408;
          the standard error clustered by school is 1.063. Scores have ICC 0.15.
        </p>
        <p><strong>(a)</strong> Compute both t-statistics and both 95% confidence intervals. Which is right, and why?</p>
        <p>
          <strong>(b)</strong> Square the ratio of the two standard errors and compare it with the design effect{' '}
          <MathBlock inline math="1 + (k-1)\rho" />.
        </p>
        <p>
          <strong>(c)</strong> What is the minimum detectable effect (80% power, 5% two-sided) with the clustered SE? With
          the baseline-adjusted clustered SE of 0.409?
        </p>
        <p>
          <strong>(d)</strong> The team also tests the program on 10 independent secondary outcomes, each at the 5% level,
          when the program truly affects none of them. What is the probability of at least one false rejection? What
          per-test level does Bonferroni use?
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          <strong>(a)</strong> Naive: <MathBlock inline math="t = 3.678/0.408 \approx 9.0" />, CI{' '}
          <MathBlock inline math="3.678 \pm 1.96(0.408) = [2.88,\ 4.48]" />. Clustered:{' '}
          <MathBlock inline math="t = 3.678/1.063 \approx 3.46" />, CI <MathBlock inline math="3.678 \pm 2.08 = [1.59,\ 5.76]" />.
          The clustered one is right: treatment was assigned by school and students in a school share shocks, so the
          60 schools, not 2,400 students, are the independent units. Both reject zero here, but the naive interval
          wildly overstates precision.
        </p>
        <p>
          <strong>(b)</strong> <MathBlock inline math="(1.063/0.408)^2 \approx 6.79" />, against{' '}
          <MathBlock inline math="1 + 39(0.15) = 6.85" />. The variance inflation is what the design effect predicts.
        </p>
        <p><strong>(c)</strong></p>
        <MathBlock math="\text{MDE} = (z_{0.975} + z_{0.80})\,\text{SE} = 2.80(1.063) \approx 2.98, \qquad 2.80(0.409) \approx 1.15." />
        <p>
          Adjusting for baseline scores removes outcome variance that is predictable, shrinking the MDE by more than half
          at no extra sampling cost.
        </p>
        <p>
          <strong>(d)</strong> <MathBlock inline math="1 - 0.95^{10} \approx 0.40" />. Bonferroni tests each at{' '}
          <MathBlock inline math="0.05/10 = 0.005" />, which keeps the familywise error rate at most 5%. Pre-specifying a
          primary outcome is the design-stage answer.
        </p>
      </>
    ),
    answer: '(a) naive t ≈ 9.0, CI [2.88, 4.48]; clustered t ≈ 3.46, CI [1.59, 5.76] (correct); (b) 6.79 vs 6.85; (c) MDE ≈ 2.98 and ≈ 1.15; (d) ≈ 0.40; 0.005',
  },
  {
    id: 'm2-p7',
    title: 'Unemployment spells: maximum likelihood',
    level: 'exam',
    topic: 'Estimation: method of moments, maximum likelihood, bias, confidence intervals',
    points: 10,
    statement: (
      <>
        <p>
          Unemployment spells (in months) are i.i.d. <MathBlock inline math="\text{Exponential}(\lambda)" />,{' '}
          <MathBlock inline math="f(x) = \lambda e^{-\lambda x}" />. A sample of five spells: 2, 4, 1, 3, 10.
        </p>
        <p>
          <strong>(a)</strong> Write the likelihood and derive the MLE of <MathBlock inline math="\lambda" />. Compute it.
        </p>
        <p><strong>(b)</strong> Find the method-of-moments estimator. Compare.</p>
        <p>
          <strong>(c)</strong> It can be shown that <MathBlock inline math="E[1/\bar X_n] = \frac{n}{n-1}\lambda" />. Is the MLE
          unbiased? Give an unbiased estimator and its value here. Explain the direction of the bias with Jensen’s inequality.
        </p>
        <p>
          <strong>(d)</strong> Estimate the median spell length (<MathBlock inline math="\ln 2/\lambda" />) and give an
          approximate 95% CI for the mean spell using the CLT and the fact that the standard deviation of an
          exponential equals its mean. Is the CLT trustworthy here?
        </p>
      </>
    ),
    solution: (
      <>
        <p><strong>(a)</strong></p>
        <MathBlock math="L(\lambda) = \prod_{i=1}^n \lambda e^{-\lambda x_i} = \lambda^n e^{-\lambda\sum x_i}, \quad \ell(\lambda) = n\ln\lambda - \lambda\sum x_i, \quad \ell'(\lambda) = \frac{n}{\lambda} - \sum x_i = 0 \Rightarrow \hat\lambda = \frac{1}{\bar x}." />
        <p>
          <MathBlock inline math="\ell''<0" />, so this is a maximum. Here <MathBlock inline math="\sum x_i = 20" />,{' '}
          <MathBlock inline math="\bar x = 4" />, <MathBlock inline math="\hat\lambda = 0.25" /> per month.
        </p>
        <p>
          <strong>(b)</strong> <MathBlock inline math="E[X] = 1/\lambda" />; set <MathBlock inline math="\bar x = 1/\lambda" />:
          the same estimator, 0.25.
        </p>
        <p>
          <strong>(c)</strong> <MathBlock inline math="E[\hat\lambda] = \frac{5}{4}\lambda" />: biased up by 25% at{' '}
          <MathBlock inline math="n=5" />. The unbiased estimator is{' '}
          <MathBlock inline math="\frac{n-1}{n}\hat\lambda = \frac{n-1}{\sum x_i} = 4/20 = 0.20" />. Since{' '}
          <MathBlock inline math="1/x" /> is convex, <MathBlock inline math="E[1/\bar X] > 1/E[\bar X] = \lambda" />. The bias
          vanishes as <MathBlock inline math="n" /> grows, so the MLE is consistent.
        </p>
        <p>
          <strong>(d)</strong> By invariance of the MLE, the median is estimated by{' '}
          <MathBlock inline math="\ln 2/0.25 \approx 2.77" /> months. For the mean,{' '}
          <MathBlock inline math="\text{SE}(\bar X) \approx \bar x/\sqrt n = 4/\sqrt5 \approx 1.79" />:
        </p>
        <MathBlock math="4 \pm 1.96(1.79) = [0.49,\ 7.51]." />
        <p>
          With five draws from a skewed distribution (one spell of 10 months pulls the mean), the normal approximation
          is poor; the interval is a rough guide, and an exact interval based on the Gamma distribution of{' '}
          <MathBlock inline math="\sum X_i" /> would be asymmetric.
        </p>
      </>
    ),
    answer: '(a) λ̂ = 1/x̄ = 0.25; (b) same; (c) biased up (E = 1.25λ), unbiased (n − 1)/Σx = 0.20; (d) median ≈ 2.77; CI ≈ [0.49, 7.51], CLT shaky',
  },
  {
    id: 'm2-p8',
    title: 'Designing the next reading trial',
    level: 'exam',
    topic: 'Experimental design: attrition, clustering and power',
    points: 10,
    statement: (
      <>
        <p>
          Synthetic Reading Boost Trial numbers: using only students observed at endline, the ITT is 3.678; using everyone’s
          true endline (not observable in practice) it is 3.163. Attrition was 11.8% in treated schools and 8.7% in
          control schools. Mean baseline scores were 50.18 (treated) and 50.25 (control) for all students, but 50.64 and
          50.20 among stayers. Endline scores rise by 0.6 points per baseline point.
        </p>
        <p>
          <strong>(a)</strong> How large is the attrition bias? Explain its direction using the baseline numbers, and
          estimate how much of it the baseline imbalance among stayers explains.
        </p>
        <p><strong>(b)</strong> Name two things you would do at the design or analysis stage about attrition.</p>
        <p>
          <strong>(c)</strong> A new trial randomizes <MathBlock inline math="J" /> schools of <MathBlock inline math="n = 40" /> students,
          half treated. With <MathBlock inline math="\sigma = 10" /> and <MathBlock inline math="\rho = 0.15" />,
        </p>
        <MathBlock math="\text{MDE} = (z_{0.975} + z_{0.80})\,\sigma\sqrt{\frac{\rho + (1-\rho)/n}{P(1-P)\,J}}." />
        <p>
          How many schools are needed for an MDE of 2 points? What is the MDE with 60 schools?
        </p>
        <p>
          <strong>(d)</strong> With 60 schools, what is the MDE if each school contributes 80 students instead of 40? Explain
          the result.
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          <strong>(a)</strong> Bias <MathBlock inline math="= 3.678 - 3.163 = 0.515" /> points, upward. Attrition is
          differential: weak students left treated schools more. Among stayers the treated group is now 0.44 points
          stronger at baseline, compared with −0.07 for all students, a shift of 0.51 points. With a 0.6 slope this
          alone adds about <MathBlock inline math="0.6 \times 0.51 \approx 0.31" /> points, roughly 60% of the bias; the
          rest comes from other differences between stayers and leavers (for example, stayers attended tutoring more).
          Equal attrition rates would not guarantee no bias; what matters is <em>who</em> leaves.
        </p>
        <p>
          <strong>(b)</strong> Design: invest in tracking (contact details, follow-up of a random subsample of
          attriters), minimize burden of the endline. Analysis: report attrition by arm and baseline traits of stayers,
          control for baseline scores, and report bounds (trimming the arm with less attrition) rather than just the
          stayer comparison.
        </p>
        <p>
          <strong>(c)</strong> With <MathBlock inline math="P = 1/2" />, <MathBlock inline math="\rho + (1-\rho)/40 = 0.17125" />.
          Solving for <MathBlock inline math="J" />:
        </p>
        <MathBlock math="J = \Big(\frac{2.80}{2}\Big)^2 \cdot 10^2 \cdot \frac{0.17125}{0.25} \approx 134, \qquad \text{so } J = 136 \text{ schools (68 per arm)}." />
        <p>
          With <MathBlock inline math="J = 60" />: <MathBlock inline math="\text{MDE} = 2.80(10)\sqrt{0.17125/15} \approx 2.99" /> points,
          matching the clustered-SE MDE of the actual trial (about 2.98).
        </p>
        <p>
          <strong>(d)</strong> <MathBlock inline math="\rho + (1-\rho)/80 = 0.1606" />, so the MDE is{' '}
          <MathBlock inline math="2.80(10)\sqrt{0.1606/15} \approx 2.90" />: doubling the students per school barely helps,
          because the school-level variance <MathBlock inline math="\rho" /> does not shrink with more students. Power
          comes from the number of clusters.
        </p>
      </>
    ),
    answer: '(a) bias ≈ 0.515 up; ≈ 0.31 from the baseline shift; (b) tracking, baseline controls, bounds; (c) J ≈ 134.4 → 136 schools; MDE ≈ 2.99 with 60; (d) ≈ 2.90, clusters matter',
  },
  {
    id: 'm2-p9',
    title: 'Reading a Mincer regression',
    level: 'exam',
    topic: 'The linear model: dummies, quadratics, logs, robust standard errors',
    points: 9,
    statement: (
      <>
        <p>On the synthetic Labor Market Study, OLS gives</p>
        <MathBlock math="\widehat{\log w} = \hat\beta_0 + 0.1104\,\text{educ} + 0.0293\,\text{exper} - 0.00044\,\text{exper}^2 - 0.1128\,\text{female}," />
        <p>
          with a classical SE on education of 0.00382 and a heteroskedasticity-robust SE of 0.00388.
        </p>
        <p><strong>(a)</strong> Interpret the female coefficient, exactly and approximately.</p>
        <p>
          <strong>(b)</strong> What is the marginal effect of one more year of experience at 10 years? At what experience
          is the predicted log wage highest?
        </p>
        <p>
          <strong>(c)</strong> Predict the log-wage difference between a man with 16 years of education and a woman with 12,
          both with 10 years of experience. Why is there no male dummy in the regression?
        </p>
        <p>
          <strong>(d)</strong> Give the robust 95% CI for the education coefficient. The data were generated with a true
          return of 0.08. What went wrong, and would a larger sample fix it?
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          <strong>(a)</strong> Holding education and experience fixed, women’s log wages are 0.1128 lower, about 11%
          lower wages; exactly <MathBlock inline math="e^{-0.1128} - 1 \approx -10.7\%" />. A dummy shifts the intercept.
        </p>
        <p>
          <strong>(b)</strong> <MathBlock inline math="\partial \widehat{\log w}/\partial\,\text{exper} = 0.0293 - 2(0.00044)\,\text{exper}" />, which at 10 years is{' '}
          <MathBlock inline math="0.0293 - 0.0088 = 0.0205" /> (about 2% per year). The peak is at{' '}
          <MathBlock inline math="0.0293/0.00088 \approx 33.3" /> years, outside the data range (0-30): within the data,
          wages rise with experience at a decreasing rate.
        </p>
        <p>
          <strong>(c)</strong> Experience terms cancel: <MathBlock inline math="4(0.1104) - (-0.1128) = 0.4416 + 0.1128 = 0.5544" />{' '}
          log points (about 74% higher wages, <MathBlock inline math="e^{0.5544} - 1" />). Including both a female and a male
          dummy with an intercept would be perfectly collinear (they sum to the constant): the dummy variable trap. Men
          are the omitted reference group.
        </p>
        <p>
          <strong>(d)</strong> <MathBlock inline math="0.1104 \pm 1.96(0.00388) = [0.1028,\ 0.1180]" />. It excludes 0.08:
          the estimate is precise but biased, because ability is omitted and is positively correlated with schooling
          (Problem 9 of Mock 1 has the formula). Robust SEs fix the variance estimate under heteroskedasticity, not bias;
          a larger sample only shrinks the interval around the wrong value.
        </p>
      </>
    ),
    answer: '(a) −0.1128 log points ≈ −10.7%; (b) 0.0205 at 10 years, peak ≈ 33.3 years; (c) 0.5544; dummy trap; (d) [0.1028, 0.1180]; omitted ability bias, not fixed by n',
  },
  {
    id: 'm2-p10',
    title: 'Distance to college as an instrument',
    level: 'exam',
    topic: 'Instrumental variables and two-stage least squares',
    points: 8,
    statement: (
      <>
        <p>
          In the synthetic Labor Market Study, distance to the nearest college (km) was assigned independently of ability.
          Regressing education on distance gives a slope of −0.049 years per km (first-stage F = 264). Regressing log
          wage on distance gives −0.00385 per km. OLS of log wage on education gives 0.110.
        </p>
        <p><strong>(a)</strong> Compute the IV estimate of the return to schooling. Compare it with OLS.</p>
        <p>
          <strong>(b)</strong> State the three conditions for distance to be a valid instrument, and assess each here.
          Give one realistic reason the exclusion restriction could fail.
        </p>
        <p>
          <strong>(c)</strong> Interpret the first stage and reduced form for a worker who grew up 10 km farther away.
          Whose return does the IV estimate measure?
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          <strong>(a)</strong> Indirect least squares (reduced form over first stage):
        </p>
        <MathBlock math="\hat\beta_{IV} = \frac{-0.00385}{-0.049} \approx 0.0786." />
        <p>
          Below the OLS 0.110 and close to the true 0.08: OLS is contaminated by ability bias; IV uses only the variation
          in schooling caused by distance, which is unrelated to ability.
        </p>
        <p>
          <strong>(b)</strong> Relevance: distance must move schooling; F = 264 is far above the rule-of-thumb 10, so
          the instrument is strong. Independence: distance as good as randomly assigned (true by construction here; in
          real data families choose where to live). Exclusion: distance affects wages only through schooling. It
          could fail if places near colleges are cities with higher wages, so distance proxies for local labor markets;
          controlling for region helps but cannot be tested directly.
        </p>
        <p>
          <strong>(c)</strong> 10 km farther: 0.49 fewer years of schooling and log wages 0.0385 lower (about 3.9%); the
          ratio is the return per year. Under monotonicity, IV estimates a LATE: the return for workers whose schooling
          responds to distance (marginal students), which need not equal the average return in the population.
        </p>
      </>
    ),
    answer: '(a) 0.00385/0.049 ≈ 0.0786 < OLS 0.110 (ability bias); (b) relevance (F = 264), independence, exclusion (local wages could violate); (c) −0.49 years, −0.0385 log wage; LATE for compliers',
  },
  {
    id: 'm2-p11',
    title: 'A scholarship cutoff',
    level: 'exam',
    topic: 'Regression discontinuity design',
    points: 8,
    statement: (
      <>
        <p>
          In the synthetic Labor Market Study, everyone scoring at least 70 on a test at age 18 gets a scholarship. Local linear
          regressions of log wage on the score <MathBlock inline math="s" /> within 10 points of the cutoff give
        </p>
        <MathBlock math="\text{below: } 2.80 + 0.010(s-70), \qquad \text{above: } 2.94 + 0.012(s-70)." />
        <p>
          (These two lines are illustrative.) The estimated jump at the cutoff with three bandwidths is: 0.0724 (SE 0.0717)
          within 5 points, 0.1446 (SE 0.0537) within 10, and 0.1175 (SE 0.0414) within 20.
        </p>
        <p>
          <strong>(a)</strong> From the two lines, what is the estimated effect of the scholarship at the cutoff? What
          identifying assumption is needed?
        </p>
        <p>
          <strong>(b)</strong> Give 95% CIs for the three bandwidth estimates. Explain the trade-off the bandwidth controls.
        </p>
        <p>
          <strong>(c)</strong> Students may retake the test until they pass 70. What would you check, and why would it
          invalidate the design? For which students is the RD effect defined?
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          <strong>(a)</strong> At <MathBlock inline math="s = 70" /> the two lines give 2.80 and 2.94: a jump of 0.14 log
          points (about 15%, <MathBlock inline math="e^{0.14}-1" />). The slopes differ slightly; only the intercepts at
          the cutoff matter. Assumption: the conditional means of the potential outcomes,{' '}
          <MathBlock inline math="E[Y_i(0)\mid s]" /> and <MathBlock inline math="E[Y_i(1)\mid s]" />, are continuous at 70,
          so nothing else jumps at the cutoff and students just below are a valid comparison for those just above.
        </p>
        <p><strong>(b)</strong></p>
        <MathBlock math="h=5: [-0.068,\ 0.213]; \quad h=10: [0.039,\ 0.250]; \quad h=20: [0.036,\ 0.199]." />
        <p>
          A narrow bandwidth compares students who are most alike (low bias from curvature) but uses few observations
          (high variance: the h = 5 interval includes zero). A wide bandwidth is precise but relies on the linear fit
          holding far from the cutoff. The three estimates are statistically consistent with each other and with the
          true synthetic effect of 0.10; report several bandwidths.
        </p>
        <p>
          <strong>(c)</strong> Check the density of scores around 70 (bunching just above, a McCrary-type test) and
          whether baseline traits jump at 70. If determined students retake until they pass, those just above differ
          from those just below in ways that also affect wages, breaking continuity. The RD estimates the effect for
          students near a score of 70, not for the very weak or very strong.
        </p>
      </>
    ),
    answer: '(a) 0.14 log points; continuity of potential outcomes at 70; (b) [−0.068, 0.213], [0.039, 0.250], [0.036, 0.199]; bias-variance; (c) bunching/density and covariate checks; local effect at 70',
  },
]

export const mockExams: MockExam[] = [
  {
    id: 'mock-1',
    title: 'Mock Final Exam 1',
    durationMinutes: 180,
    instructions,
    problems: exam1,
  },
  {
    id: 'mock-2',
    title: 'Mock Final Exam 2',
    durationMinutes: 180,
    instructions,
    problems: exam2,
  },
]
