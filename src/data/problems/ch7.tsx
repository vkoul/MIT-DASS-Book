import type { Problem } from '../types'
import { MathBlock } from '../../components/content/MathBlock'
import { datasetStats as S } from '../datasets/stats'

// Exam-style problems for Chapter 7 (Lecture 7: functions of random variables).
// Every numeric answer is verified in scripts/checks/problems-ch7.mjs.
export const problems: Problem[] = [
  {
    id: 'ch7-p1',
    title: 'Rescaling a uniform',
    level: 'core',
    topic: 'Linear transformation of a single random variable',
    statement: (
      <>
        <p>
          Let <MathBlock inline math="X \sim U[0, 2]" /> and <MathBlock inline math="Y = 3X - 1" />. Find the
          support and the density of <MathBlock inline math="Y" />.
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          Support first: as <MathBlock inline math="x" /> runs over [0, 2], <MathBlock inline math="3x - 1" /> runs over
          [-1, 5]. The density of X is <MathBlock inline math="f_X(x) = 1/2" /> on [0, 2]. With{' '}
          <MathBlock inline math="a = 3" />, <MathBlock inline math="b = -1" />, the linear-transformation formula gives
        </p>
        <MathBlock math="f_Y(y) = \frac{1}{|a|} f_X\!\left(\frac{y-b}{a}\right) = \frac{1}{3}\cdot\frac{1}{2} = \frac{1}{6}, \qquad -1 \le y \le 5." />
        <p>
          Check: the width 6 times the height 1/6 is 1. A linear map of a uniform is still uniform; stretching by 3
          spreads the same probability over three times the length, so the height falls by a factor of 3.
        </p>
      </>
    ),
    answer: 'Y ~ U[-1, 5]: f_Y(y) = 1/6 on [-1, 5]',
    points: 4,
  },
  {
    id: 'ch7-p2',
    title: 'The largest of four draws',
    level: 'core',
    topic: 'Order statistics',
    statement: (
      <>
        <p>
          <MathBlock inline math="X_1, \ldots, X_4" /> are i.i.d. <MathBlock inline math="U[0,1]" />. What is the
          probability that the largest of the four is at most 0.5?
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          The maximum is at most 0.5 exactly when every draw is at most 0.5. By independence the four probabilities
          multiply, and each equals <MathBlock inline math="F_X(0.5) = 0.5" />:
        </p>
        <MathBlock math="P(Y_4 \le 0.5) = F_X(0.5)^4 = 0.5^4 = \tfrac{1}{16} = 0.0625." />
        <p>
          Although each draw is below 0.5 half the time, all four are below it only one time in sixteen: the maximum
          is pushed toward the top of the support.
        </p>
      </>
    ),
    answer: '1/16 = 0.0625',
    points: 4,
  },
  {
    id: 'ch7-p3',
    title: 'Squaring a triangular variable (and the forgotten Jacobian)',
    level: 'exam',
    topic: 'The CDF method for Y = h(X)',
    statement: (
      <>
        <p>
          X has density <MathBlock inline math="f_X(x) = 2x" /> for <MathBlock inline math="0 \le x \le 1" /> and 0
          otherwise. Let <MathBlock inline math="Y = X^2" />.
        </p>
        <ol className="list-[lower-alpha] list-inside space-y-1 mt-2">
          <li>Find the induced support of Y.</li>
          <li>Find <MathBlock inline math="F_Y(y)" /> for every real y.</li>
          <li>Find <MathBlock inline math="f_Y(y)" /> and name the distribution.</li>
          <li>
            A classmate writes <MathBlock inline math="f_Y(y) = f_X(\sqrt{y}) = 2\sqrt{y}" />. Show this cannot be a
            density, and say what step was skipped.
          </li>
        </ol>
      </>
    ),
    solution: (
      <>
        <p>
          (a) X lies in [0, 1], and squaring maps [0, 1] onto [0, 1], so the induced support is [0, 1].
        </p>
        <p>
          (b) First the CDF of X: <MathBlock inline math="F_X(x) = \int_0^x 2t\,dt = x^2" /> on [0, 1]. Because X is
          non-negative, the event <MathBlock inline math="X^2 \le y" /> is the event <MathBlock inline math="X \le \sqrt{y}" />{' '}
          (there is no negative branch here, unlike the lecture&apos;s example on [-1, 1]). So for{' '}
          <MathBlock inline math="0 \le y \le 1" />:
        </p>
        <MathBlock math="F_Y(y) = P(X \le \sqrt{y}) = (\sqrt{y})^2 = y," />
        <p>with <MathBlock inline math="F_Y(y) = 0" /> for y &lt; 0 and 1 for y &gt; 1.</p>
        <p>
          (c) Differentiating, <MathBlock inline math="f_Y(y) = 1" /> on [0, 1]: Y is <MathBlock inline math="U[0,1]" />. This is no
          accident. Here <MathBlock inline math="Y = X^2 = F_X(X)" />, so this is the probability integral transformation in
          disguise.
        </p>
        <p>
          (d) <MathBlock inline math="\int_0^1 2\sqrt{y}\,dy = \tfrac{4}{3} \ne 1" />, so it is not a density. The classic
          mistake is substituting the inverse into <MathBlock inline math="f_X" /> and forgetting the Jacobian factor{' '}
          <MathBlock inline math="|dx/dy| = 1/(2\sqrt{y})" />. With it,{' '}
          <MathBlock inline math="2\sqrt{y}\cdot \frac{1}{2\sqrt{y}} = 1" />, as in (c). Going through the CDF avoids the trap
          because the derivative supplies that factor automatically.
        </p>
        <p>
          Meaning: densities are not transformed by plugging in; probabilities are, and the density follows from them.
        </p>
      </>
    ),
    answer: '(a) [0,1]; (b) F_Y(y) = y on [0,1]; (c) Y ~ U[0,1]; (d) 2√y integrates to 4/3: missing Jacobian 1/(2√y)',
    points: 10,
  },
  {
    id: 'ch7-p4',
    title: 'Adding two independent uniforms',
    level: 'exam',
    topic: 'Convolution',
    statement: (
      <>
        <p>
          X and Y are independent, each <MathBlock inline math="U[0,1]" />, and <MathBlock inline math="Z = X + Y" />.
        </p>
        <ol className="list-[lower-alpha] list-inside space-y-1 mt-2">
          <li>Use the convolution formula to find <MathBlock inline math="f_Z(z)" />.</li>
          <li>Compute <MathBlock inline math="P(Z \le 0.5)" /> and <MathBlock inline math="P(Z \le 1.5)" />.</li>
          <li>
            Someone argues that Z is uniform on [0, 2] because each piece is uniform. What would that claim give for{' '}
            <MathBlock inline math="P(Z \le 0.5)" />, and why is it wrong?
          </li>
        </ol>
      </>
    ),
    solution: (
      <>
        <p>
          (a) Independence gives the joint density <MathBlock inline math="f_X(x) f_Y(y) = 1" /> on the unit square. The
          convolution is <MathBlock inline math="f_Z(z) = \int f_X(x) f_Y(z - x)\,dx" />, and the integrand is 1 exactly when
          both <MathBlock inline math="0 \le x \le 1" /> and <MathBlock inline math="0 \le z - x \le 1" />. For{' '}
          <MathBlock inline math="0 \le z \le 1" /> that is <MathBlock inline math="0 \le x \le z" /> (length z); for{' '}
          <MathBlock inline math="1 \le z \le 2" /> it is <MathBlock inline math="z - 1 \le x \le 1" /> (length 2 - z). So
        </p>
        <MathBlock math="f_Z(z) = \begin{cases} z & 0 \le z \le 1 \\ 2 - z & 1 < z \le 2 \\ 0 & \text{otherwise} \end{cases}" />
        <p>a triangle peaking at 1.</p>
        <p>
          (b) <MathBlock inline math="P(Z \le 0.5) = \int_0^{0.5} z\,dz = 0.125" />. By symmetry,{' '}
          <MathBlock inline math="P(Z > 1.5) = 0.125" />, so <MathBlock inline math="P(Z \le 1.5) = 0.875" />.
        </p>
        <p>
          (c) A U[0, 2] would give 0.5/2 = 0.25, twice the truth. The mistake is assuming sums keep the shape of their
          pieces. A small sum needs both pieces to be small at once, a corner of the square, while a sum near 1 can be
          made in many ways (0.2 + 0.8, 0.5 + 0.5, ...). Middle values pile up.
        </p>
        <p>Meaning: adding independent noise concentrates the total in the middle, a first glimpse of the central limit theorem.</p>
      </>
    ),
    answer: '(a) triangle: z on [0,1], 2 - z on [1,2]; (b) 0.125 and 0.875; (c) the uniform claim gives 0.25',
    points: 10,
  },
  {
    id: 'ch7-p5',
    title: 'From log wages to wages (running case)',
    level: 'exam',
    topic: 'Functions of random variables: monotone transformations and expectations',
    statement: (
      <>
        <p>
          In the synthetic Labor Market Study, log hourly wage L has sample mean {S.labor.logWage.mean} and standard
          deviation {S.labor.logWage.sd}; its sample median is 2.698. The wage is <MathBlock inline math="W = e^L" />.
        </p>
        <ol className="list-[lower-alpha] list-inside space-y-1 mt-2">
          <li>What is the sample median of W? Explain why no extra information is needed.</li>
          <li>
            A report says &ldquo;the average wage is <MathBlock inline math="e^{2.721} \approx 15.20" />.&rdquo; Is that the
            mean of W? Will the true mean of W be higher or lower?
          </li>
          <li>
            If L were exactly normal with these moments, <MathBlock inline math="E[W] = e^{\mu + \sigma^2/2}" />. Compute it.
            (The actual sample mean of W is 17.27.)
          </li>
          <li>
            Wages are re-expressed in cents, <MathBlock inline math="W' = 100W" />. What happens to the mean and standard
            deviation of <MathBlock inline math="\log W'" />?
          </li>
        </ol>
      </>
    ),
    solution: (
      <>
        <p>
          (a) <MathBlock inline math="e^x" /> is strictly increasing, so it preserves order: the worker in the middle of the
          log-wage ranking is in the middle of the wage ranking. Hence median(W) = <MathBlock inline math="e^{2.698} \approx 14.85" />.
          Quantiles pass through monotone transformations; this is the CDF method,{' '}
          <MathBlock inline math="F_W(w) = P(L \le \log w) = F_L(\log w)" />.
        </p>
        <p>
          (b) No. <MathBlock inline math="e^{E[L]}" /> is the exponential of the mean, not the mean of the exponential. Because{' '}
          <MathBlock inline math="e^x" /> is convex, Jensen&apos;s inequality gives <MathBlock inline math="E[e^L] > e^{E[L]}" />:
          high log wages are stretched far more than low ones are squeezed. The true mean is higher; 15.20 is close to the
          median, not the mean.
        </p>
        <p>
          (c) <MathBlock inline math="e^{2.7211 + 0.4968^2/2} = e^{2.8445} \approx 17.19" />, close to the actual 17.27. The
          correction term <MathBlock inline math="\sigma^2/2 \approx 0.123" /> raises the mean by about 13%.
        </p>
        <p>
          (d) <MathBlock inline math="\log W' = L + \log 100 \approx L + 4.605" />, a shift. The mean becomes about 7.326; the
          standard deviation is unchanged at 0.4968, since adding a constant moves a distribution without stretching it.
        </p>
        <p>
          Meaning: for a skewed outcome, transform back with care. Medians transform directly; means need the whole
          distribution. These are synthetic data, so the numbers illustrate the method, not a real labor market.
        </p>
      </>
    ),
    answer: '(a) 14.85; (b) no, true mean is higher (Jensen); (c) about 17.19; (d) mean +4.605 (to 7.326), sd unchanged',
    points: 10,
  },
  {
    id: 'ch7-p6',
    title: 'First and last failures among three machines',
    level: 'exam',
    topic: 'Order statistics',
    statement: (
      <>
        <p>
          Three machines have independent lifetimes <MathBlock inline math="X_1, X_2, X_3" />, each with density{' '}
          <MathBlock inline math="f(x) = e^{-x}" /> for x &ge; 0 (years), so <MathBlock inline math="F(x) = 1 - e^{-x}" />.
        </p>
        <ol className="list-[lower-alpha] list-inside space-y-1 mt-2">
          <li>Find the CDF and density of the first failure time <MathBlock inline math="Y_1 = \min_i X_i" />.</li>
          <li>Find <MathBlock inline math="E[Y_1]" />.</li>
          <li>Find the probability that all three have failed within one year.</li>
          <li>Write the density of the last failure time <MathBlock inline math="Y_3 = \max_i X_i" />.</li>
        </ol>
      </>
    ),
    solution: (
      <>
        <p>
          (a) The minimum exceeds y exactly when all three exceed y, so{' '}
          <MathBlock inline math="P(Y_1 > y) = (e^{-y})^3 = e^{-3y}" /> and <MathBlock inline math="F_{1}(y) = 1 - e^{-3y}" />. The
          density is <MathBlock inline math="f_1(y) = 3e^{-3y}" />, which matches{' '}
          <MathBlock inline math="n(1 - F)^{n-1} f = 3e^{-2y}e^{-y}" />.
        </p>
        <p>
          (b) <MathBlock inline math="E[Y_1] = \int_0^\infty y\,3e^{-3y}\,dy = 1/3" /> year: three machines, so the first
          failure comes three times sooner than for one machine.
        </p>
        <p>
          (c) All three fail within a year when the maximum is at most 1:{' '}
          <MathBlock inline math="F(1)^3 = (1 - e^{-1})^3 \approx 0.632^3 \approx 0.253" />.
        </p>
        <p>
          (d) <MathBlock inline math="f_3(y) = 3\,(1 - e^{-y})^2 e^{-y}" /> for y &ge; 0.
        </p>
        <p>
          Meaning: for the minimum, work with &ldquo;all above&rdquo;; for the maximum, &ldquo;all below&rdquo;. Each turns one
          event about an extreme into n independent events.
        </p>
      </>
    ),
    answer: '(a) F_1 = 1 - e^(-3y), f_1 = 3e^(-3y); (b) 1/3; (c) (1 - e^(-1))^3 ≈ 0.253; (d) 3(1 - e^(-y))^2 e^(-y)',
    points: 10,
  },
  {
    id: 'ch7-p7',
    title: 'When the probability integral transformation fails',
    level: 'stretch',
    topic: 'Probability integral transformation',
    statement: (
      <>
        <p>
          (a) Prove that if X is continuous with strictly increasing CDF <MathBlock inline math="F_X" />, then{' '}
          <MathBlock inline math="F_X(X) \sim U[0,1]" />. (b) Let X be Bernoulli(1/2). Find the distribution of{' '}
          <MathBlock inline math="F_X(X)" /> and show it is not uniform. (c) Which step of your proof in (a) fails in (b)?
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          (a) Let <MathBlock inline math="Y = F_X(X)" />, which lies in [0, 1]. For <MathBlock inline math="0 < y < 1" />,
          strict monotonicity lets us invert inside the probability:
        </p>
        <MathBlock math="P(Y \le y) = P(X \le F_X^{-1}(y)) = F_X(F_X^{-1}(y)) = y," />
        <p>which is the U[0, 1] CDF.</p>
        <p>
          (b) <MathBlock inline math="F_X(0) = 1/2" /> and <MathBlock inline math="F_X(1) = 1" />. So <MathBlock inline math="F_X(X)" />{' '}
          equals 1/2 or 1, each with probability 1/2. It is discrete. For example,{' '}
          <MathBlock inline math="P(F_X(X) \le 0.4) = 0" />, but a uniform would give 0.4.
        </p>
        <p>
          (c) The last equality, <MathBlock inline math="F_X(F_X^{-1}(y)) = y" />, needs <MathBlock inline math="F_X" /> to take
          every value in (0, 1). A jump in the CDF skips the values in between, so those values can never occur, and the
          atoms of X become atoms of <MathBlock inline math="F_X(X)" />.
        </p>
        <p>
          Meaning: the continuity assumption is load-bearing. The reverse direction, <MathBlock inline math="Q(U)" /> with the
          generalized inverse, does work for discrete X, which is how simulation handles coin flips and counts.
        </p>
      </>
    ),
    answer: '(b) F_X(X) is 1/2 or 1 with probability 1/2 each, not uniform; (c) F_X(F_X^{-1}(y)) = y fails at the jump',
    points: 8,
  },
]
