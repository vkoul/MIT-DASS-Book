import type { Problem } from '../types'
import { MathBlock } from '../../components/content/MathBlock'

// Exam-style problems for Chapter 19 (Lecture 21: endogeneity and instrumental variables).
// Notation follows the lecture: Y_i outcome, A_i endogenous treatment, Z_i instrument,
// Y_i = alpha + beta A_i + epsilon_i. Every numeric answer is recomputed in scripts/checks/problems-ch19.mjs.
export const problems: Problem[] = [
  {
    id: 'ch19-p1',
    title: 'A Wald estimate from four means',
    level: 'core',
    topic: 'Random assignment as an instrument: the Wald estimate',
    points: 4,
    statement: (
      <p>
        A tutoring offer <MathBlock inline math="Z_i" /> is randomly assigned. Among students offered tutoring, 70% attend
        and the mean test score is 52. Among students not offered, 20% attend (they find tutoring on their own) and the
        mean score is 50. Compute the Wald estimate of the effect of attending, <MathBlock inline math="\hat\beta" />.
      </p>
    ),
    solution: (
      <>
        <p>
          Reduced form (numerator): <MathBlock inline math="E[Y_i \mid Z_i=1]-E[Y_i \mid Z_i=0] = 52-50 = 2" />.
        </p>
        <p>
          First stage (denominator): <MathBlock inline math="E[A_i \mid Z_i=1]-E[A_i \mid Z_i=0] = 0.70-0.20 = 0.50" />.
        </p>
        <p>
          Wald estimate: <MathBlock inline math="\hat\beta = 2/0.50 = 4" /> points.
        </p>
        <p>
          Assumptions used: the offer is random, it moves attendance, and it affects scores only through attendance
          (exclusion). Meaning: the offer raises the mean score by 2 points only because it moves half the students into
          tutoring, so each induced attendee gains about 4 points.
        </p>
      </>
    ),
    answer: 'β̂ = 2 / 0.5 = 4 points',
  },
  {
    id: 'ch19-p2',
    title: 'A small exclusion violation, blown up',
    level: 'core',
    topic: 'The importance of the exclusion restriction',
    points: 4,
    statement: (
      <p>
        A scholarship <MathBlock inline math="Z_i" /> raises secondary-school completion by 0.20. Suppose the true effect of
        completion on a test score is <MathBlock inline math="\beta = 0.10" /> standard deviations, but the scholarship
        also raises the score directly by <MathBlock inline math="\delta = 0.03" /> (for example, because winners feel
        encouraged), so <MathBlock inline math="Y_i = \alpha + \beta A_i + \delta Z_i + \varepsilon_i" />. What does the
        Wald estimate converge to?
      </p>
    ),
    solution: (
      <>
        <p>
          With random <MathBlock inline math="Z_i" />, the reduced form is{' '}
          <MathBlock inline math="\beta \times 0.20 + \delta = 0.02 + 0.03 = 0.05" />. The first stage is 0.20.
        </p>
        <p>
          Wald: <MathBlock inline math="0.05/0.20 = 0.25 = \beta + \delta/0.20 = 0.10 + 0.15" />.
        </p>
        <p>
          The direct effect of 0.03 is divided by the first stage, so it becomes a bias of 0.15. Meaning: a direct effect
          that looks negligible in the reduced form more than doubles the IV estimate, because a weak-ish first stage
          multiplies every violation by 1/0.20 = 5.
        </p>
      </>
    ),
    answer: 'Wald → 0.25 (bias δ/0.20 = 0.15)',
  },
  {
    id: 'ch19-p3',
    title: 'Distance to college as an instrument (Labor Market Study)',
    level: 'exam',
    topic: 'Instrumental variables and two-stage least squares',
    points: 10,
    statement: (
      <>
        <p>
          In the synthetic Labor Market Study (3,000 workers), distance to the nearest college in km is used as an
          instrument for years of schooling. The regressions give:
        </p>
        <ul className="list-disc list-inside text-sm">
          <li>first stage, educ on distance: slope −0.049, F statistic 264;</li>
          <li>reduced form, log wage on distance: slope −0.00385;</li>
          <li>OLS of log wage on educ: slope 0.110.</li>
        </ul>
        <p>
          (a) Compute the IV estimate of the return to schooling. (b) The data were generated with a true return of 0.08 and
          an ability term that raises both schooling and wages. Explain the sign and size of the OLS bias. (c) Is distance a
          weak instrument? (d) Which of the three instrument conditions can these numbers not check?
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          (a) With one instrument, IV is reduced form over first stage:{' '}
          <MathBlock inline math="\hat\beta_{IV} = (-0.00385)/(-0.049) = 0.0786" />. Ten more km lower schooling by 0.49
          years and log wages by 0.0385, and 0.0385/0.49 is the same ratio.
        </p>
        <p>
          (b) OLS converges to <MathBlock inline math="\beta + \operatorname{Cov}(educ,u)/\operatorname{Var}(educ)" />.
          Ability is in <MathBlock inline math="u" /> and is positively related to schooling, so the bias is positive:
          0.110 − 0.08 = 0.030. In the sample, the omitted-variable formula from Chapter 17 gives the same size: ability
          coefficient 0.1111 times the slope of ability on educ 0.2789 ≈ 0.031.
        </p>
        <p>
          (c) No. With one instrument, F equals the squared t statistic, so t ≈ √264 ≈ 16.2, far above the rule-of-thumb F of
          10.
        </p>
        <p>
          (d) Relevance is checked by the first stage. Independence (distance as good as random) and exclusion (distance
          affects wages only through schooling) cannot be checked from these numbers; they must be argued. In the synthetic
          data both hold by construction; in real data, distance could proxy for urban labor markets.
        </p>
        <p>Meaning: IV removes most of the ability bias here (0.079 against a truth of 0.08), because the instrument is strong and valid by design.</p>
      </>
    ),
    answer: '(a) 0.0786 (b) +0.030 upward ability bias (c) not weak, F = 264 (d) independence and exclusion',
  },
  {
    id: 'ch19-p4',
    title: 'Assignment as an instrument for attendance (Reading Boost Trial)',
    level: 'exam',
    topic: 'RCT as IV; Wald estimate',
    points: 10,
    statement: (
      <>
        <p>
          In the synthetic Reading Boost Trial, schools are randomly assigned to offer tutoring. Among students whose endline
          score is observed: the ITT (treated minus control mean score) is 3.678 points, and the attendance rate is 0.6483
          higher in treated schools. Comparing students who attended with those who did not gives a gap of 7.219 points.
        </p>
        <p>
          (a) Compute the Wald estimate of the effect of attending. (b) Explain why the 7.219 gap is not a credible effect
          of attending. (c) Using everyone&apos;s endline (available only because the data are synthetic), the ITT is 3.163
          and the first stage 0.6325. Compute the Wald estimate again and explain the difference from (a).
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          (a) <MathBlock inline math="\hat\beta = 3.678 / 0.6483 \approx 5.67" /> points.
        </p>
        <p>
          (b) Attendance is chosen. In treated schools, students with higher baseline scores are more likely to attend, and
          they would score higher anyway. The as-treated comparison mixes the effect with this selection; against a true
          effect of 5, it overstates by about 2.2 points. This is the classic mistake of comparing treated with untreated
          people instead of comparing by assignment.
        </p>
        <p>
          (c) <MathBlock inline math="3.163/0.6325 \approx 5.00" />, the true effect. The observed ITT is too large by
          3.678 − 3.163 = 0.515 because weak treated students left the study (differential attrition). Dividing by a first
          stage below 1 enlarges that bias, so the Wald estimate in (a) is about 0.67 too high.
        </p>
        <p>Meaning: random assignment fixes selection into attendance, but not selection out of the sample; IV inherits any bias in the reduced form.</p>
      </>
    ),
    answer: '(a) 5.67 (b) selection into attendance (c) 5.00; attrition bias in the ITT is scaled up',
  },
  {
    id: 'ch19-p5',
    title: 'Who is behind a Wald estimate?',
    level: 'exam',
    topic: 'LATE: always-takers, never-takers and compliers',
    points: 10,
    statement: (
      <>
        <p>
          A randomized scholarship <MathBlock inline math="Z_i" /> is offered to half of a population of students. There are
          no defiers. Shares and potential outcomes (mean test score without school, effect of school):
        </p>
        <ul className="list-disc list-inside text-sm">
          <li>always-takers: 20%, mean <MathBlock inline math="Y(0)" /> 10, effect 6;</li>
          <li>compliers: 50%, mean <MathBlock inline math="Y(0)" /> 9, effect 4;</li>
          <li>never-takers: 30%, mean <MathBlock inline math="Y(0)" /> 8 (effect never observed).</li>
        </ul>
        <p>
          (a) Compute <MathBlock inline math="E[A_i \mid Z_i=z]" /> and <MathBlock inline math="E[Y_i \mid Z_i=z]" /> for
          z = 0, 1. (b) Compute the Wald estimate and say whose effect it is. (c) Within the offered group, compare the mean
          score of those who went to school with those who did not. Why is it different from (b)?
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          (a) If offered, always-takers and compliers go: <MathBlock inline math="E[A \mid Z=1] = 0.7" />. If not offered,
          only always-takers go: <MathBlock inline math="E[A \mid Z=0] = 0.2" />. Scores:{' '}
          <MathBlock inline math="E[Y \mid Z=1] = 0.2(16)+0.5(13)+0.3(8) = 12.1" /> and{' '}
          <MathBlock inline math="E[Y \mid Z=0] = 0.2(16)+0.5(9)+0.3(8) = 10.1" />.
        </p>
        <p>
          (b) Wald = (12.1 − 10.1)/(0.7 − 0.2) = 2/0.5 = 4, the compliers&apos; effect. Always-takers and never-takers do the
          same thing whatever <MathBlock inline math="Z" /> is, so their terms cancel in both differences; only compliers
          contribute to the first stage and to the reduced form.
        </p>
        <p>
          (c) Goers in the offered group are always-takers and compliers: mean (3.2 + 6.5)/0.7 ≈ 13.86. Non-goers are
          never-takers: 8. The gap 5.86 mixes the effect with the fact that the groups differ in <MathBlock inline math="Y(0)" />
          (and always-takers have a larger effect). This is the as-treated mistake.
        </p>
        <p>Meaning: IV answers a narrower question, the effect for students the scholarship actually moves, and answers it without selection bias.</p>
      </>
    ),
    answer: '(a) 0.7, 0.2; 12.1, 10.1 (b) 4, the LATE for compliers (c) 5.86, biased by selection',
  },
  {
    id: 'ch19-p6',
    title: 'Two-stage least squares by hand',
    level: 'exam',
    topic: 'From the Wald estimate to two-stage least squares',
    points: 10,
    statement: (
      <>
        <p>Six students: instrument Z, schooling A and score Y.</p>
        <ul className="list-disc list-inside text-sm">
          <li>Z = 1, 1, 1, 0, 0, 0</li>
          <li>A = 1, 1, 0, 1, 0, 0</li>
          <li>Y = 10, 8, 6, 7, 4, 5</li>
        </ul>
        <p>
          (a) Estimate the first stage <MathBlock inline math="A_i = \pi_0 + \pi_1 Z_i + \eta_i" /> and the reduced form{' '}
          <MathBlock inline math="Y_i = \gamma_0 + \gamma_1 Z_i + \nu_i" />. (b) Form the fitted values{' '}
          <MathBlock inline math="\hat A_i" />, regress Y on them, and show the slope equals the Wald ratio. (c) Compute the
          OLS slope of Y on A. (d) Why should you not report the standard error from the regression in (b)?
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          (a) With a binary regressor, OLS slopes are differences in means. First stage:{' '}
          <MathBlock inline math="\hat\pi_1 = 2/3 - 1/3 = 1/3" />, <MathBlock inline math="\hat\pi_0 = 1/3" />. Reduced form:
          mean Y is 8 when Z = 1 and 16/3 when Z = 0, so <MathBlock inline math="\hat\gamma_1 = 8/3" />.
        </p>
        <p>
          (b) <MathBlock inline math="\hat A_i = 1/3 + Z_i/3" />: 2/3 for Z = 1 and 1/3 for Z = 0. Because{' '}
          <MathBlock inline math="\hat A_i" /> is a linear function of <MathBlock inline math="Z_i" />,{' '}
          <MathBlock inline math="\operatorname{Cov}(Y,\hat A) = \hat\pi_1 \operatorname{Cov}(Y,Z)" /> and{' '}
          <MathBlock inline math="\operatorname{Var}(\hat A) = \hat\pi_1^2 \operatorname{Var}(Z)" />, so the slope is{' '}
          <MathBlock inline math="\hat\gamma_1/\hat\pi_1 = (8/3)/(1/3) = 8" />, the Wald ratio.
        </p>
        <p>
          (c) Mean Y for A = 1 is 25/3 and for A = 0 is 5, so OLS = 10/3 ≈ 3.33. It differs because A is not randomly
          assigned within these data.
        </p>
        <p>
          (d) The manual second stage treats <MathBlock inline math="\hat A" /> as known data. Its residuals use{' '}
          <MathBlock inline math="\hat A" /> rather than A, and it ignores that the first stage was estimated. A 2SLS routine
          (for example ivreg in R) computes the residuals with A and gives correct standard errors.
        </p>
        <p>Meaning: 2SLS is the Wald ratio dressed as a regression, which is what lets it take controls and several instruments.</p>
      </>
    ),
    answer: '(a) π̂₁ = 1/3, γ̂₁ = 8/3 (b) slope 8 = Wald (c) OLS 10/3 (d) wrong residuals and first-stage uncertainty ignored',
  },
  {
    id: 'ch19-p7',
    title: 'Derive the LATE, then break it with defiers',
    level: 'stretch',
    topic: 'Interpretation of IV when the treatment effect is not constant',
    points: 8,
    statement: (
      <>
        <p>
          Let the population have shares <MathBlock inline math="p_{AT}, p_{NT}, p_C, p_D" /> of always-takers,
          never-takers, compliers and defiers, a random binary instrument, and exclusion. Let{' '}
          <MathBlock inline math="\tau_C" /> and <MathBlock inline math="\tau_D" /> be the average effects for compliers and
          defiers.
        </p>
        <p>
          (a) Show that the Wald ratio equals{' '}
          <MathBlock inline math="(p_C\tau_C - p_D\tau_D)/(p_C - p_D)" />. (b) Conclude that with no defiers it equals{' '}
          <MathBlock inline math="\tau_C" />. (c) Evaluate it for <MathBlock inline math="p_C = 0.4, \tau_C = 5, p_D = 0.1" /> with{' '}
          <MathBlock inline math="\tau_D = 5" /> and with <MathBlock inline math="\tau_D = 1" />, and comment.
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          (a) Write <MathBlock inline math="Y_i = Y_i(0) + A_i\,(Y_i(1)-Y_i(0))" />. Random Z means the type mix and each
          type&apos;s potential outcomes are the same in both arms, and exclusion means Z enters only through A. Then
        </p>
        <MathBlock math="E[Y\mid Z=1]-E[Y\mid Z=0] = \sum_g p_g\,(A_g(1)-A_g(0))\,\tau_g" />
        <p>
          where <MathBlock inline math="A_g(z)" /> is type g&apos;s treatment when Z = z. The change in treatment is 0 for
          always-takers and never-takers, +1 for compliers and −1 for defiers, so the reduced form is{' '}
          <MathBlock inline math="p_C\tau_C - p_D\tau_D" />. The same argument with A in place of Y gives the first stage{' '}
          <MathBlock inline math="p_C - p_D" />. Divide.
        </p>
        <p>(b) With <MathBlock inline math="p_D = 0" /> (monotonicity), the ratio is <MathBlock inline math="p_C\tau_C/p_C = \tau_C" />.</p>
        <p>
          (c) Equal effects: (2 − 0.5)/0.3 = 5, still correct. With <MathBlock inline math="\tau_D = 1" />: (2 − 0.1)/0.3 ≈ 6.33,
          larger than every group&apos;s effect. Defiers&apos; effects enter with a negative weight, so the Wald ratio is no
          longer an average of anyone&apos;s effect.
        </p>
        <p>Meaning: the no-defiers assumption is what turns a ratio of differences into the effect for a real group of people.</p>
      </>
    ),
    answer: '(c) 5 when τ_D = 5; 6.33 when τ_D = 1 (outside all group effects)',
  },
]
