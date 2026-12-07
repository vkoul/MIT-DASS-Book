import type { Problem } from '../types'
import { MathBlock } from '../../components/content/MathBlock'
import { datasetStats as S } from '../datasets/stats'

// Exam-style problems for Chapter 1 (Lecture 1: data, correlation, causation, experiments).
// Every number is verified in scripts/checks/problems-ch1.mjs. Household numbers are synthetic.
export const problems: Problem[] = [
  {
    id: 'ch1-p1',
    title: 'Reading a confidence interval',
    level: 'core',
    topic: 'Reading estimates and confidence intervals',
    points: 4,
    statement: (
      <>
        <p>
          A (hypothetical) study reports that a new bus line changed average commuting time by
          −2.4 minutes, with a 95% confidence interval of −4.0 to −0.8 minutes. The interval was built
          as estimate ± 1.96 × standard error. What standard error did the authors use, and is the change
          statistically significant at the 5% level?
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          The half-width of the interval is the distance from the estimate to either end:
          −0.8 − (−2.4) = 1.6 (check the other end: −2.4 − (−4.0) = 1.6, so the interval is symmetric).
        </p>
        <MathBlock math="1.96 \times SE = 1.6 \;\Rightarrow\; SE = \frac{1.6}{1.96} \approx 0.82 \text{ minutes}" />
        <p>
          Zero is not inside [−4.0, −0.8], so the estimate is statistically significant at the 5% level.
          Assumption: the interval is the usual symmetric normal-approximation interval.
        </p>
        <p>
          Meaning: the best guess is a 2.4-minute saving, and the data rule out &ldquo;no change&rdquo;
          but are compatible with a saving as small as 0.8 or as large as 4 minutes.
        </p>
      </>
    ),
    answer: 'SE ≈ 0.82 minutes; significant (0 is outside the interval)',
  },
  {
    id: 'ch1-p2',
    title: 'Two trending series',
    level: 'core',
    topic: 'Spurious correlation',
    points: 4,
    statement: (
      <>
        <p>
          Over five years a (made-up) town records arcade revenue A = (2, 3, 5, 6, 9) and the number of
          new statistics graduates D = (20, 22, 25, 27, 31). Compute the correlation between A and D and
          say whether it is evidence that arcades produce graduates.
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          Means: Ā = 25/5 = 5 and D̄ = 125/5 = 25. Deviations: A − Ā = (−3, −2, 0, 1, 4) and
          D − D̄ = (−5, −3, 0, 2, 6).
        </p>
        <MathBlock math="\sum (A-\bar A)(D-\bar D) = 15+6+0+2+24 = 47,\quad \sum (A-\bar A)^2 = 30,\quad \sum (D-\bar D)^2 = 74" />
        <MathBlock math="r = \frac{47}{\sqrt{30 \times 74}} = \frac{47}{\sqrt{2220}} \approx 0.998" />
        <p>
          The correlation is almost perfect, but both series simply rise every year. Any two quantities
          that trend over the same period will be highly correlated, whatever their connection. Time (or
          whatever drives both trends) is a third factor, so the number is not evidence of a causal link.
        </p>
        <p>Meaning: a high correlation between trending series says &ldquo;both grew&rdquo;, nothing more.</p>
      </>
    ),
    answer: 'r ≈ 0.998; not evidence of causation (common time trend)',
  },
  {
    id: 'ch1-p3',
    title: 'Is the urban income gap the effect of living in a town?',
    level: 'exam',
    topic: 'Descriptive versus causal questions',
    points: 10,
    statement: (
      <>
        <p>
          In the synthetic Riverton Household Survey, median monthly income is {S.household.incomeUrban.median}{' '}
          in urban households and {S.household.incomeRural.median} in rural ones. In the survey file the
          average years of schooling of the household head are 9.81 (urban) and 6.11 (rural). Among
          heads with exactly 8 years of schooling, median reported income is 949.3 (urban) and 600.1 (rural).
        </p>
        <ol className="list-[lower-alpha] list-inside space-y-1">
          <li>Compute the ratio of urban to rural median income, overall and among heads with 8 years of schooling.</li>
          <li>Explain why the two ratios differ. Name the variable that accounts for part of the overall gap.</li>
          <li>A mayor says: &ldquo;Moving a rural family to town would raise its income by about 90%.&rdquo; Give two reasons the survey cannot support this claim, even using the second ratio.</li>
          <li>Which of these is a descriptive question the survey answers well: (i) how much more do urban households earn on average, (ii) what would happen to a rural household&apos;s income if it moved?</li>
        </ol>
      </>
    ),
    solution: (
      <>
        <p>
          (a) Overall: {S.household.incomeUrban.median} / {S.household.incomeRural.median} ≈ 1.92, so urban
          medians are about 92% higher. Among heads with 8 years of schooling: 949.3 / 600.1 ≈ 1.58, about
          58% higher.
        </p>
        <p>
          (b) Urban heads have about 3.7 more years of schooling, and schooling is itself associated with
          income. Part of the raw gap is a schooling gap. Holding schooling fixed at 8 years removes that
          part, so the ratio shrinks.
        </p>
        <p>
          (c) Reason 1: urban and rural households differ in many things the survey does not record (skills,
          networks, health, ambition). Families that live in towns may be the ones who would earn more anywhere,
          so the gap mixes the effect of place with who chooses the place (selection). Comparing equal schooling
          removes only one of these differences. Reason 2: the comparison is between different households, not
          the same household before and after a move; if many families moved, wages and prices in town could
          change too. The 90% figure also uses the raw ratio, which we already know is inflated by schooling.
        </p>
        <p>
          (d) Question (i) is descriptive and the survey answers it directly. Question (ii) is causal: it asks
          about a counterfactual that no one in the data experienced.
        </p>
        <p>
          Meaning: a gap between groups is a fact about the groups; turning it into the effect of a change needs
          a design (such as random assignment) that makes the groups comparable. The data are synthetic.
        </p>
      </>
    ),
    answer: '(a) ≈ 1.92 overall, ≈ 1.58 at 8 years; (b) schooling; (c) selection on unrecorded traits and no before/after for the same family; (d) (i)',
  },
  {
    id: 'ch1-p4',
    title: 'How motivated users inflate an app’s apparent effect',
    level: 'exam',
    topic: 'Correlation versus causation; selection bias',
    points: 10,
    statement: (
      <>
        <p>
          In a (hypothetical) school, 40% of students are motivated. Without the tutoring app a motivated
          student scores 70 and an unmotivated student scores 60. The app raises every student&apos;s score by
          exactly 3 points. Motivated students use the app with probability 0.8; unmotivated students with
          probability 0.2.
        </p>
        <ol className="list-[lower-alpha] list-inside space-y-1">
          <li>What share of students use the app? What share of users are motivated?</li>
          <li>Compute the average score of users and of non-users.</li>
          <li>Compute the naive difference (users minus non-users). How much of it is the app&apos;s effect and how much is selection?</li>
          <li>If the app were instead given to a random half of students, what difference in average scores would you expect?</li>
        </ol>
      </>
    ),
    solution: (
      <>
        <p>
          (a) P(use) = 0.4 × 0.8 + 0.6 × 0.2 = 0.32 + 0.12 = 0.44. Share of users who are motivated =
          0.32 / 0.44 = 8/11 ≈ 0.727. Non-users: 0.08 motivated and 0.48 not, so 0.08 / 0.56 = 1/7 of non-users
          are motivated.
        </p>
        <p>(b) Users score their no-app score plus 3:</p>
        <MathBlock math="\bar Y_{\text{users}} = \tfrac{8}{11}(70) + \tfrac{3}{11}(60) + 3 = \tfrac{740}{11} + 3 \approx 70.27" />
        <MathBlock math="\bar Y_{\text{non-users}} = \tfrac{1}{7}(70) + \tfrac{6}{7}(60) = \tfrac{430}{7} \approx 61.43" />
        <p>
          (c) Naive difference ≈ 70.27 − 61.43 = 8.84. The app&apos;s true effect is 3. The remaining
          5.84 (exactly 450/77) is selection: users were mostly motivated students who would have scored higher
          anyway.
        </p>
        <p>
          (d) Random assignment makes the share of motivated students the same (0.4) in both halves, so the
          no-app scores are equal on average and the expected difference is exactly the effect, 3 points.
        </p>
        <p>
          Classic mistake: reading the naive users-versus-non-users gap (8.84) as the effect of the app. It nearly
          triples the truth here. Meaning: a correlation between using something and doing well can be mostly about
          who chooses to use it.
        </p>
      </>
    ),
    answer: '(a) 0.44, 8/11; (b) ≈ 70.27 and ≈ 61.43; (c) 8.84 = 3 effect + 5.84 selection; (d) 3',
  },
  {
    id: 'ch1-p5',
    title: 'Two studies, two intervals',
    level: 'exam',
    topic: 'Reading estimates and confidence intervals',
    points: 10,
    statement: (
      <>
        <p>
          Two (hypothetical) studies estimate the effect of a training program on monthly earnings.
          Study A: estimate 4.0, standard error 1.5. Study B: estimate 1.0, standard error 0.3.
        </p>
        <ol className="list-[lower-alpha] list-inside space-y-1">
          <li>Build a 95% confidence interval for each (use 1.96).</li>
          <li>Is each estimate statistically significant at the 5% level?</li>
          <li>Which study is more precise? Which reports the larger effect?</li>
          <li>A reader says: &ldquo;There is a 95% probability that the true effect lies inside Study B&apos;s interval.&rdquo; Explain what is wrong and give the correct reading.</li>
        </ol>
      </>
    ),
    solution: (
      <>
        <p>(a) Interval = estimate ± 1.96 × SE.</p>
        <MathBlock math="A:\; 4.0 \pm 1.96(1.5) = 4.0 \pm 2.94 = [1.06,\; 6.94]" />
        <MathBlock math="B:\; 1.0 \pm 1.96(0.3) = 1.0 \pm 0.588 = [0.41,\; 1.59]" />
        <p>(b) Neither interval contains 0, so both are significant at 5%.</p>
        <p>
          (c) B is more precise (interval width 1.18 versus 5.88). A reports the larger effect, but its
          interval is wide: the truth could be about 1 or about 7.
        </p>
        <p>
          (d) The 95% describes the procedure: across many repeated studies, about 95% of intervals built this
          way would contain the true effect. Once one interval is computed, the true effect is either in it or
          not. Classic mistake: treating the interval as a probability statement about the fixed true value.
        </p>
        <p>Meaning: report the estimate and the interval together; a big estimate with a wide interval is less informative than it looks.</p>
      </>
    ),
    answer: 'A: [1.06, 6.94]; B: [0.41, 1.59]; both significant; B more precise, A larger',
  },
  {
    id: 'ch1-p6',
    title: 'Do savings accounts raise income? A third factor in the survey',
    level: 'exam',
    topic: 'Confounding by a third variable',
    points: 10,
    statement: (
      <>
        <p>
          In the synthetic Riverton survey (households that reported income), mean monthly income is:
        </p>
        <div className="overflow-x-auto">
          <table className="text-sm my-2">
            <thead><tr><th className="pr-4 text-left">Group</th><th className="pr-4">Has account</th><th>No account</th></tr></thead>
            <tbody>
              <tr><td className="pr-4">All households</td><td className="pr-4">909.4</td><td>792.2</td></tr>
              <tr><td className="pr-4">Urban</td><td className="pr-4">1146.7</td><td>1200.7</td></tr>
              <tr><td className="pr-4">Rural</td><td className="pr-4">622.7</td><td>603.6</td></tr>
            </tbody>
          </table>
        </div>
        <p>Among account holders 54.7% are urban; among non-holders 31.6% are urban.</p>
        <ol className="list-[lower-alpha] list-inside space-y-1">
          <li>Compute the income gap (account minus no account) overall, within urban, and within rural households.</li>
          <li>Explain how the overall gap can be positive when the urban gap is negative and the rural gap is small.</li>
          <li>A bank claims accounts raise income by about 117 per month. Is this supported? Does the within-group comparison prove that accounts have no effect?</li>
        </ol>
      </>
    ),
    solution: (
      <>
        <p>
          (a) Overall: 909.4 − 792.2 = 117.2. Urban: 1146.7 − 1200.7 = −54.0. Rural: 622.7 − 603.6 = 19.1.
        </p>
        <p>
          (b) Urban households earn far more and are much more likely to have an account (54.7% of holders are urban
          versus 31.6% of non-holders). So the &ldquo;has account&rdquo; group is loaded with high-income urban
          households. The overall gap mostly reflects where people live, not the account. Location is a third factor
          that drives both variables.
        </p>
        <p>
          (c) No. Once we compare households in the same kind of place, the gap shrinks to small amounts of
          either sign. But the within-group gaps are not proof of zero effect either: other unrecorded differences
          could still exist, and the within-group numbers are noisy. Only a design such as randomly offering accounts
          would answer the causal question. In the synthetic data-generating process accounts were in fact drawn
          independently of income given urban status, which is why the within-group gaps are small.
        </p>
        <p>Meaning: before reading a gap as an effect, ask which third factor could produce it, and check the gap within its levels.</p>
      </>
    ),
    answer: '(a) 117.2 overall, −54.0 urban, 19.1 rural; (b) urban status drives both; (c) not supported, and not disproved either',
  },
  {
    id: 'ch1-p7',
    title: 'Decomposing a naive comparison',
    level: 'stretch',
    topic: 'Why random assignment identifies a causal effect',
    points: 8,
    statement: (
      <>
        <p>
          Let D = 1 if a person takes a program and D = 0 otherwise. Each person has two potential outcomes:
          Y₁ (outcome if they take it) and Y₀ (if they do not); we observe Y = DY₁ + (1 − D)Y₀. (Chapter 14 develops this notation.)
        </p>
        <ol className="list-[lower-alpha] list-inside space-y-1">
          <li>Show that E[Y | D=1] − E[Y | D=0] = E[Y₁ − Y₀ | D=1] + (E[Y₀ | D=1] − E[Y₀ | D=0]).</li>
          <li>Show that if D is assigned at random (independent of Y₀ and Y₁), the second term is zero and the first equals the average effect E[Y₁ − Y₀].</li>
          <li>Check the identity with the numbers of Problem 4.</li>
        </ol>
      </>
    ),
    solution: (
      <>
        <p>(a) For D = 1 we observe Y = Y₁; for D = 0 we observe Y = Y₀. Add and subtract E[Y₀ | D=1]:</p>
        <MathBlock math="E[Y_1 \mid D=1] - E[Y_0 \mid D=0] = \underbrace{E[Y_1 - Y_0 \mid D=1]}_{\text{effect on the treated}} + \underbrace{E[Y_0 \mid D=1] - E[Y_0 \mid D=0]}_{\text{selection bias}}" />
        <p>
          (b) If D is independent of (Y₀, Y₁), conditioning on D does not change their means: E[Y₀ | D=1] =
          E[Y₀ | D=0] = E[Y₀], so the selection term is 0, and E[Y₁ − Y₀ | D=1] = E[Y₁ − Y₀].
        </p>
        <p>
          (c) In Problem 4 the effect is 3 for everyone, so the first term is 3. Selection term:
          E[Y₀ | user] − E[Y₀ | non-user] = 740/11 − 430/7 = 450/77 ≈ 5.84. Total 8.84, matching the naive gap.
        </p>
        <p>
          Meaning: a naive comparison equals the effect plus a selection term; randomization is valuable precisely because
          it sets that term to zero on average.
        </p>
      </>
    ),
    answer: 'Naive gap = effect on treated + selection bias; randomization makes the bias zero; 8.84 = 3 + 5.84',
  },
]
