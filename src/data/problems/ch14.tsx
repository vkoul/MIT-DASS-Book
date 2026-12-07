import type { Problem } from '../types'
import { MathBlock } from '../../components/content/MathBlock'

// Exam-style problems for Chapter 14 (lectures 14 and 15: causality, analyzing randomized experiments).
// Original problems. Every number is verified in scripts/checks/problems-ch14.mjs.
export const problems: Problem[] = [
  {
    id: 'ch14-p1',
    title: 'Splitting a naive comparison into effect and selection',
    level: 'core',
    topic: 'The selection problem',
    points: 4,
    statement: (
      <>
        <p>
          Patients choose whether to take a pill (<MathBlock inline math="W_i = 1" />). Suppose (in a synthetic world where we can
          see everything) <MathBlock inline math="E[Y_i(1)\mid W_i=1] = 7" />, <MathBlock inline math="E[Y_i(0)\mid W_i=1] = 5" /> and{' '}
          <MathBlock inline math="E[Y_i(0)\mid W_i=0] = 3" />, where <MathBlock inline math="Y" /> is a symptom score. Compute the observed
          difference in means and split it into the effect on the treated and selection bias.
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          The observed difference compares <MathBlock inline math="E[Y^{obs}\mid W=1] = E[Y(1)\mid W=1] = 7" /> with{' '}
          <MathBlock inline math="E[Y^{obs}\mid W=0] = E[Y(0)\mid W=0] = 3" />, so it is <MathBlock inline math="4" />.
        </p>
        <p>
          Add and subtract <MathBlock inline math="E[Y(0)\mid W=1]" />: effect on the treated{' '}
          <MathBlock inline math="= 7 - 5 = 2" />; selection bias <MathBlock inline math="= 5 - 3 = 2" />. Check: <MathBlock inline math="2 + 2 = 4" />.
        </p>
        <p>
          Meaning: half of the naive gap is not caused by the pill; the people who chose it would have scored higher even without it.
        </p>
      </>
    ),
    answer: 'Observed 4 = effect on treated 2 + selection bias 2',
  },
  {
    id: 'ch14-p2',
    title: 'Difference in means, Neyman standard error and a test',
    level: 'core',
    topic: 'Analyzing a completely randomized experiment',
    points: 4,
    statement: (
      <>
        <p>
          A completely randomized experiment has <MathBlock inline math="N_t = N_c = 50" />. The treated mean exceeds the control
          mean by 3.0, with sample standard deviations <MathBlock inline math="s_t = 8" /> and <MathBlock inline math="s_c = 6" />.
          Compute the standard error, the 95% interval, the t statistic and the two-sided normal p-value.
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          Neyman variance estimate: <MathBlock inline math="\hat V = s_t^2/N_t + s_c^2/N_c = 64/50 + 36/50 = 2" />, so SE{' '}
          <MathBlock inline math="= \sqrt 2 = 1.414" />.
        </p>
        <p>
          Interval: <MathBlock inline math="3.0 \pm 1.96 \times 1.414 = [0.228,\ 5.772]" />. <MathBlock inline math="t = 3.0/1.414 = 2.12" />,{' '}
          <MathBlock inline math="p = 2(1-\Phi(2.12)) \approx 0.034" />.
        </p>
        <p>Meaning: the effect is distinguishable from zero at 5%, but the interval is wide: anything from a tiny to a large effect fits the data.</p>
      </>
    ),
    answer: 'SE = 1.414; [0.228, 5.772]; t = 2.12; p about 0.034',
  },
  {
    id: 'ch14-p3',
    title: 'A Fisher exact test by hand',
    level: 'exam',
    topic: 'Fisher exact test and the sharp null',
    points: 10,
    statement: (
      <>
        <p>
          Six students are in a completely randomized experiment; units 1 to 3 are treated. Observed scores: treated 6, 8, 7;
          control (units 4 to 6) 3, 5, 4.
        </p>
        <p>(a) State the sharp null hypothesis and fill in each unit&apos;s missing potential outcome under it.</p>
        <p>(b) How many assignments with three treated units are possible? What is the observed statistic <MathBlock inline math="|\bar Y_t - \bar Y_c|" />?</p>
        <p>(c) Compute the exact two-sided p-value. (Hint: the statistic depends only on the sum of the treated scores.)</p>
        <p>(d) Could any outcome data from six units with three treated give a two-sided p-value below 0.05? What does this say, and how does the sharp null differ from the null that the average effect is zero?</p>
      </>
    ),
    solution: (
      <>
        <p>
          (a) Sharp null: <MathBlock inline math="Y_i(0) = Y_i(1)" /> for every <MathBlock inline math="i" />. Then each missing outcome equals
          the observed one: unit 1 has <MathBlock inline math="Y_1(0) = 6" />, unit 4 has <MathBlock inline math="Y_4(1) = 3" />, and so on.
          The outcome vector (6, 8, 7, 3, 5, 4) is the same under every assignment.
        </p>
        <p>
          (b) <MathBlock inline math="\binom{6}{3} = 20" /> assignments, all equally likely. Observed: <MathBlock inline math="7 - 4 = 3" />.
        </p>
        <p>
          (c) The six scores sum to 33. If the treated sum is <MathBlock inline math="S" />, the difference is{' '}
          <MathBlock inline math="S/3 - (33-S)/3 = (2S - 33)/3" />. So <MathBlock inline math="|\cdot| \ge 3" /> exactly when{' '}
          <MathBlock inline math="S \ge 21" /> or <MathBlock inline math="S \le 12" />. Among triples from {'{'}3, 4, 5, 6, 7, 8{'}'}, only{' '}
          {'{'}6, 7, 8{'}'} sums to 21 or more, and only {'{'}3, 4, 5{'}'} sums to 12 or less. So{' '}
          <MathBlock inline math="p = 2/20 = 0.10" />.
        </p>
        <p>
          (d) No. The observed assignment and its mirror image always count, so the smallest possible two-sided p-value is{' '}
          <MathBlock inline math="2/20 = 0.10" />: a six-unit experiment cannot reject at 5% whatever happens. The sharp null fixes
          every unit&apos;s counterfactual, which is what lets us compute the randomization distribution exactly; the
          average-effect (Neyman) null allows individual effects that cancel out, and is tested with a standard error and an
          approximate distribution instead.
        </p>
        <p>Meaning: here the evidence is as strong as six units allow, yet chance alone produces such a split one time in ten.</p>
      </>
    ),
    answer: '(b) 20 assignments, observed 3; (c) p = 2/20 = 0.10; (d) no, 0.10 is the minimum',
  },
  {
    id: 'ch14-p4',
    title: 'Running case: what the Reading Boost Trial can and cannot show',
    level: 'exam',
    topic: 'Analyzing randomized experiments: selection, attrition, compliance',
    points: 10,
    statement: (
      <>
        <p>
          In the synthetic Reading Boost Trial, 30 of 60 schools were randomly assigned to offer after-school tutoring. Among
          students whose endline score was observed:
        </p>
        <ul className="list-disc list-inside">
          <li>students in offer schools score 3.678 points higher than students in control schools;</li>
          <li>students who attended tutoring score 7.219 points higher than students who did not;</li>
          <li>attendance was 69.85% in offer schools and 5.02% in control schools.</li>
        </ul>
        <p>
          Attrition was 11.8% in offer schools and 8.7% in control schools; in offer schools, 20.6% of students with a baseline
          score below 45 left the study, against 8.1% of the others. The data are synthetic, and the designers set the true
          effect of attending to 5 points for every student.
        </p>
        <p>(a) Which of the two comparisons is protected by randomization, and why?</p>
        <p>(b) Use the selection decomposition to split the 7.219-point attended-versus-not gap. Explain the source of the bias.</p>
        <p>(c) Compute the first stage and the Wald ratio. Why is it above 5?</p>
        <p>(d) Name one check you would run on baseline scores, and say what result would reassure you.</p>
      </>
    ),
    solution: (
      <>
        <p>
          (a) The offer-versus-control comparison (the ITT). The offer was assigned by a random draw, so offer and control
          schools have the same potential outcomes in expectation. Attendance was chosen by students, so attenders and
          non-attenders can differ in ways that also affect scores.
        </p>
        <p>
          (b) Because every student&apos;s effect of attending is 5 (in this synthetic world), the effect on those who attended is
          5, and selection bias <MathBlock inline math="= 7.219 - 5 = 2.219" />: attenders would have scored 2.2 points higher even
          without tutoring. Attendance rises with baseline score, so stronger students select in.
        </p>
        <p>
          (c) First stage <MathBlock inline math="= 0.6985 - 0.0502 = 0.6483" />. Wald{' '}
          <MathBlock inline math="= 3.678/0.6483 = 5.67" />. It exceeds 5 because attrition is differential: weak students left
          offer schools more often, so the observed offer group is selected upward and the ITT is too large. (Using every
          student&apos;s true endline, which the designers know but an analyst never sees, the ratio is 5.00.)
        </p>
        <p>
          (d) Compare the mean baseline score of the students who remain in each arm. Equal means would reassure; here stayers
          in offer schools average 50.64 against 50.20 in control schools, a sign that attrition removed weaker treated students.
          Bounds or reweighting would be the next step.
        </p>
        <p>Meaning: randomization protects only comparisons made by assignment, on the full assigned sample; anything chosen after assignment (taking up, staying) can reintroduce selection.</p>
      </>
    ),
    answer: '(a) the ITT; (b) 7.219 = 5 + 2.219 selection bias; (c) first stage 0.6483, Wald 5.67, inflated by differential attrition',
  },
  {
    id: 'ch14-p5',
    title: 'Reading a published experiment table',
    level: 'exam',
    topic: 'Confidence intervals and tests for treatment effects',
    points: 10,
    statement: (
      <>
        <p>
          A (synthetic) health-insurance lottery reports, for winners against losers, regression coefficients with standard
          errors in parentheses:
        </p>
        <ul className="list-disc list-inside">
          <li>Any doctor visit in the last year: control mean 0.40, effect 0.050 (0.015)</li>
          <li>Systolic blood pressure (mm Hg): control mean 120, effect &minus;0.40 (0.30)</li>
        </ul>
        <p>(a) Give a 95% confidence interval for the effect on doctor visits.</p>
        <p>(b) Is the hypothesis of no effect on blood pressure rejected at the 10% level (two-sided)?</p>
        <p>(c) What is the mean share with a doctor visit among lottery winners?</p>
        <p>(d) Only 25 percentage points more winners than losers actually enrolled in insurance. What does the 0.050 estimate measure, and what is the implied effect of insurance itself on doctor visits, under which assumptions?</p>
      </>
    ),
    solution: (
      <>
        <p>
          (a) <MathBlock inline math="0.050 \pm 1.96 \times 0.015 = [0.0206,\ 0.0794]" />: winning raises the visit rate by 2 to 8 percentage points.
        </p>
        <p>
          (b) <MathBlock inline math="z = -0.40/0.30 = -1.33" />, and <MathBlock inline math="|z| < 1.645" />, so no. The data are
          consistent with no change in blood pressure, which is not the same as showing there is none.
        </p>
        <p>
          (c) <MathBlock inline math="0.40 + 0.050 = 0.45" />: the coefficient on a winner dummy is the gap between the two group means.
        </p>
        <p>
          (d) It is the intent-to-treat effect of <em>winning the lottery</em>. Dividing by the first stage,{' '}
          <MathBlock inline math="0.050/0.25 = 0.20" />: insurance raises the visit rate by about 20 points for people who enroll
          because they won, assuming winning affects visits only through insurance and nobody is pushed out of insurance by winning.
        </p>
        <p>Meaning: a randomized table answers questions about the randomized variable directly; questions about the treatment itself need the compliance rate.</p>
      </>
    ),
    answer: '(a) [0.0206, 0.0794]; (b) z = -1.33, not rejected at 10%; (c) 0.45; (d) ITT; insurance effect 0.20',
  },
  {
    id: 'ch14-p6',
    title: 'When units interfere: counting potential outcomes and spillovers',
    level: 'exam',
    topic: 'SUTVA and the choice of randomization unit',
    points: 10,
    statement: (
      <>
        <p>
          (a) Without SUTVA, each unit&apos;s outcome may depend on the treatment of all units. With three units and a binary
          treatment, how many potential outcomes does each unit have, and how many pairwise comparisons of them?
        </p>
        <p>(b) What does SUTVA reduce this to, and which two conditions does it impose?</p>
        <p>
          (c) A job-search coaching programme is randomized across unemployed people in one city. Coached people find a job
          within six months at rate 0.50, uncoached people in the same city at rate 0.35. Without any programme, the rate
          would have been 0.40 for everyone. Compute the measured difference, the gain for coached people relative to no
          programme, and the loss for uncoached people. Why is the measured difference misleading for a city-wide rollout?
        </p>
        <p>(d) Propose a design that measures the policy-relevant effect.</p>
      </>
    ),
    solution: (
      <>
        <p>
          (a) Each unit&apos;s outcome is indexed by the full assignment vector: <MathBlock inline math="2^3 = 8" /> potential outcomes,
          and <MathBlock inline math="\binom{8}{2} = 28" /> pairwise comparisons per unit. The number explodes with more units.
        </p>
        <p>
          (b) Two potential outcomes per unit, <MathBlock inline math="Y_i(0)" /> and <MathBlock inline math="Y_i(1)" />: (i) no interference,
          so other units&apos; treatments do not change <MathBlock inline math="Y_i" />; (ii) no hidden versions of the treatment.
        </p>
        <p>
          (c) Measured difference <MathBlock inline math="0.50 - 0.35 = 0.15" />. Gain for coached people{' '}
          <MathBlock inline math="0.50 - 0.40 = 0.10" />; loss for uncoached people <MathBlock inline math="0.35 - 0.40 = -0.05" />. Coached
          people partly take jobs that others would have got (displacement), so the control group is harmed and the comparison
          overstates what coaching does for job finding overall. SUTVA fails.
        </p>
        <p>
          (d) Randomize at the level of labour markets (cities), possibly with different coaching shares across cities, and
          compare whole markets. That captures displacement inside each market, at the price of many fewer independent units
          and larger standard errors.
        </p>
        <p>Meaning: the estimand depends on what the treatment does to others; the unit of randomization must contain the spillovers.</p>
      </>
    ),
    answer: '(a) 8 outcomes, 28 comparisons; (c) measured 0.15, gain 0.10, loss -0.05',
  },
  {
    id: 'ch14-p7',
    title: 'Stratified randomization with unequal assignment probabilities',
    level: 'stretch',
    topic: 'Types of randomized experiments: stratified designs',
    points: 8,
    statement: (
      <>
        <p>
          Two strata of 100 students each. In stratum A, 80 are randomly treated and 20 are controls; treated mean 12, control
          mean 10, both with standard deviation 4. In stratum B, 20 are treated and 80 are controls; treated mean 5, control mean
          4, both with standard deviation 2.
        </p>
        <p>(a) Compute the simple difference between all treated and all controls. Why is it biased?</p>
        <p>(b) Compute the stratified estimator <MathBlock inline math="\sum_g (N_g/N)\hat\tau_g" /> and its standard error <MathBlock inline math="\sqrt{\sum_g (N_g/N)^2 \hat V_g}" />.</p>
        <p>(c) Show that when the share treated is the same in every stratum, the simple difference equals the stratified estimator.</p>
      </>
    ),
    solution: (
      <>
        <p>
          (a) Treated mean <MathBlock inline math="(80 \times 12 + 20 \times 5)/100 = 10.6" />; control mean{' '}
          <MathBlock inline math="(20 \times 10 + 80 \times 4)/100 = 5.2" />; difference 5.4. Treatment is far more likely in stratum A,
          whose students score higher anyway, so the comparison mixes the effect with the gap between strata (a Simpson&apos;s
          paradox). The classic mistake is to pool strata that were randomized with different probabilities.
        </p>
        <p>
          (b) <MathBlock inline math="\hat\tau_A = 2" />, <MathBlock inline math="\hat\tau_B = 1" />, estimate{' '}
          <MathBlock inline math="0.5 \times 2 + 0.5 \times 1 = 1.5" />. Variances: <MathBlock inline math="\hat V_A = 16/80 + 16/20 = 1.0" />,{' '}
          <MathBlock inline math="\hat V_B = 4/20 + 4/80 = 0.25" />, so <MathBlock inline math="\hat V = 0.25 \times 1.0 + 0.25 \times 0.25 = 0.3125" />,
          SE <MathBlock inline math="= 0.559" />.
        </p>
        <p>
          (c) If every stratum treats share <MathBlock inline math="p" />, the overall treated mean is{' '}
          <MathBlock inline math="\sum_g \frac{pN_g}{pN}\bar Y_{t,g} = \sum_g \frac{N_g}{N}\bar Y_{t,g}" />, and likewise for controls with{' '}
          <MathBlock inline math="1-p" />. Subtracting gives <MathBlock inline math="\sum_g (N_g/N)(\bar Y_{t,g} - \bar Y_{c,g})" />, the
          stratified estimator. Stratifying can still lower the variance, because it removes chance imbalance across strata.
        </p>
        <p>Meaning: within each stratum the assignment is a fair experiment; combining strata with the right weights keeps it fair.</p>
      </>
    ),
    answer: '(a) 5.4 (biased); (b) 1.5 with SE 0.559',
  },
]
