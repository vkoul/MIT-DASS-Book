import type { Problem } from '../types'
import { MathBlock } from '../../components/content/MathBlock'

// Exam-style problems for Chapter 12 (lecture 12: assessing and deriving estimators).
// Every numeric answer is recomputed in scripts/checks/problems-ch12.mjs.
export const problems: Problem[] = [
  {
    id: 'ch12-p1',
    title: 'Biased but better?',
    level: 'core',
    topic: 'Mean squared error',
    points: 4,
    statement: (
      <p>
        Estimator A is unbiased for θ with variance 12. Estimator B has bias 2 and variance 5. Compute the mean squared
        error of each. Which would you choose by the MSE criterion?
      </p>
    ),
    solution: (
      <>
        <p>
          <MathBlock inline math="\mathrm{MSE} = \mathrm{Var} + \mathrm{Bias}^2" />. For A:{' '}
          <MathBlock inline math="12 + 0^2 = 12" />. For B: <MathBlock inline math="5 + 2^2 = 9" />.
        </p>
        <p>
          B has the smaller MSE, so the MSE criterion prefers it. Meaning: a little bias can be worth accepting when it
          buys a large cut in variance; on average B lands closer to θ (in squared distance) than A does.
        </p>
      </>
    ),
    answer: 'MSE(A) = 12, MSE(B) = 9; choose B',
  },
  {
    id: 'ch12-p2',
    title: 'Method of moments for an exponential rate',
    level: 'core',
    topic: 'Method of moments',
    points: 4,
    statement: (
      <p>
        <MathBlock inline math="X_1, \ldots, X_n" /> are i.i.d. exponential with rate λ, so{' '}
        <MathBlock inline math="E(X) = 1/\lambda" />. Find the method-of-moments estimator of λ and compute it for the
        data 2, 4, 1, 5.
      </p>
    ),
    solution: (
      <>
        <p>
          Equate the first population moment to the first sample moment and put a hat on the parameter:{' '}
          <MathBlock inline math="1/\hat\lambda = \bar X_n" />, so <MathBlock inline math="\hat\lambda = 1/\bar X_n" />.
        </p>
        <p>
          The sample mean is <MathBlock inline math="(2 + 4 + 1 + 5)/4 = 3" />, so{' '}
          <MathBlock inline math="\hat\lambda = 1/3 \approx 0.333" />. Meaning: events arrive at an estimated rate of one
          per 3 time units.
        </p>
      </>
    ),
    answer: 'λ̂ = 1/X̄ = 1/3',
  },
  {
    id: 'ch12-p3',
    title: 'The sample maximum for U[0, θ]: biased but efficient',
    level: 'exam',
    topic: 'Bias, efficiency and MSE',
    points: 10,
    statement: (
      <>
        <p>
          <MathBlock inline math="X_1, \ldots, X_n" /> are i.i.d. <MathBlock inline math="U[0, \theta]" />. Let{' '}
          <MathBlock inline math="X_{(n)} = \max_i X_i" />.
        </p>
        <p>
          (a) Find the CDF and PDF of <MathBlock inline math="X_{(n)}" />, and show{' '}
          <MathBlock inline math="E[X_{(n)}] = \frac{n}{n+1}\theta" />. What is the bias?
        </p>
        <p>
          (b) Given <MathBlock inline math="\mathrm{Var}[X_{(n)}] = \frac{n\theta^2}{(n+1)^2(n+2)}" />, show that{' '}
          <MathBlock inline math="\mathrm{MSE}[X_{(n)}] = \frac{2\theta^2}{(n+1)(n+2)}" />.
        </p>
        <p>
          (c) For n = 5, compare (as multiples of θ²) the MSE of <MathBlock inline math="X_{(n)}" />, of{' '}
          <MathBlock inline math="2\bar X_n" /> (variance θ²/(3n)), and of the bias-corrected{' '}
          <MathBlock inline math="\frac{n+1}{n}X_{(n)}" /> (variance θ²/(n(n+2))). Rank them.
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          (a) The maximum is at most x exactly when every draw is, and the draws are independent, so{' '}
          <MathBlock inline math="F_{(n)}(x) = P(X_1 \le x)\cdots P(X_n \le x) = (x/\theta)^n" /> for{' '}
          <MathBlock inline math="0 \le x \le \theta" />. Differentiating,{' '}
          <MathBlock inline math="f_{(n)}(x) = n x^{n-1}/\theta^n" />. Then{' '}
          <MathBlock inline math="E[X_{(n)}] = \int_0^\theta x \cdot \frac{n x^{n-1}}{\theta^n}\,dx = \frac{n}{\theta^n}\cdot\frac{\theta^{n+1}}{n+1} = \frac{n}{n+1}\theta" />.
          The bias is <MathBlock inline math="\frac{n}{n+1}\theta - \theta = -\frac{\theta}{n+1}" />: always too low,
          as expected for a rule that can never exceed θ.
        </p>
        <p>
          (b) <MathBlock inline math="\mathrm{MSE} = \frac{n\theta^2}{(n+1)^2(n+2)} + \frac{\theta^2}{(n+1)^2} = \frac{\theta^2\,[n + (n+2)]}{(n+1)^2(n+2)} = \frac{2\theta^2}{(n+1)(n+2)}" />.
        </p>
        <p>
          (c) With n = 5: MSE of the maximum = 2/42 = 0.0476θ². MSE of 2X̄ (unbiased, so MSE = variance) = 1/15 =
          0.0667θ². MSE of the corrected maximum (unbiased) = 1/35 = 0.0286θ². Ranking from best: corrected maximum,
          maximum, 2X̄.
        </p>
        <p>
          Meaning: among the two unbiased estimators, the corrected maximum is more efficient than 2X̄, and even the
          biased maximum beats 2X̄ on MSE. The maximum&apos;s MSE falls like 1/n² while 2X̄&apos;s falls like 1/n.
        </p>
      </>
    ),
    answer: '(a) bias −θ/(n+1); (c) n = 5: 0.0286θ² (corrected max) < 0.0476θ² (max) < 0.0667θ² (2X̄)',
  },
  {
    id: 'ch12-p4',
    title: 'Riverton: mean versus median under missing incomes',
    level: 'exam',
    topic: 'Unbiasedness and consistency',
    points: 10,
    statement: (
      <>
        <p>
          In the synthetic Riverton survey, 72 of 2,000 households (3.6%) refused to report income, and refusals are
          much more common among the richest 10%. Because the data are synthetic, we also know the true values for all
          2,000 households: true mean 849.8 and true median 698.2. Among the 1,928 reported incomes, the mean is 832.2
          and the median is 694.0.
        </p>
        <p>(a) Estimate the bias of the observed mean and of the observed median, in levels and as a percentage of the truth.</p>
        <p>(b) Explain why the median is hurt less.</p>
        <p>
          (c) A colleague says: &quot;The sample mean is unbiased and consistent, so if we survey 20,000 households the
          problem goes away.&quot; Respond.
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          (a) Mean: <MathBlock inline math="832.2 - 849.8 = -17.6" />, about <MathBlock inline math="-2.1\%" />. Median:{' '}
          <MathBlock inline math="694.0 - 698.2 = -4.2" />, about <MathBlock inline math="-0.6\%" />.
        </p>
        <p>
          (b) The missing incomes are mostly very large ones. Dropping them pulls the mean down by the full size of
          those large values. The median depends only on which observation sits in the middle; removing a few values
          from the top tail moves the middle position by a few ranks, a small change where the data are dense.
        </p>
        <p>
          (c) The unbiasedness theorem assumes an i.i.d. sample from the population of interest. The reported incomes
          are a sample from a different population, households willing to report, whose mean is lower. A larger sample
          makes the observed mean converge, consistently, to that wrong target: the bias of about −2% stays while the
          standard error shrinks, so a large survey would give a confidently wrong answer. The classic mistake is to
          treat a large n as a cure for non-random missingness.
        </p>
        <p>
          Meaning: an estimator&apos;s properties depend on how the data were generated, not only on the formula. These
          numbers come from synthetic data built to show the effect.
        </p>
      </>
    ),
    answer: '(a) mean −17.6 (−2.1%), median −4.2 (−0.6%); (c) bias does not shrink with n',
  },
  {
    id: 'ch12-p5',
    title: 'Poisson maximum likelihood and a misspecified model',
    level: 'exam',
    topic: 'Maximum likelihood',
    points: 10,
    statement: (
      <>
        <p>
          (a) Clinic visits <MathBlock inline math="X_1, \ldots, X_n" /> are modelled as i.i.d. Poisson(λ). Write the
          log-likelihood and find the MLE of λ. Compute it for the data 0, 2, 1, 3, 4.
        </p>
        <p>
          (b) The MLE of a function of λ is that function of the MLE. Estimate P(X = 0) for the data in (a).
        </p>
        <p>
          (c) In the synthetic Riverton survey, the mean number of clinic visits is 1.73, the variance is 2.82, and 25.5%
          of households had zero visits. What share of zeros does the Poisson MLE imply? What does the comparison say
          about the model?
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          (a) <MathBlock inline math="L(\lambda \mid x) = \prod_i e^{-\lambda}\lambda^{x_i}/x_i!" />, so{' '}
          <MathBlock inline math="\ell(\lambda) = -n\lambda + \big(\sum x_i\big)\log\lambda - \sum \log x_i!" />. Setting{' '}
          <MathBlock inline math="\ell'(\lambda) = -n + \sum x_i/\lambda = 0" /> gives{' '}
          <MathBlock inline math="\hat\lambda = \bar X_n" />; the second derivative{' '}
          <MathBlock inline math="-\sum x_i/\lambda^2 < 0" /> confirms a maximum. Here{' '}
          <MathBlock inline math="\hat\lambda = 10/5 = 2" />.
        </p>
        <p>
          (b) <MathBlock inline math="P(X = 0) = e^{-\lambda}" />, so the estimate is{' '}
          <MathBlock inline math="e^{-2} \approx 0.135" />.
        </p>
        <p>
          (c) The Poisson MLE is <MathBlock inline math="\hat\lambda = 1.73" />, implying a zero share of{' '}
          <MathBlock inline math="e^{-1.73} \approx 0.177" />, well below the observed 0.255. A Poisson variable has
          variance equal to its mean, but here the variance (2.82) is much larger than the mean (1.73): the data are
          overdispersed. The MLE did its job within the assumed family, but the family is wrong, and the lecture warns
          that MLEs can be sensitive to such misspecification.
        </p>
        <p>
          Meaning: the mean is still estimated well (it equals the sample mean), but predictions that depend on the
          shape of the distribution, such as the share of non-users, are off.
        </p>
      </>
    ),
    answer: '(a) λ̂ = X̄ = 2; (b) e⁻² ≈ 0.135; (c) implied 0.177 vs observed 0.255: overdispersion, model misspecified',
  },
  {
    id: 'ch12-p6',
    title: 'A likelihood that is flat on an interval',
    level: 'exam',
    topic: 'Maximum likelihood',
    points: 10,
    statement: (
      <>
        <p>
          <MathBlock inline math="X_1, \ldots, X_n" /> are i.i.d. uniform on <MathBlock inline math="[\theta - \tfrac12, \theta + \tfrac12]" />{' '}
          (density 1 on that interval). The data are 2.3, 2.9, 2.6, 2.1.
        </p>
        <p>(a) Write the likelihood in terms of the order statistics and find the set of maximum likelihood estimates.</p>
        <p>(b) Find the method-of-moments estimate. Is it in the set from (a)?</p>
        <p>(c) What would you conclude if a sample from this model had a range larger than 1?</p>
      </>
    ),
    solution: (
      <>
        <p>
          (a) Each density factor is 1 if <MathBlock inline math="\theta - \tfrac12 \le x_i \le \theta + \tfrac12" /> and 0
          otherwise. The product is 1 exactly when every observation fits, that is when{' '}
          <MathBlock inline math="X_{(n)} - \tfrac12 \le \theta \le X_{(1)} + \tfrac12" />, and 0 otherwise. Here{' '}
          <MathBlock inline math="X_{(1)} = 2.1" /> and <MathBlock inline math="X_{(n)} = 2.9" />, so every θ in{' '}
          <MathBlock inline math="[2.4,\ 2.6]" /> maximizes the likelihood. The MLE is not unique.
        </p>
        <p>
          (b) <MathBlock inline math="E(X) = \theta" />, so <MathBlock inline math="\hat\theta_{MM} = \bar X = 9.9/4 = 2.475" />,
          which is inside [2.4, 2.6].
        </p>
        <p>
          (c) An interval of length 1 cannot cover data spread over more than 1, so the likelihood would be zero for
          every θ. The model itself is contradicted by the data.
        </p>
        <p>
          Meaning: maximum likelihood need not give a single answer; here the data pin θ down only to a window, and any
          value in it (the midpoint 2.5 is a natural choice) is equally supported.
        </p>
      </>
    ),
    answer: '(a) any θ in [2.4, 2.6]; (b) 2.475, inside; (c) the model is wrong',
  },
  {
    id: 'ch12-p7',
    title: 'Why divide by n − 1, and why s is still biased',
    level: 'stretch',
    topic: 'Unbiasedness of the sample variance',
    points: 8,
    statement: (
      <>
        <p>
          (a) For an i.i.d. sample with variance σ², show that{' '}
          <MathBlock inline math="E\big[\sum_{i}(X_i - \bar X_n)^2\big] = (n-1)\sigma^2" />, so{' '}
          <MathBlock inline math="S^2 = \frac{1}{n-1}\sum_i (X_i - \bar X_n)^2" /> is unbiased.
        </p>
        <p>
          (b) Show that <MathBlock inline math="S = \sqrt{S^2}" /> is biased downward for σ (unless S is constant). Check
          it on the two-point population {'{'}0, 4{'}'} (each with probability ½, σ = 2) with n = 2.
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          (a) Write <MathBlock inline math="\sum (X_i - \bar X)^2 = \sum (X_i - \mu)^2 - n(\bar X - \mu)^2" /> (expand{' '}
          <MathBlock inline math="X_i - \mu = (X_i - \bar X) + (\bar X - \mu)" />; the cross term sums to zero because{' '}
          <MathBlock inline math="\sum(X_i - \bar X) = 0" />). Taking expectations,{' '}
          <MathBlock inline math="E = n\sigma^2 - n \cdot \sigma^2/n = (n-1)\sigma^2" />, using{' '}
          <MathBlock inline math="\mathrm{Var}(\bar X) = \sigma^2/n" /> from Chapter 11. Dividing by n − 1 gives{' '}
          <MathBlock inline math="E(S^2) = \sigma^2" />.
        </p>
        <p>
          (b) <MathBlock inline math="0 \le \mathrm{Var}(S) = E(S^2) - [E(S)]^2 = \sigma^2 - [E(S)]^2" />, so{' '}
          <MathBlock inline math="E(S) \le \sigma" />, with equality only if S never varies. Check: the four equally
          likely samples (0,0), (0,4), (4,0), (4,4) give S² = 0, 8, 8, 0, so E(S²) = 4 = σ², but S = 0, √8, √8, 0 and{' '}
          <MathBlock inline math="E(S) = \sqrt 8/2 \approx 1.414 < 2" />.
        </p>
        <p>
          Meaning: unbiasedness is not preserved by nonlinear transformations. The deviations from X̄ are smaller than
          deviations from μ because X̄ is fitted to the same data, which the n − 1 corrects; the square root then bends
          the average down again (Jensen&apos;s inequality).
        </p>
      </>
    ),
    answer: '(a) E[Σ(Xᵢ − X̄)²] = (n − 1)σ²; (b) E(S) ≤ σ; in the example E(S) ≈ 1.414 < 2',
  },
]
