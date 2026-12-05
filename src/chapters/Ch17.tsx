import { ChapterLayout } from '../components/content/ChapterLayout'
import { MathBlock } from '../components/content/MathBlock'
import { ExpandableReading } from '../components/content/ExpandableReading'
import { KeyTakeaways } from '../components/content/KeyTakeaways'
import { DecisionScenario } from '../components/content/DecisionScenario'
import { QuizSection } from '../components/content/QuizSection'
import { ConceptLink } from '../components/tooltip/ConceptLink'

export default function Ch17() {
  return (
    <ChapterLayout title="Practical Issues in Regression and Omitted Variable Bias" subtitle="Module 17">

      {/* ── Independence notice ── */}
      <div className="bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 p-4 rounded-r-lg text-sm">
        <p className="text-amber-900 dark:text-amber-200">
          <strong>Independently authored.</strong> Aligned to the official course topic practical issues
          in running regressions and omitted variable bias (lectures 19&ndash;20). The lecture slides are
          not reproduced here. All examples use synthetic data from a known data-generating process
          (labelled synthetic), and any company or case example is a labelled hypothetical.
        </p>
      </div>

      {/* ── Learning Objectives ── */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-r-lg mt-6">
        <h3 className="font-semibold text-blue-800 dark:text-blue-200">Learning Objectives</h3>
        <ul className="list-disc list-inside text-sm text-blue-700 dark:text-blue-300 mt-2 space-y-1">
          <li>Compute the slope of a short regression from population moments in a two-regressor example</li>
          <li>Derive the omitted variable bias formula and state each assumption it uses</li>
          <li>Sign the bias from the sign of the omitted coefficient and the sign of the covariance between regressors</li>
          <li>Identify a bad control (a post-treatment variable or a collider) and explain why adding it changes the estimand</li>
          <li>Decide when heteroscedasticity-robust (HC) standard errors are needed, and compute the variance inflation from clustering</li>
          <li>Name at least three diagnostics that catch specification problems before you trust a coefficient</li>
        </ul>
      </div>

      {/* ── Prerequisites ── */}
      <h2>Prerequisites</h2>
      <p>
        This chapter builds on the linear model and multiple regression from Chapter 16, including the
        idea of partialling out one regressor while holding others fixed. It also uses the sampling
        distribution of an estimator (Chapter 11), standard errors and confidence intervals (Chapter 13),
        and the idea of an estimand versus an estimator (Chapter 12). The concept{' '}
        <ConceptLink conceptId="reg-omitted-variable-bias">omitted variable bias</ConceptLink> is
        defined here, and{' '}
        <ConceptLink conceptId="reg-bad-control">bad controls</ConceptLink> is the companion idea.
      </p>

      {/* ── Research question and prediction ── */}
      <h2>A Research Question</h2>
      <p>
        Suppose a labour economist asks: <em>what is the effect of one more year of schooling on
        hourly wages?</em> The estimand is a causal quantity, the wage change a given person would
        experience from an extra year of schooling, averaged over a population. The estimator is the
        slope on schooling from an ordinary least squares (OLS) regression of log wages on schooling.
      </p>

      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-2">Prediction before the reveal</p>
        <p className="text-sm">
          Hypothetical setting: some unobserved ability raises both years of schooling and wages. If
          you regress wages only on schooling, will the slope be too large, too small, or about right
          as an estimate of the causal effect? Write down your answer and the reason, before reading on.
        </p>
      </div>

      {/* ── Practical issues ── */}
      <h2>Practical Issues Before the Formulas</h2>
      <p>
        Running a regression is easy. Getting a trustworthy coefficient is harder. Most practical
        problems fall into four groups: which variables belong in the model (covariates and controls),
        what shape the relationship takes (functional form), whether the standard errors describe the
        real sampling variation (heteroscedasticity and clustering), and whether a variable left out
        of the model is distorting the slope we care about. The last group is the most important
        and is the focus of the second half of this chapter.
      </p>

      <p>
        Covariates are variables that you add to a regression for a reason. Some reduce noise in the
        outcome and make the estimate more precise. Others remove a confounding path so that the
        coefficient on the variable of interest is closer to the estimand. Not every added variable
        helps. As we will see, some variables should never be controlled for.
      </p>

      <h3>Functional form and fixed effects</h3>
      <p>
        A linear model is a choice. If the true relationship between experience and log wages is
        concave, a straight line in experience will misstate the returns at both ends. Common fixes
        include logarithms of positive outcomes, polynomials, and interaction terms that let the slope
        differ across groups. Each fix changes what the coefficient means, so report the transformation
        with the estimate.
      </p>

      <p>
        <ConceptLink conceptId="reg-fixed-effects">Fixed effects</ConceptLink> are a practical way to
        control for everything about a unit that does not change over the sample period. In a panel of
        workers observed over several years, adding a dummy for each worker absorbs all stable
        differences between workers, such as innate ability or family background, as long as those
        differences do not change over time. Estimation works by demeaning each variable within unit,
        which is numerically equivalent to including the dummies. Fixed effects remove time-invariant
        confounders only. A variable that changes over time and is correlated with the regressor still
        biases the estimate.
      </p>

      {/* ── Omitted variable bias ── */}
      <h2>Omitted Variable Bias: Estimand, Estimator, Estimate</h2>

      <h3>Intuition first</h3>
      <p>
        Imagine two people who differ in schooling, and the one with more schooling also has more
        ability. Their wage gap reflects both schooling and ability. A regression that ignores ability
        credits schooling for some of the ability premium, so its slope overstates the causal return
        to schooling. The short regression is not wrong about the data it sees. It is answering a
        different question, because the variable it leaves out is doing some of the work.
      </p>

      <h3>Estimand and the long regression</h3>
      <p>
        Let the true model in the population be the long regression
      </p>
      <MathBlock math="y = \beta_0 + \beta_1 x + \beta_2 z + e, \qquad \mathbb{E}[e \mid x, z] = 0" />
      <p>
        Here <MathBlock inline math="x" /> is the regressor of interest, <MathBlock inline math="z" />{' '}
        is an omitted variable, and <MathBlock inline math="\beta_1" /> is the estimand: the partial
        effect of <MathBlock inline math="x" /> holding <MathBlock inline math="z" /> fixed. The
        estimand is defined before any data are collected. The estimator we actually compute is the
        short regression of <MathBlock inline math="y" /> on <MathBlock inline math="x" /> alone.
      </p>

      <h3>Derivation and assumptions</h3>
      <p>Assumptions used below:</p>
      <ol className="list-decimal list-inside text-sm space-y-1">
        <li>The true model is linear in <MathBlock inline math="x" /> and <MathBlock inline math="z" />, with an error that has conditional mean zero given both.</li>
        <li><MathBlock inline math="\operatorname{Var}(x) > 0" />, so the short slope is defined.</li>
        <li><MathBlock inline math="z" /> is excluded from the short regression, and we work with population moments.</li>
      </ol>
      <p>
        The population slope from regressing <MathBlock inline math="y" /> on{' '}
        <MathBlock inline math="x" /> alone is <MathBlock inline math="\operatorname{Cov}(x,y)/\operatorname{Var}(x)" />.
        Substitute the long model for <MathBlock inline math="y" />:
      </p>
      <MathBlock math="\operatorname{Cov}(x,y) = \beta_1 \operatorname{Var}(x) + \beta_2 \operatorname{Cov}(x,z) + \operatorname{Cov}(x,e)" />
      <p>
        The last term is zero because <MathBlock inline math="\mathbb{E}[e \mid x] = 0" /> implies{' '}
        <MathBlock inline math="\operatorname{Cov}(x,e)=0" />. Dividing by <MathBlock inline math="\operatorname{Var}(x)" />:
      </p>
      <MathBlock math="\tilde{\beta}_1 = \beta_1 + \beta_2 \, \delta, \qquad \delta = \frac{\operatorname{Cov}(x,z)}{\operatorname{Var}(x)}" />
      <p>
        The quantity <MathBlock inline math="\delta" /> is the slope from an auxiliary regression of{' '}
        <MathBlock inline math="z" /> on <MathBlock inline math="x" />. The bias is{' '}
        <MathBlock inline math="\beta_2 \delta" />. It is zero if either the omitted variable has no
        effect on the outcome (<MathBlock inline math="\beta_2 = 0" />) or it is uncorrelated with the
        regressor (<MathBlock inline math="\delta = 0" />). Both conditions must fail for bias to arise.
      </p>

      <h3>Worked numerical example (synthetic population numbers)</h3>
      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-2">Small numbers, every step shown</p>
        <p className="text-sm">
          Take <MathBlock inline math="\beta_1 = 2" />, <MathBlock inline math="\beta_2 = 3" />,{' '}
          <MathBlock inline math="\operatorname{Var}(x) = 1" />, and <MathBlock inline math="\operatorname{Cov}(x,z) = 0.5" />.
          These numbers are invented for illustration.
        </p>
        <p className="text-sm mt-2">Step 1, the auxiliary slope: <MathBlock inline math="\delta = 0.5 / 1 = 0.5" />.</p>
        <p className="text-sm">Step 2, the bias: <MathBlock inline math="\beta_2 \delta = 3 \times 0.5 = 1.5" />.</p>
        <p className="text-sm">Step 3, the short slope: <MathBlock inline math="\tilde{\beta}_1 = 2 + 1.5 = 3.5" />.</p>
        <p className="text-sm">
          Check by direct arithmetic: <MathBlock inline math="\operatorname{Cov}(x,y) = 2(1) + 3(0.5) = 3.5" />,
          and dividing by <MathBlock inline math="\operatorname{Var}(x) = 1" /> gives 3.5. The short
          regression overstates the true effect of 2 by 1.5.
        </p>
      </div>

      <h3>Reading the sign of the bias</h3>
      <p>
        Because the bias is <MathBlock inline math="\beta_2 \delta" />, its sign is the product of two
        signs. If the omitted variable raises the outcome (<MathBlock inline math="\beta_2 > 0" />) and
        is positively correlated with the regressor (<MathBlock inline math="\delta > 0" />), the short
        slope is too large. A negative correlation with a positive effect pushes it down. Before
        running a regression, write both signs down. This habit turns a vague worry into a testable
        direction.
      </p>

      <ExpandableReading title="Deep dive: why the auxiliary regression is the right lens">
        <p>
          The formula <MathBlock inline math="\tilde{\beta}_1 = \beta_1 + \beta_2 \delta" /> is an
          exact population identity. It says that the short regression can be understood as the long
          regression plus a regression of the omitted variable on the regressor. A useful
          interpretation follows from the Frisch&ndash;Waugh&ndash;Lovell idea of Chapter 16: the short
          slope absorbs the part of the omitted effect that lines up with <MathBlock inline math="x" />.
          The same logic extends to several omitted variables, where <MathBlock inline math="\beta_2 \delta" />
          becomes a sum over omitted variables.
        </p>
      </ExpandableReading>

      {/* ── Bad controls ── */}
      <h2>Bad Controls</h2>
      <p>
        Adding variables is not always an improvement. Suppose a job training program raises wages
        partly by changing a worker&apos;s job title. If the goal is the <em>total</em> effect of the
        program on wages, controlling for the job title removes the very channel the program works
        through. The coefficient on training then answers a different question: the effect of training
        among people who hold the same title. This is a post-treatment variable, also called a
        mediator, and it is a bad control for the total effect.
      </p>
      <p>
        A second bad control is a <em>collider</em>: a variable caused by both the regressor and the
        outcome. Conditioning on a collider opens a path between them that was closed before, so the
        regression can show a relationship that does not exist. The lesson is that a control should
        be chosen by the causal structure of the question, not by a wish to make the model fit better.
        Fit statistics such as R-squared will almost always rise when you add variables, and they
        cannot tell you whether the new variable is a confounder, a mediator, or a collider.
      </p>

      {/* ── Robust SE ── */}
      <h2>Heteroscedasticity and Robust Standard Errors</h2>
      <p>
        The classical standard error of an OLS slope assumes a constant error variance,{' '}
        <MathBlock inline math="\operatorname{Var}(e \mid x) = \sigma^2" />. If the variance changes
        with <MathBlock inline math="x" />, the coefficient is still unbiased and consistent, but the
        classical standard error is wrong, and the confidence intervals and tests built from it are
        wrong too. The usual fix is a heteroscedasticity-robust (HC) sandwich estimator, which estimates
        the variance of the errors observation by observation.
      </p>
      <MathBlock math="\widehat{\operatorname{Var}}(\hat\beta) = (X^\top X)^{-1} \Big(\sum_i x_i x_i^\top \hat e_i^2\Big) (X^\top X)^{-1}" />
      <p>
        This is the HC0 form. Variants HC1 through HC3 adjust the residuals for degrees of freedom or
        leverage, which matters most in small samples.
      </p>

      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-2">Worked example (synthetic design)</p>
        <p className="text-sm">
          Let <MathBlock inline math="y = 1 + 2x + e" /> with <MathBlock inline math="x \sim N(0,1)" /> and{' '}
          <MathBlock inline math="e = x\,\varepsilon" />, where <MathBlock inline math="\varepsilon \sim N(0,1)" />{' '}
          is independent of <MathBlock inline math="x" />. The error variance is{' '}
          <MathBlock inline math="\operatorname{Var}(e \mid x) = x^2" />, which depends on <MathBlock inline math="x" />.
        </p>
        <p className="text-sm mt-2">
          The classical asymptotic variance of the slope uses <MathBlock inline math="\sigma^2 = \mathbb{E}[e^2] = \mathbb{E}[x^2] = 1" />,
          giving <MathBlock inline math="1/n" />. The true asymptotic variance is{' '}
          <MathBlock inline math="\mathbb{E}[x^2 e^2] / (\mathbb{E}[x^2])^2 / n = \mathbb{E}[x^4]/n = 3/n" />, because{' '}
          <MathBlock inline math="\mathbb{E}[x^4] = 3" /> for a standard normal. The ratio of standard
          deviations is <MathBlock inline math="\sqrt{3} \approx 1.73" />. The classical standard error
          is about 0.58 times the true sampling standard deviation, so it is too small by a large margin.
        </p>
      </div>

      <h3>Failure case and diagnosis</h3>
      <p>
        Robust standard errors are not a cure for every problem. In small samples the sandwich estimate
        is itself noisy and tends to be too small, which is why HC2 or HC3 and a t reference
        distribution are often recommended. Robust errors also do not fix bias from an omitted variable
        or a wrong functional form. A useful diagnostic is to plot residuals against fitted values or
        against each regressor. A fan shape, where the spread grows with the fitted value, is the
        visual signal. A formal Breusch&ndash;Pagan style test can supplement the plot, but it
        assumes a particular form of heteroscedasticity.
      </p>

      {/* ── Clustering ── */}
      <h2>Clustered Errors</h2>
      <p>
        Errors are often correlated within groups: students in one school, workers in one firm, or
        households in one village share shocks. If the regressor is constant within a group, ignoring
        the correlation understates the variance. For a common setup with <MathBlock inline math="m" />{' '}
        observations per group and an intraclass correlation <MathBlock inline math="\rho" /> in the
        error, the variance inflation factor is the design effect{' '}
        <MathBlock inline math="1 + (m-1)\rho" />, and the standard error is inflated by its square root.
        Cluster-robust standard errors estimate this directly by summing score contributions within
        clusters, and they require enough clusters to be reliable, usually dozens rather than a handful.
      </p>
      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-2">Arithmetic (illustrative)</p>
        <p className="text-sm">
          With <MathBlock inline math="m = 10" /> and <MathBlock inline math="\rho = 0.2" />:{' '}
          <MathBlock inline math="1 + (10-1)(0.2) = 1 + 1.8 = 2.8" />. The standard error is inflated by{' '}
          <MathBlock inline math="\sqrt{2.8} \approx 1.67" />. A naive standard error that ignores
          clustering would be too small by that factor.
        </p>
      </div>

      {/* ── Diagnostics ── */}
      <h2>A Diagnostic Checklist</h2>
      <p>
        Before reporting a coefficient, ask five questions. Which variables are controls and why? Does
        the sign and size of the estimate change when a plausible confounder is added, and does it
        change when a plausible mediator is added? Is the functional form checked with residual plots?
        Are the standard errors robust to heteroscedasticity and clustering in the way the design
        requires? Are any observations with high leverage or large Cook&apos;s distance driving the
        result? A coefficient that survives these questions is still an estimate, not a proof, but it
        has earned more trust.
      </p>

      {/* ── Decision scenario ── */}
      <DecisionScenario
        title="A model with a suspicious control"
        scenario="A hypothetical study estimates the effect of a training course on earnings. A colleague suggests adding the employee&apos;s job title, which is recorded after the course and is strongly related to earnings. The coefficient on training falls by half. What should you do?"
        options={[
          {
            label: 'Keep the job title, because the coefficient drop shows the model is now more accurate',
            feedback: 'Your instinct to look for a better model is good, and a lower coefficient deserves attention. But a fall in the coefficient is not proof of accuracy. The job title is recorded after training and may be a channel through which training works. Controlling for it would estimate a different effect. Think about the question before the statistic.',
            isCorrect: false,
          },
          {
            label: 'Drop the job title for the total effect, and report both models with a clear note on what each estimates',
            feedback: 'Well reasoned. If the question is the total effect of training, a post-treatment variable is a bad control. Reporting both models makes the difference transparent, and a reader can see that the coefficient depends on which question you are answering. This is a careful response to an understandable suggestion.',
            isCorrect: true,
          },
          {
            label: 'Add every variable you can find so that no omitted variable can bias the estimate',
            feedback: 'The goal is understandable: nobody wants a biased estimate. But adding every variable includes bad controls and can create collider bias. Controls must be chosen by the causal structure of the question, not by quantity.',
            isCorrect: false,
          },
        ]}
      />

      {/* ── Practice ── */}
      <h2>Practice: The Lab</h2>
      <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4 my-4">
        <p className="text-sm">
          The R lab is in <code>labs/ch17/ch17_lab.R</code>. It uses a synthetic dataset with a known
          data-generating process, so each estimate can be checked against the true parameter. You will
          compare the short and long regressions, verify the omitted variable bias formula, see a bad
          control remove a total effect, compute HC and clustered standard errors by hand, and finish
          with a set of assessment tasks. The lab uses only base R.
        </p>
      </div>

      {/* ── Takeaways ── */}
      <KeyTakeaways items={[
        'Omitted variable bias in the short regression equals beta2 times delta, where delta = Cov(x,z)/Var(x); the sign is set by beta2 and the covariance',
        'Controls must be chosen by the causal question: post-treatment variables and colliders are bad controls even when they raise R-squared',
        'When the error variance depends on x, OLS stays unbiased but classical standard errors are wrong; use HC or cluster-robust errors, and check residual plots',
        'Clustering inflates variance by 1 + (m-1) times the intraclass correlation; ignoring it makes standard errors too small',
      ]} />

      {/* ── Review ── */}
      <h2>Review Questions</h2>
      <ol className="list-decimal list-inside space-y-2 text-sm">
        <li>
          Define the estimand <MathBlock inline math="\beta_1" /> in the long regression and explain why it is
          not the same as the slope from the short regression.
        </li>
        <li>
          Using the population moments in the worked example, recompute the short slope if{' '}
          <MathBlock inline math="\operatorname{Cov}(x,z)" /> is changed to <MathBlock inline math="-0.5" />.
          Which way does the bias move, and why?
        </li>
        <li>
          Explain why adding a post-treatment variable can change the coefficient on the treatment even
          when the variable is not a confounder.
        </li>
        <li>
          State the conditions under which OLS remains unbiased when the error variance depends on{' '}
          <MathBlock inline math="x" />, and say which part of inference is affected.
        </li>
        <li>
          With <MathBlock inline math="m = 20" /> observations per cluster and <MathBlock inline math="\rho = 0.05" />,
          compute the design effect and the factor by which the standard error is inflated.
        </li>
      </ol>

      <QuizSection chapterId="ch17" />
    </ChapterLayout>
  )
}
