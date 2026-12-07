import type { Problem } from '../types'
import { MathBlock } from '../../components/content/MathBlock'

// Exam-style problems for Chapter 6 (Lecture 6: joint, marginal and conditional distributions).
// Every numeric answer is verified in scripts/checks/problems-ch6.mjs.
export const problems: Problem[] = [
  {
    id: 'ch6-p1',
    title: 'Normalizing a joint density on a square',
    level: 'core',
    topic: 'Joint PDFs: normalization',
    points: 4,
    statement: (
      <p>
        Let <MathBlock inline math="f_{XY}(x,y) = c\,(x + 2y)" /> for <MathBlock inline math="0 \le x \le 1,\ 0 \le y \le 1" />, and 0 otherwise. Find <MathBlock inline math="c" />.
      </p>
    ),
    solution: (
      <>
        <p>The density must integrate to 1 over its support, the unit square. Integrate in <MathBlock inline math="y" /> first, then <MathBlock inline math="x" />:</p>
        <MathBlock math="\int_0^1\!\!\int_0^1 c(x + 2y)\,dy\,dx = c\int_0^1 (x + 1)\,dx = c\left(\tfrac12 + 1\right) = \tfrac32 c" />
        <p>Setting <MathBlock inline math="\tfrac32 c = 1" /> gives <MathBlock inline math="c = 2/3" />. The density is nonnegative on the square, so it is a valid PDF.</p>
        <p>Meaning: the constant is whatever rescales the volume under the surface to exactly 1.</p>
      </>
    ),
    answer: 'c = 2/3',
  },
  {
    id: 'ch6-p2',
    title: 'A probability from a triangular support',
    level: 'core',
    topic: 'Joint PDFs: probabilities as integrals over regions',
    points: 4,
    statement: (
      <p>
        <MathBlock inline math="(X, Y)" /> is uniform on the triangle <MathBlock inline math="0 \le x \le y \le 1" />, so{' '}
        <MathBlock inline math="f_{XY}(x,y) = 2" /> there and 0 elsewhere. Find <MathBlock inline math="P(Y \le 1/2)" />.
      </p>
    ),
    solution: (
      <>
        <p>
          Sketch first: the support is the triangle above the diagonal <MathBlock inline math="y = x" />. The event{' '}
          <MathBlock inline math="Y \le 1/2" /> keeps the small triangle with corners (0,0), (0,1/2), (1/2,1/2). For each{' '}
          <MathBlock inline math="x \in [0, 1/2]" />, <MathBlock inline math="y" /> runs from <MathBlock inline math="x" /> to 1/2:
        </p>
        <MathBlock math="P(Y \le \tfrac12) = \int_0^{1/2}\!\!\int_x^{1/2} 2\,dy\,dx = \int_0^{1/2} 2\left(\tfrac12 - x\right)dx = \tfrac14" />
        <p>Check with geometry: the small triangle has area 1/8, times the height 2, gives 1/4.</p>
        <p>Meaning: with a constant density, probability is just (area of the region) times (height).</p>
      </>
    ),
    answer: '1/4',
  },
  {
    id: 'ch6-p3',
    title: 'Joint, marginal, conditional: the full workout',
    level: 'exam',
    topic: 'Joint, marginal and conditional distributions; independence',
    points: 10,
    statement: (
      <>
        <p>Let <MathBlock inline math="f_{XY}(x,y) = c\,x\,y" /> for <MathBlock inline math="0 \le x \le y \le 1" />, and 0 otherwise.</p>
        <p>(a) Sketch the support and find <MathBlock inline math="c" />.</p>
        <p>(b) Find the marginal densities <MathBlock inline math="f_X(x)" /> and <MathBlock inline math="f_Y(y)" />.</p>
        <p>(c) Find <MathBlock inline math="f_{X|Y}(x \mid y)" /> and use it to compute <MathBlock inline math="P(X \le 1/2 \mid Y = 1)" />.</p>
        <p>(d) The density is a product of an <MathBlock inline math="x" /> term and a <MathBlock inline math="y" /> term. Are <MathBlock inline math="X" /> and <MathBlock inline math="Y" /> independent? Justify using the point (0.5, 0.25).</p>
      </>
    ),
    solution: (
      <>
        <p>
          (a) The support is the triangle above the diagonal: for each <MathBlock inline math="y" />, <MathBlock inline math="x" /> runs from 0 to <MathBlock inline math="y" />.
        </p>
        <MathBlock math="\int_0^1\!\!\int_0^{y} c\,xy\,dx\,dy = c\int_0^1 \frac{y^3}{2}\,dy = \frac{c}{8} = 1 \;\Rightarrow\; c = 8" />
        <p>
          (b) Integrate out the other variable, reading the limits off the support. For fixed <MathBlock inline math="x" />,{' '}
          <MathBlock inline math="y" /> runs from <MathBlock inline math="x" /> to 1; for fixed <MathBlock inline math="y" />,{' '}
          <MathBlock inline math="x" /> runs from 0 to <MathBlock inline math="y" />:
        </p>
        <MathBlock math="f_X(x) = \int_x^1 8xy\,dy = 4x(1 - x^2),\ \ 0 \le x \le 1; \qquad f_Y(y) = \int_0^y 8xy\,dx = 4y^3,\ \ 0 \le y \le 1" />
        <p>Both integrate to 1, as marginals must.</p>
        <p>(c) Slice at <MathBlock inline math="Y = y" /> and divide by the slice&apos;s mass <MathBlock inline math="f_Y(y)" /> (defined for <MathBlock inline math="0 < y \le 1" />):</p>
        <MathBlock math="f_{X|Y}(x \mid y) = \frac{8xy}{4y^3} = \frac{2x}{y^2},\quad 0 \le x \le y; \qquad P(X \le \tfrac12 \mid Y = 1) = \int_0^{1/2} 2x\,dx = \tfrac14" />
        <p>
          (d) No. At (0.5, 0.25) the joint density is 0, because <MathBlock inline math="x > y" /> is outside the support. But{' '}
          <MathBlock inline math="f_X(0.5)f_Y(0.25) = 1.5 \times 0.0625 = 0.09375 > 0" />. The joint does not equal the
          product of the marginals on a set of positive area (the whole region below the diagonal), so the variables are dependent.
        </p>
        <p>
          <strong>Classic mistake:</strong> concluding independence because the formula <MathBlock inline math="8xy" /> factors.
          The support is part of the density; written out in full, <MathBlock inline math="f = 8xy\,\mathbf 1\{x \le y\}" />, and the
          indicator cannot be split into a function of <MathBlock inline math="x" /> times a function of <MathBlock inline math="y" />.
        </p>
        <p>Meaning: learning <MathBlock inline math="Y" /> caps the possible values of <MathBlock inline math="X" />, which is dependence.</p>
      </>
    ),
    answer: '(a) c = 8 (b) f_X = 4x(1 - x^2), f_Y = 4y^3 (c) 2x/y^2 on [0, y]; 1/4 (d) not independent.',
  },
  {
    id: 'ch6-p4',
    title: 'Riverton: urban residence and savings accounts',
    level: 'exam',
    topic: 'Joint and marginal PMFs; conditional distributions; independence',
    points: 10,
    statement: (
      <>
        <p>In the synthetic Riverton Household Survey (2,000 households), the counts of urban (U) by savings account (S) are:</p>
        <table className="text-sm border border-gray-300 dark:border-gray-600 my-2">
          <thead><tr><th className="px-2"></th><th className="px-2">S = 1</th><th className="px-2">S = 0</th></tr></thead>
          <tbody>
            <tr><td className="px-2">U = 1</td><td className="px-2">378</td><td className="px-2">422</td></tr>
            <tr><td className="px-2">U = 0</td><td className="px-2">302</td><td className="px-2">898</td></tr>
          </tbody>
        </table>
        <p>(a) Write the empirical joint PMF and both marginal PMFs.</p>
        <p>(b) Compute <MathBlock inline math="P(S = 1 \mid U = 1)" /> and <MathBlock inline math="P(S = 1 \mid U = 0)" />.</p>
        <p>(c) If U and S were independent, what would <MathBlock inline math="P(U = 1, S = 1)" /> be, and how many urban savers would you expect? Are the rows proportional?</p>
        <p>(d) Does the table show that living in a town causes households to open savings accounts?</p>
      </>
    ),
    solution: (
      <>
        <p>
          (a) Divide each count by 2,000: <MathBlock inline math="P(1,1) = 0.189" />, <MathBlock inline math="P(1,0) = 0.211" />,{' '}
          <MathBlock inline math="P(0,1) = 0.151" />, <MathBlock inline math="P(0,0) = 0.449" />. Summing across rows and columns:{' '}
          <MathBlock inline math="P(U=1) = 0.4" /> and <MathBlock inline math="P(S=1) = 0.34" />.
        </p>
        <p>
          (b) Slice and rescale: <MathBlock inline math="P(S=1 \mid U=1) = 378/800 = 0.4725" /> and{' '}
          <MathBlock inline math="P(S=1 \mid U=0) = 302/1200 \approx 0.252" />. Urban households are about 1.9 times as likely to save.
        </p>
        <p>
          (c) Under independence <MathBlock inline math="P(U=1, S=1) = 0.4 \times 0.34 = 0.136" />, or 272 households, against
          378 observed. The rows are not proportional: the urban row splits 378:422 (savers are 47%) while the rural row
          splits 302:898 (25%). So U and S are not independent in these data.
        </p>
        <p>
          (d) No. The table describes association only. Urban households also have more schooling and higher incomes,
          and any of these could drive savings. (In the synthetic data-generating process, savings depend on the
          urban flag directly, with probabilities 0.45 and 0.25, but a real survey would not tell you that.)
        </p>
        <p>Meaning: comparing conditional distributions is the cleanest way to see dependence in a table; explaining it needs more than the table.</p>
      </>
    ),
    answer: '(a) 0.189, 0.211, 0.151, 0.449; P(U=1)=0.4, P(S=1)=0.34 (b) 0.4725 vs 0.252 (c) 0.136 (272 households) vs 378 observed; not independent (d) no.',
  },
  {
    id: 'ch6-p5',
    title: 'Proportional rows and the distribution of a sum',
    level: 'exam',
    topic: 'Independence of discrete random variables; functions of random variables',
    points: 10,
    statement: (
      <>
        <p>Table 1 gives the joint PMF of <MathBlock inline math="X \in \{0,1\}" /> (rows) and <MathBlock inline math="Y \in \{0,1,2\}" /> (columns):</p>
        <p>Row X = 0: 0.10, 0.20, 0.10. Row X = 1: 0.15, 0.30, 0.15.</p>
        <p>Table 2 has the same first row, but row X = 1 is 0.30, 0.20, 0.10.</p>
        <p>(a) Find the marginals for Table 1 and show that X and Y are independent.</p>
        <p>(b) Show that X and Y are not independent in Table 2.</p>
        <p>(c) Find <MathBlock inline math="P(Y = 2 \mid X = 1)" /> in each table.</p>
        <p>(d) Using Table 1, find the PMF of <MathBlock inline math="Z = X + Y" />.</p>
      </>
    ),
    solution: (
      <>
        <p>
          (a) Row sums: <MathBlock inline math="P(X=0) = 0.4,\ P(X=1) = 0.6" />. Column sums:{' '}
          <MathBlock inline math="P(Y=0) = 0.25,\ P(Y=1) = 0.5,\ P(Y=2) = 0.25" />. Every cell equals the product of its
          margins, for example <MathBlock inline math="0.15 = 0.6 \times 0.25" />. Equivalently, both rows have the shape 1:2:1, so they are proportional.
        </p>
        <p>
          (b) Table 2 still sums to 1, and <MathBlock inline math="P(X=1) = 0.6" />, <MathBlock inline math="P(Y=0) = 0.4" />, but{' '}
          <MathBlock inline math="P(X=1, Y=0) = 0.30 \ne 0.6 \times 0.4 = 0.24" />. The rows (1:2:1 versus 3:2:1) are not proportional.
        </p>
        <p>
          (c) Table 1: <MathBlock inline math="0.15/0.6 = 0.25" />, the same as <MathBlock inline math="P(Y = 2)" />, as independence requires.
          Table 2: <MathBlock inline math="0.10/0.6 = 1/6" />.
        </p>
        <p>
          (d) Collect cells by the value of <MathBlock inline math="x + y" />:{' '}
          <MathBlock inline math="P(Z=0) = 0.10" />, <MathBlock inline math="P(Z=1) = 0.20 + 0.15 = 0.35" />,{' '}
          <MathBlock inline math="P(Z=2) = 0.10 + 0.30 = 0.40" />, <MathBlock inline math="P(Z=3) = 0.15" />. These sum to 1.
        </p>
        <p>
          <strong>Classic mistake:</strong> checking independence in one cell only. Independence needs every cell to factor;
          one matching cell proves nothing.
        </p>
        <p>Meaning: a function of two random variables gets its distribution by adding up the joint mass that maps to each value.</p>
      </>
    ),
    answer: '(a) margins 0.4/0.6 and 0.25/0.5/0.25; independent (b) 0.30 ≠ 0.24 (c) 0.25 and 1/6 (d) Z: 0.10, 0.35, 0.40, 0.15.',
  },
  {
    id: 'ch6-p6',
    title: 'Stretch, fold, shift: the lecture triangle',
    level: 'exam',
    topic: 'Functions of random variables',
    points: 10,
    statement: (
      <>
        <p>Let <MathBlock inline math="X" /> have density <MathBlock inline math="f_X(x) = 1 - |x|" /> on <MathBlock inline math="[-1, 1]" />, and let <MathBlock inline math="Y = |2X| + 3" />.</p>
        <p>(a) What values can <MathBlock inline math="Y" /> take?</p>
        <p>(b) Find the CDF <MathBlock inline math="F_Y(y)" /> by computing <MathBlock inline math="P(Y \le y)" /> directly, then differentiate to get <MathBlock inline math="f_Y" />.</p>
        <p>(c) Compute <MathBlock inline math="P(Y \le 4)" />.</p>
        <p>(d) Give a function <MathBlock inline math="g" /> such that, if <MathBlock inline math="U \sim U[0,1]" />, <MathBlock inline math="g(U)" /> takes values 0, 1, 2 with probabilities 0.5, 0.3, 0.2.</p>
      </>
    ),
    solution: (
      <>
        <p>(a) <MathBlock inline math="|2X|" /> lies in [0, 2], so <MathBlock inline math="Y \in [3, 5]" />.</p>
        <p>
          (b) For <MathBlock inline math="3 \le y \le 5" />, let <MathBlock inline math="t = (y-3)/2 \in [0,1]" />. Then{' '}
          <MathBlock inline math="Y \le y \iff |X| \le t" />, and by symmetry of <MathBlock inline math="f_X" />:
        </p>
        <MathBlock math="F_Y(y) = P(|X| \le t) = 2\int_0^t (1 - x)\,dx = 2t - t^2, \qquad f_Y(y) = \frac{d}{dy}(2t - t^2) = (2 - 2t)\cdot\frac12 = \frac{5 - y}{2}" />
        <p>
          The density is a falling line from 1 at <MathBlock inline math="y = 3" /> to 0 at <MathBlock inline math="y = 5" />: the fold
          stacked the two halves of the triangle on top of each other, the stretch halved the height, and the shift moved
          it right. It integrates to <MathBlock inline math="\tfrac12 \cdot 2 \cdot 1 = 1" />.
        </p>
        <p>(c) <MathBlock inline math="t = 1/2" />, so <MathBlock inline math="F_Y(4) = 1 - 1/4 = 0.75" />.</p>
        <p>
          (d) Cut [0, 1] into pieces of lengths 0.5, 0.3, 0.2: <MathBlock inline math="g(u) = 0" /> for <MathBlock inline math="u \le 0.5" />,{' '}
          1 for <MathBlock inline math="0.5 < u \le 0.8" />, and 2 for <MathBlock inline math="u > 0.8" />. Each piece has probability equal to its length.
        </p>
        <p>
          <strong>Classic mistake:</strong> forgetting the fold and writing <MathBlock inline math="f_Y" /> as a stretched triangle on [1, 5].
          The absolute value maps both <MathBlock inline math="x" /> and <MathBlock inline math="-x" /> to the same <MathBlock inline math="y" />, so their densities add.
        </p>
        <p>Meaning: working through the CDF, <MathBlock inline math="P(Y \le y)" />, is the safe general route for a function of a random variable.</p>
      </>
    ),
    answer: '(a) [3, 5] (b) F_Y = 2t - t^2 with t = (y-3)/2; f_Y = (5 - y)/2 (c) 0.75 (d) cut [0,1] at 0.5 and 0.8.',
  },
  {
    id: 'ch6-p7',
    title: 'The lecture density, the other way round',
    level: 'stretch',
    topic: 'Marginal distributions; independence',
    points: 8,
    statement: (
      <>
        <p>For the chapter&apos;s density <MathBlock inline math="f_{XY}(x,y) = \tfrac{21}{4}x^2 y" /> on <MathBlock inline math="x^2 \le y \le 1" />:</p>
        <p>(a) Derive the marginal <MathBlock inline math="f_Y(y)" /> and check that it integrates to 1.</p>
        <p>(b) Compute <MathBlock inline math="P(Y \le 1/2)" /> and <MathBlock inline math="P(|X| \le 1/2)" />.</p>
        <p>(c) Give a point where <MathBlock inline math="f_{XY} \ne f_X f_Y" /> and explain why this settles independence.</p>
      </>
    ),
    solution: (
      <>
        <p>
          (a) For fixed <MathBlock inline math="y \in [0,1]" />, the constraint <MathBlock inline math="x^2 \le y" /> means{' '}
          <MathBlock inline math="-\sqrt y \le x \le \sqrt y" />. This is the step students miss: the limits for <MathBlock inline math="x" /> come from inverting the parabola.
        </p>
        <MathBlock math="f_Y(y) = \int_{-\sqrt y}^{\sqrt y} \tfrac{21}{4}x^2 y\,dx = \tfrac{21}{4}\,y\cdot\tfrac{2}{3}y^{3/2} = \tfrac72\,y^{5/2}, \qquad \int_0^1 \tfrac72 y^{5/2}\,dy = 1" />
        <p>(b) Using the marginals from (a) and from the chapter, <MathBlock inline math="f_X(x) = \tfrac{21}{8}x^2(1 - x^4)" />:</p>
        <MathBlock math="P(Y \le \tfrac12) = \left(\tfrac12\right)^{7/2} \approx 0.0884, \qquad P(|X| \le \tfrac12) = \tfrac{21}{4}\int_0^{1/2}(x^2 - x^6)\,dx = \tfrac{21}{4}\left(\tfrac{1}{24} - \tfrac{1}{896}\right) = \tfrac{109}{512} \approx 0.213" />
        <p>
          (c) Take (0.9, 0.5). Since <MathBlock inline math="0.81 > 0.5" />, the point is below the parabola, so the joint is 0, but
          both marginals are positive there. The same is true on the whole region below the parabola, which has positive
          area, so the joint cannot equal the product &ldquo;almost everywhere&rdquo;: X and Y are dependent.
        </p>
        <p>Meaning: small values of Y are rare (the density rises like <MathBlock inline math="y^{5/2}" />) because they force X into a narrow window, which is the dependence at work.</p>
      </>
    ),
    answer: '(a) f_Y = (7/2) y^{5/2} on [0,1] (b) 0.0884 and 109/512 ≈ 0.213 (c) e.g. (0.9, 0.5): joint 0, product positive.',
  },
]
