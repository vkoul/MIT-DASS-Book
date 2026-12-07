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

export default function Ch19() {
  return (
    <ChapterLayout title="Endogeneity and Instrumental Variables" subtitle="Module 19">

      {/* ── Independence notice ── */}
      <div className="bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 p-4 rounded-r-lg text-sm">
        <p className="text-amber-800 dark:text-amber-200">
          Independently authored, not endorsed by MIT. This chapter now follows the topics and
          notation of lecture 21 (endogeneity and instrumental variables): the outcome{' '}
          <MathBlock inline math="Y_i" />, the endogenous treatment <MathBlock inline math="A_i" />,
          the instrument <MathBlock inline math="Z_i" />, the Wald estimate and two-stage least squares.
          The lecture&apos;s examples are described in our own words; the slides are not reproduced.
        </p>
      </div>

      {/* ── Learning Objectives ── */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-r-lg mt-6">
        <h3 className="font-semibold text-blue-800 dark:text-blue-200">Learning Objectives</h3>
        <ul className="list-disc list-inside text-sm text-blue-700 dark:text-blue-300 mt-2 space-y-1">
          <li>Compute the probability limit of the OLS slope when the regressor and the error have a known covariance</li>
          <li>Compute an instrumental variable (IV) slope from sample covariances, and name the relevance and exclusion conditions it needs</li>
          <li>Carry out a two-stage least squares (2SLS) calculation by hand with one instrument, and show that it equals the IV ratio</li>
          <li>Compute a first-stage F statistic and decide whether an instrument is weak</li>
          <li>Explain what an IV estimate identifies when the effect differs across people (a local average treatment effect)</li>
          <li>Derive the Wald estimate from a randomized instrument, and state the three conditions that make an instrument valid</li>
        </ul>
      </div>

      <ChapterBridge
        builtOn={[
          { to: '/ch14', label: 'Ch 14: Causality and randomized experiments', why: 'The ITT and the take-up gap from an experiment are the numerator and denominator of the Wald estimate.' },
          { to: '/ch17', label: 'Ch 17: Regression inference and OVB', why: 'Omitted variable bias is the most common reason a regressor is endogenous, and IV is one way around it.' },
          { to: '/ch18', label: 'Ch 18: Regression discontinuity', why: 'A fuzzy discontinuity is an instrument: the cutoff shifts take-up, and the jump ratio is a Wald estimate.' },
        ]}
        leadsTo={[
          { to: '/ch20', label: 'Ch 20: Experimental design', why: 'Encouragement designs are built to be analysed with IV, and their power depends on the first stage.' },
        ]}
      />

      {/* ── Prerequisites ── */}
      <h2>Prerequisites</h2>
      <p>
        You should be comfortable with sample covariances and regression slopes, the idea of an
        estimator as a rule applied to data, and the notion of a probability limit. Chapters 1 to 10
        cover these. The habit of looking at scatterplots before fitting a line, from
        {' '}<ConceptLink conceptId="exploratory-data-analysis">exploratory data analysis</ConceptLink>{' '}
        in Chapter 5, will help you see when two variables move together for reasons other than the
        one we want to measure.
      </p>

      {/* ── 1. Research question ── */}
      <h2>A Question That Comparing Groups Cannot Answer</h2>
      <p>
        <strong>Research question.</strong> Does one more year of schooling raise a person&apos;s
        wage? Suppose we collect data on wages and years of schooling for many workers and fit a
        straight line. The slope looks positive. Does that slope tell us what a single worker
        would gain from one more year?
      </p>

      <div className="bg-violet-50 dark:bg-violet-900/20 border border-violet-200 dark:border-violet-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-violet-800 dark:text-violet-200">Prediction prompt</p>
        <p className="text-sm mt-2">
          Before reading on, write down one sentence. Suppose a worker&apos;s underlying ability
          raises both their schooling and their wage. Do you expect the regression slope of wage on
          schooling to be larger or smaller than the effect of schooling on wage for a typical
          worker? Say why in one line. We will check your answer in Section 2.
        </p>
      </div>

      <p>
        The purpose of this chapter is to separate two things that are easy to blur together. The
        <strong> estimand</strong> is the quantity we want to know. The <strong>estimator</strong>
        {' '}is the formula we apply to data. The <strong>estimate</strong> is the number that comes
        out for one particular sample. For the schooling question, the estimand is the causal
        slope <MathBlock inline math="\beta_1" /> in the model below, and the estimator is ordinary
        least squares (OLS) or, as we will see, something else. Estimators are judged by what they
        converge to, so we must fix the estimand first.
      </p>

      {/* ── 2. Intuition and model ── */}
      <h2>Intuition: When the Regressor Is Tangled with the Error</h2>
      <p>
        Write the structural relationship as a line plus an unobserved term:
      </p>
      <MathBlock math="y_i = \beta_0 + \beta_1 x_i + u_i" />
      <p>
        Here <MathBlock inline math="y_i" /> is the wage, <MathBlock inline math="x_i" /> the
        years of schooling, and <MathBlock inline math="u_i" /> everything else that affects the
        wage, including ability. The estimand <MathBlock inline math="\beta_1" /> is the change in
        the wage from a one-unit change in <MathBlock inline math="x" />, holding the rest of
        <MathBlock inline math="u" /> fixed. OLS works well if <MathBlock inline math="x" /> is
        unrelated to <MathBlock inline math="u" />. If ability raises both schooling and wages,
        then <MathBlock inline math="x" /> and <MathBlock inline math="u" /> move together. The
        regression then attributes part of ability&apos;s effect to schooling. This is the problem
        of <strong>endogeneity</strong>: the regressor is correlated with the error.
      </p>

      <p>
        Assumptions for the model in this section, stated explicitly:
      </p>
      <ul className="list-disc list-inside text-sm space-y-1">
        <li>(A1) The linear model above holds, and <MathBlock inline math="\beta_1" /> is the estimand.</li>
        <li>(A2) The observations are an independent and identically distributed random sample.</li>
        <li>(A3) <MathBlock inline math="\operatorname{Var}(x) \neq 0" />, so the slope is defined.</li>
        <li>(A4) Finite second moments, so the law of large numbers applies to sample averages.</li>
        <li>(A5) Endogeneity is <em>allowed</em> in this section: <MathBlock inline math="\operatorname{Cov}(x,u)" /> need not be zero.</li>
      </ul>

      {/* ── 3. OLS probability limit ── */}
      <h2>Why OLS Fails: The Probability Limit</h2>
      <p>
        The OLS slope is the sample covariance of <MathBlock inline math="x" /> and{' '}
        <MathBlock inline math="y" /> divided by the sample variance of <MathBlock inline math="x" />.
        Substitute the model for <MathBlock inline math="y" />:
      </p>
      <MathBlock math="\hat\beta_1 = \frac{\sum_i (x_i-\bar x)(y_i-\bar y)}{\sum_i (x_i-\bar x)^2} = \frac{\sum_i (x_i-\bar x)(\beta_1 (x_i-\bar x) + u_i - \bar u)}{\sum_i (x_i-\bar x)^2}" />
      <p>
        The first term in the numerator reduces to <MathBlock inline math="\beta_1" /> times the
        denominator, so
      </p>
      <MathBlock math="\hat\beta_1 = \beta_1 + \frac{\sum_i (x_i-\bar x)(u_i-\bar u)}{\sum_i (x_i-\bar x)^2}" />
      <p>
        Divide the numerator and denominator by <MathBlock inline math="n" />. Under (A2) to (A4),
        the sample averages converge to their population counterparts, so
      </p>
      <MathBlock math="\operatorname{plim}\,\hat\beta_1 = \beta_1 + \frac{\operatorname{Cov}(x,u)}{\operatorname{Var}(x)}" />
      <p>
        This is the central formula of the chapter. It says that OLS is consistent for the causal
        slope only if <MathBlock inline math="\operatorname{Cov}(x,u)=0" />. The second term is the
        <strong> endogeneity bias</strong>.
      </p>

      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-2">
          Worked example (hypothetical numbers, not an empirical finding)
        </p>
        <p className="text-sm">
          Let <MathBlock inline math="\beta_1 = 2" />, <MathBlock inline math="\operatorname{Var}(x) = 4" />,
          and <MathBlock inline math="\operatorname{Cov}(x,u) = 1" />. Then:
        </p>
        <ul className="list-disc list-inside text-sm space-y-1 mt-2 ml-2">
          <li>Bias term: <MathBlock inline math="\operatorname{Cov}(x,u)/\operatorname{Var}(x) = 1/4 = 0.25" /></li>
          <li>Probability limit: <MathBlock inline math="2 + 0.25 = 2.25" /></li>
        </ul>
        <p className="text-sm mt-3">
          OLS converges to 2.25, not 2. Because the covariance is positive, OLS overstates the
          effect. This answers the prediction prompt: if ability raises both schooling and wages,
          the schooling slope picks up part of the ability effect, so it is typically larger than the
          causal effect.
        </p>
      </div>

      <h3>Other sources of endogeneity</h3>
      <p>
        <strong>Omitted variables</strong> are the case above: a relevant factor sits in
        <MathBlock inline math="u" /> and is correlated with <MathBlock inline math="x" />.{' '}
        <strong>Classical measurement error</strong> is a second source. Suppose the true regressor
        <MathBlock inline math="x^*" /> is observed with noise, <MathBlock inline math="x = x^* + e" />,
        and <MathBlock inline math="y = \beta_1 x^* + \varepsilon" /> with <MathBlock inline math="\varepsilon" />
        uncorrelated with everything. Rewrite the model in terms of the observed <MathBlock inline math="x" />:
        <MathBlock math="y = \beta_1 x + (\varepsilon - \beta_1 e)" />
        The composite error contains <MathBlock inline math="-\beta_1 e" />, and{' '}
        <MathBlock inline math="\operatorname{Cov}(x, \varepsilon - \beta_1 e) = -\beta_1 \operatorname{Var}(e)" />.
        Applying the formula above gives
        <MathBlock math="\operatorname{plim}\,\hat\beta_1 = \beta_1 \frac{\operatorname{Var}(x^*)}{\operatorname{Var}(x^*)+\operatorname{Var}(e)}" />
        so the slope is attenuated toward zero. With <MathBlock inline math="\operatorname{Var}(x^*)=4" />,
        <MathBlock inline math="\operatorname{Var}(e)=1" />, and <MathBlock inline math="\beta_1=2" />:
        the factor is <MathBlock inline math="4/5 = 0.8" />, so the limit is <MathBlock inline math="1.6" />.
        Simultaneity, where <MathBlock inline math="y" /> also causes <MathBlock inline math="x" />, is a third source.
      </p>

      <Intuition title="the regression slope gives credit to whatever travels with x">
        <p>
          <strong>Plain words.</strong> OLS cannot tell schooling apart from the ability that comes with it, so it credits
          schooling with both.
        </p>
        <p>
          <strong>Picture.</strong> Plot wages against schooling and colour each point by ability. High-ability workers sit
          in the upper right. The fitted line is steep partly because of the colour pattern, not only because of schooling.
        </p>
        <p>
          <strong>Why it works.</strong> The key step is substituting the model into the slope formula: the numerator
          splits into <MathBlock inline math="\beta_1 \operatorname{Var}(x)" /> plus{' '}
          <MathBlock inline math="\operatorname{Cov}(x,u)" />, and only the first piece is the effect.
        </p>
        <p>
          <strong>Common mistake.</strong> &ldquo;A large sample fixes the bias.&rdquo; It does not: with{' '}
          <MathBlock inline math="\operatorname{Cov}(x,u)/\operatorname{Var}(x) = 0.25" />, OLS converges to 2.25 however
          many observations you collect. More data make it precisely wrong (OLS is not{' '}
          <ConceptLink conceptId="est-consistency">consistent</ConceptLink> here).
        </p>
      </Intuition>

      <h3>When control variables will not do it</h3>
      <p>
        The lecture opens from the regression <MathBlock inline math="Y_i = \beta_0 + \beta_1 X_{i1} + \beta_2 X_{i2} + \varepsilon_i" />.
        Earlier chapters tried to get at causality by controlling for the right variables{' '}
        <MathBlock inline math="X_{i2}" /> (the <ConceptLink conceptId="reg-omitted-variable-bias">omitted variable bias</ConceptLink>{' '}
        logic of Chapter 17), by difference-in-differences, or by a regression discontinuity. Sometimes none of these works:
        the needed controls are not measured, or the outcome itself plausibly affects the regressor. The lecture uses the word
        <strong> endogeneity</strong> for this mutual relationship, when a reasonable case can be made in either direction. Its
        examples: democracy and growth (does democracy raise growth, or do richer countries democratize?), health and exercise
        (exercise improves health, but healthy people exercise more), crossword puzzles and cognitive decline (puzzles may
        protect the mind, or people in decline stop doing them), and prices and quantities (each is determined jointly by
        supply and demand).
      </p>
      <p>
        Its running question is the benefit of education. Education correlates with knowledge, earnings, fertility and health,
        but we cannot randomly assign years of school, because schooling is bound up with everything else about a person. What
        we <em>can</em> randomize is a program that makes some people more likely to get education, such as a scholarship. If
        the program has no direct effect on earnings, any effect it has on earnings must run through education. That is the
        idea of an instrument.
      </p>

      {/* ── 4. Instrument ── */}
      <h2>The Instrument: Relevance, Exclusion, and Independence</h2>
      <p>
        An <strong>instrument</strong> is a variable <MathBlock inline math="z" /> that moves
        <MathBlock inline math="x" /> but affects <MathBlock inline math="y" /> only through
        <MathBlock inline math="x" />. A typical example is a rule that changes schooling for
        reasons unrelated to ability. The conditions are:
      </p>
      <ul className="list-disc list-inside text-sm space-y-1">
        <li>
          <strong>Relevance:</strong> <MathBlock inline math="\operatorname{Cov}(z,x) \neq 0" />. The
          instrument must move the regressor. This part can be checked in data.
        </li>
        <li>
          <strong>Exclusion:</strong> <MathBlock inline math="\operatorname{Cov}(z,u) = 0" />. The
          instrument is uncorrelated with the structural error. This is an assumption, not a test
          result.
        </li>
        <li>
          <strong>Independence (as good as random):</strong> the variation in <MathBlock inline math="z" />
          comes from a source unrelated to the omitted factors. In practice this is the argument
          that supports exclusion.
        </li>
      </ul>

      <p>
        Derivation. Take the covariance of <MathBlock inline math="z" /> with the structural equation:
      </p>
      <MathBlock math="\operatorname{Cov}(z,y) = \beta_1 \operatorname{Cov}(z,x) + \operatorname{Cov}(z,u) = \beta_1 \operatorname{Cov}(z,x)" />
      <p>
        Under exclusion, the last term is zero. Dividing by <MathBlock inline math="\operatorname{Cov}(z,x)" />,
        which is nonzero by relevance, gives the population identity
      </p>
      <MathBlock math="\beta_1 = \frac{\operatorname{Cov}(z,y)}{\operatorname{Cov}(z,x)}" />
      <p>
        The IV estimator replaces each covariance with its sample version: <MathBlock inline math="\hat\beta_{IV} = S_{zy}/S_{zx}" />,
        where <MathBlock inline math="S_{zy} = \sum_i (z_i-\bar z)(y_i-\bar y)" /> and
        <MathBlock inline math="S_{zx} = \sum_i (z_i-\bar z)(x_i-\bar x)" />. The common factor of
        <MathBlock inline math="n" /> cancels, so the ratio of sums is the same as the ratio of covariances.
      </p>

      <Intuition title="use only the part of x that the instrument moves">
        <p>
          <strong>Plain words.</strong> The instrument nudges schooling for reasons unrelated to ability; IV measures how
          much wages move per unit of that nudge.
        </p>
        <p>
          <strong>Picture.</strong> Workers who grew up far from a college get a bit less schooling, for reasons that have
          nothing to do with their ability. If they also earn less, and distance has no other route to wages, the wage gap
          per year of schooling lost is the effect of schooling.
        </p>
        <p>
          <strong>Why it works.</strong> Taking the covariance with <MathBlock inline math="z" /> kills the error term,
          because exclusion sets <MathBlock inline math="\operatorname{Cov}(z,u) = 0" />; what remains is{' '}
          <MathBlock inline math="\beta_1" /> times <MathBlock inline math="\operatorname{Cov}(z,x)" />.
        </p>
        <p>
          <strong>Common mistake.</strong> Treating a strong correlation between <MathBlock inline math="z" /> and{' '}
          <MathBlock inline math="x" /> as evidence of validity. Parents&apos; education predicts schooling very well but
          also affects wages through networks and ability, so it fails exclusion however strong the first stage.
        </p>
      </Intuition>

      {/* ── Lecture notation: random assignment as an instrument ── */}
      <h2>Random Assignment as an Instrument: the Wald Estimate</h2>
      <p>
        The lecture states IV in the language of experiments. Its notation, which we use from here on, is
      </p>
      <MathBlock math="Y_i = \alpha + \beta A_i + \varepsilon_i" />
      <p>
        where <MathBlock inline math="A_i" /> is a binary treatment (whether person <MathBlock inline math="i" /> goes to
        secondary school), <MathBlock inline math="Y_i" /> is the outcome (earnings or a cognitive test score), and{' '}
        <MathBlock inline math="Z_i" /> is 1 if the person was randomly offered the program. Compared with the first half of
        this chapter, <MathBlock inline math="A_i" /> plays the role of <MathBlock inline math="x" />,{' '}
        <MathBlock inline math="\beta" /> the role of <MathBlock inline math="\beta_1" />, and{' '}
        <MathBlock inline math="\varepsilon_i" /> the role of <MathBlock inline math="u" />. Other texts often write{' '}
        <MathBlock inline math="D_i" /> for the treatment. The formulation assumes the effect{' '}
        <MathBlock inline math="\beta" /> is the same for everyone; we relax that below.
      </p>
      <p>
        Two differences can be measured directly. The effect of the offer on participation is the{' '}
        <strong>first stage</strong>, and the effect of the offer on the outcome is the <strong>reduced form</strong>:
      </p>
      <MathBlock math="\text{(1) } E[A_i \mid Z_i=1]-E[A_i \mid Z_i=0], \qquad \text{(2) } E[Y_i \mid Z_i=1]-E[Y_i \mid Z_i=0]" />
      <p>
        Take expectations of the model in each arm: <MathBlock inline math="E[Y_i \mid Z_i=z] = \alpha + \beta E[A_i \mid Z_i=z] + E[\varepsilon_i \mid Z_i=z]" />.
        Subtracting the two arms gives
      </p>
      <MathBlock math="E[Y_i \mid Z_i=1]-E[Y_i \mid Z_i=0] = \beta\big(E[A_i \mid Z_i=1]-E[A_i \mid Z_i=0]\big) + \big(E[\varepsilon_i \mid Z_i=1]-E[\varepsilon_i \mid Z_i=0]\big)" />
      <p>
        If the last bracket is zero, divide by the first stage to obtain the <strong>Wald estimate</strong>, the reduced form
        over the first stage:
      </p>
      <MathBlock math="\hat\beta = \frac{E[Y_i \mid Z_i=1]-E[Y_i \mid Z_i=0]}{E[A_i \mid Z_i=1]-E[A_i \mid Z_i=0]}" />
      <p>
        with sample means in place of expectations. It is the simplest IV estimator: with a binary{' '}
        <MathBlock inline math="Z_i" />, <MathBlock inline math="\operatorname{Cov}(Z,Y)/\operatorname{Cov}(Z,A)" /> is exactly
        this ratio of differences. The numerator is the <ConceptLink conceptId="exp-itt">intent-to-treat effect</ConceptLink>{' '}
        of Chapter 14.
      </p>

      <h3>Three conditions for a good instrument</h3>
      <ol className="list-decimal list-inside text-sm space-y-1">
        <li>
          <strong>First stage:</strong> <MathBlock inline math="Z" /> affects <MathBlock inline math="A" />, so the
          denominator is not zero. Checkable in data.
        </li>
        <li>
          <strong>Random, or as good as random:</strong> so the reduced form is the causal effect of{' '}
          <MathBlock inline math="Z" /> on <MathBlock inline math="Y" />. Guaranteed when <MathBlock inline math="Z" /> is a{' '}
          <ConceptLink conceptId="exp-random-assignment">randomized assignment</ConceptLink>; otherwise it must be argued and
          checked (for example with balance tests).
        </li>
        <li>
          <strong>Exclusion restriction:</strong> <MathBlock inline math="Z" /> has no direct effect on{' '}
          <MathBlock inline math="Y" />, only an effect through <MathBlock inline math="A" />. It must be argued case by case
          and cannot be tested. The lecture stresses that it often fails even when the first stage is strong.
        </li>
      </ol>
      <p className="text-sm mt-2">
        Conditions 2 and 3 together make the bracket <MathBlock inline math="E[\varepsilon_i \mid Z_i=1]-E[\varepsilon_i \mid Z_i=0]" />{' '}
        zero. In the covariance notation above, they are the exclusion condition <MathBlock inline math="\operatorname{Cov}(z,u)=0" />.
      </p>

      <h3>The lecture&apos;s example: a randomized secondary-school scholarship</h3>
      <p>
        The lecture&apos;s example is a randomized evaluation in Ghana (Duflo, Dupas and Kremer), in which scholarships were
        randomly offered to students who had qualified for senior high school but had not enrolled. The offer is{' '}
        <MathBlock inline math="Z_i" />. As described in the lecture, it raised the share who ever enrolled by roughly a third
        (about 33 percentage points for girls and 36 for boys). The lecture then asks the reader to compute a Wald estimate
        for cognitive test scores: the scholarship raised scores by about 0.185 standard deviations for women and 0.125 for
        men, and raised schooling by about 1.23 and 1.12 years. The ratios are about 0.185/1.227 ≈ 0.15 and 0.125/1.115 ≈ 0.11
        standard deviations per year of schooling. These are the lecture&apos;s numbers, reported here only to illustrate
        the arithmetic; the same division can be applied to earnings, where the reduced form is small and imprecise. The
        lecture also asks the key exclusion question: could the scholarship itself, apart from the schooling it buys, change
        test scores (for example by raising motivation)?
      </p>

      <h3>Why the exclusion restriction matters so much</h3>
      <p>
        Suppose the instrument has a small direct effect <MathBlock inline math="\delta" />:{' '}
        <MathBlock inline math="Y_i = \alpha + \beta A_i + \delta Z_i + \varepsilon_i" />. Then the reduced form is{' '}
        <MathBlock inline math="\beta \pi + \delta" />, where <MathBlock inline math="\pi" /> is the first stage, and
      </p>
      <MathBlock math="\text{Wald} = \beta + \frac{\delta}{\pi}" />
      <p>
        Any bias in the reduced form is divided by the first stage, so it is blown up when the first stage is small. With{' '}
        <MathBlock inline math="\pi = 0.2" />, a direct effect of 0.03 becomes a bias of 0.15. The lecture asks the reader to
        judge three proposed instruments, some valid and some not:
      </p>
      <ul className="list-disc list-inside text-sm space-y-1">
        <li>
          <strong>Doctors randomly asked to remind patients about flu shots</strong>, as an instrument for getting a flu shot
          when studying sick days. Doubtful: a doctor who talks about flu season may also give other advice (hand washing,
          staying home), a direct route to sick days.
        </li>
        <li>
          <strong>Oversubscribed charter schools that admit applicants by lottery</strong>, as an instrument for attending the
          charter school. Usually defended as valid among applicants: winning the lottery plausibly matters only through
          attendance.
        </li>
        <li>
          <strong>Schools randomly assigned to deworming</strong>, with being in a treatment school used as an instrument for
          being dewormed oneself. Invalid for that purpose: worms are contagious, so an untreated child in a treated school
          benefits from classmates&apos; treatment. The school assignment affects health through a route other than one&apos;s
          own pill, which violates exclusion (and is a failure of <ConceptLink conceptId="exp-sutva">SUTVA</ConceptLink>).
        </li>
      </ul>

      {/* ── 5. Worked example ── */}
      <h2>Worked Example: Five Hypothetical Observations</h2>
      <p>
        <strong>Estimand:</strong> the causal slope <MathBlock inline math="\beta_1" />.{' '}
        <strong>Estimators:</strong> OLS and IV. <strong>Estimates:</strong> the numbers below. The
        data are invented for arithmetic practice. They do not describe any real population.
      </p>
      <p>Take five observations of an instrument <MathBlock inline math="z" />, a regressor <MathBlock inline math="x" />, and an outcome <MathBlock inline math="y" />:</p>
      <ul className="list-disc list-inside text-sm space-y-1">
        <li>z = 1, 2, 3, 4, 5</li>
        <li>x = 2, 3, 5, 5, 7</li>
        <li>y = 3, 6, 6, 9, 11</li>
      </ul>
      <p className="mt-2">
        Step 1, means. <MathBlock inline math="\bar z = 15/5 = 3" />,{' '}
        <MathBlock inline math="\bar x = 22/5 = 4.4" />, <MathBlock inline math="\bar y = 35/5 = 7" />.
      </p>
      <p>
        Step 2, deviations. The deviations of z from 3 are <MathBlock inline math="-2, -1, 0, 1, 2" />.
        The deviations of x from 4.4 are <MathBlock inline math="-2.4, -1.4, 0.6, 0.6, 2.6" />.
        The deviations of y from 7 are <MathBlock inline math="-4, -1, -1, 2, 4" />.
      </p>
      <p>
        Step 3, cross products. <MathBlock inline math="S_{zz} = 4+1+0+1+4 = 10" />.{' '}
        <MathBlock inline math="S_{zx} = (-2)(-2.4)+(-1)(-1.4)+(0)(0.6)+(1)(0.6)+(2)(2.6) = 4.8+1.4+0+0.6+5.2 = 12" />.{' '}
        <MathBlock inline math="S_{zy} = (-2)(-4)+(-1)(-1)+0+(1)(2)+(2)(4) = 8+1+0+2+8 = 19" />.
      </p>
      <p>
        Step 4, the IV estimate: <MathBlock inline math="\hat\beta_{IV} = S_{zy}/S_{zx} = 19/12 \approx 1.583" />.
      </p>
      <p>
        Step 5, the OLS estimate for comparison. <MathBlock inline math="S_{xx} = 5.76+1.96+0.36+0.36+6.76 = 15.2" />,{' '}
        <MathBlock inline math="S_{xy} = 9.6+1.4-0.6+1.2+10.4 = 22" />, so{' '}
        <MathBlock inline math="\hat\beta_{OLS} = 22/15.2 \approx 1.447" />.
      </p>
      <p>
        The two estimates differ, as they should when the regressor is not exogenous in this sample.
        Neither is &ldquo;the truth&rdquo;: with five points we have no way to know
        <MathBlock inline math="\beta_1" />.
      </p>

      {/* ── 6. 2SLS ── */}
      <h2>Two-Stage Least Squares</h2>
      <p>
        Two-stage least squares (2SLS) is the same idea written as a regression procedure. It is
        useful when the model has several instruments or controls.
      </p>
      <ul className="list-disc list-inside text-sm space-y-1">
        <li>
          <strong>First stage.</strong> Regress the endogenous regressor on the instrument:{' '}
          <MathBlock inline math="x_i = \pi_0 + \pi_1 z_i + v_i" />. Keep the fitted values{' '}
          <MathBlock inline math="\hat x_i = \hat\pi_0 + \hat\pi_1 z_i" />. These are the part of
          <MathBlock inline math="x" /> that moves with <MathBlock inline math="z" />.
        </li>
        <li>
          <strong>Second stage.</strong> Regress <MathBlock inline math="y" /> on{' '}
          <MathBlock inline math="\hat x" />. The slope is the 2SLS estimate.
        </li>
      </ul>
      <p>
        With one instrument and an intercept, the first-stage slope is{' '}
        <MathBlock inline math="\hat\pi_1 = S_{zx}/S_{zz}" />. In the example, that is{' '}
        <MathBlock inline math="12/10 = 1.2" />. Then <MathBlock inline math="\hat\pi_0 = \bar x - 1.2 \bar z = 4.4 - 3.6 = 0.8" />,
        so the fitted values are <MathBlock inline math="\hat x = 0.8 + 1.2 z" />. For z = 1, 2, 3, 4, 5 these are
        2.0, 3.2, 4.4, 5.6, 6.8. Their deviations from the mean 4.4 are exactly 1.2 times the deviations of z,
        so the second-stage slope is
      </p>
      <MathBlock math="\hat\beta_{2SLS} = \frac{\sum_i (\hat x_i - \bar{\hat x})(y_i-\bar y)}{\sum_i (\hat x_i - \bar{\hat x})^2} = \frac{1.2 \cdot 19}{1.2^2 \cdot 10} = \frac{19}{12}" />
      <p>
        This equals the IV ratio. With one instrument, 2SLS and IV are the same number. The
        equivalence is a useful check when you compute by hand.
      </p>

      <ExpandableReading title="Standard errors after 2SLS (for the curious)">
        <p className="text-sm">
          The second-stage regression uses <MathBlock inline math="\hat x" />, so the residuals it
          reports are <MathBlock inline math="y - \hat\beta \hat x" />, not the correct residuals{' '}
          <MathBlock inline math="y - \hat\beta x" />. Software that uses the correct residuals
          computes valid standard errors. Hand-running the second stage gives wrong standard
          errors. Use a 2SLS routine for inference.
        </p>
      </ExpandableReading>

      <Intuition title="2SLS throws away the contaminated part of A">
        <p>
          <strong>Plain words.</strong> The first stage splits the treatment into a part predicted by the instrument (clean)
          and a residual (which carries the endogeneity); the second stage uses only the clean part.
        </p>
        <p>
          <strong>Picture.</strong> In the scholarship example, <MathBlock inline math="\hat A_i" /> takes just two values:
          the enrolment rate of the offered group and of the not-offered group. The second stage draws a line through two
          points, and its slope is the reduced form divided by the first stage.
        </p>
        <p>
          <strong>Why it works.</strong> <MathBlock inline math="\hat A_i" /> is a linear function of{' '}
          <MathBlock inline math="Z_i" />, so it inherits the instrument&apos;s zero covariance with the error.
        </p>
        <p>
          <strong>Common mistake.</strong> Running the two stages by hand and reporting the second-stage standard error. In the
          six-observation problem at the end of the chapter, the point estimate 8 is right but the reported standard error
          would use the wrong residuals.
        </p>
      </Intuition>

      <ExpandableReading title="Deep dive: why 2SLS and the Wald estimate are identical">
        <p className="text-sm">
          The lecture writes the first stage as a regression of <MathBlock inline math="A_i" /> on{' '}
          <MathBlock inline math="Z_i" /> and the reduced form as a regression of <MathBlock inline math="Y_i" /> on{' '}
          <MathBlock inline math="Z_i" />. (The Greek letters on the slides did not survive our text extraction; we write{' '}
          <MathBlock inline math="A_i = \pi_0 + \pi_1 Z_i + \eta_i" /> and{' '}
          <MathBlock inline math="Y_i = \gamma_0 + \gamma_1 Z_i + \nu_i" />.) With a binary instrument,{' '}
          <MathBlock inline math="\hat\pi_1" /> is the difference in enrolment rates and{' '}
          <MathBlock inline math="\hat\gamma_1" /> the difference in mean outcomes. The second-stage slope is
        </p>
        <MathBlock math="\hat\beta_{2SLS} = \frac{\operatorname{Cov}(Y_i,\hat A_i)}{\operatorname{Var}(\hat A_i)} = \frac{\operatorname{Cov}(Y_i,\hat\pi_0+\hat\pi_1 Z_i)}{\operatorname{Var}(\hat\pi_0+\hat\pi_1 Z_i)} = \frac{\hat\pi_1\operatorname{Cov}(Y_i,Z_i)}{\hat\pi_1^2\operatorname{Var}(Z_i)} = \frac{\hat\gamma_1}{\hat\pi_1}" />
        <p className="text-sm">
          The constant drops out of both covariance and variance; one factor of <MathBlock inline math="\hat\pi_1" /> cancels;
          and <MathBlock inline math="\operatorname{Cov}(Y,Z)/\operatorname{Var}(Z)" /> is the reduced-form slope. So the 2SLS
          estimate is the reduced form over the first stage, which is the Wald estimate.
        </p>
      </ExpandableReading>

      <ExpandableReading title="Deep dive: 2SLS with controls and several instruments (matrix form)">
        <p className="text-sm">
          The general model is <MathBlock inline math="Y_i = \beta_0 + \beta_1 X_{i1} + \beta_2 X_{i2} + \varepsilon_i" />, where{' '}
          <MathBlock inline math="X_{i1}" /> holds the endogenous variables and <MathBlock inline math="X_{i2}" /> controls that
          are assumed exogenous. You need at least as many instruments as endogenous variables. The controls go into the
          instrument matrix too: <MathBlock inline math="Z = (Z_1,\dots,Z_k,X_2)" />, because they act as their own
          instruments. Intuitively: regress <MathBlock inline math="X_1" /> on all instruments and controls, keep the fitted
          values <MathBlock inline math="\hat X_1" />, and regress <MathBlock inline math="Y" /> on{' '}
          <MathBlock inline math="\hat X_1" /> and <MathBlock inline math="X_2" />. Point estimates are right this way;
          standard errors are not.
        </p>
        <p className="text-sm">
          When the number of instruments equals the number of regressors (just identified), software computes
        </p>
        <MathBlock math="\hat\beta_{IV} = (Z'X)^{-1}Z'Y, \qquad \widehat{\operatorname{Var}}(\hat\beta_{IV}) = \hat\sigma^2 (Z'X)^{-1} Z'Z (X'Z)^{-1}" />
        <p className="text-sm">
          with <MathBlock inline math="\hat\sigma^2" /> computed from residuals <MathBlock inline math="Y - X\hat\beta_{IV}" />{' '}
          (using the actual <MathBlock inline math="X" />). Compare the OLS formula <MathBlock inline math="(X'X)^{-1}X'Y" /> from
          the <ConceptLink conceptId="lin-normal-equations">normal equations</ConceptLink> of Chapter 16: IV replaces one{' '}
          <MathBlock inline math="X'" /> by <MathBlock inline math="Z'" />, which is the sample version of{' '}
          <MathBlock inline math="E[Z\varepsilon] = 0" />. With more instruments than regressors the formula is longer, but the
          idea is the same: project <MathBlock inline math="X" /> onto the space spanned by <MathBlock inline math="Z" /> and
          use the projection. The lecture ends by running these regressions in R, for test scores on high-school completion,
          with and without controls, separately for women and men; those slides are images, so we do not reproduce their
          output. In R, a 2SLS routine such as <code>ivreg</code> (package AER or ivreg) takes the formula{' '}
          <code>y ~ a + controls | z + controls</code>.
        </p>
      </ExpandableReading>

      {/* ── 7. Validity ── */}
      <h2>Checking Instrument Validity</h2>
      <p>
        The two conditions play different roles in practice.
      </p>
      <p>
        <strong>Relevance is testable.</strong> With one instrument, the first-stage F statistic is
        the square of the t-statistic on <MathBlock inline math="\hat\pi_1" />. A common rule of
        thumb, from Staiger and Stock (1997), treats an F below about 10 as a warning sign of a weak
        instrument. Stock and Yogo (2005) give more formal critical values; consult them for a real
        analysis.
      </p>
      <p>
        <strong>Exclusion is not testable with one instrument.</strong> If there are more
        instruments than endogenous regressors, the overidentification test (Sargan or Hansen&apos;s
        J) checks whether the instruments give consistent answers. It can only reject if some
        instruments are invalid, and it assumes at least one is valid. A passing test is weak
        comfort. The main defence of exclusion is argument: why would the instrument affect the
        outcome through some other route?
      </p>

      <RunningCase dataset="labor" title="Distance to college as an instrument for schooling">
        <p>
          In the Labor Market Study, the OLS slope of log wage on years of schooling is {S.labor.shortRegression.slope}. The
          data were generated with a true return of {S.labor.trueDgp.returnToSchooling}, plus an unobserved ability term that
          raises both schooling and wages, so OLS is biased upward, exactly as the probability-limit formula predicts.
        </p>
        <p>
          Distance to the nearest college was generated independently of ability and lowers schooling. The first stage (educ on
          distance) has slope {S.labor.iv.firstStageSlope} years per km with an F statistic of {S.labor.iv.firstStageF}, far
          above 10. The reduced form (log wage on distance) has slope {S.labor.iv.reducedForm}. Their ratio is the IV estimate:
        </p>
        <MathBlock math={`\\hat\\beta_{IV} = \\frac{${S.labor.iv.reducedForm}}{${S.labor.iv.firstStageSlope}} = ${S.labor.iv.slope}`} />
        <p>
          IV lands close to the true {S.labor.trueDgp.returnToSchooling}; the long regression that controls for ability (possible
          only because the synthetic data include it) gives {S.labor.longRegression.slopeEduc}.
        </p>
        <p>
          <strong>What it shows:</strong> with a strong instrument that is valid by construction, IV removes the ability bias.{' '}
          <strong>What it cannot show:</strong> that distance is a valid instrument in real data, where living near a college
          often means living in a city with higher wages, which would violate exclusion. That argument has to be made outside
          the data.
        </p>
      </RunningCase>

      {/* ── 8. Weak instruments: failure ── */}
      <h2>Failure Case: Weak Instruments</h2>
      <p>
        A valid but weak instrument, one with a small <MathBlock inline math="\pi_1" />, produces a
        problem that is easy to miss. The IV estimator is a ratio{' '}
        <MathBlock inline math="S_{zy}/S_{zx}" />. When the denominator is near zero, the ratio is
        dominated by noise. The sampling distribution becomes wide and heavy-tailed, and normal
        approximations fail. In finite samples the IV estimator can also be biased, in the direction
        of the OLS estimate; see Bound, Jaeger and Baker (1995) for the classic demonstration.
      </p>
      <p>
        <strong>Why it happens.</strong> The expected first-stage F is approximately
        <MathBlock inline math="1 + n\pi_1^2 \operatorname{Var}(z)/\sigma_v^2" />, where{' '}
        <MathBlock inline math="\sigma_v^2" /> is the first-stage residual variance. Small{' '}
        <MathBlock inline math="n\pi_1^2" /> means small F.
      </p>
      <p>
        <strong>How to diagnose it.</strong> Report the first-stage F. If it is small, do not rely
        on the usual IV confidence interval. Use weak-instrument-robust methods, such as the
        Anderson-Rubin confidence set, and show the results of both robust and conventional
        inference. Do not present a tight interval from a weak first stage as precise knowledge.
      </p>

      <Intuition title="dividing by something close to zero">
        <p>
          <strong>Plain words.</strong> A weak instrument moves the treatment so little that the IV ratio divides noise by
          almost nothing.
        </p>
        <p>
          <strong>Picture.</strong> If a reminder letter raises take-up by 1 percentage point, a reduced-form wobble of 0.01
          standard deviations, pure sampling noise, becomes an &ldquo;effect&rdquo; of 1 standard deviation.
        </p>
        <p>
          <strong>Why it works.</strong> Both noise and any exclusion violation in the numerator are scaled by{' '}
          <MathBlock inline math="1/\pi" />, the same blow-up as in the exclusion section above.
        </p>
        <p>
          <strong>Common mistake.</strong> Reading a significant first stage as a strong one. A first-stage t of 2.2 (F about
          4.8) is significant at 5% yet weak by the rule of thumb.
        </p>
      </Intuition>

      {/* ── 9. LATE ── */}
      <h2>What IV Identifies When Effects Differ: the LATE</h2>
      <p>
        If the effect of <MathBlock inline math="x" /> varies across people, IV does not usually
        recover the average effect for everyone. Under monotonicity, which says the instrument
        pushes everyone&apos;s treatment in the same direction, IV identifies a local average
        treatment effect (LATE) for the compliers, the people whose treatment changes because of
        the instrument (Imbens and Angrist, 1994). For a binary instrument and binary treatment,
        the IV estimate is the Wald ratio: the difference in outcomes by instrument value divided by
        the difference in treatment rates.
      </p>
      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-2">
          Wald ratio (hypothetical numbers)
        </p>
        <ul className="list-disc list-inside text-sm space-y-1">
          <li>Outcome difference: <MathBlock inline math="E[Y \mid Z=1] - E[Y \mid Z=0] = 0.6 - 0.4 = 0.2" /></li>
          <li>Treatment difference: <MathBlock inline math="E[D \mid Z=1] - E[D \mid Z=0] = 0.5 - 0.1 = 0.4" /></li>
          <li>Wald ratio: <MathBlock inline math="0.2 / 0.4 = 0.5" /></li>
        </ul>
        <p className="text-sm mt-3">
          The estimate 0.5 is the effect for compliers, the 40 percent of this made-up population who
          take treatment only when the instrument says so. It is not the effect for everyone.
        </p>
      </div>

      <p>
        The lecture explains this with the scholarship example and a binary decision to attend high school. In principle
        there are four kinds of students:
      </p>
      <ul className="list-disc list-inside text-sm space-y-1">
        <li><strong>Always-takers</strong> go to high school whether or not they are offered a scholarship.</li>
        <li><strong>Never-takers</strong> do not go even when offered.</li>
        <li><strong>Compliers</strong> go if offered and do not go if not offered.</li>
        <li><strong>Defiers</strong> would go if not offered but would not go if offered.</li>
      </ul>
      <p>
        Defiers are odd, so we assume there are none (this is <strong>monotonicity</strong>). Then the Wald estimate is the
        average effect for compliers, the <strong>local average treatment effect</strong>. The trick in the proof is that the
        first stage is zero for always-takers and never-takers: their behaviour does not respond to the offer, so they add
        nothing to either the numerator or the denominator. Only compliers contribute to the first stage, and only compliers
        contribute to the reduced form.
      </p>

      <Intuition title="IV speaks for the people the instrument moves">
        <p>
          <strong>Plain words.</strong> The instrument only changes the behaviour of compliers, so it can only reveal their
          effect.
        </p>
        <p>
          <strong>Picture.</strong> A scholarship cannot tell us how much school helps students who would have gone anyway (the
          always-takers): their schooling is the same in both arms. It tells us about students on the margin, for whom money
          was the obstacle.
        </p>
        <p>
          <strong>Why it works.</strong> The reduced form is the complier share times the complier effect, and the first stage
          is the complier share; the share cancels.
        </p>
        <p>
          <strong>Common mistake.</strong> Reporting the LATE as the average effect for everyone. If compliers gain 4 points and
          always-takers 6, the Wald estimate is 4, and it says nothing about the 6 (see the problem set). Different instruments
          have different compliers, so two valid instruments can give two different, both correct, LATEs.
        </p>
      </Intuition>

      <ExpandableReading title="Deep dive: the few lines of algebra behind the LATE">
        <p className="text-sm">
          Let each student have potential treatments <MathBlock inline math="A_i(1), A_i(0)" /> (with and without the offer)
          and potential outcomes <MathBlock inline math="Y_i(1), Y_i(0)" /> (with and without school). Exclusion means the offer
          affects <MathBlock inline math="Y" /> only through <MathBlock inline math="A" />, so the observed outcome is{' '}
          <MathBlock inline math="Y_i = Y_i(0) + A_i(Z_i)\,[Y_i(1)-Y_i(0)]" />. Random assignment means{' '}
          <MathBlock inline math="Z_i" /> is independent of all four potential quantities. Then
        </p>
        <MathBlock math="E[Y_i \mid Z_i=1]-E[Y_i \mid Z_i=0] = E\big[(A_i(1)-A_i(0))\,(Y_i(1)-Y_i(0))\big]" />
        <p className="text-sm">
          The factor <MathBlock inline math="A_i(1)-A_i(0)" /> is 0 for always-takers and never-takers, 1 for compliers and −1
          for defiers. With no defiers, the right side is <MathBlock inline math="P(\text{complier})\,E[Y_i(1)-Y_i(0)\mid\text{complier}]" />.
          The same argument with <MathBlock inline math="A" /> in place of <MathBlock inline math="Y" /> shows the first stage is{' '}
          <MathBlock inline math="P(\text{complier})" />. The ratio is the complier average effect. If defiers exist, their
          effects enter with a minus sign and the ratio need not be any group&apos;s effect; the stretch problem shows an example.
          A fuzzy <ConceptLink conceptId="rd-sharp-design">regression discontinuity</ConceptLink> is the same calculation with
          crossing the cutoff as the instrument.
        </p>
      </ExpandableReading>

      <RunningCase dataset="rct" title="Assignment as an instrument for attending tutoring">
        <p>
          In the Reading Boost Trial, schools were randomly assigned to offer tutoring. Among students whose endline score is
          observed, the ITT is {S.rct.ittObserved} points and attendance is {S.rct.firstStageObserved} higher in treated schools
          (about {S.rct.attendance.control} of control students found tutoring elsewhere, the always-takers). The Wald estimate
          of the effect of attending is
        </p>
        <MathBlock math={`\\hat\\beta = \\frac{${S.rct.ittObserved}}{${S.rct.firstStageObserved}} = ${S.rct.wald}`} />
        <p>
          The as-treated comparison of attenders with non-attenders gives {S.rct.naiveAttendVsNot}, much larger, because students
          with higher baselines chose to attend. The true effect built into the data is {S.rct.trueDgp.effectOfAttending}.
        </p>
        <p>
          Why is the Wald estimate still too high? Weak treated students dropped out of the study (differential attrition), which
          inflates the ITT. With everyone&apos;s endline, available only in synthetic data, the ITT is {S.rct.ittNoAttrition}, the
          first stage {S.rct.firstStage}, and the ratio is 5.00.
        </p>
        <p>
          <strong>What it shows:</strong> assignment solves selection into attendance. <strong>What it cannot show:</strong> it
          does not repair selection out of the sample, and any bias in the ITT is divided by the first stage. In real data we
          would not see the true effect, so attrition would have to be bounded rather than corrected.
        </p>
      </RunningCase>

      {/* ── 10. Case study ── */}
      <h2>Case Study: Compulsory Schooling as an Instrument</h2>
      <p>
        Angrist and Krueger (1991) used the quarter of birth as an instrument for years of schooling.
        Compulsory schooling laws in the United States let students leave school at a certain age,
        so students born at different times of the year completed different amounts of schooling.
        The instrument is relevant if birth quarter moves schooling. Its exclusion is debated,
        because birth quarter may relate to other things, such as family or season effects. The paper
        is widely discussed for both its design and its weaknesses. We do not reproduce its numbers
        here.
      </p>

      {/* ── 11. Decision scenario ── */}
      <h2>Decision: Choosing an Instrument</h2>
      <p>
        You are a research analyst. A colleague proposes distance to the nearest college as an
        instrument for schooling, and reports that distance is correlated with schooling. What should
        you do next?
      </p>
      <DecisionScenario
        title="What is the right next step?"
        scenario="The first stage looks promising. Choose the response you would give."
        options={[
          {
            label: 'Accept the instrument, because it is correlated with schooling, and report the IV estimate.',
            feedback: 'This is understandable: correlation with the regressor is an appealing signal. But relevance is only half the story. Correlation with schooling says nothing about exclusion, and that is the assumption a skeptical reader will attack first.',
            isCorrect: false,
          },
          {
            label: 'Check the first-stage F, then argue exclusion on substantive grounds and show how the estimate changes under plausible violations.',
            feedback: 'This is the right direction. Relevance is checked in data, exclusion is defended with argument, and sensitivity analysis shows how fragile the conclusion is. Asking these questions is what good empirical work looks like, even when the answer is uncomfortable.',
            isCorrect: true,
          },
          {
            label: 'Run an overidentification test with this single instrument, and keep it if the test passes.',
            feedback: 'A single instrument gives no overidentification test, so this route is not available. Even with several instruments, a passing test would not prove exclusion. It is a tempting shortcut that does not do the job.',
            isCorrect: false,
          },
        ]}
      />

      {/* ── Practice box ── */}
      <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-lg p-4 my-6">
        <p className="font-semibold text-emerald-800 dark:text-emerald-200">Practice: the R lab</p>
        <p className="text-sm mt-2">
          Open <code>labs/ch19/ch19_lab.R</code>. It builds a synthetic dataset from a stated
          data-generating process with a true causal slope of 0.5. It then compares OLS and IV, runs
          a manual two-stage calculation, computes the first-stage F, and shows what a weak
          instrument does to the estimate. Complete the assessment tasks at the end of the file.
        </p>
      </div>

      {/* ── Takeaways ── */}
      <h2>Key Takeaways</h2>
      <KeyTakeaways items={[
        'OLS converges to the causal slope plus Cov(x,u)/Var(x), so any correlation between the regressor and the error biases the estimate.',
        'An instrument must satisfy relevance (checkable in data) and exclusion (a substantive assumption). The IV slope is Cov(z,y)/Cov(z,x).',
        'With one instrument, 2SLS equals the IV ratio; always use software that corrects the second-stage standard errors.',
        'A small first-stage F signals a weak instrument. Then the usual confidence intervals are unreliable, so use robust inference and report the first stage.',
        'With a randomized offer Z, the Wald estimate is the reduced form divided by the first stage. It needs a first stage, random assignment, and exclusion; any direct effect of Z is divided by the first stage and blown up.',
        'With heterogeneous effects and no defiers, the Wald estimate is the LATE: the average effect for compliers, not for always-takers or never-takers.',
      ]} />

      {/* ── Review Questions ── */}
      <h2>Review Questions</h2>
      <ol className="list-decimal list-inside text-sm space-y-2">
        <li>State the estimand, estimator and estimate for the schooling question. Which one is random?</li>
        <li>Derive the probability limit of the OLS slope. Under what condition is it equal to the causal slope?</li>
        <li>Using the five hypothetical observations, reproduce the IV estimate 19/12 and explain why the first-stage slope 1.2 appears in the 2SLS calculation.</li>
        <li>Explain why exclusion cannot be verified in a just-identified model, and what evidence supports it instead.</li>
        <li>A first-stage F of 3 is reported. Describe what it means for the reliability of the IV confidence interval and what you would do next.</li>
      </ol>

      <ProblemSet chapterId="ch19" />
      <QuizSection chapterId="ch19" />
    </ChapterLayout>
  )
}
