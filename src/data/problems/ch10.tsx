import type { Problem } from '../types'
import { MathBlock } from '../../components/content/MathBlock'

// Exam-style problems for Chapter 10 (Lecture 10: special distributions).
// Every numeric answer is recomputed in scripts/checks/problems-ch10.mjs.
export const problems: Problem[] = [
  {
    id: 'ch10-p1',
    title: 'Savings accounts in a small sample',
    level: 'core',
    topic: 'Binomial distribution',
    points: 4,
    statement: (
      <p>
        Each of 5 rural households, sampled independently from a very large population, has a savings account
        with probability 0.25. Let X be the number with an account. Find P(X = 2), P(X ≥ 1), E(X) and Var(X).
      </p>
    ),
    solution: (
      <>
        <p>
          X is a sum of 5 i.i.d. Bernoulli(0.25) variables, so X ~ B(5, 0.25).{' '}
          <MathBlock inline math="P(X=2) = \binom{5}{2}(0.25)^2(0.75)^3 = 10 \times 0.0625 \times 0.4219 \approx 0.264" />.
        </p>
        <p>
          Use the complement for &ldquo;at least one&rdquo;: <MathBlock inline math="P(X \ge 1) = 1 - 0.75^5 \approx 0.763" />.
        </p>
        <p>E(X) = np = 1.25 and Var(X) = npq = 5(0.25)(0.75) = 0.9375.</p>
        <p>Meaning: in about three of four such samples at least one household saves, but two savers is the exception, not the rule.</p>
      </>
    ),
    answer: 'P(X=2) ≈ 0.264, P(X≥1) ≈ 0.763, E = 1.25, Var = 0.9375',
  },
  {
    id: 'ch10-p2',
    title: 'Standardizing a test score',
    level: 'core',
    topic: 'Normal distribution and the standard normal table',
    points: 4,
    statement: (
      <p>
        Test scores are <MathBlock inline math="X \sim N(50, 100)" /> (mean 50, variance 100). What share of students
        score above 65? Use <MathBlock inline math="\Phi(1.5) \approx 0.9332" />.
      </p>
    ),
    solution: (
      <>
        <p>
          The second parameter is the variance, so σ = 10. Standardize:{' '}
          <MathBlock inline math="Z = (65 - 50)/10 = 1.5" />. Then{' '}
          <MathBlock inline math="P(X > 65) = 1 - \Phi(1.5) \approx 0.0668" />.
        </p>
        <p>
          Classic mistake: dividing by the variance, z = 15/100 = 0.15, which gives about 0.44 and wildly
          overstates the share. Standardize with the standard deviation.
        </p>
        <p>Meaning: about 6.7% of students score more than 1.5 standard deviations above the mean.</p>
      </>
    ),
    answer: '≈ 0.0668',
  },
  {
    id: 'ch10-p3',
    title: 'Are clinic visits Poisson?',
    level: 'exam',
    topic: 'Poisson distribution and overdispersion',
    points: 10,
    statement: (
      <>
        <p>
          In the synthetic Riverton Household Survey, yearly clinic visits have sample mean 1.73 and sample variance
          2.82, and 25.45% of households had no visit.
        </p>
        <p>(a) If visits were Poisson with μ = 1.73, what would P(0) and P(at least 2) be?</p>
        <p>(b) Compare the Poisson predictions with the data using the mean and variance and the share of zeros.</p>
        <p>
          (c) Suppose each household has its own rate λ and, given λ, visits are Poisson(λ). Use the laws of iterated
          expectations and total variance to express E(X) and Var(X), and estimate Var(λ).
        </p>
        <p>(d) Which distribution from the chapter would you try instead, and why?</p>
      </>
    ),
    solution: (
      <>
        <p>
          (a) <MathBlock inline math="P(0) = e^{-1.73} \approx 0.177" /> and{' '}
          <MathBlock inline math="P(1) = 1.73\,e^{-1.73} \approx 0.307" />, so P(at least 2) ≈ 1 − 0.177 − 0.307 = 0.516.
        </p>
        <p>
          (b) A Poisson has variance equal to its mean, but 2.82 / 1.73 ≈ 1.63, so the counts are overdispersed. The
          data also have more zeros (25.5% against 17.7%) and, it turns out, more large counts than a Poisson with this mean.
        </p>
        <p>(c) Conditional on λ, mean and variance both equal λ, so</p>
        <MathBlock math="E(X) = E(\lambda), \qquad \text{Var}(X) = E(\text{Var}(X\mid\lambda)) + \text{Var}(E(X\mid\lambda)) = E(\lambda) + \text{Var}(\lambda)" />
        <p>
          Plugging in the sample moments: <MathBlock inline math="\widehat{\text{Var}}(\lambda) \approx 2.82 - 1.73 = 1.09" />.
          Heterogeneous rates always push the variance above the mean.
        </p>
        <p>
          (d) The negative binomial, which has a second parameter so that its variance can exceed its mean (it arises
          exactly as a Poisson whose rate varies across units in a gamma-shaped way).
        </p>
        <p>
          Meaning: households differ in how often they use the clinic; a single Poisson rate understates both the
          zeros and the heavy users. (The data are synthetic and were built as a mixture, so this is a teaching check,
          not a finding.)
        </p>
      </>
    ),
    answer: '(a) 0.177 and 0.516; (b) variance/mean ≈ 1.63, too many zeros; (c) Var(λ) ≈ 1.09; (d) negative binomial',
  },
  {
    id: 'ch10-p4',
    title: 'Sampling households without replacement',
    level: 'exam',
    topic: 'Hypergeometric versus binomial',
    points: 10,
    statement: (
      <>
        <p>
          A village has 50 households, 20 of which have a savings account. An enumerator visits 5 distinct households
          chosen at random. Let X be the number with an account.
        </p>
        <p>(a) Name the distribution of X and find P(X = 2).</p>
        <p>(b) Find E(X) and Var(X).</p>
        <p>(c) Compute the binomial B(5, 0.4) answers to (a) and (b), and explain why they differ.</p>
        <p>(d) Would the difference matter if the village had 5,000 households, 2,000 with an account?</p>
      </>
    ),
    solution: (
      <>
        <p>
          (a) Without replacement from a finite population, X is hypergeometric with A = 20, B = 30, n = 5:
        </p>
        <MathBlock math="P(X=2) = \frac{\binom{20}{2}\binom{30}{3}}{\binom{50}{5}} = \frac{190 \times 4060}{2{,}118{,}760} \approx 0.364" />
        <p>
          (b) <MathBlock inline math="E(X) = 5 \times 0.4 = 2" /> and{' '}
          <MathBlock inline math="\text{Var}(X) = 5(0.4)(0.6)\tfrac{50-5}{50-1} \approx 1.102" />.
        </p>
        <p>
          (c) Binomial: P(X = 2) = 10(0.16)(0.216) = 0.3456, mean 2, variance 1.2. The mean is the same, but the
          hypergeometric is less spread out: each household drawn changes the mix of those left, so extreme samples
          (all savers or none) are less likely. The factor (N − n)/(N − 1) = 45/49 is the finite-population correction.
        </p>
        <p>
          (d) With N = 5,000 the correction is 4,995/4,999 ≈ 0.999, so the binomial is an excellent approximation.
          Classic mistake: using the binomial for draws without replacement from a small population.
        </p>
      </>
    ),
    answer: '(a) hypergeometric, ≈ 0.364; (b) 2 and ≈ 1.102; (c) 0.3456, 2, 1.2; (d) no',
  },
  {
    id: 'ch10-p5',
    title: 'Calling households until they agree',
    level: 'exam',
    topic: 'Geometric and negative binomial distributions, memorylessness',
    points: 10,
    statement: (
      <>
        <p>
          A survey team calls households independently; each agrees to an interview with probability 0.25.
        </p>
        <p>(a) What is the probability that the first agreement comes on the 3rd call?</p>
        <p>(b) What is the expected number of calls to get the first interview? The expected number of refusals?</p>
        <p>(c) The team needs 3 interviews. Find the mean and variance of the number of calls.</p>
        <p>(d) After 5 refusals in a row, what is the expected number of additional calls to the first interview?</p>
      </>
    ),
    solution: (
      <>
        <p>
          (a) Two refusals then an agreement: <MathBlock inline math="0.75^2 \times 0.25 = 0.140625" />. In R,{' '}
          <code>dgeom(2, 0.25)</code> gives the same number because it counts the 2 failures, not the 3 calls.
        </p>
        <p>(b) Calls (trials): 1/p = 4. Refusals (failures): q/p = 3. The two conventions differ by exactly 1.</p>
        <p>
          (c) The number of calls is negative binomial with r = 3: mean r/p = 12 and variance{' '}
          <MathBlock inline math="rq/p^2 = 3(0.75)/0.0625 = 36" /> (SD 6).
        </p>
        <p>
          (d) Still 4. The calls are independent, so the geometric is memoryless: past refusals carry no information.
          Classic mistake: thinking an agreement is &ldquo;due&rdquo; after a run of refusals (the gambler&apos;s fallacy).
        </p>
        <p>Meaning: plan for about 12 calls per 3 interviews, with a lot of spread (SD 6).</p>
      </>
    ),
    answer: '(a) 0.1406; (b) 4 calls, 3 refusals; (c) mean 12, variance 36; (d) 4',
  },
  {
    id: 'ch10-p6',
    title: 'Normal approximation to a binomial count',
    level: 'exam',
    topic: 'Standardized binomial converges to the normal',
    points: 10,
    statement: (
      <>
        <p>
          In the synthetic household survey 34% of households have a savings account. A new survey draws 400
          households independently from the same population. Let X be the number with an account.
        </p>
        <p>(a) Find E(X), Var(X) and SD(X).</p>
        <p>(b) Use the normal approximation with a continuity correction to find P(X ≥ 150).</p>
        <p>(c) What is the approximation without the correction? The exact binomial answer is about 0.078.</p>
        <p>(d) Express the answer to (b) in terms of the sample share X/400.</p>
      </>
    ),
    solution: (
      <>
        <p>(a) E(X) = 400(0.34) = 136, Var(X) = 400(0.34)(0.66) = 89.76, SD ≈ 9.474.</p>
        <p>
          (b) X takes whole numbers, so X ≥ 150 is the same event as X &gt; 149.5:{' '}
          <MathBlock inline math="z = (149.5 - 136)/9.474 \approx 1.425" />, so{' '}
          <MathBlock inline math="P(X \ge 150) \approx 1 - \Phi(1.425) \approx 0.077" />.
        </p>
        <p>
          (c) Without the correction, z = 14/9.474 ≈ 1.478 and the probability is about 0.070. The corrected value is
          much closer to the exact 0.078 because it counts the whole bar at 150.
        </p>
        <p>
          (d) X ≥ 150 means a sample share of at least 37.5%, about 3.5 points above 34%. Its SD is{' '}
          <MathBlock inline math="\sqrt{0.34 \times 0.66/400} \approx 0.0237" />.
        </p>
        <p>Meaning: a sample share of 37.5% or more happens in roughly 1 survey in 13 by chance alone.</p>
      </>
    ),
    answer: '(a) 136, 89.76, 9.47; (b) ≈ 0.077; (c) ≈ 0.070; (d) share ≥ 0.375',
  },
  {
    id: 'ch10-p7',
    title: 'Deriving the Poisson mean and variance, then mixing rates',
    level: 'stretch',
    topic: 'Poisson distribution, law of total variance',
    points: 8,
    statement: (
      <>
        <p>
          (a) For <MathBlock inline math="P(X=k) = \mu^k e^{-\mu}/k!" />, show that E(X) = μ and E[X(X − 1)] = μ², and
          deduce Var(X).
        </p>
        <p>
          (b) Now let the rate be random: λ = 1 or λ = 3 with probability 1/2 each, and X | λ ~ Poisson(λ). Find E(X),
          Var(X) and P(X = 0), and compare them with a Poisson(2).
        </p>
      </>
    ),
    solution: (
      <>
        <p>(a) Drop the k = 0 term, cancel k against k!, and re-index with j = k − 1:</p>
        <MathBlock math="E(X) = \sum_{k\ge1} k\frac{\mu^k e^{-\mu}}{k!} = \mu \sum_{j\ge0}\frac{\mu^j e^{-\mu}}{j!} = \mu" />
        <p>
          The last sum is 1 because it adds up a Poisson probability function. The same trick with k(k − 1) and
          j = k − 2 gives E[X(X − 1)] = μ². Then{' '}
          <MathBlock inline math="\text{Var}(X) = E[X(X-1)] + E(X) - [E(X)]^2 = \mu^2 + \mu - \mu^2 = \mu" />.
        </p>
        <p>
          (b) E(X) = E(λ) = 2. Var(λ) = E(λ²) − 4 = 5 − 4 = 1, so Var(X) = E(λ) + Var(λ) = 3.{' '}
          <MathBlock inline math="P(X=0) = \tfrac12(e^{-1} + e^{-3}) \approx 0.209" />, against{' '}
          <MathBlock inline math="e^{-2} \approx 0.135" /> for Poisson(2).
        </p>
        <p>
          Meaning: mixing Poisson rates keeps the mean but inflates the variance and the share of zeros, which is the
          signature of overdispersion seen in the clinic-visit data.
        </p>
      </>
    ),
    answer: '(a) E = μ, Var = μ; (b) E = 2, Var = 3, P(0) ≈ 0.209 vs 0.135',
  },
]
