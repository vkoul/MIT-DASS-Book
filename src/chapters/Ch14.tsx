import { ChapterLayout } from '../components/content/ChapterLayout'
import { MathBlock } from '../components/content/MathBlock'
import { ExpandableReading } from '../components/content/ExpandableReading'
import { KeyTakeaways } from '../components/content/KeyTakeaways'
import { DecisionScenario } from '../components/content/DecisionScenario'
import { QuizSection } from '../components/content/QuizSection'
import { ConceptLink } from '../components/tooltip/ConceptLink'
import { ProblemSet } from '../components/content/ProblemSet'

export default function Ch14() {
  return (
    <ChapterLayout title="Causality and Randomized Experiments" subtitle="Module 14">

      {/* ── Scope callout ── */}
      <div className="bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 p-4 rounded-r-lg text-sm">
        <p className="text-amber-900 dark:text-amber-100">
          <strong>Independently authored.</strong> Aligned to the official course topic
          &ldquo;Causality; analyzing randomized experiments&rdquo; (lectures 14&ndash;15). The lecture
          slides are not reproduced here. All numbers in this chapter come from small hand-worked
          examples or from simulations with a stated seed; none is a real empirical finding.
        </p>
      </div>

      {/* ── Learning Objectives ── */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-r-lg mt-6">
        <h3 className="font-semibold text-blue-800 dark:text-blue-200">Learning Objectives</h3>
        <ul className="list-disc list-inside text-sm text-blue-700 dark:text-blue-300 mt-2 space-y-1">
          <li>Write down the potential outcomes for each unit and compute the average treatment effect (ATE) from a small table</li>
          <li>Explain why random assignment, not random sampling, is what supports a causal comparison</li>
          <li>Compute a difference in means and show, by enumerating every possible assignment, that it is unbiased for the sample ATE</li>
          <li>Distinguish intent-to-treat (ITT) from treatment-on-the-treated comparisons when some people do not comply</li>
          <li>Compute a Wald ratio from an ITT effect and a first-stage compliance difference</li>
          <li>Carry out a randomization-inference p-value for the sharp null of no effect</li>
          <li>Name the failure modes of an experiment: imbalance by chance, attrition, noncompliance, and interference between units</li>
        </ul>
      </div>

      {/* ── Prerequisites ── */}
      <h2>Before You Start</h2>
      <p>
        This chapter uses the ideas of earlier modules: sample means, variances, and expectations
        (chapters 1&ndash;4), the sampling distribution of an average (the module on sampling
        distributions), and the logic of an estimator and its bias. The concept of a conditional
        mean from regression is also useful, although we will not need regression until later.
        Terms that have their own entry in this textbook are linked, and their definitions appear in
        the tooltip.
      </p>

      {/* ── Research question and prediction ── */}
      <h2>The Research Question</h2>
      <p>
        Suppose a city tests a reminder text message to encourage people to pay a utility bill on
        time. The question is causal: <em>does sending the reminder make people pay on time?</em>
        Compare that with a descriptive question such as &ldquo;do people who received reminders pay
        more often?&rdquo; The second question is about a difference between two groups. The first
        is about what would happen to the same people if the reminder were or were not sent.
      </p>

      <div className="bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-lg p-4 mt-4">
        <p className="font-semibold">Prediction prompt (answer before reading on)</p>
        <p className="mt-2">
          The city sends reminders to a random half of 2,000 households and nothing to the other
          half. Reminded households pay on time 72% of the time; the others pay 65% of the time.
          Write down: (a) the difference between the two groups; (b) one reason this difference
          might not be the effect of the reminder; (c) what would have to be true for the
          difference to be the effect.
        </p>
      </div>

      <p className="mt-4">
        Most people answer (a) with 7 percentage points, (b) with &ldquo;people who answer their
        phones are different,&rdquo; and (c) with something vague. The rest of this chapter makes
        those answers precise. Note that the random assignment in the city&apos;s design is what
        makes the answer to (c) reachable at all.
      </p>

      {/* ── 1. Potential outcomes ── */}
      <h2>Causality as a Comparison of What Could Have Happened</h2>

      <p>
        <em>Intuition first.</em> A cause changes an outcome. To see that change for one household,
        we would need to observe the same household both with and without the reminder, which is
        impossible. The framework of <ConceptLink conceptId="exp-potential-outcomes">potential outcomes</ConceptLink>
        makes this precise by giving each unit two imagined outcomes.
      </p>

      <p>
        Let <MathBlock inline math="D_i \in \{0,1\}" /> indicate whether unit <MathBlock inline math="i" /> receives
        the treatment. Let <MathBlock inline math="Y_i(1)" /> be the outcome unit <MathBlock inline math="i" /> would
        have if treated, and <MathBlock inline math="Y_i(0)" /> the outcome it would have if not treated. The
        <strong> individual causal effect</strong> is:
      </p>

      <MathBlock math="\tau_i = Y_i(1) - Y_i(0)" />

      <p>
        Only one of the two potential outcomes is ever observed. The observed outcome is
      </p>

      <MathBlock math="Y_i = D_i\,Y_i(1) + (1 - D_i)\,Y_i(0)" />

      <p>
        This is the <strong>fundamental problem of causal inference</strong>: <MathBlock inline math="\tau_i" /> is
        never directly observed, because one of its two ingredients is always missing. Every method
        in this chapter is a way of replacing the missing potential outcome with a credible stand-in.
      </p>

      {/* ── 2. ATE ── */}
      <h2>Estimand Before Estimator: The Average Treatment Effect</h2>

      <p>
        Individual effects vary, and we rarely need them. The usual target, the <strong>estimand</strong>, is
        the <ConceptLink conceptId="exp-ate">average treatment effect</ConceptLink> (ATE) in a
        finite population of <MathBlock inline math="n" /> units:
      </p>

      <MathBlock math="\tau_{\text{ATE}} = \frac{1}{n}\sum_{i=1}^{n}\big[Y_i(1) - Y_i(0)\big] = \bar Y(1) - \bar Y(0)" />

      <p>
        The estimand is a property of the population and the two potential-outcome columns. It is
        defined before any data are collected. An estimator is a rule applied to observed data, and an
        estimate is the number that rule produces in one sample. Keeping these three apart is the
        first discipline of causal work.
      </p>

      <p><strong>Worked example with small numbers.</strong> Four households, with the potential outcomes below (in dollars of on-time payment, say):</p>

      <table className="text-sm my-4 border-collapse">
        <thead>
          <tr>
            <th className="border px-3 py-1">Unit <MathBlock inline math="i" /></th>
            <th className="border px-3 py-1"><MathBlock inline math="Y_i(0)" /></th>
            <th className="border px-3 py-1"><MathBlock inline math="Y_i(1)" /></th>
            <th className="border px-3 py-1"><MathBlock inline math="\tau_i" /></th>
          </tr>
        </thead>
        <tbody>
          <tr><td className="border px-3 py-1">1</td><td className="border px-3 py-1">2</td><td className="border px-3 py-1">5</td><td className="border px-3 py-1">3</td></tr>
          <tr><td className="border px-3 py-1">2</td><td className="border px-3 py-1">4</td><td className="border px-3 py-1">4</td><td className="border px-3 py-1">0</td></tr>
          <tr><td className="border px-3 py-1">3</td><td className="border px-3 py-1">1</td><td className="border px-3 py-1">3</td><td className="border px-3 py-1">2</td></tr>
          <tr><td className="border px-3 py-1">4</td><td className="border px-3 py-1">3</td><td className="border px-3 py-1">6</td><td className="border px-3 py-1">3</td></tr>
        </tbody>
      </table>

      <p>
        The ATE is the average of the last column: <MathBlock math="\tau_{\text{ATE}} = \dfrac{3 + 0 + 2 + 3}{4} = \dfrac{8}{4} = 2.0" />.
        Notice that the effect is not the same for everyone: unit 2 gains nothing, while unit 4 gains 3.
        The ATE is still well defined. Note also that in this table we can see both potential outcomes,
        which no real experiment ever shows.
      </p>

      {/* ── 3. Random assignment ── */}
      <h2>Random Assignment and the Difference in Means</h2>

      <p>
        <em>Intuition.</em> If we could choose who gets treated, we might pick the people who would
        benefit most, and the comparison would be biased. Random assignment removes the choice. Each
        unit&apos;s treatment is decided by a coin-like device that is independent of its potential outcomes,
        so the treated and control groups are, on average, alike in every way except the treatment.
      </p>

      <p>
        Assume <strong>complete randomization</strong>: exactly <MathBlock inline math="n_1" /> of the
        <MathBlock inline math="n" /> units are chosen for treatment, each subset of that size being
        equally likely. The estimator is the <ConceptLink conceptId="exp-random-assignment">difference in means</ConceptLink>:
      </p>

      <MathBlock math="\widehat{\tau} = \frac{1}{n_1}\sum_{i} D_i\,Y_i - \frac{1}{n_0}\sum_{i}(1-D_i)\,Y_i" />

      <p>
        <strong>Derivation of unbiasedness.</strong> Assumptions: (i) the treatment is assigned by a
        known randomization, so <MathBlock inline math="P(D_i = 1) = n_1/n" /> for every unit; (ii) the
        potential outcomes are fixed numbers, not random, for the finite population; (iii) no
        interference between units (stated formally below). Then <MathBlock inline math="E[D_i] = n_1/n" />
        and <MathBlock inline math="E[1 - D_i] = n_0/n" />, where <MathBlock inline math="n_0 = n - n_1" />. Since the
        observed outcome is <MathBlock inline math="D_i Y_i(1) + (1-D_i)Y_i(0)" />:
      </p>

      <MathBlock math="E\Big[\tfrac{1}{n_1}\textstyle\sum_i D_i Y_i(1)\Big] = \tfrac{1}{n_1}\cdot\tfrac{n_1}{n}\textstyle\sum_i Y_i(1) = \bar Y(1)" />

      <p>
        and in the same way the control term has expectation <MathBlock inline math="\bar Y(0)" />. Therefore
        <MathBlock inline math="E[\widehat{\tau}] = \bar Y(1) - \bar Y(0) = \tau_{\text{ATE}}" />. The
        expectation is over the randomization, with the potential outcomes held fixed.
      </p>

      <p>
        <strong>Worked enumeration.</strong> In the four-household example, choose 2 of 4 households
        for treatment. There are <MathBlock inline math="\binom{4}{2} = 6" /> equally likely assignments. For each one,
        the observed outcome is <MathBlock inline math="Y(1)" /> for treated units and <MathBlock inline math="Y(0)" /> for
        the others. Using the table:
      </p>

      <ul className="list-disc list-inside text-sm space-y-1 my-3">
        <li>Treated {'{'}1,2{'}'}: treated mean <MathBlock inline math="(5+4)/2 = 4.5" />, control mean <MathBlock inline math="(1+3)/2 = 2.0" />, difference <MathBlock inline math="2.5" /></li>
        <li>Treated {'{'}1,3{'}'}: <MathBlock inline math="(5+3)/2 = 4.0" /> minus <MathBlock inline math="(4+3)/2 = 3.5" />, difference <MathBlock inline math="0.5" /></li>
        <li>Treated {'{'}1,4{'}'}: <MathBlock inline math="(5+6)/2 = 5.5" /> minus <MathBlock inline math="(4+1)/2 = 2.5" />, difference <MathBlock inline math="3.0" /></li>
        <li>Treated {'{'}2,3{'}'}: <MathBlock inline math="(4+3)/2 = 3.5" /> minus control {'{'}1,4{'}'}, <MathBlock inline math="(2+3)/2 = 2.5" />, difference <MathBlock inline math="1.0" /></li>
        <li>Treated {'{'}2,4{'}'}: <MathBlock inline math="(4+6)/2 = 5.0" /> minus <MathBlock inline math="(2+1)/2 = 1.5" />, difference <MathBlock inline math="3.5" /></li>
        <li>Treated {'{'}3,4{'}'}: <MathBlock inline math="(3+6)/2 = 4.5" /> minus <MathBlock inline math="(2+4)/2 = 3.0" />, difference <MathBlock inline math="1.5" /></li>
      </ul>

      <p>
        The six differences are 2.5, 0.5, 3.0, 1.0, 3.5 and 1.5. Their average is
        <MathBlock math="\dfrac{2.5+0.5+3.0+1.0+3.5+1.5}{6} = \dfrac{12.0}{6} = 2.0" />, exactly the ATE.
        Some assignments overshoot and some undershoot, but on average the estimator hits the target.
      </p>

      <ExpandableReading title="Random sampling is not random assignment">
        <p>
          Random <em>sampling</em> means drawing units from a population so that the sample resembles that
          population. It supports generalizing from the sample to the population (external validity). Random
          <em> assignment</em> means choosing which sampled units get the treatment at random. It supports the
          causal comparison (internal validity). A study can have either, both, or neither. An experiment that
          draws its volunteers from a narrow group has random assignment but limited generalization.
        </p>
      </ExpandableReading>

      {/* ── 4. Balance ── */}
      <h2>Balance: What Randomization Does and Does Not Guarantee</h2>

      <p>
        Randomization makes the groups balanced <em>in expectation</em>. In any one trial, a covariate
        such as the household&apos;s prior payment record can differ between arms by chance. A simulation
        makes the size of such chance differences concrete. Take a covariate <MathBlock inline math="X_i \sim N(0,1)" />
        for 100 units, with 50 randomly assigned to each arm. The difference in means of <MathBlock inline math="X" />
        has variance <MathBlock inline math="\sigma^2(1/50 + 1/50) = 0.04" />, so its standard deviation is
        <MathBlock inline math="\sqrt{0.04} = 0.2" />. A baseline gap of 0.2 standard deviations is therefore an
        ordinary outcome of randomization, not evidence of a broken experiment. The check file reproduces this
        standard deviation by simulation with a fixed seed.
      </p>

      <p>
        Balance matters for two practical reasons. A pre-specified covariate adjustment can reduce noise
        in the estimate, and a very large imbalance in a small trial can make the estimate fragile. What
        balance does <em>not</em> do is change the estimand. The difference in means stays unbiased whether
        or not the arms look balanced on one covariate.
      </p>

      <p>
        <strong>Failure case.</strong> Imbalance becomes a real problem when it is produced after
        assignment, for example by dropping units or conditioning on outcomes, or when the randomization
        is not what it claims to be (a list that the staff can see and edit). The diagnosis is to compare
        pre-treatment covariates across arms and to ask how the assignment was actually carried out. If
        the randomization was done correctly and imbalance is small, the right response is usually to
        report the difference and adjust for the covariate as planned in advance, not to drop the trial.
      </p>

      {/* ── 5. Noncompliance ── */}
      <h2>Noncompliance: Intent-to-Treat and Treatment-on-the-Treated</h2>

      <p>
        In practice, some assigned people do not take the treatment, and some control people obtain it.
        Let <MathBlock inline math="Z_i" /> be the assignment and <MathBlock inline math="D_i" /> the treatment actually received.
        The <ConceptLink conceptId="exp-itt">intent-to-treat</ConceptLink> (ITT) effect compares outcomes by assignment:
      </p>

      <MathBlock math="\text{ITT}_Y = E[Y_i \mid Z_i = 1] - E[Y_i \mid Z_i = 0]" />

      <p>
        The ITT is an estimand in its own right: it is the effect of <em>offering</em> the treatment, which is
        often what a policy decides. Comparing people by the treatment they actually received, the
        &ldquo;treatment-on-the-treated&rdquo; contrast, breaks randomization, because the people who take
        treatment are chosen by themselves. Motivated people may do better for reasons unrelated to the treatment.
      </p>

      <p>
        <strong>Worked example.</strong> In a trial with 100 units assigned to each arm, 80% of
        those assigned to treatment take it, and 10% of those assigned to control obtain it. Mean outcomes are
        12.0 in the treatment-assigned group and 10.0 in the control-assigned group. Then:
      </p>

      <MathBlock math="\text{ITT}_Y = 12.0 - 10.0 = 2.0" />
      <MathBlock math="\text{ITT}_D = P(D=1 \mid Z=1) - P(D=1 \mid Z=0) = 0.80 - 0.10 = 0.70" />

      <p>
        The ITT of 2.0 is the effect of assignment. Dividing by the first stage gives the <strong>Wald
        ratio</strong> <MathBlock math="\dfrac{2.0}{0.70} = 2.857\ldots" />. Under the assumptions that assignment affects
        the outcome only through receiving treatment (exclusion) and that no one does the opposite of their
        assignment (monotonicity), this ratio is the average effect among <em>compliers</em>, the people whose
        treatment status follows the assignment. The full derivation is covered in the instrumental-variables
        module, which uses the same logic with a different name.
      </p>

      <ExpandableReading title="Why not just compare the people who complied?">
        <p>
          Imagine comparing treated compliers with untreated people. If the people who comply are more
          motivated, their outcomes would look better even with no treatment effect. That difference
          mixes the treatment with the traits that predicted compliance. Only the randomized assignment
          is free of that mixing, so the analysis keeps assignment as the basis of comparison and uses
          compliance to scale the result.
        </p>
      </ExpandableReading>

      {/* ── 6. Attrition ── */}
      <h2>Attrition: When Outcomes Go Missing</h2>

      <p>
        Attrition occurs when some units leave the study before the outcome is measured. If attrition is
        the same in both arms and unrelated to potential outcomes, the comparison stays valid for the
        remaining units. If it is different across arms, the groups that are measured are no longer
        comparable, and the randomization no longer protects the estimate. The diagnosis is to compare
        attrition rates across arms, and then to compare baseline covariates of those who stayed. A
        formal response, such as bounding the effect under worst-case assumptions about the missing
        outcomes, is used when attrition is differential and cannot be explained.
      </p>

      {/* ── 7. SUTVA ── */}
      <h2>SUTVA: One Unit&apos;s Treatment Does Not Affect Another&apos;s Outcome</h2>

      <p>
        The unbiasedness argument assumed that the potential outcomes of one unit do not depend on
        others&apos; treatment status. This is the <ConceptLink conceptId="exp-sutva">stable unit treatment value assumption</ConceptLink>
        (SUTVA). It has two parts: there is a single version of each treatment, and there is no
        interference, so that <MathBlock inline math="Y_i" /> depends only on <MathBlock inline math="D_i" />.
      </p>

      <p>
        <strong>Failure case.</strong> A reminder text that also reaches a household&apos;s neighbors can
        change their behavior, and a vaccination campaign protects non-vaccinated people through herd
        immunity. In both cases a unit&apos;s outcome depends on the treatment of others. The difference in
        means then estimates something that is not the effect of the treatment on one unit, and the
        estimand must be redefined, for instance as the effect of a whole cluster being treated. The
        diagnosis is to ask how the treatment could reach people outside the assigned unit, and to randomize
        at the level where interference is contained (for example, the building or the village).
      </p>

      {/* ── 8. Randomization inference ── */}
      <h2>Randomization Inference: A p-Value from the Design Itself</h2>

      <p>
        <ConceptLink conceptId="exp-randomization-inference">Randomization inference</ConceptLink> asks
        a sharp question. Under the <strong>sharp null hypothesis</strong> that the treatment has no effect
        on any unit, each observed outcome would be the same whatever the assignment. We can then
        recompute the difference in means for every possible assignment, holding the outcomes fixed.
        The two-sided p-value is the share of assignments whose difference is at least as extreme as the one
        observed. Its validity depends only on the randomization, not on a distributional model for the outcomes.
      </p>

      <p>
        <strong>Worked example.</strong> Use the four households again, with the observed outcomes from the actual
        assignment {'{'}1,4{'}'} treated: the observed vector is <MathBlock inline math="(5, 4, 1, 6)" />, giving an
        observed difference of <MathBlock inline math="3.0" />. Under the sharp null, this vector is the same
        for every assignment. Recomputing the difference for all six assignments gives
        1.0, &minus;2.0, <strong>3.0</strong>, &minus;3.0, 2.0 and &minus;1.0. Exactly one assignment gives 3.0 or
        more, and exactly two give a difference of 3.0 or more in absolute value. So the one-sided p-value is
        <MathBlock inline math="1/6" /> and the two-sided p-value is <MathBlock inline math="2/6 = 1/3" />.
      </p>

      <p>
        With four units, the test cannot reach small p-values; the smallest possible two-sided p-value here is
        2/6. This is a real property of small experiments, not a defect of the method. The method is exact
        when all assignments can be listed and approximate, by random re-draws, when they cannot.
      </p>

      {/* ── Practice box ── */}
      <div className="bg-emerald-50 dark:bg-emerald-900/20 border-l-4 border-emerald-500 p-4 rounded-r-lg mt-6">
        <h3 className="font-semibold text-emerald-800 dark:text-emerald-200">Practice: the R lab</h3>
        <p className="text-sm text-emerald-800 dark:text-emerald-200 mt-2">
          The lab file <code>labs/ch14/ch14_lab.R</code> uses a synthetic experiment with a known data-generating
          process. It asks you to (1) state the estimand and write the prediction in a comment before running
          code, (2) compute the difference in means and compare it with the true ATE, (3) check balance on a
          covariate, (4) compute ITT and the Wald ratio under noncompliance, (5) run a randomization-inference
          test, and (6) see what differential attrition does to the same estimate. Each task ends with an
          assessment block that asks you to explain the result in words.
        </p>
      </div>

      {/* ── Decision scenario ── */}
      <DecisionScenario
        title="Decision: what does the estimate answer?"
        scenario="A housing agency randomly offers a rent-assistance application to half of 1,000 applicants. Only 60% of those offered complete the application, and nobody who was not offered can obtain the program. The agency wants to know the effect of the program on housing stability, to decide whether to fund the offer for everyone who applies next year. Which estimate should lead the report?"
        options={[
          {
            label: 'The difference in stability between those who completed the application and those who did not',
            feedback: 'It is natural to look at the people who used the program, and your instinct to compare them is understandable. But completing the application is a choice, and motivated applicants may be more stable anyway. That comparison mixes the program with the traits that drove the choice, so it does not answer the funding question.',
            isCorrect: false,
          },
          {
            label: 'The intent-to-treat difference between those offered and those not offered, reported with its randomized comparison',
            feedback: 'This is the right lead. The question is about offering the program to future applicants, and the ITT compares groups by the randomized offer, which keeps the comparison fair. Pair it with the compliance rate, so readers can see that only part of the offer was taken up.',
            isCorrect: true,
          },
          {
            label: 'A regression that controls for applicant income, which makes the groups comparable',
            feedback: 'Controlling for income can help with precision, and it is fine as a secondary check. But adjusting for observed traits cannot fix a comparison that was never randomized, and it does not address the difference between offering and receiving. Start from the randomized contrast.',
            isCorrect: false,
          },
        ]}
      />

      {/* ── Key takeaways ── */}
      <KeyTakeaways items={[
        'The causal effect for each unit is the difference between two potential outcomes, of which only one is ever observed; the ATE is the population average of those differences',
        'Random assignment makes the difference in means unbiased for the sample ATE; this is a statement about the randomization, and it is shown by enumerating every assignment',
        'Balance holds in expectation, not in every trial; attrition, interference and noncompliance break the randomized comparison unless the analysis is designed to handle them',
        'Under noncompliance, the ITT answers the question of offering treatment, and the Wald ratio, which divides the ITT by the first stage, recovers the complier effect under exclusion and monotonicity',
      ]} />

      {/* ── Review Questions ── */}
      <h2>Review Questions</h2>
      <ol className="list-decimal list-inside space-y-2 text-sm">
        <li>In the four-household table, why can the ATE of 2.0 be computed exactly even though no real experiment would show both potential outcomes?</li>
        <li>Explain why random sampling and random assignment answer different questions. Which one supports the causal comparison, and why?</li>
        <li>An experiment has 80% compliance in the treatment arm and 10% in the control arm. The ITT is 2.0. Compute the first stage and the Wald ratio, and say which assumptions the ratio needs.</li>
        <li>Describe one way attrition can break a randomized comparison, and one diagnostic that would reveal it.</li>
        <li>With four units and a sharp null, why is the smallest possible two-sided randomization p-value 2/6 in the worked example, and what does that tell you about the power of very small experiments?</li>
      </ol>

      <ProblemSet chapterId="ch14" />

      <QuizSection chapterId="ch14" />

    </ChapterLayout>
  )
}
