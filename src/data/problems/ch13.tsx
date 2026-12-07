import type { Problem } from '../types'
import { MathBlock } from '../../components/content/MathBlock'

// Exam-style problems for Chapter 13 (lecture 13: confidence intervals, hypothesis tests, power).
// Original problems. Every number is verified in scripts/checks/problems-ch13.mjs.
export const problems: Problem[] = [
  {
    id: 'ch13-p1',
    title: 'Case 1: an interval when sigma is known',
    level: 'core',
    topic: 'Confidence intervals (normal, known variance)',
    points: 4,
    statement: (
      <>
        <p>
          A machine fills bags whose weights are i.i.d. <MathBlock inline math="N(\mu, \sigma^2)" /> with{' '}
          <MathBlock inline math="\sigma = 12" /> grams known from the manufacturer. A sample of{' '}
          <MathBlock inline math="n = 36" /> bags has mean <MathBlock inline math="\bar x = 50" /> grams (synthetic numbers).
          Construct a 95% confidence interval for <MathBlock inline math="\mu" />.
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          Assumptions: i.i.d. normal draws and <MathBlock inline math="\sigma" /> known, so this is the lecture&apos;s case 1 and
          the pivot <MathBlock inline math="(\bar X - \mu)/(\sigma/\sqrt n)" /> is exactly <MathBlock inline math="N(0,1)" />.
        </p>
        <p>
          Step 1. Standard error: <MathBlock inline math="\sigma/\sqrt n = 12/6 = 2" />.
        </p>
        <p>
          Step 2. Critical value: <MathBlock inline math="-\Phi^{-1}(0.025) = 1.96" />.
        </p>
        <p>
          Step 3. Interval: <MathBlock inline math="50 \pm 1.96 \times 2 = 50 \pm 3.92 = [46.08,\ 53.92]" />.
        </p>
        <p>
          Meaning: the rule &ldquo;sample mean plus or minus 3.92&rdquo; captures the true mean fill in 95% of repeated
          samples of 36 bags; this particular interval either contains it or not.
        </p>
      </>
    ),
    answer: '[46.08, 53.92]',
  },
  {
    id: 'ch13-p2',
    title: 'Case 2 and the classic 1.96 mistake',
    level: 'core',
    topic: 'Confidence intervals (normal, unknown variance; t distribution)',
    points: 4,
    statement: (
      <>
        <p>
          Nine i.i.d. normal observations have <MathBlock inline math="\bar x = 20" /> and sample standard deviation{' '}
          <MathBlock inline math="s = 6" />. A classmate reports the 95% interval <MathBlock inline math="20 \pm 1.96 \times 6/3" />.
          Give the correct 95% interval and explain what is wrong with the classmate&apos;s.
          Use <MathBlock inline math="t^{-1}_{8}(0.975) = 2.306" />.
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          Because <MathBlock inline math="\sigma" /> is unknown and replaced by <MathBlock inline math="s" />, the pivot is{' '}
          <MathBlock inline math="(\bar X-\mu)/(s/\sqrt n) \sim t_{n-1} = t_8" />, not <MathBlock inline math="N(0,1)" /> (case 2).
        </p>
        <p>
          SE <MathBlock inline math="= 6/\sqrt 9 = 2" />. Margin <MathBlock inline math="= 2.306 \times 2 = 4.612" />.
          Interval <MathBlock inline math="[15.388,\ 24.612]" />.
        </p>
        <p>
          The mistake: using the normal critical value 1.96 with an estimated sigma and a tiny sample. The classmate&apos;s
          interval <MathBlock inline math="[16.08,\ 23.92]" /> is too narrow: its true coverage under the normal model is
          <MathBlock inline math="\;2F_{t_8}(1.96) - 1 \approx 0.914" />, not 0.95.
        </p>
        <p>
          Meaning: estimating sigma adds uncertainty, and the t distribution&apos;s fatter tails are the price; the price is
          large at <MathBlock inline math="n = 9" /> and vanishes as <MathBlock inline math="n" /> grows.
        </p>
      </>
    ),
    answer: '[15.388, 24.612]; the 1.96 version covers only about 91.4%',
  },
  {
    id: 'ch13-p3',
    title: 'Choosing the critical value: the alpha-beta trade-off',
    level: 'exam',
    topic: 'Hypothesis testing: type I and type II errors, critical region',
    points: 10,
    statement: (
      <>
        <p>
          <MathBlock inline math="X_1,\dots,X_{36}" /> are i.i.d. <MathBlock inline math="N(\mu, 9)" /> (variance known). Test{' '}
          <MathBlock inline math="H_0: \mu = 0" /> against the simple alternative <MathBlock inline math="H_A: \mu = 1" /> with the
          critical region <MathBlock inline math="C = \{\bar X > k\}" />.
        </p>
        <p>(a) For <MathBlock inline math="k = 0.5" />, compute <MathBlock inline math="\alpha" /> and <MathBlock inline math="\beta" />.</p>
        <p>(b) Find <MathBlock inline math="k" /> so that <MathBlock inline math="\alpha = 0.05" />, and the resulting <MathBlock inline math="\beta" /> and power.</p>
        <p>(c) Repeat (b) with <MathBlock inline math="n = 144" />.</p>
        <p>(d) In one sentence each: what happens to <MathBlock inline math="\alpha" /> and <MathBlock inline math="\beta" /> when <MathBlock inline math="k" /> rises, and what does a larger <MathBlock inline math="n" /> buy?</p>
      </>
    ),
    solution: (
      <>
        <p>
          Setup: under either hypothesis <MathBlock inline math="\bar X \sim N(\mu, 9/36)" />, so SE{' '}
          <MathBlock inline math="= 3/6 = 0.5" />. Normality and the known variance are maintained hypotheses; only the value of{' '}
          <MathBlock inline math="\mu" /> is tested.
        </p>
        <p>
          (a) <MathBlock inline math="\alpha = P(\bar X > 0.5 \mid \mu = 0) = 1 - \Phi(0.5/0.5) = 1-\Phi(1) = 0.1587" />.{' '}
          <MathBlock inline math="\beta = P(\bar X \le 0.5 \mid \mu = 1) = \Phi((0.5-1)/0.5) = \Phi(-1) = 0.1587" />. (Equal here
          because <MathBlock inline math="k" /> sits halfway between the two means.)
        </p>
        <p>
          (b) Need <MathBlock inline math="1 - \Phi(k/0.5) = 0.05" />, so <MathBlock inline math="k = 1.645 \times 0.5 = 0.822" />.
          Then <MathBlock inline math="\beta = \Phi((0.822 - 1)/0.5) = \Phi(-0.355) = 0.361" /> and power{' '}
          <MathBlock inline math="= 1 - \beta = 0.639" />.
        </p>
        <p>
          (c) SE <MathBlock inline math="= 3/12 = 0.25" />, <MathBlock inline math="k = 1.645 \times 0.25 = 0.411" />,{' '}
          <MathBlock inline math="\beta = \Phi((0.411-1)/0.25) = \Phi(-2.355) = 0.009" />, power about 0.991.
        </p>
        <p>
          (d) Raising <MathBlock inline math="k" /> shrinks the critical region, so <MathBlock inline math="\alpha" /> falls and{' '}
          <MathBlock inline math="\beta" /> rises: fixing any one of <MathBlock inline math="\alpha, \beta, k" /> fixes the other two.
          A larger <MathBlock inline math="n" /> tightens both sampling distributions, so both errors can be small at once.
        </p>
        <p>Meaning: with a fixed sample you trade one error for the other; only more information lowers both.</p>
      </>
    ),
    answer: '(a) alpha = beta = 0.1587; (b) k = 0.822, beta = 0.361, power 0.639; (c) k = 0.411, beta = 0.009',
  },
  {
    id: 'ch13-p4',
    title: 'Running case: an interval for mean income',
    level: 'exam',
    topic: 'Confidence intervals in practice (CLT, clustering, bias)',
    points: 10,
    statement: (
      <>
        <p>
          In the synthetic Riverton Household Survey, 1,928 of 2,000 households report income. The reported incomes have
          mean <MathBlock inline math="\bar x = 832.2" /> and standard deviation <MathBlock inline math="s = 545.3" />.
          Households are grouped in 40 villages; the 40 village means of reported income have mean 835.3 and standard
          deviation 301.8.
        </p>
        <p>(a) Treating households as i.i.d., give a 95% interval for mean income. Why may you use a normal critical value although income is skewed?</p>
        <p>(b) Because the data are synthetic we know the true mean over all 2,000 households: 849.8. Is it inside the interval from (a)? Explain why, naming the assumption that fails.</p>
        <p>(c) Treat each village mean as one observation (the conservative approach for clustered data). Give the 95% interval using <MathBlock inline math="t^{-1}_{39}(0.975) = 2.023" />. By what factor is the standard error larger than in (a)?</p>
        <p>(d) Which interval would you report, and what can neither interval fix?</p>
      </>
    ),
    solution: (
      <>
        <p>
          (a) SE <MathBlock inline math="= 545.3/\sqrt{1928} = 545.3/43.91 = 12.42" />. Interval{' '}
          <MathBlock inline math="832.2 \pm 1.96 \times 12.42 = 832.2 \pm 24.34 = [807.9,\ 856.5]" />. With 1,928 observations the
          Central Limit Theorem makes the sample mean approximately normal even though individual incomes are right-skewed,
          and with so many degrees of freedom the t and normal critical values agree.
        </p>
        <p>
          (b) Yes, but only just: 849.8 lies inside <MathBlock inline math="[807.9, 856.5]" />, 6.7 below the upper end, while the
          interval is centred 17.6 below the truth. The centre is off because high-income households refuse more often
          (missing not at random), so the reported mean is biased downward. The interval formula assumes the estimator is
          centred on the estimand; it accounts for sampling noise only. With a bias of 17.6 against an SE of 12.4, this
          procedure would miss the true mean in about 29% of samples, not 5%.
        </p>
        <p>
          (c) SE <MathBlock inline math="= 301.8/\sqrt{40} = 47.72" />. Interval{' '}
          <MathBlock inline math="835.3 \pm 2.023 \times 47.72 = 835.3 \pm 96.52 = [738.8,\ 931.8]" />. The ratio of standard
          errors is <MathBlock inline math="47.72/12.42 = 3.84" />: incomes in the same village move together, so 1,928 households
          carry far less independent information than 1,928 separate draws.
        </p>
        <p>
          (d) Report the village-level (clustered) interval, because households in a village are not independent and the
          naive interval is far too narrow. Neither interval removes the nonresponse bias: that needs a model of who refuses
          or extra data, not a wider interval.
        </p>
        <p>Meaning: an interval answers &ldquo;how much could chance move this estimate?&rdquo;, not &ldquo;is the estimate aimed at the right target?&rdquo;</p>
      </>
    ),
    answer: '(a) [807.9, 856.5]; (b) 849.8 is inside but near the edge; the centre is 17.6 too low because of refusals; (c) [738.8, 931.8], SE 3.84 times larger',
  },
  {
    id: 'ch13-p5',
    title: 'Running case: is the tutoring effect zero?',
    level: 'exam',
    topic: 'Hypothesis tests for a treatment effect; clustered standard errors',
    points: 10,
    statement: (
      <>
        <p>
          In the synthetic Reading Boost Trial (60 schools of 40 students, 30 schools assigned to offer tutoring), the
          difference in mean endline scores between students in offer and non-offer schools is 3.678 points. Software reports
          a standard error of 0.408 if students are treated as independent and 1.063 if errors are clustered by school.
        </p>
        <p>(a) Using the naive SE, give the 95% interval and the t statistic for <MathBlock inline math="H_0" />: effect = 0.</p>
        <p>(b) Repeat with the clustered SE, and give the two-sided normal p-value. Is <MathBlock inline math="H_0" /> rejected at the 1% level?</p>
        <p>(c) The outcome has intraclass correlation about 0.15. Compute the design effect <MathBlock inline math="1 + (m-1)\rho" /> for <MathBlock inline math="m = 40" /> and its square root, and compare with the ratio of the two SEs.</p>
        <p>(d) A colleague says: &ldquo;the naive interval is narrower, so it is more precise and we should report it.&rdquo; Respond.</p>
      </>
    ),
    solution: (
      <>
        <p>
          (a) <MathBlock inline math="3.678 \pm 1.96 \times 0.408 = [2.878,\ 4.478]" />; <MathBlock inline math="t = 3.678/0.408 = 9.01" />.
        </p>
        <p>
          (b) <MathBlock inline math="3.678 \pm 1.96 \times 1.063 = [1.595,\ 5.761]" />; <MathBlock inline math="t = 3.678/1.063 = 3.46" />;
          <MathBlock inline math="\;p = 2(1-\Phi(3.46)) \approx 0.0005" />. Yes, rejected at 1% (critical value 2.576).
        </p>
        <p>
          (c) <MathBlock inline math="1 + 39 \times 0.15 = 6.85" />, <MathBlock inline math="\sqrt{6.85} = 2.62" />. The SE ratio is{' '}
          <MathBlock inline math="1.063/0.408 = 2.61" />: almost exactly the predicted inflation.
        </p>
        <p>
          (d) The naive interval is narrower only because it pretends to have 2,400 independent students. Assignment was by
          school, and students in a school share teachers and peers, so the effective sample is closer to 60 schools. Its
          coverage would be far below 95%. Report the clustered result; here the conclusion (an effect different from zero)
          survives, but the honest uncertainty is 2.6 times larger.
        </p>
        <p>Meaning: the standard error must reflect how the data were generated, and in a cluster-randomized trial that means clustering at the level of assignment.</p>
      </>
    ),
    answer: '(a) [2.878, 4.478], t = 9.01; (b) [1.595, 5.761], t = 3.46, p about 0.0005, reject at 1%; (c) sqrt(6.85) = 2.62 vs ratio 2.61',
  },
  {
    id: 'ch13-p6',
    title: 'Planning an experiment: sample size and power',
    level: 'exam',
    topic: 'Power calculations for a randomized experiment',
    points: 10,
    statement: (
      <>
        <p>
          You plan a two-arm experiment with outcome standard deviation <MathBlock inline math="\sigma = 10" /> in both arms,
          two-sided <MathBlock inline math="\alpha = 0.05" />, and target power <MathBlock inline math="1-\beta = 0.80" />. A fraction{' '}
          <MathBlock inline math="\gamma" /> of the <MathBlock inline math="N" /> units is treated. Use
        </p>
        <MathBlock math="N = \frac{\big(\Phi^{-1}(1-\beta) + \Phi^{-1}(1-\alpha/2)\big)^2\,\sigma^2}{\tau^2\,\gamma(1-\gamma)}, \qquad \Phi^{-1}(0.8) = 0.8416." />
        <p>(a) Find <MathBlock inline math="N" /> to detect <MathBlock inline math="\tau = 2" /> with <MathBlock inline math="\gamma = 0.5" />.</p>
        <p>(b) The treatment is costly, so only a quarter of units can be treated (<MathBlock inline math="\gamma = 0.25" />). New <MathBlock inline math="N" />?</p>
        <p>(c) What if the effect worth detecting is <MathBlock inline math="\tau = 1" /> (with <MathBlock inline math="\gamma = 0.5" />)?</p>
        <p>(d) The budget allows only <MathBlock inline math="N = 400" /> with <MathBlock inline math="\gamma = 0.5" />. What is the power at <MathBlock inline math="\tau = 2" />?</p>
      </>
    ),
    solution: (
      <>
        <p>
          The factor <MathBlock inline math="(0.8416 + 1.96)^2 = 2.8016^2 = 7.849" /> appears throughout.
        </p>
        <p>
          (a) <MathBlock inline math="N = 7.849 \times 100/(4 \times 0.25) = 784.9" />, so <MathBlock inline math="N = 785" /> (in
          practice 786, 393 per arm).
        </p>
        <p>
          (b) <MathBlock inline math="\gamma(1-\gamma) = 0.1875" />, so <MathBlock inline math="N = 7.849 \times 100/(4 \times 0.1875) = 1046.5" />,
          about 1,047. Unequal arms waste information: the small arm&apos;s mean is noisy.
        </p>
        <p>
          (c) Halving <MathBlock inline math="\tau" /> multiplies <MathBlock inline math="N" /> by 4: <MathBlock inline math="7.849 \times 100/(1 \times 0.25) = 3139.6" />,
          about 3,140.
        </p>
        <p>
          (d) The SE of the difference is <MathBlock inline math="\sigma\sqrt{1/(N\gamma(1-\gamma))} = 10\sqrt{1/100} = 1" />. Power{' '}
          <MathBlock inline math="\approx \Phi(\tau/\text{SE} - 1.96) = \Phi(0.04) = 0.516" /> (the opposite tail adds about 0.00004).
        </p>
        <p>Meaning: the effect you need to detect drives the cost of a study more than anything else, because N scales with one over its square.</p>
      </>
    ),
    answer: '(a) 785; (b) 1,047; (c) 3,140; (d) power about 0.52',
  },
  {
    id: 'ch13-p7',
    title: 'Deriving the sample-size formula',
    level: 'stretch',
    topic: 'Power calculations: derivation',
    points: 8,
    statement: (
      <>
        <p>
          In a completely randomized experiment, <MathBlock inline math="N_t = \gamma N" /> units are treated and{' '}
          <MathBlock inline math="N_c = (1-\gamma)N" /> are controls, with common outcome variance <MathBlock inline math="\sigma^2" />.
          The test statistic is <MathBlock inline math="T = (\bar Y_t - \bar Y_c)/\sqrt{\sigma^2/N_t + \sigma^2/N_c}" />, and you reject when{' '}
          <MathBlock inline math="|T| > \Phi^{-1}(1-\alpha/2)" />.
        </p>
        <p>(a) Show that <MathBlock inline math="\text{Var}(\bar Y_t - \bar Y_c) = \sigma^2/(N\gamma(1-\gamma))" />.</p>
        <p>(b) If the true effect is <MathBlock inline math="\tau > 0" />, approximate the power and derive the formula for <MathBlock inline math="N" /> in problem 6.</p>
        <p>(c) Show that <MathBlock inline math="\gamma = 1/2" /> minimises <MathBlock inline math="N" />, and compute how many times larger <MathBlock inline math="N" /> must be with <MathBlock inline math="\gamma = 0.2" />.</p>
      </>
    ),
    solution: (
      <>
        <p>
          (a) The two arms are disjoint sets of independent units, so the variance of the difference is the sum:{' '}
          <MathBlock inline math="\sigma^2/(\gamma N) + \sigma^2/((1-\gamma)N) = \sigma^2\,\frac{(1-\gamma) + \gamma}{N\gamma(1-\gamma)} = \frac{\sigma^2}{N\gamma(1-\gamma)}" />.
        </p>
        <p>
          (b) By the CLT, <MathBlock inline math="T \approx N(\tau\sqrt{N\gamma(1-\gamma)}/\sigma,\ 1)" />. Write{' '}
          <MathBlock inline math="c = \Phi^{-1}(1-\alpha/2)" /> and <MathBlock inline math="\lambda = \tau\sqrt{N\gamma(1-\gamma)}/\sigma" />. Then power{' '}
          <MathBlock inline math="= P(T > c) + P(T < -c) = \Phi(\lambda - c) + \Phi(-c-\lambda)" />. The second term is negligible for{' '}
          <MathBlock inline math="\tau > 0" />, so set <MathBlock inline math="\Phi(\lambda - c) = 1-\beta" />, i.e.{' '}
          <MathBlock inline math="\lambda = \Phi^{-1}(1-\beta) + c" />. Squaring and solving:
        </p>
        <MathBlock math="N = \frac{\big(\Phi^{-1}(1-\beta) + \Phi^{-1}(1-\alpha/2)\big)^2 \sigma^2}{\tau^2\,\gamma(1-\gamma)}." />
        <p>
          (c) <MathBlock inline math="N" /> is proportional to <MathBlock inline math="1/(\gamma(1-\gamma))" />. The product{' '}
          <MathBlock inline math="\gamma(1-\gamma)" /> has derivative <MathBlock inline math="1 - 2\gamma" />, zero at{' '}
          <MathBlock inline math="\gamma = 1/2" />, where it is maximal (0.25). With <MathBlock inline math="\gamma = 0.2" />,{' '}
          <MathBlock inline math="\gamma(1-\gamma) = 0.16" />, so <MathBlock inline math="N" /> is <MathBlock inline math="0.25/0.16 = 1.5625" /> times larger.
        </p>
        <p>Meaning: power is a statement about where the sampling distribution of T sits under the alternative, and every design choice works by moving it further from the critical value.</p>
      </>
    ),
    answer: 'N = (z_{1-beta} + z_{1-alpha/2})^2 sigma^2 / (tau^2 gamma(1-gamma)); gamma = 1/2 is optimal; gamma = 0.2 needs 1.5625 times as many units',
  },
]
