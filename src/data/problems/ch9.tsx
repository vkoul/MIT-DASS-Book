import type { Problem } from '../types'
import { MathBlock } from '../../components/content/MathBlock'

// Exam-style problems for Chapter 9 (Lecture 9: moments of a distribution).
// Every numeric answer is recomputed in scripts/checks/problems-ch9.mjs.
export const problems: Problem[] = [
  {
    id: 'ch9-p1',
    title: 'Shifting and scaling a random variable',
    level: 'core',
    topic: 'Properties of expectation and variance',
    points: 4,
    statement: (
      <>
        <p>
          Monthly earnings X (in hundreds of dollars) have <MathBlock inline math="E(X) = 4" /> and{' '}
          <MathBlock inline math="\text{Var}(X) = 2" />. A tax-and-transfer rule turns earnings into net
          income <MathBlock inline math="Y = 3X - 2" />. Find E(Y), Var(Y) and SD(Y).
        </p>
      </>
    ),
    solution: (
      <>
        <p>Linearity of expectation needs no assumptions: <MathBlock inline math="E(Y) = 3E(X) - 2 = 12 - 2 = 10" />.</p>
        <p>
          For the variance, the shift of −2 moves the whole distribution without changing its spread, and the
          factor 3 stretches every deviation from the mean by 3, so squared deviations grow by 9:{' '}
          <MathBlock inline math="\text{Var}(Y) = 3^2 \cdot 2 = 18" />, and{' '}
          <MathBlock inline math="\text{SD}(Y) = \sqrt{18} \approx 4.24" />.
        </p>
        <p>
          Classic mistake: writing Var(3X − 2) = 3 Var(X) − 2 = 4. Variance ignores shifts and scales with the
          square of the multiplier; a constant cannot reduce spread.
        </p>
        <p>Meaning: net income averages 10 (hundred dollars) and is three times as dispersed, in SD terms, as earnings.</p>
      </>
    ),
    answer: 'E(Y) = 10, Var(Y) = 18, SD(Y) ≈ 4.24',
  },
  {
    id: 'ch9-p2',
    title: 'The variance shortcut',
    level: 'core',
    topic: 'Variance and E(X²) − [E(X)]²',
    points: 4,
    statement: (
      <p>
        The number of children X in a household takes the values 0, 1 and 2 with probabilities 0.5, 0.3 and
        0.2. Use <MathBlock inline math="\text{Var}(X) = E(X^2) - [E(X)]^2" /> to find the variance.
      </p>
    ),
    solution: (
      <>
        <p><MathBlock inline math="E(X) = 0(0.5) + 1(0.3) + 2(0.2) = 0.7" />.</p>
        <p>
          E(X²) uses the expectation of a function of X: weight each squared value by its probability,{' '}
          <MathBlock inline math="E(X^2) = 0(0.5) + 1(0.3) + 4(0.2) = 1.1" />.
        </p>
        <p><MathBlock inline math="\text{Var}(X) = 1.1 - 0.7^2 = 1.1 - 0.49 = 0.61" />.</p>
        <p>Meaning: the typical squared distance from the mean of 0.7 children is 0.61, an SD of about 0.78 children.</p>
      </>
    ),
    answer: 'Var(X) = 0.61',
  },
  {
    id: 'ch9-p3',
    title: 'Conditional means, iterated expectations and covariance from a table',
    level: 'exam',
    topic: 'Conditional expectation, law of iterated expectations, covariance',
    points: 10,
    statement: (
      <>
        <p>
          X = 1 if a worker took a training course (0 otherwise) and Y is the number of promotions in the next
          two years. The joint probability function is:
        </p>
        <table className="text-sm my-2">
          <thead><tr><th className="px-2"></th><th className="px-2">Y = 0</th><th className="px-2">Y = 1</th><th className="px-2">Y = 2</th></tr></thead>
          <tbody>
            <tr><td className="px-2">X = 0</td><td className="px-2">0.2</td><td className="px-2">0.2</td><td className="px-2">0.1</td></tr>
            <tr><td className="px-2">X = 1</td><td className="px-2">0.1</td><td className="px-2">0.1</td><td className="px-2">0.3</td></tr>
          </tbody>
        </table>
        <p>(a) Find E(Y | X = 0) and E(Y | X = 1).</p>
        <p>(b) Use the law of iterated expectations to find E(Y), and check it against the marginal of Y.</p>
        <p>(c) Find Cov(X, Y) and the correlation ρ.</p>
        <p>(d) Are X and Y independent? Does the table tell you the course causes promotions?</p>
      </>
    ),
    solution: (
      <>
        <p>
          (a) Marginals: P(X = 0) = 0.5 and P(X = 1) = 0.5. Conditioning divides each row by its total:{' '}
          <MathBlock inline math="E(Y\mid X=0) = (0 \cdot 0.2 + 1 \cdot 0.2 + 2 \cdot 0.1)/0.5 = 0.8" /> and{' '}
          <MathBlock inline math="E(Y\mid X=1) = (0.1 + 2 \cdot 0.3)/0.5 = 1.4" />.
        </p>
        <p>
          (b) E(Y | X) is a random variable equal to 0.8 or 1.4 with probability 0.5 each, so{' '}
          <MathBlock inline math="E(Y) = 0.5(0.8) + 0.5(1.4) = 1.1" />. Check: the marginal of Y is (0.3, 0.3,
          0.4), giving 0.3 + 0.8 = 1.1.
        </p>
        <p>
          (c) <MathBlock inline math="E(XY) = 1 \cdot 1 \cdot 0.1 + 1 \cdot 2 \cdot 0.3 = 0.7" />, so{' '}
          <MathBlock inline math="\text{Cov}(X,Y) = 0.7 - 0.5 \times 1.1 = 0.15" />. Var(X) = 0.5 × 0.5 = 0.25;
          E(Y²) = 0.3 + 4(0.4) = 1.9, so Var(Y) = 1.9 − 1.21 = 0.69. Then{' '}
          <MathBlock inline math="\rho = 0.15/\sqrt{0.25 \times 0.69} \approx 0.36" />.
        </p>
        <p>
          (d) Not independent: a nonzero covariance rules independence out (and P(X=0, Y=0) = 0.2 ≠ 0.5 × 0.3).
          But the table is a description of a joint distribution. Workers who choose training may be more
          ambitious, so the gap 1.4 − 0.8 need not be the effect of the course.
        </p>
        <p>Meaning: trained workers average 0.6 more promotions, a moderate positive association, not a causal estimate.</p>
      </>
    ),
    answer: '(a) 0.8 and 1.4; (b) 1.1; (c) Cov = 0.15, ρ ≈ 0.36; (d) dependent, not causal',
  },
  {
    id: 'ch9-p4',
    title: 'Savings accounts: total variance between and within urban and rural households',
    level: 'exam',
    topic: 'Law of total variance',
    points: 10,
    statement: (
      <>
        <p>
          In the synthetic Riverton Household Survey, 800 of 2,000 households are urban. 47.25% of urban
          households and 25.17% of rural households (302 of 1,200) have a savings account. Let S = 1 if a
          household has an account and U = 1 if it is urban. Treat the 2,000 households as the population.
        </p>
        <p>(a) Use iterated expectations to find E(S).</p>
        <p>(b) Compute the between-group term Var(E(S | U)).</p>
        <p>(c) Compute the within-group term E(Var(S | U)) and check that the two terms add to Var(S).</p>
        <p>(d) What share of the variance of S does urban status account for? Compare with log income, where villages account for about 36%.</p>
      </>
    ),
    solution: (
      <>
        <p>
          (a) <MathBlock inline math="E(S) = 0.4(0.4725) + 0.6(0.2517) = 0.189 + 0.151 = 0.34" />, the overall
          share with an account.
        </p>
        <p>
          (b) E(S | U) takes the value 0.4725 with probability 0.4 and 0.2517 with probability 0.6. A variable
          that takes two values a and b with probabilities π and 1 − π has variance π(1 − π)(a − b)²:{' '}
          <MathBlock inline math="\text{Var}(E(S\mid U)) = 0.4(0.6)(0.2208)^2 \approx 0.0117" />.
        </p>
        <p>
          (c) Given U, S is Bernoulli, so Var(S | U) = p(1 − p):{' '}
          <MathBlock inline math="E(\text{Var}(S\mid U)) = 0.4(0.4725)(0.5275) + 0.6(0.2517)(0.7483) \approx 0.0997 + 0.1130 = 0.2127" />.
          Total: <MathBlock inline math="\text{Var}(S) = 0.34(0.66) = 0.2244 = 0.0117 + 0.2127" />.
        </p>
        <p>
          (d) 0.0117 / 0.2244 ≈ 5.2%. Urban status shifts the account rate a lot (22 points), but most of the
          variation in a 0/1 outcome is the unavoidable within-group Bernoulli noise. For log income, village
          membership explains about 36%, because incomes cluster strongly by village.
        </p>
        <p>
          Classic mistake: reading a small between-group share as &ldquo;urban status hardly matters.&rdquo; The
          share measures how much of the spread the groups explain, not how large the gap in means is.
        </p>
      </>
    ),
    answer: '(a) 0.34; (b) ≈ 0.0117; (c) ≈ 0.2127, sum 0.2244; (d) ≈ 5.2%',
  },
  {
    id: 'ch9-p5',
    title: 'Variance of a household total and a difference',
    level: 'exam',
    topic: 'Variance of a sum, covariance',
    points: 10,
    statement: (
      <>
        <p>
          Two earners in a household have incomes X and Y (in thousands) with Var(X) = 9, Var(Y) = 4 and
          Cov(X, Y) = 2.
        </p>
        <p>(a) Find Var(X + Y).</p>
        <p>(b) Find Var(X − Y). A classmate answers Var(X) − Var(Y) = 5. What went wrong?</p>
        <p>(c) Find the variance of the average earnings (X + Y)/2.</p>
        <p>(d) Find the correlation, and Var(X + Y) if the incomes were independent instead.</p>
      </>
    ),
    solution: (
      <>
        <p>(a) <MathBlock inline math="\text{Var}(X+Y) = 9 + 4 + 2(2) = 17" />.</p>
        <p>
          (b) Write X − Y = X + (−1)Y. Then Var(−Y) = (−1)² Var(Y) = +4 and Cov(X, −Y) = −2, so{' '}
          <MathBlock inline math="\text{Var}(X-Y) = 9 + 4 - 2(2) = 9" />. The classmate subtracted variances;
          variances never subtract, because the minus sign is squared away.
        </p>
        <p>(c) <MathBlock inline math="\text{Var}\big(\tfrac{X+Y}{2}\big) = \tfrac14 \cdot 17 = 4.25" />.</p>
        <p>
          (d) <MathBlock inline math="\rho = 2/(3 \cdot 2) = 1/3" />. If independent, Cov = 0 and Var(X + Y) = 13.
        </p>
        <p>
          Meaning: positively correlated earnings make the household total riskier (17 rather than 13) and make the
          gap between earners less variable (9 rather than 13).
        </p>
      </>
    ),
    answer: '(a) 17; (b) 9, not 5; (c) 4.25; (d) ρ = 1/3, 13',
  },
  {
    id: 'ch9-p6',
    title: 'A random number of customers: iterated expectations, total variance and Chebyshev',
    level: 'exam',
    topic: 'Law of total variance, Chebyshev inequality',
    points: 10,
    statement: (
      <>
        <p>
          A shop gets N customers a day with E(N) = 10 and Var(N) = 10. Each customer spends an amount with mean
          20 and variance 25, independently of the others and of N. Let T be total daily sales.
        </p>
        <p>(a) Find E(T | N) and Var(T | N).</p>
        <p>(b) Find E(T) and Var(T).</p>
        <p>(c) Use Chebyshev to bound P(|T − E(T)| ≥ 130).</p>
      </>
    ),
    solution: (
      <>
        <p>
          (a) Given N = n, T is a sum of n independent spends, so{' '}
          <MathBlock inline math="E(T\mid N) = 20N" /> and <MathBlock inline math="\text{Var}(T\mid N) = 25N" />{' '}
          (variances add because the spends are independent).
        </p>
        <p>
          (b) <MathBlock inline math="E(T) = E(20N) = 200" />. Law of total variance:
        </p>
        <MathBlock math="\text{Var}(T) = \text{Var}(20N) + E(25N) = 400(10) + 25(10) = 4250" />
        <p>
          (c) Chebyshev needs only the variance: <MathBlock inline math="P(|T - 200| \ge 130) \le 4250/130^2 \approx 0.251" />.
        </p>
        <p>
          Classic mistake: treating N as fixed at 10 and reporting Var(T) = 250. That keeps only the within part
          and ignores that busy and quiet days differ, which here is most of the risk (4,000 of 4,250).
        </p>
      </>
    ),
    answer: '(a) 20N and 25N; (b) E(T) = 200, Var(T) = 4250; (c) at most ≈ 0.251',
  },
  {
    id: 'ch9-p7',
    title: 'Deriving the regression coefficients and applying them to schooling and ability',
    level: 'stretch',
    topic: 'Covariance, correlation and the preview of regression',
    points: 8,
    statement: (
      <>
        <p>
          (a) For constants a and b, show that <MathBlock inline math="E[(Y - a - bX)^2]" /> is minimized at{' '}
          <MathBlock inline math="b = \text{Cov}(X,Y)/\text{Var}(X)" /> and <MathBlock inline math="a = \mu_Y - b\mu_X" />,
          and that U = Y − a − bX then has E(U) = 0 and Cov(X, U) = 0.
        </p>
        <p>
          (b) In the synthetic Labor Market Study (where ability is included for teaching), Cov(educ, ability) ≈ 1.115
          and Var(educ) ≈ 3.997. Find the slope of ability on educ and interpret it.
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          (a) Write <MathBlock inline math="Y - a - bX = (Y - \mu_Y - b(X-\mu_X)) + (\mu_Y - a - b\mu_X)" />. The
          first bracket has mean zero, so the cross term vanishes when we take expectations:
        </p>
        <MathBlock math="E[(Y-a-bX)^2] = \text{Var}(Y) - 2b\,\text{Cov}(X,Y) + b^2\text{Var}(X) + (\mu_Y - a - b\mu_X)^2" />
        <p>
          The last term is zero only when a = μ_Y − bμ_X. The rest is a parabola in b; setting its derivative{' '}
          <MathBlock inline math="-2\text{Cov}(X,Y) + 2b\,\text{Var}(X)" /> to zero gives b = Cov(X, Y)/Var(X), which
          equals ρσ_Y/σ_X. Then E(U) = μ_Y − a − bμ_X = 0, and{' '}
          <MathBlock inline math="\text{Cov}(X,U) = \text{Cov}(X,Y) - b\,\text{Var}(X) = 0" />. Assumption: Var(X) &gt; 0 and
          both second moments are finite.
        </p>
        <p>
          (b) <MathBlock inline math="b = 1.115/3.997 \approx 0.279" />: each extra year of schooling goes with about
          0.28 SD more ability on average. The correlation is <MathBlock inline math="1.115/\sqrt{3.997 \times 0.964} \approx 0.57" />.
        </p>
        <p>
          Meaning: schooling and ability move together, which is exactly why a wage regression on schooling alone
          picks up part of ability&apos;s effect (the omitted variable bias of Chapter 17).
        </p>
      </>
    ),
    answer: '(a) b = Cov(X,Y)/Var(X), a = μ_Y − bμ_X; (b) slope ≈ 0.279',
  },
]
