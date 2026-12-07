import type { Problem } from '../types'
import { MathBlock } from '../../components/content/MathBlock'

// Exam-style problems for Chapter 20 (Lecture 22: experimental design).
// Every numeric answer is recomputed in scripts/checks/problems-ch20.mjs.
// Quantiles used throughout: z(0.975) = 1.960, z(0.80) = 0.842, sum 2.802, sum squared 7.849.
export const problems: Problem[] = [
  {
    id: 'ch20-p1',
    title: 'How many students is a school worth?',
    level: 'core',
    topic: 'Clustered randomization and power',
    points: 4,
    statement: (
      <p>
        The synthetic Reading Boost Trial randomizes 60 schools of 40 students (2,400 students). The intra-cluster
        correlation of the score is 0.15. Compute the design effect and the effective number of independent students.
      </p>
    ),
    solution: (
      <>
        <p>
          <MathBlock inline math="\text{DE} = 1 + (m-1)\rho = 1 + 39 \times 0.15 = 6.85" />.
        </p>
        <p>
          Effective sample: 2,400 / 6.85 ≈ 350 students. The variance of the treated-minus-control difference is 6.85 times
          what 2,400 independently randomized students would give.
        </p>
        <p>
          Assumptions: equal cluster sizes and one common ICC. Meaning: the trial carries about as much information as 350
          independent students, because students in one school share teachers and peers and so largely repeat each other.
        </p>
      </>
    ),
    answer: 'DE = 6.85; about 350 effective students',
  },
  {
    id: 'ch20-p2',
    title: 'What a baseline score buys',
    level: 'core',
    topic: 'Stratification and baseline covariates',
    points: 4,
    statement: (
      <p>
        A trial plans 800 students for 80% power with a simple difference in means. A baseline test correlates 0.7 with the
        endline. If the analysis adjusts for the baseline (or randomizes within baseline strata), about how many students
        give the same power?
      </p>
    ),
    solution: (
      <>
        <p>
          Adjustment removes the share <MathBlock inline math="\rho^2 = 0.49" /> of the outcome variance, so the variance of
          the estimate is multiplied by about <MathBlock inline math="1-\rho^2 = 0.51" />, and the standard error by{' '}
          <MathBlock inline math="\sqrt{0.51} \approx 0.714" />.
        </p>
        <p>
          The required sample is proportional to the variance: 800 × 0.51 = 408 students.
        </p>
        <p>
          Assumption: the baseline is measured before treatment, so treatment cannot change it. Meaning: a cheap
          pre-treatment measurement saves almost half of the sample.
        </p>
      </>
    ),
    answer: 'about 408 students (variance factor 0.51)',
  },
  {
    id: 'ch20-p3',
    title: 'Standard errors in the Reading Boost Trial',
    level: 'exam',
    topic: 'Clustering, stratification and power',
    points: 10,
    statement: (
      <>
        <p>
          In the synthetic Reading Boost Trial (60 schools of 40, matched into 30 pairs), the ITT on the endline score has a
          naive standard error of 0.408 (treating students as independent), a school-clustered standard error of 1.063, and
          a clustered standard error of 0.409 after adjusting for the baseline score.
        </p>
        <p>
          (a) With ICC 0.15, by what factor should clustering inflate the standard error? Compare with the observed ratio.
          (b) Compute the MDE (5% two-sided, 80% power) with and without baseline adjustment, using the clustered standard
          errors. (c) The true effect of attending is 5 and the first stage is 0.6325, so the true ITT is about 3.16. What is
          the power of the unadjusted clustered test? (d) Name one design feature that already helps, and one analysis
          mistake that would make the trial look more precise than it is.
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          (a) <MathBlock inline math="\sqrt{\text{DE}} = \sqrt{6.85} \approx 2.62" />. Observed: 1.063/0.408 ≈ 2.61, an implied
          design effect of about 6.79. They agree because the data were generated with ICC 0.15; attrition makes clusters
          slightly smaller than 40.
        </p>
        <p>
          (b) MDE = 2.802 × SE. Unadjusted: 2.802 × 1.063 ≈ 2.98 points. Adjusted: 2.802 × 0.409 ≈ 1.15 points. The baseline
          predicts much of the school-level variation, so adjustment almost undoes the cost of clustering.
        </p>
        <p>
          (c) Power ≈ <MathBlock inline math="\Phi(3.16/1.063 - 1.96) = \Phi(1.02) \approx 0.85" />. With adjustment the
          signal is about 7.7 standard errors, so power is essentially 1.
        </p>
        <p>
          (d) Helpful: pairing schools by quality (stratification) and the baseline score. Mistake: reporting the naive SE
          0.408, which is too small by a factor of 2.6 because it ignores that assignment was by school.
        </p>
        <p>Meaning: the number of schools, not students, sets the precision, and a good baseline is the cheapest way to buy it back.</p>
      </>
    ),
    answer: '(a) 2.62 vs 2.61 observed (b) 2.98 and 1.15 points (c) about 0.85 (d) pairing/baseline help; naive SE misleads',
  },
  {
    id: 'ch20-p4',
    title: 'Bigger clusters or more clusters?',
    level: 'exam',
    topic: 'Power calculations with clustered randomization',
    points: 10,
    statement: (
      <>
        <p>
          You want 80% power at 5% (two-sided) to detect 0.2 standard deviations. The ICC is 0.10.
        </p>
        <p>
          (a) How many students per arm under individual randomization? (b) If you randomize classes of 20, how many students
          and classes per arm? Repeat for classes of 10. (c) With 60 classes per arm, compute the MDE for classes of 20 and the
          limit of the MDE as class size grows without bound. (d) A colleague computes the sample from (a) and then
          randomizes classes. What goes wrong?
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          (a) <MathBlock inline math="n = 2\sigma^2(z_{0.975}+z_{0.80})^2/\delta^2 = 2 \times 7.849/0.04 \approx 392.4" />, so
          393 per arm.
        </p>
        <p>
          (b) m = 20: DE = 1 + 19(0.1) = 2.9, so 392.4 × 2.9 ≈ 1,138 students, 1,138/20 = 56.9, round up to 57 classes per
          arm (1,140 students). m = 10: DE = 1.9, so about 746 students, 75 classes per arm (750 students).
        </p>
        <p>
          (c) With k classes of m per arm, <MathBlock inline math="\text{Var} = 2\sigma^2[\rho + (1-\rho)/m]/k" />. For m = 20,
          k = 60: MDE = 2.802 × √(2 × 2.9 / 1200) ≈ 0.195. As m grows, the bracket tends to ρ, so MDE → 2.802 × √(2 × 0.1/60)
          ≈ 0.162. No class size can push the MDE below this floor; only more classes can.
        </p>
        <p>
          (d) This is the classic mistake of forgetting the design effect. With 393 students in classes of 20 the true
          variance is 2.9 times larger, the power is far below 80%, and if the analysis also ignores clustering, the tests
          reject too often.
        </p>
        <p>Meaning: clustering is paid for in clusters; adding students to existing clusters runs into diminishing returns quickly.</p>
      </>
    ),
    answer: '(a) 393 (b) 57 classes (1,140) for m = 20; 75 classes (750) for m = 10 (c) 0.195; floor 0.162',
  },
  {
    id: 'ch20-p5',
    title: 'Displacement in a job-search program',
    level: 'exam',
    topic: 'Using design to estimate general equilibrium effects',
    points: 10,
    statement: (
      <>
        <p>
          A two-step design (invented numbers) first randomizes labor-market areas to a 0% or a 50% assignment rate, then
          randomizes job seekers within the 50% areas. Six-month employment rates:
        </p>
        <ul className="list-disc list-inside text-sm">
          <li>0% areas (super control): 0.20;</li>
          <li>50% areas, assigned to counseling: 0.26;</li>
          <li>50% areas, not assigned: 0.18.</li>
        </ul>
        <p>
          (a) What would a standard within-area experiment report? (b) Estimate the displacement effect and the effect on the
          assigned. (c) What is the net effect of running the program in an area, per job seeker? (d) Which assumption from
          Chapter 14 does displacement violate?
        </p>
      </>
    ),
    solution: (
      <>
        <p>(a) Assigned minus not assigned in the same areas: 0.26 − 0.18 = 0.08.</p>
        <p>
          (b) Displacement: not assigned in program areas minus super control, 0.18 − 0.20 = −0.02. Effect on the assigned:
          0.26 − 0.20 = 0.06.
        </p>
        <p>
          (c) Area mean in program areas: 0.5(0.26) + 0.5(0.18) = 0.22, against 0.20 in super control areas: +0.02 per job
          seeker.
        </p>
        <p>
          (d) SUTVA (no interference): an untreated person&apos;s outcome depends on how many others were treated. The
          within-area comparison of (a) counts the loss of the untreated as a gain of the treated, so it overstates the
          program&apos;s effect by a factor of 4 relative to (c).
        </p>
        <p>Meaning: randomizing the treatment rate across areas is what lets the design see the people a program pushes back in the queue.</p>
      </>
    ),
    answer: '(a) 0.08 (b) displacement −0.02; effect on assigned 0.06 (c) +0.02 (d) SUTVA',
  },
  {
    id: 'ch20-p6',
    title: 'Powering an encouragement design',
    level: 'exam',
    topic: 'Encouragement designs and power',
    points: 10,
    statement: (
      <>
        <p>
          A random encouragement (a reminder to enrol in a savings program) raises enrolment by 0.25. Outcomes are in standard
          deviations, 1,000 people per arm, 5% two-sided, 80% power.
        </p>
        <p>
          (a) Compute the MDE for the ITT. (b) What is the smallest effect of enrolment itself that the study can detect?
          (c) How many people per arm are needed to detect an enrolment effect of 0.2? Compare with full compliance.
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          (a) SE = √(2/1000) ≈ 0.0447, MDE = 2.802 × 0.0447 ≈ 0.125.
        </p>
        <p>
          (b) The Wald estimate is ITT/0.25, so the detectable enrolment effect is 0.125/0.25 ≈ 0.50. The encouragement shifts
          only a quarter of people, so the ITT is a quarter of the effect.
        </p>
        <p>
          (c) An enrolment effect of 0.2 gives an ITT of 0.05. Then{' '}
          <MathBlock inline math="n = 2 \times 7.849/0.05^2 \approx 6279.1" />, so 6,280 per arm. With full compliance,
          393 per arm. The ratio is <MathBlock inline math="1/0.25^2 = 16" />.
        </p>
        <p>
          Classic mistake: powering the study on the effect of the treatment while forgetting that only the encouragement is
          randomized. Meaning: the sample needed grows with the inverse square of the first stage, the same reason a weak
          instrument gives imprecise IV estimates (Chapter 19).
        </p>
      </>
    ),
    answer: '(a) 0.125 (b) 0.50 (c) 6,280 per arm, 16 times the 393 needed with full compliance',
  },
  {
    id: 'ch20-p7',
    title: 'The price of asking about interactions',
    level: 'stretch',
    topic: 'Cross-randomized (factorial) designs to unpack mechanisms',
    points: 8,
    statement: (
      <>
        <p>
          N = 1,600 units are split equally across a 2 × 2 cross-randomized design (treatments A and B), outcome variance 1,
          independent units. (a) Derive the standard error of the main effect of A (pooling over B) and of the interaction{' '}
          <MathBlock inline math="(\bar Y_{11}-\bar Y_{10})-(\bar Y_{01}-\bar Y_{00})" />. (b) Compute both MDEs. (c) A design
          crosses 4 binary features in 378 villages. How many cells, and how many villages per cell?
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          (a) Main effect of A: the mean of the 800 units with A = 1 minus the mean of the 800 with A = 0 (B is balanced in
          both halves). <MathBlock inline math="\text{Var} = 1/800 + 1/800" />, SE = 0.05: the same as a two-arm trial of
          1,600. Interaction: four independent cell means of 400 units each, each with variance 1/400, combined with
          coefficients ±1, so <MathBlock inline math="\text{Var} = 4/400 = 0.01" /> and SE = 0.10.
        </p>
        <p>
          (b) MDE = 2.802 × SE: 0.140 for the main effect, 0.280 for the interaction. Detecting an interaction as large as the
          main effect would need four times the sample.
        </p>
        <p>
          (c) <MathBlock inline math="2^4 = 16" /> cells, 378/16 ≈ 23.6 villages per cell. Main effects still use all 378
          villages, but comparisons of single cells or high-order interactions are badly underpowered.
        </p>
        <p>Meaning: cross-randomizing is nearly free for main effects, which is why it is used to test mechanisms, but interactions cost four times the sample per difference you take.</p>
      </>
    ),
    answer: '(a) SE 0.05 and 0.10 (b) MDE 0.140 and 0.280 (c) 16 cells, about 23.6 villages each',
  },
]
