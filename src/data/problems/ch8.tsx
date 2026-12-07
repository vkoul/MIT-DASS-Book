import type { Problem } from '../types'
import { MathBlock } from '../../components/content/MathBlock'
import { datasetStats as S } from '../datasets/stats'

// Exam-style problems for Chapter 8 (Lecture 8: transformations, moments, auctions).
// Every numeric answer is verified in scripts/checks/problems-ch8.mjs.
export const problems: Problem[] = [
  {
    id: 'ch8-p1',
    title: 'A tail probability from a uniform',
    level: 'core',
    topic: 'Transforming a uniform into an exponential',
    statement: (
      <>
        <p>
          <MathBlock inline math="X \sim U[0,1]" /> and <MathBlock inline math="Y = -\log(X)/3" />. Find{' '}
          <MathBlock inline math="P(Y > 1)" />.
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          Rewrite the event in terms of X. Multiplying by -3 flips the inequality:{' '}
          <MathBlock inline math="-\log(X)/3 > 1 \iff \log X < -3 \iff X < e^{-3}" />. For a uniform,{' '}
          <MathBlock inline math="P(X < c) = c" />, so
        </p>
        <MathBlock math="P(Y > 1) = e^{-3} \approx 0.0498." />
        <p>
          This matches the exponential tail <MathBlock inline math="1 - F_Y(1) = e^{-\lambda \cdot 1}" /> with{' '}
          <MathBlock inline math="\lambda = 3" />: only small uniform draws produce long waits.
        </p>
      </>
    ),
    answer: 'e^(-3) ≈ 0.0498',
    points: 4,
  },
  {
    id: 'ch8-p2',
    title: 'Mode, median and mean of one density',
    level: 'core',
    topic: 'Moments: mode, median, mean',
    statement: (
      <>
        <p>
          X has density <MathBlock inline math="f(x) = 3x^2" /> on [0, 1]. Find its mode, median and mean, and put them in
          order.
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          Mode: <MathBlock inline math="3x^2" /> increases on [0, 1], so the peak is at x = 1. Median: the CDF is{' '}
          <MathBlock inline math="F(x) = x^3" />; solving <MathBlock inline math="m^3 = 1/2" /> gives{' '}
          <MathBlock inline math="m = 2^{-1/3} \approx 0.794" />. Mean:{' '}
          <MathBlock inline math="\int_0^1 x \cdot 3x^2\,dx = 3/4" />.
        </p>
        <p>
          Order: mean 0.75 &lt; median 0.794 &lt; mode 1. The long tail is to the left, and it pulls the balancing point
          (the mean) furthest toward it.
        </p>
      </>
    ),
    answer: 'mode 1, median 2^(-1/3) ≈ 0.794, mean 0.75',
    points: 4,
  },
  {
    id: 'ch8-p3',
    title: 'Simulating a Pareto by hand',
    level: 'exam',
    topic: 'Inverting a CDF (inverse transform sampling)',
    statement: (
      <>
        <p>
          A heavy-tailed variable has CDF <MathBlock inline math="F(x) = 1 - x^{-2}" /> for x &ge; 1 (and 0 below 1).
        </p>
        <ol className="list-[lower-alpha] list-inside space-y-1 mt-2">
          <li>Find the quantile function <MathBlock inline math="Q(u) = F^{-1}(u)" />.</li>
          <li>Turn the uniform draws u = 0.19, 0.75, 0.96 into draws from F.</li>
          <li>Find the median and the mean of the distribution.</li>
          <li>Find the mode, and explain the ordering of mode, median and mean.</li>
        </ol>
      </>
    ),
    solution: (
      <>
        <p>
          (a) Set <MathBlock inline math="u = 1 - x^{-2}" />, so <MathBlock inline math="x^{-2} = 1 - u" /> and{' '}
          <MathBlock inline math="Q(u) = (1 - u)^{-1/2}" /> for 0 &lt; u &lt; 1.
        </p>
        <p>
          (b) <MathBlock inline math="Q(0.19) = 1/\sqrt{0.81} \approx 1.111" />,{' '}
          <MathBlock inline math="Q(0.75) = 1/\sqrt{0.25} = 2" />, <MathBlock inline math="Q(0.96) = 1/\sqrt{0.04} = 5" />.
          Large uniforms map to far-out values; that is where the heavy tail comes from.
        </p>
        <p>
          (c) Median <MathBlock inline math="Q(0.5) = \sqrt{2} \approx 1.414" />. The density is{' '}
          <MathBlock inline math="f(x) = 2x^{-3}" />, so <MathBlock inline math="E[X] = \int_1^\infty x \cdot 2x^{-3}\,dx = \int_1^\infty 2x^{-2}\,dx = 2" />.
        </p>
        <p>
          (d) <MathBlock inline math="f(x) = 2x^{-3}" /> is largest at the left edge, so the mode is 1. Mode 1 &lt; median
          1.414 &lt; mean 2: the right tail pulls the mean up, as with incomes.
        </p>
        <p>Meaning: once you can invert a CDF, a list of uniforms becomes a sample from it.</p>
      </>
    ),
    answer: '(a) Q(u) = (1 - u)^(-1/2); (b) 1.111, 2, 5; (c) median √2 ≈ 1.414, mean 2; (d) mode 1',
    points: 10,
  },
  {
    id: 'ch8-p4',
    title: 'Simulating household income from uniforms (running case)',
    level: 'exam',
    topic: 'Inverting a CDF; mean versus median',
    statement: (
      <>
        <p>
          In the synthetic Riverton Household Survey, the log of reported income has mean{' '}
          <MathBlock inline math="\hat\mu = 6.545" /> and standard deviation <MathBlock inline math="\hat\sigma = 0.598" />. Model
          income as lognormal: <MathBlock inline math="\log I \sim N(\hat\mu, \hat\sigma^2)" />. Use{' '}
          <MathBlock inline math="\Phi^{-1}(0.5) = 0" /> and <MathBlock inline math="\Phi^{-1}(0.9) = 1.2816" />.
        </p>
        <ol className="list-[lower-alpha] list-inside space-y-1 mt-2">
          <li>Write the quantile function that turns a uniform draw u into a simulated income.</li>
          <li>Compute the simulated income for u = 0.5 and u = 0.9.</li>
          <li>
            Compute the model mean <MathBlock inline math="e^{\mu + \sigma^2/2}" /> and compare it with the observed mean
            reported income, {S.household.missingIncome.meanObserved}.
          </li>
          <li>
            The model matches the observed data well. Why might it still understate the mean income of all households,
            which is {S.household.income.mean} in this synthetic population?
          </li>
        </ol>
      </>
    ),
    solution: (
      <>
        <p>
          (a) If <MathBlock inline math="Z = \Phi^{-1}(U)" /> then Z is standard normal (inverse transform), so{' '}
          <MathBlock inline math="Q(u) = \exp\big(\hat\mu + \hat\sigma\,\Phi^{-1}(u)\big)" />. The exponential is increasing, so
          quantiles of log income map to quantiles of income.
        </p>
        <p>
          (b) <MathBlock inline math="Q(0.5) = e^{6.545} \approx 695.8" /> (the median; observed median reported income is
          694.0). <MathBlock inline math="Q(0.9) = e^{6.545 + 0.598 \times 1.2816} = e^{7.311} \approx 1497" /> (the 90th
          percentile; the observed one is about 1,507).
        </p>
        <p>
          (c) <MathBlock inline math="e^{6.545 + 0.598^2/2} = e^{6.724} \approx 832.0" />, almost exactly the observed{' '}
          {S.household.missingIncome.meanObserved}. The mean sits about 20% above the median because of the right skew.
        </p>
        <p>
          (d) The model was fitted to <em>reported</em> incomes. Here the richest households refuse more often, so missing
          incomes are not missing at random. A model can only reproduce the data it sees: simulating from it inherits the
          selection, and its mean (832) stays below the full-population mean ({S.household.income.mean}). The classic
          mistake is treating a good fit to the observed data as evidence about the unobserved part.
        </p>
        <p>Meaning: inverse-CDF simulation reproduces a distribution faithfully, including its flaws.</p>
      </>
    ),
    answer: '(a) Q(u) = exp(6.545 + 0.598 Φ⁻¹(u)); (b) 695.8 and about 1497; (c) about 832.0; (d) fitted to reported incomes, which miss high earners',
    points: 10,
  },
  {
    id: 'ch8-p5',
    title: 'Four bidders: posted price or auction?',
    level: 'exam',
    topic: 'Order statistics in auctions',
    statement: (
      <>
        <p>
          N = 4 buyers have independent valuations <MathBlock inline math="V_i \sim U[0,1]" />. The seller has one good and
          no cost.
        </p>
        <ol className="list-[lower-alpha] list-inside space-y-1 mt-2">
          <li>Find the optimal posted price and the expected profit at that price.</li>
          <li>Find the expected revenue from an English auction.</li>
          <li>
            A student says the English auction&apos;s expected revenue is the expected highest valuation, 4/5. Explain the
            error.
          </li>
        </ol>
      </>
    ),
    solution: (
      <>
        <p>
          (a) The good sells at price p unless all four valuations are below p, so{' '}
          <MathBlock inline math="E[\pi(p)] = p(1 - p^4)" />. Setting the derivative <MathBlock inline math="1 - 5p^4" /> to zero:{' '}
          <MathBlock inline math="p^* = 5^{-1/4} \approx 0.669" />. Profit:{' '}
          <MathBlock inline math="p^*(1 - 1/5) = 0.8\,p^* \approx 0.535" />.
        </p>
        <p>
          (b) The winner pays the second-highest valuation, <MathBlock inline math="V_{(N-1)}" />, whose mean is{' '}
          <MathBlock inline math="(N-1)/(N+1) = 3/5 = 0.6" />. The auction beats the posted price, 0.6 &gt; 0.535.
        </p>
        <p>
          (c) The highest valuation, mean <MathBlock inline math="N/(N+1) = 0.8" />, tells you <em>who</em> wins. The price is set
          when the last rival drops out, at the second-highest valuation. Confusing the winner&apos;s value with the price
          paid is the classic mistake here; it overstates revenue by 0.2.
        </p>
        <p>Meaning: competition, not the seller&apos;s knowledge, pushes the auction price up as N grows.</p>
      </>
    ),
    answer: '(a) p* = 5^(-1/4) ≈ 0.669, profit ≈ 0.535; (b) 0.6; (c) the winner pays the second-highest value, not 0.8',
    points: 10,
  },
  {
    id: 'ch8-p6',
    title: 'Waiting times: mean is not median',
    level: 'exam',
    topic: 'Expectation of a continuous random variable',
    statement: (
      <>
        <p>
          A waiting time Y (minutes) is exponential with rate <MathBlock inline math="\lambda = 0.5" />, density{' '}
          <MathBlock inline math="0.5e^{-0.5y}" /> for y &ge; 0.
        </p>
        <ol className="list-[lower-alpha] list-inside space-y-1 mt-2">
          <li>Compute <MathBlock inline math="E[Y]" /> by integration (by parts).</li>
          <li>Find the median.</li>
          <li>What fraction of waits are longer than the mean?</li>
          <li>Which uniform draw u, through <MathBlock inline math="-\log(1-u)/\lambda" />, produces the mean wait?</li>
        </ol>
      </>
    ),
    solution: (
      <>
        <p>
          (a) <MathBlock inline math="E[Y] = \int_0^\infty y\,\lambda e^{-\lambda y}\,dy" />. With u = y and{' '}
          <MathBlock inline math="dv = \lambda e^{-\lambda y}dy" />, the boundary term{' '}
          <MathBlock inline math="[-y e^{-\lambda y}]_0^\infty" /> is 0 and the rest is{' '}
          <MathBlock inline math="\int_0^\infty e^{-\lambda y}dy = 1/\lambda" />. So E[Y] = 2 minutes.
        </p>
        <p>
          (b) Solve <MathBlock inline math="1 - e^{-0.5m} = 1/2" />: <MathBlock inline math="m = 2\ln 2 \approx 1.386" /> minutes.
        </p>
        <p>
          (c) <MathBlock inline math="P(Y > 2) = e^{-0.5 \cdot 2} = e^{-1} \approx 0.368" />. Only about 37% of waits exceed the
          mean; the common mistake is to assume half do, which holds only for symmetric distributions.
        </p>
        <p>
          (d) Solve <MathBlock inline math="-\log(1-u)/0.5 = 2" />: <MathBlock inline math="u = 1 - e^{-1} \approx 0.632" />. The
          mean sits at the 63rd percentile.
        </p>
        <p>Meaning: in right-skewed waiting times, a typical wait is shorter than the average wait.</p>
      </>
    ),
    answer: '(a) 2; (b) 2 ln 2 ≈ 1.386; (c) e^(-1) ≈ 0.368; (d) u = 1 - e^(-1) ≈ 0.632',
    points: 10,
  },
  {
    id: 'ch8-p7',
    title: 'Deriving the price in an English auction',
    level: 'stretch',
    topic: 'Order statistics in auctions',
    statement: (
      <>
        <p>
          N i.i.d. <MathBlock inline math="U[0,1]" /> valuations. (a) Show that the second-highest valuation{' '}
          <MathBlock inline math="V_{(N-1)}" /> has CDF <MathBlock inline math="G(x) = x^N + N x^{N-1}(1-x)" />. (b) Differentiate to
          get its density. (c) Derive <MathBlock inline math="E[V_{(N-1)}]" /> and evaluate it for N = 5.
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          (a) The second-highest is at most x exactly when at most one valuation exceeds x. &ldquo;None exceed&rdquo; has
          probability <MathBlock inline math="x^N" />. &ldquo;Exactly one exceeds&rdquo;: choose which one (N ways), it
          exceeds x (probability 1 - x), the other N - 1 do not (<MathBlock inline math="x^{N-1}" />). Add the two disjoint
          cases.
        </p>
        <p>(b) Differentiating:</p>
        <MathBlock math="G'(x) = Nx^{N-1} + N(N-1)x^{N-2}(1-x) - Nx^{N-1} = N(N-1)(1-x)x^{N-2}." />
        <p>(c) The expectation integral:</p>
        <MathBlock math="E[V_{(N-1)}] = N(N-1)\int_0^1 (x^{N-1} - x^N)\,dx = N(N-1)\left(\frac{1}{N} - \frac{1}{N+1}\right) = \frac{N-1}{N+1}." />
        <p>For N = 5 that is 4/6 = 2/3 &asymp; 0.667.</p>
        <p>
          Meaning: the price rises toward 1 as bidders are added, but always trails the winner&apos;s value N/(N+1) by
          2/(N+1).
        </p>
      </>
    ),
    answer: '(b) N(N-1)(1-x)x^(N-2); (c) (N-1)/(N+1), which is 2/3 for N = 5',
    points: 8,
  },
]
