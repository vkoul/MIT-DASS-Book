import type { ReactNode } from 'react'
import { ChapterLayout } from '../components/content/ChapterLayout'
import { MathBlock } from '../components/content/MathBlock'
import { ExpandableReading } from '../components/content/ExpandableReading'
import { KeyTakeaways } from '../components/content/KeyTakeaways'
import { DecisionScenario } from '../components/content/DecisionScenario'
import { QuizSection } from '../components/content/QuizSection'
import { ConceptLink } from '../components/tooltip/ConceptLink'
import { ProblemSet } from '../components/content/ProblemSet'
import { ChapterBridge } from '../components/content/ChapterBridge'
import { RunningCase } from '../components/content/RunningCase'
import { datasetStats as S } from '../data/datasets/stats'

function Intuition({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4 text-sm space-y-1">
      <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: {title}</p>
      {children}
    </div>
  )
}

const deRct = 1 + (S.rct.studentsPerSchool - 1) * S.rct.trueDgp.icc
const seRatioRct = S.rct.ittSeCluster / S.rct.ittSeNaive

export default function Ch20() {
  return (
    <ChapterLayout title="Experimental Design" subtitle="Module 20">

      {/* ── Independence notice ── */}
      <div className="bg-slate-50 dark:bg-slate-900/30 border-l-4 border-slate-500 p-4 rounded-r-lg">
        <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">Independently authored, not endorsed by MIT.</p>
        <p className="text-sm text-slate-700 dark:text-slate-300 mt-1">
          This chapter now follows the topics of lecture 22 (experimental design): what, who, how and how many to randomize;
          simple, stratified and clustered randomization; phase-in, cutoff and encouragement designs; and designs that measure
          spillovers or unpack mechanisms. The lecture&apos;s examples are described in our own words; the slides are not
          reproduced. Our own numbers come from a stated formula or from the synthetic running datasets.
        </p>
      </div>

      {/* ── Learning Objectives ── */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-r-lg mt-4">
        <h3 className="font-semibold text-blue-800 dark:text-blue-200">Learning Objectives</h3>
        <ul className="list-disc list-inside text-sm text-blue-700 dark:text-blue-300 mt-2 space-y-1">
          <li>Name the unit of assignment and explain why it can differ from the unit of analysis</li>
          <li>Compute the minimum detectable effect (MDE) and the sample size per arm for a two-arm comparison of means</li>
          <li>Explain how a baseline covariate reduces the variance of an estimated treatment effect</li>
          <li>Compute the design effect for clustered assignment from the cluster size and the intra-cluster correlation (ICC)</li>
          <li>Write a short pre-analysis plan that fixes the primary outcome, the estimand and the analysis before data arrive</li>
          <li>Choose among phase-in, cutoff and encouragement designs, and design an experiment that measures displacement or tests mechanisms</li>
        </ul>
      </div>

      <ChapterBridge
        builtOn={[
          { to: '/ch11', label: 'Ch 11: Sampling distributions', why: 'The design effect for clustered samples is the same variance calculation, now applied to treatment assignment.' },
          { to: '/ch13', label: 'Ch 13: Intervals, tests and power', why: 'Power and the minimum detectable effect are properties of the hypothesis test planned for the trial.' },
          { to: '/ch14', label: 'Ch 14: Causality and randomized experiments', why: 'Every design choice here protects the comparison of potential outcomes that randomization makes possible.' },
          { to: '/ch19', label: 'Ch 19: Instrumental variables', why: 'An encouragement design is analysed as IV, so its power depends on the first stage.' },
        ]}
        leadsTo={[
          { to: '/ch21', label: 'Ch 21: Visualization and communication', why: 'A well-designed experiment still has to be reported honestly, with its uncertainty on display.' },
        ]}
      />

      <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">
        <strong>Prerequisites.</strong> This chapter uses the sampling distribution of a mean and standard errors (Chapter 11),
        the idea of an estimand and an estimator (Chapter 12), hypothesis tests and confidence intervals (Chapter 13),
        and randomized assignment (Chapter 14). You should know the <ConceptLink conceptId="normal-distribution">normal distribution</ConceptLink>
        and how to read a standard normal quantile.
      </p>

      {/* ── Research question ── */}
      <h2>The Research Question</h2>

      <p>
        Suppose a university wants to know whether a reminder text message raises the share of students who
        complete an optional wellbeing survey. Before anyone sends a message, the team must decide how many students
        to randomize, which students to include, what to measure, and how large an effect the study can reliably detect.
        Those choices are the subject of experimental design. The research question is simple: <em>does the reminder
        change survey completion, and by how much?</em>
      </p>

      <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-amber-800 dark:text-amber-200">Prediction prompt (answer before reading on)</p>
        <p className="text-sm text-amber-700 dark:text-amber-300 mt-1">
          Imagine 100 students per arm, 200 in total, and an outcome measured in points with a standard deviation of 10 points.
          If the true effect of the reminder is 4 points, do you expect the experiment to detect it most of the time, about half the time,
          or rarely? Write down a number between 0 and 1 for the chance of a statistically significant result before the reveal below.
        </p>
      </div>

      {/* ── 1. Estimand and unit of assignment ── */}
      <h2>Start With the Estimand</h2>

      <p>
        The estimand is the quantity we want to learn about, defined before any data are collected. Here we
        target the <strong>average treatment effect</strong> (ATE) over a defined population of students. Each student
        has two potential outcomes, <MathBlock inline math="Y_i(1)" /> if reminded and <MathBlock inline math="Y_i(0)" /> if not.
        The individual effect <MathBlock inline math="Y_i(1) - Y_i(0)" /> is never observed for any one student, so we define the estimand on the population:
      </p>

      <MathBlock math="\tau = E[Y_i(1) - Y_i(0)]" />

      <p>
        Design comes before estimation. The estimator is the rule that turns data into a number, for example the difference
        in sample means between treated and control students. The estimate is the number that rule produces in your study.
        Changing the design changes the variance of the estimator, but it does not change the estimand. An experiment
        designed without a clear estimand will be hard to interpret even when it is well run.
      </p>

      <h3>What Is Randomized?</h3>

      <p>
        The <strong>unit of assignment</strong> is the level at which treatment is randomized. It may be the student, the dormitory
        floor, the course section or the school. The <strong>unit of analysis</strong> is the level at which outcomes are measured and
        analyzed. The two often match, but when they differ, the design must account for it. If we randomize by dormitory floor but
        analyze individual students, the students on the same floor are not independent, and the standard formulas will understate
        uncertainty. Section 4 returns to this problem.
      </p>

      <h3>The Four Design Questions</h3>
      <p>
        The lecture organizes every design around four questions. Answer them in this order:
      </p>
      <ol className="list-decimal list-inside text-sm space-y-1">
        <li>
          <strong>What is randomized?</strong> The intervention or interventions: one treatment, several variants, or
          combinations of features.
        </li>
        <li>
          <strong>Who is randomized?</strong> Two parts: the <em>level</em> of randomization (individuals, schools, villages,
          clinics) and the <em>sample</em> over which you randomize (all eligible people, the whole population, or only those
          who applied). The second part decides whose effect you learn about.
        </li>
        <li>
          <strong>How is randomization introduced?</strong> The method (a lottery, a phase-in, an encouragement) and whether you
          stratify.
        </li>
        <li>
          <strong>How many units?</strong> The power calculation of the next sections.
        </li>
      </ol>
      <p>
        The lecture adds two ambitions for a good design: introduce randomization where it does not seem obvious (a program
        that will reach everyone eventually can still be randomized in its timing), and build the design to answer a
        specific question, not only &ldquo;does it work?&rdquo; but &ldquo;does it crowd others out?&rdquo; or &ldquo;which part of
        it works?&rdquo;. The last two sections of this chapter take those up.
      </p>

      {/* ── Methods of randomization ── */}
      <h2>How to Randomize: Methods and Designs</h2>
      <p>
        The basic methods differ in what they do to the variance of the estimate:
      </p>
      <ul className="list-disc list-inside text-sm space-y-1">
        <li>
          <strong>Simple randomization.</strong> Define the sample frame and the unit, then let software assign each unit to
          treatment or control.
        </li>
        <li>
          <strong>Stratification.</strong> Form groups that are similar before the study (by region, baseline score, school
          quality) and randomize within each group; outcomes are compared within strata. It <em>helps</em> power because it
          removes between-stratum variation from the comparison. Matched pairs, as in the Reading Boost Trial, are the extreme
          case: strata of two.
        </li>
        <li>
          <strong>Clustering.</strong> Randomize whole groups (classes, villages). It <em>hurts</em> power because people in the
          same group are alike and share a treatment status, but it may be the only option, for example when the program is
          delivered to a whole school or when spillovers inside a group would contaminate an individual-level comparison.
        </li>
      </ul>
      <p>
        When a simple lottery is not acceptable to the implementing partner, three designs make room for randomization:
      </p>
      <ul className="list-disc list-inside text-sm space-y-1">
        <li>
          <strong>Randomized phase-in.</strong> Choose the communities that will all be covered over several years and randomize
          the <em>order</em> in which they start. Those not yet phased in are the comparison group. Everyone gets the program in
          the end, which makes the design easier to accept, but long-run effects cannot be measured once the last group starts,
          and people expecting the program may change behaviour while they wait.
        </li>
        <li>
          <strong>Randomization around the cutoff (&ldquo;in the bubble&rdquo;).</strong> When a program has an eligibility score,
          admit clear winners, exclude clear losers, and randomize among applicants near the cutoff. The effect is learned for
          marginal applicants, the people a small expansion of the program would add; compare the regression discontinuity of
          Chapter 18, which uses the cutoff without randomizing.
        </li>
        <li>
          <strong>Encouragement design.</strong> When the program is open to all, randomize an encouragement to take it up (a
          reminder, information, a small subsidy). The encouragement is an instrument: the ITT divided by the gap in take-up is
          the <ConceptLink conceptId="iv-late">local average treatment effect</ConceptLink> for people who take up only when
          encouraged (Chapter 19). Its weakness is power: if encouragement raises take-up by 25 points, the ITT is a quarter of
          the effect and the sample must be 16 times larger (problem 6 below).
        </li>
      </ul>

      {/* ── 2. Intuition: power ── */}
      <h2>Intuition: Power as Seeing Signal Above Noise</h2>

      <p>
        Think of a treatment effect as a signal and the random variation between students as noise. A study has enough
        <strong> power</strong> to detect an effect when the signal is large compared with the standard error of the
        estimate. Power is the probability that the study rejects the null hypothesis of no effect, given that a particular
        non-zero effect is true. A small study of a small effect is like trying to hear a whisper in a crowded room: sometimes
        you will hear it by chance, and most of the time you will not.
      </p>

      <p>
        Two things control this ratio. The effect size sits in the numerator. The standard error sits in the denominator, and it shrinks
        as the sample grows and as the outcome becomes less variable. Design is the set of choices that changes the denominator
        without changing the numerator.
      </p>

      {/* ── 3. Formal definitions ── */}
      <h2>Formal Definition: The Minimum Detectable Effect</h2>

      <p>
        Consider a two-arm trial with <MathBlock inline math="n_1" /> students in treatment and <MathBlock inline math="n_0" /> in control.
        Assume the outcomes in each arm are independent across students, have common variance <MathBlock inline math="\sigma^2" />,
        and that the sample is large enough for the normal approximation to hold. The estimator is the difference in sample means,
        <MathBlock inline math="\hat\tau = \bar Y_1 - \bar Y_0" />. Its standard error is:
      </p>

      <MathBlock math="\text{SE}(\hat\tau) = \sigma \sqrt{\frac{1}{n_1} + \frac{1}{n_0}}" />

      <p>
        Under the null, <MathBlock inline math="\hat\tau / \text{SE}" /> is approximately standard normal. Using a two-sided test at level
        <MathBlock inline math="\alpha" /> and target power <MathBlock inline math="1-\beta" />, the study can detect an effect
        <MathBlock inline math="\delta" /> with probability <MathBlock inline math="1-\beta" /> when
        <MathBlock inline math="\delta / \text{SE} \approx z_{1-\alpha/2} + z_{1-\beta}" />. Solving for the smallest such effect gives the minimum detectable effect:
      </p>

      <MathBlock math="\text{MDE} = \left(z_{1-\alpha/2} + z_{1-\beta}\right)\, \sigma \sqrt{\frac{1}{n_1}+\frac{1}{n_0}}" />

      <p>
        The assumptions are: independent units, a common variance across arms, a correctly specified outcome scale, a fixed
        test at level <MathBlock inline math="\alpha" />, and a normal approximation to the sampling distribution of the difference.
        Each one can fail, and each failure changes the answer.
      </p>

      <h3>Worked Example: MDE With 100 Students Per Arm</h3>

      <p>
        Take <MathBlock inline math="\sigma = 10" />, <MathBlock inline math="n_1 = n_0 = 100" />, <MathBlock inline math="\alpha = 0.05" /> (two-sided)
        and power 0.8. Then <MathBlock inline math="z_{0.975} = 1.960" /> and <MathBlock inline math="z_{0.80} = 0.842" />, so the sum is <MathBlock inline math="2.802" />.
      </p>

      <MathBlock math="\text{SE} = 10\sqrt{\tfrac{1}{100}+\tfrac{1}{100}} = 10\sqrt{0.02} = 1.414" />

      <MathBlock math="\text{MDE} = 2.802 \times 1.414 = 3.96" />

      <p>
        So a study of this size can reliably detect effects of about 4 points or more. Our prediction prompt had a true effect of exactly 4, which sits right at the MDE.
        Reading the power curve at that point, the chance of a significant result is close to 0.8, not close to 1. The effect is detectable only about four times in five.
        The number is <MathBlock inline math="0.807" />, which we verify in the chapter&apos;s check script and in the lab.
      </p>

      <Intuition title="the MDE is 2.8 standard errors">
        <p>
          <strong>Plain words.</strong> An effect is reliably detectable when it sits about 2.8 standard errors away from zero:
          1.96 to clear the significance bar, plus 0.84 so that the estimate clears it four times in five.
        </p>
        <p>
          <strong>Picture.</strong> Draw the sampling distribution of <MathBlock inline math="\hat\tau" /> under the null
          (centred at 0) and under the alternative (centred at <MathBlock inline math="\delta" />). Slide the second curve right
          until 80% of it lies beyond the critical value 1.96 SE. Its centre is then at 2.8 SE.
        </p>
        <p>
          <strong>Why it works.</strong> Under the alternative the test statistic is approximately normal with mean{' '}
          <MathBlock inline math="\delta/\text{SE}" /> and variance 1 (the deep dive below), so power is{' '}
          <MathBlock inline math="\Phi(\delta/\text{SE} - 1.96)" />. This is the <ConceptLink conceptId="inf-power">power</ConceptLink>{' '}
          of Chapter 13 read backwards.
        </p>
        <p>
          <strong>Common mistake.</strong> Setting the MDE equal to the effect you hope for, rather than the smallest effect worth
          knowing about. A study powered for a 4-point effect has only about a 30% chance of detecting a true 2-point effect
          (<MathBlock inline math="\Phi(2/1.414 - 1.96) = \Phi(-0.55)" />).
        </p>
      </Intuition>

      <h3>Sample Size From a Target Effect</h3>

      <p>
        Often we work the other way. Suppose the team cares about a 2-point effect and wants 80% power at the same
        <MathBlock inline math="\sigma = 10" /> and <MathBlock inline math="\alpha = 0.05" />. With equal arms, the MDE formula gives:
      </p>

      <MathBlock math="n = \frac{2\,\sigma^{2}\,(z_{1-\alpha/2}+z_{1-\beta})^{2}}{\delta^{2}} = \frac{2 \times 100 \times 7.849}{4} = 392.4" />

      <p>
        Round up to <strong>393 students per arm</strong>, or 786 in total. Notice how steeply the requirement grows: halving the target effect quadruples the sample.
        This is why the choice of effect size deserves serious thought, and why it should come from a justified minimum relevant effect rather than from wishful thinking.
      </p>

      <ExpandableReading title="Deep dive: why the power formula uses the sum of two quantiles">
        <p>
          Under the alternative, the test statistic is centered at <MathBlock inline math="\delta/\text{SE}" /> rather than zero.
          We reject when it exceeds <MathBlock inline math="z_{1-\alpha/2}" /> in absolute value. The probability of that event is
          approximately <MathBlock inline math="\Phi(\delta/\text{SE} - z_{1-\alpha/2})" />, where <MathBlock inline math="\Phi" /> is the standard normal
          distribution function. Setting this equal to <MathBlock inline math="1-\beta" /> means <MathBlock inline math="\delta/\text{SE} - z_{1-\alpha/2} = z_{1-\beta}" />,
          which rearranges to the formula above. The sum appears because the two critical points sit on the same scale.
        </p>
      </ExpandableReading>

      {/* ── 4. Stratification and covariates ── */}
      <h2>Reducing Noise: Stratification and Baseline Covariates</h2>

      <p>
        The denominator can shrink without a larger sample if we remove predictable variation from the outcome. Suppose each student has a baseline
        survey score <MathBlock inline math="X_i" /> that is correlated with the outcome. Stratified randomization (also called blocking) first groups students by
        a pre-treatment variable, then randomizes within each group. Regression adjustment, also called ANCOVA, achieves a similar gain after the fact by
        including the baseline score as a covariate in the regression of <MathBlock inline math="Y" /> on the treatment indicator.
      </p>

      <p>
        Let the outcome and baseline have correlation <MathBlock inline math="\rho" />. Under simple randomization with balanced arms and a covariate-adjusted estimator,
        the variance of the treatment effect estimate falls by approximately the factor:
      </p>

      <MathBlock math="\frac{\text{Var}(\hat\tau_{\text{ANCOVA}})}{\text{Var}(\hat\tau_{\text{diff-means}})} \approx 1 - \rho^{2}" />

      <p>
        Worked example, with <MathBlock inline math="\rho = 0.6" />: <MathBlock inline math="1 - 0.36 = 0.64" />. The variance is cut by 36%, so the standard error is cut
        by <MathBlock inline math="\sqrt{0.64} = 0.80" />, a 20% reduction. In sample-size terms, the same power needs only about 64% of the students.
        The assumptions are that the covariate is measured before treatment, that it is not itself affected by the treatment, and that the regression
        is specified sensibly. A covariate that the treatment changes is a bad control, a point developed in the regression chapters.
      </p>

      <Intuition title="compare like with like, and the noise between strata disappears">
        <p>
          <strong>Plain words.</strong> If strong and weak students are split evenly between arms, the luck of who landed where
          stops adding noise to the estimate.
        </p>
        <p>
          <strong>Picture.</strong> In the Reading Boost Trial the 60 schools were paired by quality before the coin flip. Each
          pair gives one treated-minus-control difference between two similar schools, so a lucky draw of good schools into
          the treatment arm cannot happen.
        </p>
        <p>
          <strong>Why it works.</strong> By the <ConceptLink conceptId="law-of-total-variance">law of total variance</ConceptLink>,
          outcome variance splits into a part explained by the stratum (or baseline) and a residual. Within-stratum comparisons,
          or adjustment, leave only the residual, a share <MathBlock inline math="1-\rho^2" /> of the total.
        </p>
        <p>
          <strong>Common mistake.</strong> Stratifying at the design stage and then ignoring the strata in the analysis. The
          variance gain is only realised if the analysis compares within strata (stratum fixed effects or pair differences).
        </p>
      </Intuition>

      <RunningCase dataset="rct" title="What the baseline score does for the trial's precision">
        <p>
          The Reading Boost Trial&apos;s ITT, with standard errors clustered by school, is {S.rct.ittObserved} points with a
          standard error of {S.rct.ittSeCluster}. Adjusting for each student&apos;s baseline score gives {S.rct.ittWithBaseline}{' '}
          with a clustered standard error of {S.rct.ittWithBaselineSeCluster}: the standard error falls by a factor of about{' '}
          {(S.rct.ittSeCluster / S.rct.ittWithBaselineSeCluster).toFixed(1)}. The MDE (5% two-sided, 80% power) falls from about{' '}
          {(2.802 * S.rct.ittSeCluster).toFixed(2)} to {(2.802 * S.rct.ittWithBaselineSeCluster).toFixed(2)} points.
        </p>
        <p>
          The gain is larger than the <MathBlock inline math="1-\rho^2" /> rule for individuals suggests because the baseline also
          predicts which <em>schools</em> score high, so it absorbs much of the between-school variation that makes clustering
          expensive. Balance on the baseline (means {S.rct.baselineMean.treated} treated, {S.rct.baselineMean.control} control) is a
          check that randomization worked, not the reason to adjust; the reason is precision.
        </p>
        <p>
          <strong>What it cannot show:</strong> adjustment does not remove the attrition bias in the ITT (Chapter 14). A precise
          estimate of a biased quantity is still biased.
        </p>
      </RunningCase>

      {/* ── 5. Clustering and the ICC ── */}
      <h2>Clustering and the Intra-Cluster Correlation</h2>

      <p>
        Suppose we randomize whole dormitory floors, each with <MathBlock inline math="m" /> students, because the reminder is sent to a floor noticeboard.
        Students on the same floor share experiences, so their outcomes are correlated. The intra-cluster correlation,
        <MathBlock inline math="\rho_{\text{ICC}}" />, measures the share of outcome variance that lies between clusters rather than within them.
        The <strong>design effect</strong> is the factor by which the variance of an estimate inflates relative to individual randomization with the same total sample:
      </p>

      <MathBlock math="\text{DE} = 1 + (m-1)\,\rho_{\text{ICC}}" />

      <p>
        Worked example: with clusters of <MathBlock inline math="m = 20" /> students and <MathBlock inline math="\rho_{\text{ICC}} = 0.05" />,
        <MathBlock inline math="\text{DE} = 1 + 19 \times 0.05 = 1 + 0.95 = 1.95" />. A sample of 1,000 students therefore carries about
        <MathBlock inline math="1000 / 1.95 = 513" /> students' worth of information. Even a small ICC matters when clusters are large.
      </p>

      <p>
        The formula assumes equal cluster sizes and a common ICC. Unequal sizes and varying ICCs need the more general formulas, and the number of clusters
        matters as much as the number of students: with only a handful of clusters, asymptotic approximations are unreliable and the design should be discussed
        with a statistician. This is the same <ConceptLink conceptId="clt-design-effect">design effect</ConceptLink> that Chapter 11
        met for cluster samples: there the clusters were drawn, here they are assigned.
      </p>

      <Intuition title="a cluster is closer to one big observation than to m small ones">
        <p>
          <strong>Plain words.</strong> When students in a school resemble each other, the 40th student in a school tells you
          little that the first 39 did not.
        </p>
        <p>
          <strong>Picture.</strong> Take the extreme <MathBlock inline math="\rho_{\text{ICC}} = 1" />: everyone in a school has
          the same score, so 60 schools of 40 are really 60 observations, and DE = 1 + 39 = 40 = m. With{' '}
          <MathBlock inline math="\rho_{\text{ICC}} = 0" /> they are 2,400 observations and DE = 1.
        </p>
        <p>
          <strong>Why it works.</strong> The variance of a cluster mean is <MathBlock inline math="\sigma_b^2 + \sigma_w^2/m" />:
          averaging more students shrinks only the within part. The between-cluster part is reduced only by more clusters.
        </p>
        <p>
          <strong>Common mistake.</strong> &ldquo;The ICC is tiny, so clustering does not matter.&rdquo; With m = 100 and ICC
          0.02, DE = 2.98: the variance triples. What matters is <MathBlock inline math="(m-1)\rho" />, not ρ alone.
        </p>
      </Intuition>

      <RunningCase dataset="rct" title="The design effect of randomizing schools">
        <p>
          The Reading Boost Trial randomizes {S.rct.schools} schools of {S.rct.studentsPerSchool} students, with an ICC of{' '}
          {S.rct.trueDgp.icc} built into the score. The design effect is{' '}
          <MathBlock inline math={`1 + ${S.rct.studentsPerSchool - 1} \\times ${S.rct.trueDgp.icc} = ${deRct.toFixed(2)}`} />, so the{' '}
          {S.rct.n.toLocaleString('en-US')} students carry the information of about {Math.round(S.rct.n / deRct)} independent
          students, and clustered standard errors should be about √{deRct.toFixed(2)} ≈ {Math.sqrt(deRct).toFixed(2)} times the
          naive ones.
        </p>
        <p>
          In the data, the naive standard error of the ITT is {S.rct.ittSeNaive} and the school-clustered one is{' '}
          {S.rct.ittSeCluster}, a ratio of {seRatioRct.toFixed(2)} (implied design effect {(seRatioRct * seRatioRct).toFixed(2)}).
          Theory and data agree because the synthetic data were generated with exactly this ICC.
        </p>
        <p>
          <strong>What it shows:</strong> reporting the naive 0.4 would make the trial look 2.6 times more precise than it is.{' '}
          <strong>What it cannot show:</strong> the ICC of real reading scores; a real design would take it from pilot data or
          earlier studies, and with only 60 clusters the cluster-robust standard error is itself somewhat noisy.
        </p>
      </RunningCase>

      <ExpandableReading title="Deep dive: where the design effect comes from">
        <p>
          Let each cluster mean have variance <MathBlock inline math="\sigma_b^2" /> and each individual have within-cluster variance <MathBlock inline math="\sigma_w^2" />.
          The variance of a single cluster mean is <MathBlock inline math="\sigma_b^2 + \sigma_w^2/m" />. Writing <MathBlock inline math="\sigma^2 = \sigma_b^2 + \sigma_w^2" /> and
          <MathBlock inline math="\rho = \sigma_b^2/\sigma^2" />, the mean of a cluster sample of <MathBlock inline math="k" /> clusters has variance
          <MathBlock inline math="\sigma^2[\rho + (1-\rho)/m]/k" />. Dividing by the variance of an independent sample of the same total size, <MathBlock inline math="\sigma^2/(km)" />, gives
          <MathBlock inline math="1 + (m-1)\rho" />.
        </p>
      </ExpandableReading>

      {/* ── 6. Outcomes and the pre-analysis plan ── */}
      <h2>Choosing Outcomes and Writing the Pre-Analysis Plan</h2>

      <p>
        Every additional outcome gives the investigator another chance to find a pattern by luck. If we measure ten outcomes at the 5% level and none has a true effect, the
        chance that at least one comes out significant is about 40%, assuming independent tests (<MathBlock inline math="1 - 0.95^{10} = 0.40" />). A <strong>pre-analysis plan</strong> limits this risk
        by writing down, before treatment, the estimand, one primary outcome, the estimator, the covariates, the handling of missing data, the clustering,
        and the planned subgroup analyses. Secondary outcomes are labelled as exploratory.
      </p>

      <p>
        Choose outcomes that the treatment could plausibly move and that you can measure reliably. A noisy outcome with a large variance raises the MDE, as the formula shows.
        Where possible, use a pre-treatment measurement of the outcome for adjustment, as in Section 4.
      </p>

      {/* ── 7. Failure case ── */}
      <h2>How the Design Goes Wrong: Ignoring Clustering</h2>

      <p>
        The most common failure is to analyze clustered assignment as if it were individual assignment. Imagine the reminder has no effect at all, and the analyst runs a
        standard two-sample t-test on individual students. The naive standard error is too small by the factor
        <MathBlock inline math="\sqrt{\text{DE}}" />, because it treats the 1,000 students as 1,000 independent draws. The test then rejects the null too often.
      </p>

      <p>
        With <MathBlock inline math="\text{DE} = 1.95" /> from the example above, the true standard error is <MathBlock inline math="\sqrt{1.95} = 1.396" /> times the naive one.
        A naive two-sided test at 5% rejects when its statistic exceeds 1.96, which in the true scale means a threshold of <MathBlock inline math="1.96/1.396 = 1.404" />.
        Under the null, the chance of exceeding 1.404 in absolute value is about <MathBlock inline math="2(1-\Phi(1.404)) = 0.160" />. The nominal 5% test is really a 16% test.
      </p>

      <p>
        <strong>Diagnosis.</strong> Compare the number of independent units with the number of randomized units. Compute the ICC from pilot data or from a variance decomposition.
        Re-run the analysis at the cluster level, with one observation per floor, and check whether the standard error grows. If it does, the individual-level
        analysis was too optimistic. <ConceptLink conceptId="reg-clustered-se">Clustered standard errors</ConceptLink>, or a mixed
        model with a random effect for the cluster, are the usual fixes.
      </p>

      {/* ── Designs that answer specific questions: spillovers ── */}
      <h2>Designing for Spillovers: Displacement and General Equilibrium</h2>
      <p>
        A standard experiment compares treated and control people in the same market. That comparison assumes{' '}
        <ConceptLink conceptId="exp-sutva">SUTVA</ConceptLink>: a control person&apos;s outcome does not depend on who else is
        treated. Job-search assistance is the lecture&apos;s example of where this fails. If counselling helps some job seekers
        get to the front of the queue for a fixed number of vacancies, part of their gain is a loss for others (displacement, or
        queue-jumping), and the treated-minus-control gap overstates what the program adds to the economy.
      </p>
      <p>
        The lecture&apos;s design, from a large French program for young, long-term unemployed graduates in 2007, randomizes
        in two steps. First, local employment offices are grouped into sets of five similar
        offices, and within each set the offices are randomly given assignment rates of 0%, 25%, 50%, 75% and 100%. Second,
        job seekers inside each office are randomly assigned to the program at that office&apos;s rate. Offices at 0% form a
        <strong> super-control group</strong>, untouched by the program. Then:
      </p>
      <ul className="list-disc list-inside text-sm space-y-1">
        <li>assigned job seekers versus the super-control group measures the effect on the treated;</li>
        <li>non-assigned job seekers in program areas versus the super-control group measures displacement;</li>
        <li>varying the rate shows whether displacement grows as more people are treated.</li>
      </ul>
      <p>
        As described in the lecture, assignment raised stable employment, especially for men, but non-assigned men in program
        areas did worse than the super control, so a large part of the gain for men was displacement and the net effect was much
        smaller than the naive one. Problem 5 below works through the same arithmetic with invented numbers.
      </p>

      <Intuition title="randomize the dose across markets, not only the treatment within them">
        <p>
          <strong>Plain words.</strong> To see whether the treated gain at others&apos; expense, you need control people who live
          where nobody was treated.
        </p>
        <p>
          <strong>Picture.</strong> Within a 50% area, the treated get 26% employment and the untreated 18%; in 0% areas, 20%.
          The within-area gap of 8 points mixes a 6-point gain with a 2-point loss imposed on the untreated.
        </p>
        <p>
          <strong>Why it works.</strong> Randomizing the share treated across areas makes the areas comparable, so the outcomes
          of the untreated can be compared across treatment intensities.
        </p>
        <p>
          <strong>Common mistake.</strong> Scaling up a within-area estimate to the whole population. Net effects can be a
          fraction of the individual effect, or zero.
        </p>
      </Intuition>

      <ExpandableReading title="Deep dive: the regression behind a two-step design">
        <p className="text-sm">
          With individual <MathBlock inline math="i" /> in area <MathBlock inline math="c" />, let{' '}
          <MathBlock inline math="Z_{ic}" /> be individual assignment and <MathBlock inline math="P_c" /> an indicator that the
          area is a program area (rate above 0%). A regression of the form
        </p>
        <MathBlock math="y_{ic} = \alpha + \beta Z_{ic} + \gamma P_c + \delta_c + X_{ic}'\theta + \varepsilon_{ic}" />
        <p className="text-sm">
          (with <MathBlock inline math="\delta_c" /> fixed effects for the sets of similar offices and baseline controls{' '}
          <MathBlock inline math="X_{ic}" />) has <MathBlock inline math="\gamma" /> = the displacement effect on the
          non-assigned and <MathBlock inline math="\beta + \gamma" /> = the effect on the assigned relative to the super
          control. The net effect of running the program in an area at rate <MathBlock inline math="r" /> is{' '}
          <MathBlock inline math="r\beta + \gamma" />. Standard errors must be clustered by area, because the area-level rate is
          the randomized unit for <MathBlock inline math="\gamma" />; with 235 offices in 47 sets of five, the number of
          clusters, not the roughly ten thousand job seekers, limits the precision of the displacement estimate.
        </p>
      </ExpandableReading>

      {/* ── Designs that answer specific questions: mechanisms ── */}
      <h2>Designing to Unpack Mechanisms: Cross-Randomization</h2>
      <p>
        A second use of design is to learn <em>why</em> a program works. The lecture&apos;s example is a subsidized-rice program
        in Indonesia (Banerjee, Hanna, Kyle, Olken and Sumarto) that entitles poor households to a monthly ration of rice at a
        low copay. Few eligible households knew they were eligible, they overestimated the copay, and they received only about a
        third of the intended subsidy, which suggested that local officials could use their information advantage when
        distributing the rice.
      </p>
      <p>
        In a randomized trial in 572 villages, 378 villages were chosen at random for identification cards that told eligible
        households of their status and their entitlement. Within the card villages, four features were randomized
        independently, giving <MathBlock inline math="2^4 = 16" /> combinations:
      </p>
      <ul className="list-disc list-inside text-sm space-y-1">
        <li><strong>Public versus private information:</strong> extra posters and announcements, so that everyone knows that everyone knows (common knowledge may make collective complaints easier);</li>
        <li><strong>Price on the card or not:</strong> a single added line with the copay, the cleanest test of whether information itself matters;</li>
        <li><strong>Who received cards:</strong> all eligible households, or only the poorest tenth of households, while the full eligibility list was published everywhere, to test whether holding a physical card matters;</li>
        <li><strong>Tear-off coupons or not:</strong> to test whether a hint that the government was checking changed officials&apos; behaviour.</li>
      </ul>
      <p>
        As described in the lecture, the cards raised the subsidy eligible households received by about a quarter, even though
        card receipt rose by only about 28 percentage points, and the gain was several times the cost of the cards. Public
        information changed what people believed others knew, printing the price raised the amount purchased, and holding a card
        mattered for the households who received one. The point for design: each cross-randomized feature is a separate
        experiment run on the same villages, so one trial answers several &ldquo;why&rdquo; questions.
      </p>

      <ExpandableReading title="Deep dive: what cross-randomization costs in power">
        <p className="text-sm">
          In a 2 × 2 design with N units and outcome variance <MathBlock inline math="\sigma^2" />, the main effect of A compares
          the N/2 units with A = 1 to the N/2 with A = 0, pooling over B. Its variance is{' '}
          <MathBlock inline math="4\sigma^2/N" />, the same as a two-arm trial of N: main effects are nearly free. The interaction{' '}
          <MathBlock inline math="(\bar Y_{11}-\bar Y_{10})-(\bar Y_{01}-\bar Y_{00})" /> combines four cell means of N/4 units,
          so its variance is <MathBlock inline math="4 \times 4\sigma^2/N = 16\sigma^2/N" />: four times the main effect&apos;s,
          double the standard error. With four features, 378 villages give only about 23.6 villages per cell, so the design is
          powered for the four main effects, not for comparisons of individual cells. Two cautions: a main effect is an average
          over the other features&apos; levels, so it depends on how they were set; and if interactions are large, main effects
          from different factorial designs are not comparable (see problem 7).
        </p>
      </ExpandableReading>

      {/* ── Practice box ── */}
      <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-lg p-4 my-6">
        <p className="font-semibold text-emerald-800 dark:text-emerald-200">Practice: the R lab</p>
        <p className="text-sm text-emerald-700 dark:text-emerald-300 mt-1">
          Open <code>labs/ch20/ch20_lab.R</code>. It simulates a synthetic reminder experiment with a known effect, then:
        </p>
        <ul className="list-disc list-inside text-sm text-emerald-700 dark:text-emerald-300 mt-2 space-y-1">
          <li>Compares the analytic power at a fixed sample size with a simulated power and checks the agreement</li>
          <li>Computes the MDE and the sample size per arm, and prints each answer next to the truth</li>
          <li>Checks balance on the baseline covariate and estimates the variance reduction from adjustment</li>
          <li>Shows how ignoring clustering inflates the false-positive rate when the true effect is zero</li>
        </ul>
        <p className="text-sm text-emerald-700 dark:text-emerald-300 mt-2">
          The lab ends with an assessment block. Complete it before moving on.
        </p>
      </div>

      {/* ── Decision ── */}
      <h2>Putting It Together</h2>

      <DecisionScenario
        title="Randomizing a reminder across floors"
        scenario="The team can send the reminder to individual students or to whole dormitory floors. Floors are easier to administer, and students on the same floor talk to each other. The pilot suggests an ICC of about 0.05 with 20 students per floor. Which plan is most defensible?"
        options={[
          {
            label: 'Randomize individual students, and analyze them as independent, since the ICC is small',
            feedback: 'A small ICC is easy to underrate, but with 20 students per floor the design effect is 1.95, which nearly doubles the variance. Individual randomization would be wrong to analyze as independent when the treatment is delivered by floor. The sample size and the standard errors must reflect the design you actually use.',
            isCorrect: false,
          },
          {
            label: 'Randomize floors, plan the sample size with the design effect, and pre-specify a cluster-level analysis',
            feedback: 'This is the defensible choice. It matches the unit of assignment to the physical delivery, inflates the sample size by the design effect, and fixes the analysis before data arrive. You may also want more floors rather than bigger floors, since the number of clusters matters a great deal.',
            isCorrect: true,
          },
          {
            label: 'Randomize floors, but skip the sample-size calculation and decide the size after seeing the results',
            feedback: 'Deciding the sample size after seeing the results can inflate false positives, since you may stop when the answer looks favourable. Plan the size in advance from the MDE and the design effect, and state the estimand and the primary outcome in the plan.',
            isCorrect: false,
          },
        ]}
      />

      {/* ── Summary ── */}
      <h2>Chapter Summary</h2>

      <p>
        Good experimental design starts from the estimand, and it chooses the unit of assignment, the sample size, the covariates and the primary outcome with that target in mind.
        Power is the ability to detect an effect above the standard error, and the MDE translates a sample size into the smallest effect worth looking for. Stratification and baseline adjustment
        shrink the variance, while clustering inflates it by the design effect. Writing a pre-analysis plan protects the design from choices made after the data arrive.
      </p>

      <KeyTakeaways items={[
        'Define the estimand before the design: the average treatment effect is a population quantity, and the estimator is the rule that computes it from data',
        'The MDE equals the sum of two standard normal quantiles times the standard error; with sigma 10 and 100 per arm it is about 3.96',
        'Baseline adjustment reduces the variance by about 1 minus rho squared, so a correlation of 0.6 cuts the standard error by 20 percent',
        'Clustering inflates variance by the design effect 1 + (m - 1) ICC; ignoring it with 20 students per floor and ICC 0.05 gives a true false-positive rate near 16 percent',
        'Phase-in, randomization around a cutoff and encouragement designs make randomization possible where a lottery is not; an encouragement design is analysed as IV and needs a sample that grows with one over the first stage squared',
        'Randomizing the share treated across areas (with a super-control group) measures displacement; cross-randomizing features of a program tests mechanisms, cheaply for main effects but expensively for interactions',
      ]} />

      <h2>Review Questions</h2>

      <ol className="list-decimal list-inside space-y-2 text-sm">
        <li>
          State the estimand for the reminder experiment in your own words, and explain why it is defined before the estimator.
        </li>
        <li>
          Compute the MDE for 150 students per arm with <MathBlock inline math="\sigma = 10" />, two-sided <MathBlock inline math="\alpha = 0.05" /> and power 0.8, using the
          sum of quantiles 2.802 and the standard error formula.
        </li>
        <li>
          Explain why a baseline covariate measured before treatment reduces variance, and what would go wrong if the covariate were affected by the treatment.
        </li>
        <li>
          With clusters of 30 students and an ICC of 0.02, compute the design effect and the effective sample size of 1,200 students.
        </li>
        <li>
          Describe the consequences of ignoring clustering in a test of a null effect, and name two ways to correct the analysis.
        </li>
      </ol>

      <ProblemSet chapterId="ch20" />

      <QuizSection chapterId="ch20" />

    </ChapterLayout>
  )
}
