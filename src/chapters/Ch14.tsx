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

export default function Ch14() {
  return (
    <ChapterLayout title="Causality and Randomized Experiments" subtitle="Module 14">

      {/* ── Scope callout ── */}
      <div className="bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 p-4 rounded-r-lg text-sm">
        <p className="text-amber-900 dark:text-amber-100">
          <strong>Independently authored.</strong> This chapter now follows the topics and notation of
          lectures 14 (causality and the potential outcome framework) and 15 (analyzing randomized
          experiments) of the course, explained in our own words with our own examples. It is not endorsed
          by MIT, and the lecture slides are not reproduced. All numbers come from small hand-worked
          examples, seeded simulations, or the book&apos;s synthetic running datasets; none is a real
          empirical finding.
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
          <li>Split a naive treated-versus-untreated comparison into the effect on the treated plus selection bias</li>
          <li>Compute the Neyman standard error, a confidence interval and a t test for a difference in means, and read a published experiment table</li>
          <li>Name the four types of randomized design (complete, stratified, pairwise, clustered) and design an experiment for a vague causal question</li>
        </ul>
      </div>

      <ChapterBridge
        builtOn={[
          { to: '/ch2', label: 'Ch 2: Probability', why: 'Random assignment is a probability device, and counting assignments uses the combinations from Chapter 2.' },
          { to: '/ch13', label: 'Ch 13: Intervals, tests and power', why: 'The difference in means of an experiment gets its standard error, interval and test from Chapter 13.' },
        ]}
        leadsTo={[
          { to: '/ch19', label: 'Ch 19: Instrumental variables', why: 'Noncompliance turns the random offer into an instrument, and the Wald ratio becomes two-stage least squares.' },
          { to: '/ch20', label: 'Ch 20: Experimental design', why: 'Choosing the unit of assignment, stratifying, clustering and powering the study build on the designs named here.' },
        ]}
      />

      {/* ── Prerequisites ── */}
      <h2>Before You Start</h2>
      <p>
        This chapter uses sample means, variances and{' '}
        <ConceptLink conceptId="conditional-expectation">conditional expectations</ConceptLink> (Chapter 9), the{' '}
        <ConceptLink conceptId="clt-standard-error">standard error</ConceptLink> of an average (Chapter 11), the difference
        between an <ConceptLink conceptId="est-estimand">estimand</ConceptLink> and an estimator (Chapter 12), and the{' '}
        <ConceptLink conceptId="inf-confidence-interval">confidence intervals</ConceptLink> and{' '}
        <ConceptLink conceptId="inf-p-value">p-values</ConceptLink> of Chapter 13. Counting the possible assignments uses{' '}
        <ConceptLink conceptId="counting-combinations">combinations</ConceptLink> from Chapter 2.
      </p>
      <p>
        <strong>Notation (following the lecture).</strong> <MathBlock inline math="W_i = 1" /> if unit{' '}
        <MathBlock inline math="i" /> is treated; <MathBlock inline math="Y_i^{obs} = Y_i(W_i)" /> is the outcome we see and{' '}
        <MathBlock inline math="Y_i^{mis} = Y_i(1-W_i)" /> the one we do not. The population has <MathBlock inline math="N" /> units,{' '}
        <MathBlock inline math="N_t" /> treated and <MathBlock inline math="N_c" /> controls; in the worked enumerations we also write{' '}
        <MathBlock inline math="n, n_1, n_0" /> for the same counts. Many texts write <MathBlock inline math="D_i" /> or{' '}
        <MathBlock inline math="T_i" /> for treatment. When assignment and receipt differ (noncompliance), we use{' '}
        <MathBlock inline math="Z_i" /> for the random assignment and <MathBlock inline math="D_i" /> for treatment received, as in Chapter 19.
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
        The lecture opens with everyday causal sentences: a headache got better <em>because</em> she took a pill; she got a good
        job <em>because</em> she went to MIT; she cannot get interviews <em>because</em> of her race. Each sentence quietly refers to
        a counterfactual world, and the exercise is to say which one. For the pill it is clear (the same day without the pill). For
        college it is not (instead of MIT, what: another college, a job, nothing?). For race it is least clear: do we mean changing
        her race, or changing how employers perceive race when they read an application? Causality, in this view, is about what
        would happen if we <em>manipulated</em> a cause. The framework is due to the statistician Donald Rubin; much of social
        science uses structural equation models instead, and it helps to be able to move between the two.
      </p>

      <p>
        Not every important question is causal. Spotting children at risk of dropping out early, so that a school can focus
        help on them, or predicting which advertisement a search user will click, are prediction questions: we need a good
        forecast, not the effect of changing anything (Chapter 22 takes these up).
      </p>

      <p>
        <strong>The headache example.</strong> With two actions (aspirin or not) and a yes/no outcome, a person can be in one of four
        situations: (1) no headache with aspirin, headache without, so aspirin removes the headache; (2) headache either way, no
        effect; (3) no headache either way, no effect; (4) headache with aspirin but not without, so aspirin causes it. The causal
        effect is defined by these pairs of potential outcomes, before anyone looks at data.
      </p>

      <p>
        Let <MathBlock inline math="W_i \in \{0,1\}" /> indicate whether unit <MathBlock inline math="i" /> receives
        the treatment. Let <MathBlock inline math="Y_i(1)" /> be the outcome unit <MathBlock inline math="i" /> would
        have if treated, and <MathBlock inline math="Y_i(0)" /> the outcome it would have if not treated. The
        <strong> individual causal effect</strong> is:
      </p>

      <MathBlock math="\tau_i = Y_i(1) - Y_i(0)" />

      <p>
        Only one of the two potential outcomes is ever observed. The observed outcome is
      </p>

      <MathBlock math="Y_i = W_i\,Y_i(1) + (1 - W_i)\,Y_i(0)" />

      <p>
        This is the <strong>fundamental problem of causal inference</strong>: <MathBlock inline math="\tau_i" /> is
        never directly observed, because one of its two ingredients is always missing. Every method
        in this chapter is a way of replacing the missing potential outcome with a credible stand-in.
        (The phrase is Holland&apos;s, from 1986. Measuring the same person on two dates gives two different units, not both
        potential outcomes of one unit.) In the lecture&apos;s notation, <MathBlock inline math="Y_i^{obs} = Y_i(W_i)" /> is observed and{' '}
        <MathBlock inline math="Y_i^{mis} = Y_i(1-W_i)" /> is missing: causal inference is a missing-data problem, and to fill the gap
        we must know the <strong>assignment mechanism</strong>, the reason some units ended up treated and others not.
      </p>

      <p>
        <strong>Why many units make things harder before they make them easier.</strong> Two colleagues with headaches share an office,
        and each may take aspirin. If one person&apos;s choice could affect the other&apos;s headache, each person has four potential
        outcomes (one for each combination of the two choices), and there are <MathBlock inline math="\binom{4}{2} = 6" /> ways to
        compare them. With more units the number of potential outcomes grows as <MathBlock inline math="2^N" /> per unit, and no amount
        of data could pin them down. The assumption that cuts this back to two outcomes per unit is SUTVA, discussed below.
      </p>

      <Intuition title="a causal effect compares two versions of the same unit">
        <p>
          Think of two parallel worlds that are identical until the moment of treatment. In one the household gets the reminder, in
          the other it does not. The effect is the difference in on-time payment between the two worlds, for that household.
        </p>
        <p>
          Why this definition helps: it forces you to name the counterfactual (the &ldquo;instead of what?&rdquo;) and makes clear that
          what is missing is one cell of a table, so the question becomes how to fill it credibly.
        </p>
        <p>
          Common mistake: treating a before-and-after change in one person as the effect. A headache that is gone two hours after a
          pill might have gone anyway; the &ldquo;before&rdquo; is a different moment, not the missing world.
        </p>
      </Intuition>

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

      {/* ── Selection problem ── */}
      <h2>The Selection Problem</h2>

      <p>
        Suppose we simply compare people who took aspirin with people who did not. The difference in sample means estimates{' '}
        <MathBlock inline math="E[Y_i^{obs}\mid W_i = 1] - E[Y_i^{obs}\mid W_i = 0]" />. Add and subtract the counterfactual mean{' '}
        <MathBlock inline math="E[Y_i(0)\mid W_i=1]" />:
      </p>

      <MathBlock math="\underbrace{E[Y_i(1)\mid W_i=1] - E[Y_i(0)\mid W_i=0]}_{\text{observed difference}} = \underbrace{E[Y_i(1)-Y_i(0)\mid W_i=1]}_{\text{effect on the treated}} + \underbrace{E[Y_i(0)\mid W_i=1] - E[Y_i(0)\mid W_i=0]}_{\text{selection bias}}" />

      <p>
        The selection term compares the untreated outcomes of the two groups. People take pills because their headache is bad, so
        their no-pill outcome is worse; people who go to college differ in many ways from those who do not. The bias vanishes only
        when, without treatment, the two groups would have looked the same on average.
      </p>

      <Intuition title="a naive comparison mixes the effect with who chose treatment">
        <p>
          Hospital patients are sicker than people at home, yet nobody concludes that hospitals make people sick. The comparison is
          dominated by who goes to hospital.
        </p>
        <p>
          Why the decomposition works: adding and subtracting <MathBlock inline math="E[Y_i(0)\mid W_i=1]" /> changes nothing, but splits
          the gap into a piece about the treatment (same people, two worlds) and a piece about the people (two groups, same world).
        </p>
        <p>
          Common mistake: &ldquo;controlling&rdquo; for one or two observed traits and declaring the selection term zero. In the Reading
          Boost Trial below, the attended-versus-not gap is 7.2 points when the true effect is 5: the 2.2-point remainder is selection
          by stronger students, and it hides inside a perfectly ordinary-looking comparison.
        </p>
      </Intuition>

      {/* ── 3. Random assignment ── */}
      <h2>Random Assignment and the Difference in Means</h2>

      <p>
        <em>Intuition.</em> If we could choose who gets treated, we might pick the people who would
        benefit most, and the comparison would be biased. Random assignment removes the choice. Each
        unit&apos;s treatment is decided by a coin-like device that is independent of its potential outcomes,
        so the treated and control groups are, on average, alike in every way except the treatment.
      </p>

      <p>
        In the selection decomposition this is exactly what is needed. Because assignment does not depend on potential outcomes,{' '}
        <MathBlock inline math="E[Y_i(0)\mid W_i=1] = E[Y_i(0)\mid W_i=0]" />, the selection term is zero, and the effect on the
        treated equals the average effect for everyone:
      </p>
      <MathBlock math="E[Y_i^{obs}\mid W_i=1] - E[Y_i^{obs}\mid W_i=0] = E[Y_i(1)-Y_i(0)\mid W_i=1] = E[Y_i(1) - Y_i(0)]." />

      <p>
        Assume <strong>complete randomization</strong>: exactly <MathBlock inline math="n_1" /> of the
        <MathBlock inline math="n" /> units are chosen for treatment, each subset of that size being
        equally likely. The estimator is the <ConceptLink conceptId="exp-random-assignment">difference in means</ConceptLink>:
      </p>

      <MathBlock math="\widehat{\tau} = \frac{1}{n_1}\sum_{i} W_i\,Y_i - \frac{1}{n_0}\sum_{i}(1-W_i)\,Y_i" />

      <p>
        <strong>Derivation of unbiasedness.</strong> Assumptions: (i) the treatment is assigned by a
        known randomization, so <MathBlock inline math="P(W_i = 1) = n_1/n" /> for every unit; (ii) the
        potential outcomes are fixed numbers, not random, for the finite population; (iii) no
        interference between units (stated formally below). Then <MathBlock inline math="E[W_i] = n_1/n" />
        and <MathBlock inline math="E[1 - W_i] = n_0/n" />, where <MathBlock inline math="n_0 = n - n_1" />. Since the
        observed outcome is <MathBlock inline math="W_i Y_i(1) + (1-W_i)Y_i(0)" />:
      </p>

      <MathBlock math="E\Big[\tfrac{1}{n_1}\textstyle\sum_i W_i Y_i(1)\Big] = \tfrac{1}{n_1}\cdot\tfrac{n_1}{n}\textstyle\sum_i Y_i(1) = \bar Y(1)" />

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

      <h3>Types of randomized experiments</h3>

      <ol className="list-decimal list-inside text-sm space-y-1 ml-2">
        <li><strong>Completely randomized:</strong> <MathBlock inline math="N_t" /> of the <MathBlock inline math="N" /> units are drawn at random for treatment.</li>
        <li><strong>Stratified:</strong> units are grouped into blocks by a covariate (for example region or baseline score) and randomized within each block.</li>
        <li><strong>Pairwise:</strong> units are matched into pairs and one unit of each pair is treated (the Reading Boost Trial pairs schools by quality).</li>
        <li><strong>Clustered:</strong> whole groups (classrooms, schools, villages) are assigned together.</li>
      </ol>

      <p>
        The unbiasedness result holds for every type, because in each one the assignment is independent of the potential outcomes
        (in a stratified design with unequal shares, within each stratum; problem 7 shows what goes wrong if strata are then pooled
        naively). Designs differ in precision and practicality: stratifying and pairing remove chance imbalance on the blocking
        variable and lower the variance; clustering is often forced by logistics or by spillovers but raises the variance (the design effect of
        Chapter 11, and Chapter 20).
      </p>

      <ExpandableReading title="Deep dive: designing experiments for the lecture's three causal questions">
        <p>
          <strong>Aspirin.</strong> The textbook medical trial: randomize individuals, completely at random, to pill or placebo.
        </p>
        <p className="mt-2">
          <strong>College.</strong> We cannot assign college: some people would never go and some would always go. What we can randomize is
          an <em>encouragement</em>, such as a scholarship that makes some people more likely to enrol. The scholarship lottery is a
          simple randomized experiment, but its effect is the effect of the scholarship, not of college. Getting from one to the other
          is the logic of the Wald ratio below and of instrumental variables in Chapter 19.
        </p>
        <p className="mt-2">
          <strong>Race and jobs.</strong> First sharpen the question: is it that some groups are disadvantaged in general, or that
          employers discriminate between otherwise identical applicants? The second can be tested by manipulating the{' '}
          <em>perception</em> of race and nothing else. Audit studies send pairs of trained actors with matched characteristics who
          differ in race; resume (correspondence) studies send identical CVs that differ only in how distinctively the name signals
          race. A resume study in which names are randomized within matched sets of CVs can be analysed as a stratified experiment.
        </p>
      </ExpandableReading>

      {/* ── Neyman analysis ── */}
      <h2>Analyzing a Completely Randomized Experiment</h2>

      <p>
        With <MathBlock inline math="N_t" /> treated and <MathBlock inline math="N_c" /> control units, the natural estimator is the
        difference in sample means, <MathBlock inline math="\hat\tau = \bar Y_t^{obs} - \bar Y_c^{obs}" />, unbiased for the average
        treatment effect as shown above. Treating the two group means as independent, the variance of a difference is the sum of the
        variances, giving the <strong>Neyman variance</strong> and its estimate:
      </p>

      <MathBlock math="V(\hat\tau) = \frac{S_c^2}{N_c} + \frac{S_t^2}{N_t}, \qquad \hat V = \frac{s_c^2}{N_c} + \frac{s_t^2}{N_t}, \quad s_c^2 = \frac{1}{N_c-1}\sum_{i:W_i=0}\big(Y_i^{obs} - \bar Y_c^{obs}\big)^2," />

      <p>
        with <MathBlock inline math="s_t^2" /> defined in the same way for the treated. Everything from Chapter 13 then applies. A{' '}
        <MathBlock inline math="1-\alpha" /> interval is <MathBlock inline math="\hat\tau \pm t_{crit}\sqrt{\hat V}" />, taking{' '}
        <MathBlock inline math="t_{crit}" /> from a t table in small samples and from the normal in large ones (1.645 for{' '}
        <MathBlock inline math="\alpha = 0.1" />, 1.96 for <MathBlock inline math="\alpha = 0.05" />). To test{' '}
        <MathBlock inline math="H_0: \frac{1}{N}\sum_i (Y_i(1) - Y_i(0)) = 0" /> against a non-zero average effect, use{' '}
        <MathBlock inline math="t = \hat\tau/\sqrt{\hat V}" />, with two-sided p-value <MathBlock inline math="2(1-\Phi(|t|))" /> under the
        normal approximation. Problem 2 below works one through by hand. Lecture 15 also returns to power calculations for
        experiments; this book derives the sample-size formula in Chapter 13 and extends it to clustered and stratified designs in
        Chapter 20.
      </p>

      <p>
        <strong>Reading a published table.</strong> The lecture applies this to the Oregon Health Insurance Experiment, in which Oregon,
        unable to afford a full Medicaid expansion before the Affordable Care Act, allocated places by lottery, and a team led by Amy
        Finkelstein followed winners and losers. Such tables report, for each outcome, the control mean and the coefficient on a
        lottery-winner dummy with its standard error in parentheses. Three skills follow directly: an interval is coefficient{' '}
        <MathBlock inline math="\pm" /> 1.96 standard errors; a test at 10% compares coefficient over standard error with 1.645; and the
        treatment-group mean is the control mean plus the coefficient. Problem 5 practises all three on a synthetic table. Keep in
        mind that the coefficient is the effect of <em>winning</em> the lottery, an intent-to-treat effect.
      </p>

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

      <RunningCase dataset="rct" title="The Reading Boost Trial: balance, the ITT and attrition">
        <p>
          Thirty of 60 schools (matched in pairs by quality) were randomly assigned to offer tutoring. <strong>Balance:</strong> baseline
          scores average {S.rct.baselineMean.treated} in offer schools and {S.rct.baselineMean.control} in control schools, a gap of{' '}
          {(S.rct.baselineMean.treated - S.rct.baselineMean.control).toFixed(2)} points against a standard error of about 1.06 when
          schools are the unit: an ordinary chance difference.
        </p>
        <p>
          <strong>ITT:</strong> among students with an endline score, offer schools score {S.rct.ittObserved} points higher, with a
          school-clustered standard error of {S.rct.ittSeCluster} (Chapter 13 explains why clustering matters here; the student-level
          Neyman formula gives {S.rct.ittSeNaive}, far too small).
        </p>
        <p>
          <strong>Attrition:</strong> {(100 * S.rct.attrition.treated).toFixed(1)}% of students in offer schools left the study,
          against {(100 * S.rct.attrition.control).toFixed(1)}% in control schools, and in offer schools 20.6% of students with
          baseline below 45 left, against 8.1% of the rest. The stayers in offer schools started at {S.rct.attrition.baselineOfStayersTreated},
          those in control schools at {S.rct.attrition.baselineOfStayersControl}. So the stayers are no longer a randomized comparison:
          weak treated students are missing. What the synthetic design lets us see, and a real analyst never could, is the ITT using
          everyone&apos;s endline: {S.rct.ittNoAttrition}. The observed {S.rct.ittObserved} overstates it by{' '}
          {(S.rct.ittObserved - S.rct.ittNoAttrition).toFixed(2)} points. What the data alone can show is the warning sign: unequal
          attrition and unequal baselines among stayers.
        </p>
      </RunningCase>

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

      <Intuition title="the ITT is diluted by the people the offer did not move">
        <p>
          If a gym membership is offered to 100 people and only 70 more of them start going than in the comparison group, any fitness
          gain from the offer is spread over all 100. The ITT is the average over the whole offered group; dividing by 0.70 undoes
          the dilution.
        </p>
        <p>
          Why it works: under exclusion, people whose attendance the offer did not change have the same outcome in both arms, so the
          entire ITT comes from compliers, a share 0.70 of the population. ITT = 0.70 &times; complier effect.
        </p>
        <p>
          Common mistake: comparing those who took the treatment with those who did not (the &ldquo;as-treated&rdquo; comparison). That
          throws away the randomization and brings back selection bias, as the attended-versus-not gap in the running case shows.
        </p>
      </Intuition>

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
        interference, so that <MathBlock inline math="Y_i" /> depends only on <MathBlock inline math="W_i" />.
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

      <p>
        The lecture&apos;s two examples of failure are immunization (my vaccination protects you) and help with job applications for
        the unemployed (if coached applicants take jobs that others would have got, the uncoached are harmed, so the control group no
        longer shows the world without the programme). Problem 6 puts numbers on the second one. In the headache example, by contrast,
        SUTVA is natural: one colleague&apos;s aspirin does not cure the other&apos;s headache, and each person is back to two potential
        outcomes.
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

      <h3>Fisher&apos;s view of uncertainty</h3>

      <p>
        This is a different source of uncertainty from the rest of the course. Elsewhere, uncertainty comes from drawing a sample from
        a population. Here we may have the whole population (every user of a platform, every resident in a national register), and the
        uncertainty comes from the assignment: each unit shows only one of its two potential outcomes, so a different draw of the
        assignment would have produced a different estimate. Fisher asked the cleanest version of the question: can we reject that
        the treatment had <em>no effect on anyone</em>, <MathBlock inline math="H_0: Y_i(0) = Y_i(1)" /> for all{' '}
        <MathBlock inline math="i" />? That sharp null is much stronger than &ldquo;the average effect is zero&rdquo; (which allows
        positive and negative effects that cancel), and its strength is what makes it useful: it fills in every missing potential
        outcome, so for any statistic, for example <MathBlock inline math="|T^{ave}| = |\bar Y_t^{obs} - \bar Y_c^{obs}|" />, we can
        compute its whole distribution over assignments and the exact p-value{' '}
        <MathBlock inline math="p = \Pr\big(|T^{ave}(W, Y^{obs})| \ge |T^{ave}(W^{obs}, Y^{obs})|\big)" />.
      </p>

      <p>
        The lecture&apos;s illustration (from Imbens and Rubin) is a study in which children with a cough were randomly given honey or
        nothing, with cough severity scored the next night. Using just six children, three treated, there are 20 possible
        assignments; filling in the missing outcomes under the sharp null and recomputing the difference for each, 16 of the 20 are
        at least as large in absolute value as the observed one, so the exact p-value is 0.8. Our own six-unit example in problem 3
        gives 0.10.
      </p>

      <Intuition title="randomization inference asks whether the real assignment looks special">
        <p>
          Shuffle the treatment labels many times while keeping every outcome where it is. If the treatment did nothing, the real
          labelling is just one shuffle among many, and its difference in means should look typical.
        </p>
        <p>
          Why it is valid: under the sharp null the outcomes do not depend on the labels, and the labels were drawn by a known random
          device, so the shuffles reproduce exactly the distribution the statistic would have had.
        </p>
        <p>
          Common mistake: reading a small p-value as rejecting &ldquo;zero average effect&rdquo;. It rejects &ldquo;no effect for
          anyone&rdquo;; and with few units even a perfect split cannot give a small p-value (the minimum is 2/6 with four units,
          2/20 with six).
        </p>
      </Intuition>

      <ExpandableReading title="Deep dive: simulation-based p-values and their Monte Carlo error">
        <p>
          With <MathBlock inline math="N" /> units and <MathBlock inline math="k" /> treated there are{' '}
          <MathBlock inline math="\binom{N}{k}" /> assignments, far too many to list for a real study. Instead, draw assignments at
          random, compute the statistic for each, and report the share at least as extreme as the observed one. The estimated p-value
          is a proportion from <MathBlock inline math="B" /> independent draws, so its standard error is{' '}
          <MathBlock inline math="\sqrt{p(1-p)/B}" />: at <MathBlock inline math="p = 0.04" />, about 0.006 with 1,000 draws and 0.002 with
          10,000. The lecture shows the honey study with its full sample of 72 children: the estimated p-value moves around with 100
          draws and settles near 0.04 by 10,000. Report the number of draws, and raise it until the Monte Carlo error is small next to
          the distance from your significance threshold.
        </p>
      </ExpandableReading>

      <RunningCase dataset="rct" title="The Reading Boost Trial: who attends, the first stage, and a permutation test">
        <p>
          <strong>Selection.</strong> Students who attended tutoring score {S.rct.naiveAttendVsNot} points above those who did not. The
          designers set the effect of attending to {S.rct.trueDgp.effectOfAttending} for everyone, so the selection decomposition
          is exact here: {S.rct.naiveAttendVsNot} = {S.rct.trueDgp.effectOfAttending} + {(S.rct.naiveAttendVsNot - S.rct.trueDgp.effectOfAttending).toFixed(3)}.
          In offer schools, attenders started at 52.3 on the baseline test and non-attenders at 45.6: stronger students chose to come.
        </p>
        <p>
          <strong>First stage.</strong> Attendance was {(100 * S.rct.attendance.treated).toFixed(1)}% in offer schools and{' '}
          {(100 * S.rct.attendance.control).toFixed(1)}% in control schools, a first stage of {S.rct.firstStage} ({S.rct.firstStageObserved}{' '}
          among students with an endline score). Dividing the observed ITT by it gives a Wald ratio of {S.rct.wald}, above the true 5
          because of the differential attrition in the previous running case.
        </p>
        <p>
          <strong>Permutation test respecting the pairs.</strong> Under the sharp null, which school in each of the 30 pairs was treated
          is the only random element. The mean within-pair difference in school mean scores is 3.59, and 29 of the 30 differences are
          positive. In 100,000 random re-assignments (flipping each pair with probability one half, seeded), none produced a difference
          that large, so the p-value is below about 0.00003. This rejects &ldquo;no effect on anyone&rdquo;; it does not repair the
          attrition problem, because the test takes the observed stayers as given.
        </p>
      </RunningCase>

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
