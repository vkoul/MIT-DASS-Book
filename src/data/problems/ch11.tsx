import type { Problem } from '../types'
import { MathBlock } from '../../components/content/MathBlock'

// Exam-style problems for Chapter 11 (lecture 11: the sample mean, the CLT, and estimators).
// Every numeric answer is recomputed in scripts/checks/problems-ch11.mjs.
export const problems: Problem[] = [
  {
    id: 'ch11-p1',
    title: 'Moments of the sample mean',
    level: 'core',
    topic: 'The sample mean',
    points: 4,
    statement: (
      <>
        <p>
          Let <MathBlock inline math="X_1, \ldots, X_9" /> be a random sample (i.i.d.) from a distribution with
          mean <MathBlock inline math="\mu = 40" /> and variance <MathBlock inline math="\sigma^2 = 36" />. Find{' '}
          <MathBlock inline math="E(\bar X_9)" />, <MathBlock inline math="\mathrm{Var}(\bar X_9)" /> and the standard
          deviation of <MathBlock inline math="\bar X_9" />.
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          Expectation: <MathBlock inline math="E(\bar X_n) = \frac1n \sum E(X_i) = \frac1n \cdot n\mu = \mu = 40" />.
          This step uses only linearity of expectation, not independence.
        </p>
        <p>
          Variance: <MathBlock inline math="\mathrm{Var}(\bar X_n) = \frac{1}{n^2}\sum \mathrm{Var}(X_i) = \frac{\sigma^2}{n} = \frac{36}{9} = 4" />.
          This step uses independence, so that every covariance term is zero.
        </p>
        <p>
          Standard deviation (the standard error): <MathBlock inline math="\sqrt{4} = 2" />.
        </p>
        <p>
          Meaning: an average of 9 draws is centred on 40 like a single draw, but it is spread out only a third as much
          (2 instead of 6).
        </p>
      </>
    ),
    answer: 'E = 40, Var = 4, SD = 2',
  },
  {
    id: 'ch11-p2',
    title: 'Is a weighted average unbiased?',
    level: 'core',
    topic: 'Estimators and unbiasedness',
    points: 4,
    statement: (
      <>
        <p>
          With <MathBlock inline math="X_1, X_2, X_3" /> i.i.d. with mean <MathBlock inline math="\mu" /> and variance{' '}
          <MathBlock inline math="\sigma^2" />, consider <MathBlock inline math="\hat\theta = \tfrac16(X_1 + 2X_2 + 3X_3)" />.
          Is it unbiased for <MathBlock inline math="\mu" />? Compare its variance with that of{' '}
          <MathBlock inline math="\bar X_3" />.
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          <MathBlock inline math="E(\hat\theta) = \tfrac16(\mu + 2\mu + 3\mu) = \mu" />, so it is unbiased: the weights
          sum to one.
        </p>
        <p>
          <MathBlock inline math="\mathrm{Var}(\hat\theta) = \tfrac{1}{36}(1 + 4 + 9)\sigma^2 = \tfrac{14}{36}\sigma^2 = \tfrac{7}{18}\sigma^2 \approx 0.389\sigma^2" />,
          using independence. The sample mean has <MathBlock inline math="\sigma^2/3 \approx 0.333\sigma^2" />.
        </p>
        <p>
          Meaning: being unbiased is not enough to make an estimator good. Unequal weights waste information, so this
          estimator is noisier than the plain average.
        </p>
      </>
    ),
    answer: 'Unbiased; Var = 7σ²/18 ≈ 0.389σ², larger than σ²/3',
  },
  {
    id: 'ch11-p3',
    title: 'The CLT for a skewed population',
    level: 'exam',
    topic: 'The Central Limit Theorem',
    points: 10,
    statement: (
      <>
        <p>
          Waiting times <MathBlock inline math="X_1, \ldots, X_{100}" /> are i.i.d. exponential with mean 2 minutes (so
          variance 4).
        </p>
        <p>(a) Give the mean and standard deviation of <MathBlock inline math="\bar X_{100}" />.</p>
        <p>(b) Use the CLT to approximate <MathBlock inline math="P(\bar X_{100} > 2.3)" />.</p>
        <p>
          (c) The exact probability (the sum of 100 exponentials is a gamma variable) is about 0.072. Explain the
          direction of the error in (b), and why the approximation is still usable.
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          (a) <MathBlock inline math="E(\bar X_{100}) = 2" /> and{' '}
          <MathBlock inline math="\mathrm{SD}(\bar X_{100}) = \sqrt{4/100} = 0.2" />. Assumption: independent draws.
        </p>
        <p>
          (b) Standardize: <MathBlock inline math="z = (2.3 - 2)/0.2 = 1.5" />. The CLT says{' '}
          <MathBlock inline math="P\big((\bar X_n - \mu)/(\sigma/\sqrt n) \le z\big) \to \Phi(z)" />, so{' '}
          <MathBlock inline math="P(\bar X_{100} > 2.3) \approx 1 - \Phi(1.5) = 0.0668" />.
        </p>
        <p>
          (c) The exponential is skewed to the right (skewness 2), and the mean of 100 draws still has skewness{' '}
          <MathBlock inline math="2/\sqrt{100} = 0.2" />. A right-skewed distribution has more mass in its right tail
          than the symmetric normal, so the normal approximation understates the right-tail probability (0.067 versus
          0.072). The relative error is about 7%, small enough for most purposes, and it shrinks as n grows.
        </p>
        <p>
          Meaning: the CLT gives the right shape for an average even from a lopsided population, but at finite n
          the tails of the approximation can still be off in a predictable direction.
        </p>
      </>
    ),
    answer: '(a) 2 and 0.2; (b) 1 − Φ(1.5) ≈ 0.067; (c) normal understates the right tail because of remaining skew 0.2',
  },
  {
    id: 'ch11-p4',
    title: 'Riverton: how many households is the survey really worth?',
    level: 'exam',
    topic: 'Variance of the sample mean under clustering',
    points: 10,
    statement: (
      <>
        <p>
          The synthetic Riverton survey has n = 2,000 households in 40 villages of m = 50. For log income, the share
          of variance between villages (the intra-cluster correlation) is <MathBlock inline math="\rho = 0.3597" />, and
          the total variance is 0.3701. After removing the urban/rural difference (stratifying by region), the
          within-region intra-cluster correlation is 0.0753.
        </p>
        <p>(a) Compute the design effect and the effective sample size ignoring region.</p>
        <p>(b) Repeat (a) using the within-region correlation.</p>
        <p>
          (c) A classmate reports the standard error of mean log income as{' '}
          <MathBlock inline math="\sqrt{0.3701/2000}" />. Compute it, give the design-adjusted value for (a), and name
          the mistake.
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          (a) <MathBlock inline math="\mathrm{deff} = 1 + (50-1)(0.3597) = 18.63" />, so{' '}
          <MathBlock inline math="n_{\mathrm{eff}} = 2000/18.63 \approx 107" /> households. Assumption: equal cluster
          sizes and a common within-village correlation.
        </p>
        <p>
          (b) <MathBlock inline math="\mathrm{deff} = 1 + 49(0.0753) = 4.69" />, so{' '}
          <MathBlock inline math="n_{\mathrm{eff}} = 2000/4.69 \approx 427" />. Most of the similarity within a village
          came from the urban/rural gap, so a design that samples villages within each region loses far less.
        </p>
        <p>
          (c) Naive: <MathBlock inline math="\sqrt{0.3701/2000} = 0.0136" />. Adjusted:{' '}
          <MathBlock inline math="0.0136 \times \sqrt{18.63} = 0.0587" />, more than four times larger. A check from
          the village means: their standard deviation is 0.3695, and{' '}
          <MathBlock inline math="0.3695/\sqrt{40} = 0.0584" />, almost the same. The mistake is treating clustered
          observations as independent, which drops all the positive covariance terms from the variance of the sum.
        </p>
        <p>
          Meaning: 2,000 interviews in 40 villages carry about the information of 107 independent households about
          average log income. These are synthetic data, built to show the effect, not a finding about real villages.
        </p>
      </>
    ),
    answer: '(a) deff ≈ 18.6, n_eff ≈ 107; (b) deff ≈ 4.69, n_eff ≈ 427; (c) 0.0136 naive vs 0.0587 adjusted',
  },
  {
    id: 'ch11-p5',
    title: 'Four ways to estimate the top of a uniform',
    level: 'exam',
    topic: 'Estimators: the uniform example',
    points: 10,
    statement: (
      <>
        <p>
          <MathBlock inline math="X_1, \ldots, X_n" /> are i.i.d. <MathBlock inline math="U[0, \theta]" />. Candidate
          estimators: <MathBlock inline math="\hat\theta_1 = 2\bar X_n" />,{' '}
          <MathBlock inline math="\hat\theta_2 = X_{(n)} = \max_i X_i" />,{' '}
          <MathBlock inline math="\hat\theta_3 = 2 \times \text{sample median}" />.
        </p>
        <p>
          (a) Show that <MathBlock inline math="\hat\theta_1" /> is unbiased and find its variance.
        </p>
        <p>
          (b) For the sample 0.5, 0.6, 3.9, 0.8, 1.2, compute all three estimates.
        </p>
        <p>
          (c) A classmate says: since <MathBlock inline math="\hat\theta_1" /> is unbiased, its estimate is always a
          sensible value for <MathBlock inline math="\theta" />. Use (b) to respond. Then explain, without computing it,
          why <MathBlock inline math="\hat\theta_2" /> cannot be unbiased.
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          (a) <MathBlock inline math="E(X_i) = \theta/2" /> and <MathBlock inline math="\mathrm{Var}(X_i) = \theta^2/12" />.
          So <MathBlock inline math="E(2\bar X_n) = 2 \cdot \theta/2 = \theta" /> for every θ: unbiased. And{' '}
          <MathBlock inline math="\mathrm{Var}(2\bar X_n) = 4 \cdot \frac{\theta^2}{12n} = \frac{\theta^2}{3n}" />.
        </p>
        <p>
          (b) The sum is 7.0, so <MathBlock inline math="\bar X = 1.4" /> and{' '}
          <MathBlock inline math="\hat\theta_1 = 2.8" />. The maximum is <MathBlock inline math="\hat\theta_2 = 3.9" />.
          The sorted sample is 0.5, 0.6, 0.8, 1.2, 3.9, so the median is 0.8 and{' '}
          <MathBlock inline math="\hat\theta_3 = 1.6" />.
        </p>
        <p>
          (c) Unbiasedness is a property of the rule averaged over all samples, not a guarantee about one sample. Here
          we observed 3.9, so θ is at least 3.9, yet <MathBlock inline math="\hat\theta_1 = 2.8" /> is impossible. The
          classic mistake is to read unbiasedness as correctness in every sample. For{' '}
          <MathBlock inline math="\hat\theta_2" />: every draw is at most θ, so the maximum is at most θ, and it equals
          θ with probability zero. A variable that is never above θ and is usually below it has a mean strictly below
          θ.
        </p>
        <p>
          Meaning: different reasonable rules give different numbers from the same data; choosing among them requires
          criteria about their distributions, which Chapter 12 develops.
        </p>
      </>
    ),
    answer: '(a) E = θ, Var = θ²/(3n); (b) 2.8, 3.9, 1.6; (c) 2.8 is below the observed 3.9; the max is never above θ, so E(max) < θ',
  },
  {
    id: 'ch11-p6',
    title: 'A share with the CLT: savings accounts',
    level: 'exam',
    topic: 'The Central Limit Theorem',
    points: 10,
    statement: (
      <>
        <p>
          In the synthetic Riverton population, 34% of households have a savings account. A survey team draws a simple
          random sample of n = 400 households and computes the sample share <MathBlock inline math="\hat p" />, the
          sample mean of the 0/1 indicator.
        </p>
        <p>(a) Find <MathBlock inline math="E(\hat p)" /> and <MathBlock inline math="\mathrm{SD}(\hat p)" />.</p>
        <p>(b) Approximate the probability that the survey reports a share below 30%.</p>
        <p>
          (c) Another student uses <MathBlock inline math="\sqrt{0.34 \times 0.66} = 0.474" /> as the standard deviation
          in (b). What does that number describe, and what probability would the student get?
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          (a) Each indicator is Bernoulli with p = 0.34, so mean 0.34 and variance{' '}
          <MathBlock inline math="0.34 \times 0.66 = 0.2244" />. Then <MathBlock inline math="E(\hat p) = 0.34" /> and{' '}
          <MathBlock inline math="\mathrm{SD}(\hat p) = \sqrt{0.2244/400} = 0.0237" />. Assumption: independent draws
          (sampling with replacement or from a large population).
        </p>
        <p>
          (b) <MathBlock inline math="z = (0.30 - 0.34)/0.0237 = -1.69" />, so{' '}
          <MathBlock inline math="P(\hat p < 0.30) \approx \Phi(-1.69) = 0.046" />.
        </p>
        <p>
          (c) 0.474 is the standard deviation of a single household&apos;s 0/1 indicator, not of the average of 400.
          Using it gives <MathBlock inline math="\Phi(-0.04/0.474) = \Phi(-0.084) \approx 0.47" />, a wildly wrong
          answer. Confusing the spread of the data with the spread of the estimator is a classic mistake.
        </p>
        <p>
          Meaning: a survey of 400 households would report a share below 30% only about 1 time in 22.
        </p>
      </>
    ),
    answer: '(a) 0.34 and 0.0237; (b) ≈ 0.046; (c) 0.474 is the SD of one household; it gives ≈ 0.47',
  },
  {
    id: 'ch11-p7',
    title: 'Deriving the design effect',
    level: 'stretch',
    topic: 'Variance of the sample mean under dependence',
    points: 8,
    statement: (
      <>
        <p>
          A sample has k clusters of m observations, n = km. Every observation has variance{' '}
          <MathBlock inline math="\sigma^2" />. Two observations in the same cluster have correlation{' '}
          <MathBlock inline math="\rho" />; observations in different clusters are independent. Show that
        </p>
        <MathBlock math="\mathrm{Var}(\bar X_n) = \frac{\sigma^2}{n}\,\big[1 + (m-1)\rho\big]." />
        <p>Then evaluate the bracket for m = 50 and ρ = 0.3597.</p>
      </>
    ),
    solution: (
      <>
        <p>
          Start from the variance of a sum (Chapter 9): <MathBlock inline math="\mathrm{Var}(\sum_i X_i) = \sum_i \mathrm{Var}(X_i) + \sum_{i \ne j}\mathrm{Cov}(X_i, X_j)" />.
        </p>
        <p>
          The first sum is <MathBlock inline math="n\sigma^2" />. In the second, only ordered pairs inside the same
          cluster contribute. Each cluster has <MathBlock inline math="m(m-1)" /> such pairs, each with covariance{' '}
          <MathBlock inline math="\rho\sigma^2" />, and there are k clusters, giving{' '}
          <MathBlock inline math="k\,m(m-1)\rho\sigma^2 = n(m-1)\rho\sigma^2" />.
        </p>
        <p>
          So <MathBlock inline math="\mathrm{Var}(\sum X_i) = n\sigma^2[1 + (m-1)\rho]" />, and dividing by{' '}
          <MathBlock inline math="n^2" /> gives the result. With m = 50 and ρ = 0.3597 the bracket is{' '}
          <MathBlock inline math="1 + 49 \times 0.3597 = 18.63" />.
        </p>
        <p>
          Meaning: with independence the covariance terms vanish and we recover σ²/n; positive correlation inside
          clusters adds (m − 1)ρ copies of the variance, which is why even a small ρ matters when clusters are large.
        </p>
      </>
    ),
    answer: 'Var = σ²[1 + (m − 1)ρ]/n; bracket = 18.63',
  },
]
