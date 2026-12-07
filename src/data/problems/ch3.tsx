import type { Problem } from '../types'
import { MathBlock } from '../../components/content/MathBlock'

// Exam-style problems for Chapter 3 (Lecture 3: random variables, distributions, joint distributions).
// Every numeric answer is recomputed in scripts/checks/problems-ch3.mjs.
export const problems: Problem[] = [
  {
    id: 'ch3-p1',
    title: 'Find the constant in a probability function',
    level: 'core',
    topic: 'Discrete random variables and the PF',
    points: 4,
    statement: (
      <>
        <p>
          A discrete random variable X takes the values 1, 2, 3, 4 with probability function{' '}
          <MathBlock inline math="f_X(x) = c\,x" /> for x in {'{'}1, 2, 3, 4{'}'} and 0 otherwise. Find c and{' '}
          <MathBlock inline math="P(X \ge 3)" />.
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          A PF must sum to 1 over its support: <MathBlock inline math="c(1+2+3+4) = 10c = 1" />, so c = 1/10.
          Each value is between 0 and 1, so the PF is valid.
        </p>
        <p>
          The event X &ge; 3 contains the values 3 and 4, so we add their point masses:{' '}
          <MathBlock inline math="P(X \ge 3) = f_X(3) + f_X(4) = 3/10 + 4/10 = 7/10" />.
        </p>
        <p>Meaning: the larger values carry more probability, and seven times in ten X is 3 or 4.</p>
      </>
    ),
    answer: 'c = 1/10; P(X ≥ 3) = 0.7',
  },
  {
    id: 'ch3-p2',
    title: 'Uniform probabilities and a single point',
    level: 'core',
    topic: 'Continuous random variables: the uniform PDF',
    points: 4,
    statement: (
      <p>
        Let X ~ U[0, 4]. Give the density, <MathBlock inline math="P(1 \le X \le 3)" />, and{' '}
        <MathBlock inline math="P(X = 2)" />.
      </p>
    ),
    solution: (
      <>
        <p>
          The uniform density is flat at <MathBlock inline math="1/(b-a) = 1/4" /> on [0, 4] and 0 elsewhere.
          Probability is area: <MathBlock inline math="P(1 \le X \le 3) = (3-1)/4 = 1/2" />.
        </p>
        <p>
          A single point has width zero, so <MathBlock inline math="P(X = 2) = \int_2^2 \tfrac14\,dx = 0" />,
          even though <MathBlock inline math="f_X(2) = 1/4 > 0" />. Classic mistake: reading the density height
          1/4 as the probability of X = 2.
        </p>
        <p>Meaning: for a continuous variable only intervals carry probability.</p>
      </>
    ),
    answer: 'f = 1/4 on [0, 4]; 1/2; 0',
  },
  {
    id: 'ch3-p3',
    title: 'From a density to its CDF and median',
    level: 'exam',
    topic: 'PDF and CDF',
    points: 10,
    statement: (
      <>
        <p>
          A continuous random variable has density <MathBlock inline math="f_X(x) = c\,x^2" /> for{' '}
          <MathBlock inline math="0 \le x \le 2" /> and 0 otherwise.
        </p>
        <p>(a) Find c. (b) Find the CDF <MathBlock inline math="F_X(x)" /> for all real x. (c) Compute{' '}
          <MathBlock inline math="P(1 < X \le 2)" /> using the CDF. (d) Find the median m, the value with{' '}
          <MathBlock inline math="F_X(m) = 1/2" />. (e) Is <MathBlock inline math="f_X(2)" /> a probability? Explain.</p>
      </>
    ),
    solution: (
      <>
        <p>
          (a) The density must integrate to 1:{' '}
          <MathBlock inline math="\int_0^2 c x^2\,dx = c \cdot 8/3 = 1" />, so c = 3/8.
        </p>
        <p>
          (b) For 0 &le; x &le; 2, <MathBlock inline math="F_X(x) = \int_0^x \tfrac38 t^2\,dt = x^3/8" />.
          Below 0 there is no probability, so F = 0; above 2 all probability is used up, so F = 1. Check:
          F is non-decreasing, continuous, and runs from 0 to 1.
        </p>
        <p>
          (c) <MathBlock inline math="P(1 < X \le 2) = F_X(2) - F_X(1) = 1 - 1/8 = 7/8" />.
        </p>
        <p>
          (d) <MathBlock inline math="m^3/8 = 1/2 \Rightarrow m^3 = 4 \Rightarrow m = 4^{1/3} \approx 1.587" />.
        </p>
        <p>
          (e) No. <MathBlock inline math="f_X(2) = 3/8 \cdot 4 = 1.5" />, which is above 1, so it cannot be a
          probability. It is a height; P(X = 2) = 0.
        </p>
        <p>Meaning: most of the probability sits near the top of the range, so the median is well above 1.</p>
      </>
    ),
    answer: 'c = 3/8; F = x³/8 on [0,2]; 7/8; m ≈ 1.587; f(2) = 1.5 is a height, not a probability',
  },
  {
    id: 'ch3-p4',
    title: 'Clinic visits in Riverton: an empirical PF and CDF',
    level: 'exam',
    topic: 'Discrete PF, CDF, empirical vs population distribution',
    points: 10,
    statement: (
      <>
        <p>
          In the synthetic Riverton survey (2,000 households), the counts of clinic visits in a year are:
          0 visits: 509; 1: 564; 2: 417; 3: 244; 4 or more: 266.
        </p>
        <p>
          (a) Write the empirical PF for the values 0, 1, 2, 3 and the group &ldquo;4 or more&rdquo;, and check
          that it sums to 1. (b) Compute the empirical CDF at 0, 1, 2, 3. (c) Use the CDF to find the share with
          2 or 3 visits. (d) The survey&apos;s generating process implies a population probability of 0 visits of
          about 0.249. Why does the empirical value differ, and which one is the &ldquo;distribution of X&rdquo;?
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          (a) Divide each count by 2,000: 0.2545, 0.2820, 0.2085, 0.1220, and 266/2000 = 0.1330. They sum to
          2000/2000 = 1, as a PF must.
        </p>
        <p>
          (b) Add the point masses from the left: F(0) = 0.2545, F(1) = 0.5365, F(2) = 0.7450, F(3) = 0.8670.
          The CDF jumps at each value and is flat in between.
        </p>
        <p>
          (c) <MathBlock inline math="P(1 < X \le 3) = F(3) - F(1) = 0.8670 - 0.5365 = 0.3305" />, which equals
          0.2085 + 0.1220.
        </p>
        <p>
          (d) The empirical PF puts mass 1/n on each observed household, so it changes from sample to sample.
          The population PF is fixed by the process that generated the data. Assumption: the 2,000 households
          are draws from that process. The gap 0.2545 &minus; 0.249 is sampling noise; the population
          distribution is the target and the empirical one estimates it.
        </p>
        <p>Meaning: about a quarter of households never visit a clinic, and about 13 percent visit 4 or more times.</p>
      </>
    ),
    answer: 'PF 0.2545, 0.2820, 0.2085, 0.1220, 0.1330; F(3) = 0.867; P(2 or 3) = 0.3305',
  },
  {
    id: 'ch3-p5',
    title: 'Binomial or hypergeometric? Savings accounts in a small village',
    level: 'exam',
    topic: 'Binomial and hypergeometric distributions',
    points: 10,
    statement: (
      <>
        <p>
          A small village has 10 households, 4 of which have a savings account. An enumerator visits 3
          different households chosen at random (without replacement). Let X be the number with an account.
        </p>
        <p>
          (a) Name the distribution of X and its parameters. (b) Compute P(X = 2) and P(X = 3). (c) A classmate
          uses B(3, 0.4). What does that model assume, and what answers does it give for P(X = 2) and P(X = 3)?
          (d) When would the two models give nearly the same answers?
        </p>
      </>
    ),
    solution: (
      <>
        <p>(a) Draws without replacement from a finite group: X ~ H(N = 10, K = 4, n = 3).</p>
        <p>
          (b) Count the ways to pick 2 account holders and 1 other, over all ways to pick 3:{' '}
          <MathBlock inline math="P(X=2) = \binom42\binom61 / \binom{10}{3} = 36/120 = 0.30" />, and{' '}
          <MathBlock inline math="P(X=3) = \binom43 / \binom{10}{3} = 4/120 \approx 0.033" />.
        </p>
        <p>
          (c) The binomial assumes independent draws with the same success probability 0.4 each time, which is
          sampling with replacement. It gives{' '}
          <MathBlock inline math="P(X=2) = 3(0.4)^2(0.6) = 0.288" /> and{' '}
          <MathBlock inline math="P(X=3) = 0.4^3 = 0.064" />. The classic mistake is using the binomial for draws
          without replacement: after one account holder is drawn, only 3 of 9 remain, so the draws are not
          independent, and the binomial nearly doubles P(X = 3).
        </p>
        <p>
          (d) When the group is large relative to the sample (n much smaller than N), removing a few units
          barely changes the remaining share, so the hypergeometric is close to the binomial.
        </p>
        <p>Meaning: in small populations, sampling without replacement makes extreme counts less likely.</p>
      </>
    ),
    answer: 'H(10, 4, 3): P(X=2) = 0.30, P(X=3) ≈ 0.033; binomial gives 0.288 and 0.064',
  },
  {
    id: 'ch3-p6',
    title: 'A joint density on the unit square',
    level: 'exam',
    topic: 'Joint distributions (bivariate PDF)',
    points: 10,
    statement: (
      <>
        <p>
          Let <MathBlock inline math="f_{XY}(x, y) = c\,(x + y)" /> for <MathBlock inline math="0 \le x \le 1,\ 0 \le y \le 1" />, and 0 otherwise.
        </p>
        <p>
          (a) Find c. (b) Compute <MathBlock inline math="P(X \le 1/2,\ Y \le 1/2)" />. (c) Compute{' '}
          <MathBlock inline math="P(X + Y \le 1)" />. (d) Compute <MathBlock inline math="P(X > Y)" /> without integrating.
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          (a) <MathBlock inline math="\int_0^1\!\int_0^1 (x+y)\,dy\,dx = \int_0^1 (x + 1/2)\,dx = 1" />, so c = 1.
        </p>
        <p>
          (b) Over the small square,{' '}
          <MathBlock inline math="\int_0^{1/2}\!\int_0^{1/2} (x+y)\,dy\,dx = \int_0^{1/2} \left(\tfrac x2 + \tfrac18\right)dx = \tfrac1{16} + \tfrac1{16} = \tfrac18" />.
          Note it is not 1/4 (the share of the area): the density is lowest near the origin.
        </p>
        <p>
          (c) The region is a triangle, so the inner limit depends on x:{' '}
          <MathBlock inline math="\int_0^1\!\int_0^{1-x} (x+y)\,dy\,dx = \int_0^1 \tfrac{1-x^2}{2}\,dx = \tfrac13" />.
        </p>
        <p>
          (d) The density is symmetric in x and y, so swapping the roles of X and Y does not change it. Then
          P(X &gt; Y) = P(Y &gt; X), and the line X = Y has probability 0, so each is 1/2.
        </p>
        <p>Meaning: a joint density assigns probability to regions of the plane; the shape of the region sets the limits of integration.</p>
      </>
    ),
    answer: 'c = 1; 1/8; 1/3; 1/2',
  },
  {
    id: 'ch3-p7',
    title: 'Two tablets in a row: derive the CDF of the total',
    level: 'stretch',
    topic: 'Joint distributions: a function of two random variables',
    points: 8,
    statement: (
      <>
        <p>
          Generalize the lecture&apos;s headache example. Let X and Y have joint density{' '}
          <MathBlock inline math="f_{XY}(x,y) = \lambda^2 e^{-\lambda(x+y)}" /> for x, y &ge; 0, with &lambda; &gt; 0.
          Let Z = X + Y be the total effective time when the tablets are taken one after the other.
        </p>
        <p>
          Derive <MathBlock inline math="F_Z(z)" /> and <MathBlock inline math="f_Z(z)" />, check the lecture&apos;s
          case &lambda; = 1, and compute P(Z &le; 3) when each tablet lasts 2 hours on average (&lambda; = 1/2).
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          For z &gt; 0, the event Z &le; z is the triangle x &ge; 0, y &ge; 0, x + y &le; z. Integrate y first:
        </p>
        <MathBlock math="F_Z(z) = \int_0^z \lambda e^{-\lambda x}\left(1 - e^{-\lambda(z-x)}\right)dx = (1 - e^{-\lambda z}) - \lambda z\,e^{-\lambda z} = 1 - (1 + \lambda z)e^{-\lambda z}." />
        <p>
          The key step: inside the integral, <MathBlock inline math="e^{-\lambda x} e^{-\lambda(z-x)} = e^{-\lambda z}" /> does
          not depend on x, so the second term integrates to <MathBlock inline math="\lambda z e^{-\lambda z}" />. Differentiating,{' '}
          <MathBlock inline math="f_Z(z) = \lambda e^{-\lambda z}(1+\lambda z) - \lambda e^{-\lambda z} = \lambda^2 z\,e^{-\lambda z}" />.
          With &lambda; = 1 this is the lecture&apos;s <MathBlock inline math="1 - (1+z)e^{-z}" />, and P(Z &le; 3) = 1 &minus; 4e<sup>&minus;3</sup> &asymp; 0.801.
        </p>
        <p>
          With &lambda; = 1/2: <MathBlock inline math="P(Z \le 3) = 1 - 2.5\,e^{-1.5} \approx 0.442" />. Checks: F<sub>Z</sub>(0) = 0 and
          F<sub>Z</sub>(z) &rarr; 1 as z grows. The assumption that does the work is the product form of the density
          (independent lifetimes), which lets us split the double integral.
        </p>
        <p>Meaning: with longer-lasting tablets, the headache returns within 3 hours less than half the time.</p>
      </>
    ),
    answer: 'F_Z(z) = 1 − (1 + λz)e^{−λz}, f_Z(z) = λ²z e^{−λz}; P(Z ≤ 3) ≈ 0.442 for λ = 1/2',
  },
]
