import { ChapterLayout } from '../components/content/ChapterLayout'
import { MathBlock } from '../components/content/MathBlock'
import { ExpandableReading } from '../components/content/ExpandableReading'
import { KeyTakeaways } from '../components/content/KeyTakeaways'
import { DecisionScenario } from '../components/content/DecisionScenario'
import { QuizSection } from '../components/content/QuizSection'
import { ConceptLink } from '../components/tooltip/ConceptLink'

export default function Ch22() {
  return (
    <ChapterLayout title="Machine Learning for Prediction" subtitle="Module 22">

      {/* ── Scope callout ── */}
      <div className="bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 p-4 rounded-r-lg">
        <h3 className="font-semibold text-amber-800 dark:text-amber-200">Scope of this module</h3>
        <p className="text-sm text-amber-800 dark:text-amber-200 mt-2">
          Independently authored. Aligned to the official course topic machine learning for prediction
          (Week 11 guest lecture). The lecture slides are not reproduced here. This chapter is not the
          guest lecture, which is not published on OCW, and it does not reproduce any of its content. It is
          written from standard statistical learning practice, with every example either exact arithmetic or
          labelled synthetic or hypothetical.
        </p>
      </div>

      {/* ── Learning Objectives ── */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-r-lg mt-4">
        <h3 className="font-semibold text-blue-800 dark:text-blue-200">Learning Objectives</h3>
        <ul className="list-disc list-inside text-sm text-blue-700 dark:text-blue-300 mt-2 space-y-1">
          <li>Split data into training, validation and test sets, and explain what each one is for</li>
          <li>Compute a k-fold cross-validation estimate of prediction error from fold-level errors</li>
          <li>Explain how a ridge penalty trades bias for variance, and compute a shrunken coefficient in a simple case</li>
          <li>Identify data leakage and say which step of the pipeline it contaminates</li>
          <li>Compare a model against a baseline using a metric that suits the class balance</li>
          <li>Report subgroup errors and explain why an overall error can hide a poorly served group</li>
          <li>State why a good predictor does not tell you what happens when you intervene</li>
        </ul>
      </div>

      {/* ── Prerequisites ── */}
      <h2>Prerequisites</h2>

      <p>
        This chapter assumes the expectation and variance rules from earlier chapters (ch1&ndash;ch10),
        the idea of a sampling distribution from ch4 and ch5, and comfort with the least-squares line.
        Least squares is revisited in the linear model chapter, so here we only need it as a fitting rule.
        Useful concept links:{' '}
        <ConceptLink conceptId="ml-prediction-risk">prediction risk</ConceptLink> and{' '}
        <ConceptLink conceptId="ml-train-test-split">train and test splits</ConceptLink>.
      </p>

      {/* ── 1. Research question ── */}
      <h2>Research Question and a Prediction</h2>

      <p>
        A hospital wants to flag patients who are likely to be readmitted within 30 days. It has a
        dataset of past admissions with recorded features and the observed outcome. The research question
        is: <em>how well will a model trained on past admissions predict readmission for patients it has
        not yet seen?</em> Notice that the target is future, unseen data, not the data the model was
        fitted to.
      </p>

      <div className="bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-purple-800 dark:text-purple-200 mb-2">Prediction prompt</p>
        <p className="text-sm">
          Before reading on, guess which will look better on the training data: a very flexible model
          that memorizes every past patient, or a simple model with a few features. Then guess which will
          do better on new patients. Write both guesses down; the rest of the chapter explains the gap.
        </p>
      </div>

      {/* ── 2. Intuition ── */}
      <h2>Intuition: Prediction Is Not Explanation</h2>

      <p>
        Machine learning, for our purposes, is a set of methods for choosing a function that maps
        features <MathBlock inline math="X" /> to an outcome <MathBlock inline math="Y" /> so that the
        function predicts well. The goal is accuracy on new cases. We do not require the function to
        have a causal or structural meaning. That difference matters a great deal later, when we ask what
        a prediction licenses us to do.
      </p>

      <p>
        The central problem is that a model can look excellent on the data used to build it and poor on
        everything else. Fitting the training data closely is easy: with enough flexibility a model can
        reproduce every training point. What we care about is how the model behaves on data it has not
        seen. Everything in this chapter is a tool for estimating, honestly, that second quantity.
      </p>

      {/* ── 3. Formal setup ── */}
      <h2>Formal Setup: Estimand, Estimator, Estimate</h2>

      <p>
        Let <MathBlock inline math="(X, Y)" /> be drawn from a population distribution, and let{' '}
        <MathBlock inline math="\hat f" /> be a prediction function. We score a prediction by squared
        error loss <MathBlock inline math="L(y, \hat y) = (y - \hat y)^2" />. The <strong>prediction
        risk</strong> of <MathBlock inline math="\hat f" /> is its expected loss on a new draw:
      </p>

      <MathBlock math="R(\hat f) = E\big[(Y - \hat f(X))^2\big]" />

      <p>
        The <strong>estimand</strong> is the target we want to approximate. Among all functions,
        the one with the smallest risk is the conditional mean <MathBlock inline math="f^{*}(x) = E[Y \mid X = x]" />.
        This is a standard result: writing <MathBlock inline math="Y = f^{*}(X) + \varepsilon" /> with{' '}
        <MathBlock inline math="E[\varepsilon \mid X] = 0" />, the cross term vanishes and the excess risk
        of any other function is <MathBlock inline math="E[(f^{*}(X) - \hat f(X))^2]" />, which is never negative.
      </p>

      <p>
        The <strong>estimator</strong> is the rule that turns a training sample into a function. For
        example, &ldquo;fit a line by least squares&rdquo; or &ldquo;average the outcomes of the 10 nearest
        neighbours&rdquo; are estimators. The <strong>estimate</strong> is the specific fitted function, or
        the predictions it produces, from one particular training sample. Keeping these three apart stops us
        from judging an estimate when we meant to judge the estimator, or the reverse.
      </p>

      <h3>Training, Validation and Test Data</h3>

      <p>
        The risk <MathBlock inline math="R(\hat f)" /> involves the population, which we never observe. We
        therefore estimate it on held-out data. The standard recipe has three roles:
      </p>

      <ul className="list-disc list-inside text-sm space-y-1 my-2">
        <li><strong>Training set</strong>: used to fit the candidate models.</li>
        <li><strong>Validation set</strong>: used to choose among candidates, for example the flexibility level or the penalty strength.</li>
        <li><strong>Test set</strong>: used once, at the end, to report performance. Its job is to be untouched by any decision.</li>
      </ul>

      <p>
        The assumption that makes this work is that the held-out data are drawn from the same population
        as the training data and independently of the fit. If that fails, the held-out error is no longer an
        honest estimate of risk. We return to this in the failure section.
      </p>

      {/* ── 4. Cross-validation ── */}
      <h2>k-Fold Cross-Validation</h2>

      <p>
        A single validation split wastes data and gives a noisy answer, since the result depends on which
        points landed in the split. <strong>k-fold cross-validation</strong> divides the data into{' '}
        <MathBlock inline math="K" /> roughly equal folds. For each fold <MathBlock inline math="k" />, the
        model is fitted on the other <MathBlock inline math="K-1" /> folds and its squared errors are
        recorded on fold <MathBlock inline math="k" />. Let <MathBlock inline math="\text{MSE}_k" /> be the
        mean squared error on fold <MathBlock inline math="k" />. The cross-validation estimate is:
      </p>

      <MathBlock math="\widehat{\text{CV}} = \frac{1}{K}\sum_{k=1}^{K} \text{MSE}_k" />

      <p>
        Every point is held out exactly once. Each fit uses a fraction <MathBlock inline math="(K-1)/K" /> of
        the data, so with <MathBlock inline math="K = 5" /> each model sees 80% of the sample. Leave-one-out
        cross-validation is the extreme case <MathBlock inline math="K = n" />.
      </p>

      <h3>Worked Example: Comparing Two Predictors by Leave-One-Out</h3>

      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-2">Worked Example (hypothetical toy data)</p>
        <p className="text-sm">
          Four observations: <MathBlock inline math="(x, y) = (1, 2), (2, 4), (3, 6), (4, 8)" />. We compare
          two predictors using leave-one-out (<MathBlock inline math="K = n = 4" />).
          Predictor A ignores <MathBlock inline math="x" /> and predicts the mean of the training outcomes.
          Predictor B fits a line with an intercept by least squares.
        </p>

        <p className="text-sm mt-3"><strong>Predictor A.</strong> Hold out each point in turn and average the others:</p>
        <ul className="list-disc list-inside text-sm mt-1 space-y-1">
          <li>Hold out <MathBlock inline math="y=2" />: mean of {'{'}4, 6, 8{'}'} is 6. Error 2 &minus; 6 = &minus;4, squared 16.</li>
          <li>Hold out <MathBlock inline math="y=4" />: mean of {'{'}2, 6, 8{'}'} is 16/3. Error 4 &minus; 16/3 = &minus;4/3, squared 16/9.</li>
          <li>Hold out <MathBlock inline math="y=6" />: mean of {'{'}2, 4, 8{'}'} is 14/3. Error 6 &minus; 14/3 = 4/3, squared 16/9.</li>
          <li>Hold out <MathBlock inline math="y=8" />: mean of {'{'}2, 4, 6{'}'} is 4. Error 8 &minus; 4 = 4, squared 16.</li>
        </ul>
        <MathBlock math="\widehat{\text{CV}}_A = \frac{1}{4}\left(16 + \tfrac{16}{9} + \tfrac{16}{9} + 16\right) = \frac{1}{4}\cdot\frac{320}{9} = \frac{80}{9} \approx 8.89" />

        <p className="text-sm mt-3"><strong>Predictor B.</strong> Each three-point training set lies exactly on the line <MathBlock inline math="y = 2x" />, so the least-squares fit recovers that line with zero residual. The held-out point is predicted exactly, for example holding out <MathBlock inline math="(1,2)" /> gives a prediction of 2 and an error of 0. The same holds for every fold, so:</p>
        <MathBlock math="\widehat{\text{CV}}_B = \frac{1}{4}(0 + 0 + 0 + 0) = 0" />

        <p className="text-sm mt-2">
          Predictor B wins by a wide margin. This toy has no noise, which is unrealistic; its purpose is to
          show each arithmetic step. Real comparisons need many more points and a standard error for the
          cross-validation estimate.
        </p>
      </div>

      <ExpandableReading title="Deep dive: why cross-validation is only approximately unbiased">
        <p>
          Each fold&apos;s model is trained on slightly less data than the final model will use, so
          cross-validation tends to overstate the error of the final fit a little. Its folds also share
          training data, so the fold errors are correlated and the average is not a simple mean of
          independent estimates. Its standard error is therefore not simply the sample standard deviation
          of the fold errors divided by the square root of <MathBlock inline math="K" />. For reporting,
          treat it as a practical estimate and check stability by repeating with different random splits.
        </p>
      </ExpandableReading>

      {/* ── 5. Tuning and regularization ── */}
      <h2>Tuning and Regularization</h2>

      <p>
        Most models have a <strong>tuning parameter</strong> that controls flexibility, such as the number of
        neighbours in a nearest-neighbour rule or the penalty in a regularized regression. Tuning means
        choosing that parameter by cross-validation or on a validation set. The tuned model is then
        refitted on all of the training data, and the test set is used once for the final report.
      </p>

      <p>
        A <strong>ridge</strong> penalty is one way to control flexibility in a linear model. With centred
        predictors and outcome, the ridge coefficient vector solves:
      </p>

      <MathBlock math="\hat\beta_\lambda = \arg\min_{\beta}\ \sum_{i=1}^{n}\left(y_i - x_i^\top \beta\right)^2 + \lambda \sum_{j}\beta_j^2" />

      <p>
        The penalty <MathBlock inline math="\lambda \ge 0" /> pulls coefficients toward zero. At{' '}
        <MathBlock inline math="\lambda = 0" /> we recover ordinary least squares. As <MathBlock inline math="\lambda" />{' '}
        grows, the fit becomes smoother: it is more biased toward zero but varies less from sample to sample.
        This is the bias&ndash;variance trade-off. Cross-validation picks the value of <MathBlock inline math="\lambda" />
        that balances the two for the data at hand.
      </p>

      <h3>Worked Example: Shrinkage in an Orthonormal Case</h3>

      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-2">Worked Example (exact algebra)</p>
        <p className="text-sm">
          Suppose the design matrix satisfies <MathBlock inline math="X^\top X = I" /> and{' '}
          <MathBlock inline math="X^\top y = 2" /> (a scalar here, for one coefficient). The ordinary
          least-squares estimate is <MathBlock inline math="\hat\beta_{\text{OLS}} = X^\top y = 2" />.
          The ridge solution is <MathBlock inline math="(X^\top X + \lambda I)^{-1} X^\top y" />, which here is:
        </p>
        <MathBlock math="\hat\beta_\lambda = \frac{2}{1 + \lambda}" />
        <p className="text-sm mt-2">
          With <MathBlock inline math="\lambda = 1" />: <MathBlock inline math="2/(1+1) = 1" />. With{' '}
          <MathBlock inline math="\lambda = 3" />: <MathBlock inline math="2/4 = 0.5" />. The coefficient
          shrinks by the factor <MathBlock inline math="1/(1+\lambda)" />, and it is never exactly zero for
          finite <MathBlock inline math="\lambda" />. This is an exact special case; with correlated
          predictors the shrinkage is not uniform across coefficients.
        </p>
      </div>

      {/* ── 6. Leakage ── */}
      <h2>Leakage: The Quiet Way to Fool Yourself</h2>

      <p>
        <strong>Data leakage</strong> happens when information from the test or validation data reaches the
        fitting procedure. The most common forms are: scaling or imputing with statistics computed on the full
        sample, selecting features using all of the data, and using a feature that is recorded only after
        the outcome occurred (for example, a discharge code that is entered at the moment of readmission).
      </p>

      <p>
        Leakage is dangerous because the resulting error estimate looks excellent. The fix for preprocessing
        and selection is to make them part of the fitting procedure: inside each fold, compute the scaling
        and select features using only that fold&apos;s training data. This is called <strong>nested</strong>{' '}
        or pipelined cross-validation.
      </p>

      <h3>Failure Case: Selecting Features Before Cross-Validation</h3>

      <p>
        Consider an outcome that is pure noise and 100 candidate features that are also pure noise. No
        feature has any true relationship to the outcome, so the honest out-of-sample R-squared should be
        near zero or negative. If we first choose the feature most correlated with the outcome on the full
        sample, and then cross-validate a regression on that single feature, the reported performance is
        inflated. The selection used the held-out points, so the held-out errors are not independent of the
        choice. The simulation in the lab reproduces this pattern.
      </p>

      <p>
        <strong>Diagnosis:</strong> compare the cross-validated score of the full pipeline against a
        permutation of the outcome. If a pipeline still scores well on shuffled labels, something in the
        pipeline is using information it should not have.
      </p>

      {/* ── 7. Baselines and metrics ── */}
      <h2>Baselines and the Right Metric</h2>

      <p>
        A prediction score means little without a baseline. For a rare event, a model can look accurate
        while being useless. Suppose 1% of patients are readmitted. A rule that always predicts &ldquo;no
        readmission&rdquo; has accuracy <MathBlock inline math="0.99" /> and catches <MathBlock inline math="0" />{' '}
        of the readmissions, so its recall is zero. For imbalanced outcomes, report recall (sensitivity),
        precision, or a calibration measure next to accuracy, and always compare against the trivial baseline.
      </p>

      <h3>Worked Example: Overall Error Hides a Subgroup</h3>

      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-2">Worked Example (hypothetical numbers)</p>
        <p className="text-sm">
          A classifier is tested on 1000 cases. Group A has 900 cases with an error rate of 0.05. Group B has
          100 cases with an error rate of 0.30. The overall error is the case-weighted average:
        </p>
        <MathBlock math="\frac{900 \times 0.05 + 100 \times 0.30}{1000} = \frac{45 + 30}{1000} = 0.075" />
        <p className="text-sm mt-2">
          The headline error of 7.5% looks acceptable, yet group B is wrong six times as often as group A (0.30 against 0.05).
          Reporting error by subgroup, with the subgroup sizes and their intervals, is the minimum care
          a prediction tool needs before deployment.
        </p>
      </div>

      {/* ── 8. Prediction is not intervention ── */}
      <h2>Prediction Is Not Intervention</h2>

      <p>
        A predictor learns the conditional mean <MathBlock inline math="E[Y \mid X]" />: what outcomes look like
        among people who have features <MathBlock inline math="X" />. An intervention asks what would happen if we
        changed a feature. These differ when the feature is a consequence of other factors. Suppose a model
        learns that patients who receive a certain drug are more likely to die. That may reflect that the drug
        is given to the sickest patients, not that it is harmful. Using the prediction to decide whether to
        withhold the drug would confuse prediction with causal effect.
      </p>

      <p>
        Causal questions need a design that breaks the link between treatment and background risk, such as
        randomization, a discontinuity, or a valid instrument. Those tools are covered in the causality,
        regression discontinuity and endogeneity chapters. A strong predictor can still be a useful screening
        tool; it simply does not answer what-if questions by itself.
      </p>

      <ExpandableReading title="Deep dive: the bias-variance decomposition">
        <p>
          For squared error and a fixed new point, the expected prediction error splits into three pieces:
          the squared bias of the average fitted function, its variance across training samples, and the
          irreducible noise. Written out, the expected error equals bias squared plus variance plus noise
          variance. Flexible models tend to have low bias and high variance; heavily regularized models the
          reverse. This is a standard result, and the optimal flexibility is the one that minimizes the sum
          of the first two terms, which is what cross-validation estimates in practice.
        </p>
      </ExpandableReading>

      {/* ── 9. Practice ── */}
      <h2>Practice: The Lab</h2>

      <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-green-800 dark:text-green-200 mb-2">Practice box</p>
        <p className="text-sm">
          Open <code>labs/ch22/ch22_lab.R</code>. It is base R only and uses a synthetic dataset from a stated
          data-generating process with a known true relationship. The tasks are: (1) write the prediction task
          and the estimand as comments; (2) implement a 5-fold cross-validation by hand and compare it with the
          training error; (3) choose the ridge penalty by cross-validation and compare it with the true
          coefficients; (4) run the leakage demonstration and explain the inflated score; (5) report the
          subgroup errors and the baseline; (6) answer the assessment block.
        </p>
      </div>

      {/* ── Decision ── */}
      <DecisionScenario
        title="Reporting a new readmission model"
        scenario="Your team built a model that predicts 30-day readmission. Its cross-validated error looks strong. A colleague suggests you report that number and start using the model to decide which patients receive extra follow-up calls. What do you do first?"
        options={[
          {
            label: 'Report the cross-validated error and start using the model for follow-up calls straight away',
            feedback: 'Your model may be genuinely useful, and wanting to act on it is understandable. But a single overall score can hide weak subgroups, and you have not yet confirmed the pipeline is free of leakage. Check those first, then pilot the use with monitoring.',
            isCorrect: false,
          },
          {
            label: 'Confirm the pipeline has no leakage, compare with a baseline, report subgroup errors, and evaluate on a held-out test set before deciding how to use it',
            feedback: 'Well reasoned. A trustworthy estimate of prediction error needs a leakage-free procedure, a baseline for comparison, and performance checked across subgroups on data the model was never tuned on. Only then should you think about deployment, and about whether the model is being used to predict or to intervene.',
            isCorrect: true,
          },
          {
            label: 'Drop the cross-validation and report the training error, which is the most complete number',
            feedback: 'Training error is the most optimistic number available, because the model was fitted to those data. Setting aside cross-validation would make the result look better without making it more accurate. Keep held-out evaluation and report it honestly.',
            isCorrect: false,
          },
        ]}
      />

      {/* ── Takeaways ── */}
      <KeyTakeaways items={[
        'Judge a predictor by its error on data it was not fitted or tuned on; training error is optimistic',
        'k-fold cross-validation averages fold errors, and each point is held out exactly once; the estimate is useful but only approximately unbiased',
        'A ridge penalty shrinks coefficients toward zero, trading some bias for lower variance; choose the penalty by cross-validation',
        'Leakage through selection, scaling or late-recorded features inflates the score; put every data-dependent step inside the fold',
        'Compare against a trivial baseline, use metrics that suit the class balance, and report errors by subgroup',
      ]} />

      <h2>Review Questions</h2>

      <ol className="list-decimal list-inside space-y-2 text-sm">
        <li>
          Define the prediction risk of a function <MathBlock inline math="\hat f" />. Explain why the
          conditional mean <MathBlock inline math="E[Y \mid X]" /> is the estimand under squared error, and
          distinguish it from the estimator and the estimate.
        </li>
        <li>
          In 5-fold cross-validation, what fraction of the data trains each fit, and how often is each point
          held out? Write the cross-validation estimate as an average of fold errors.
        </li>
        <li>
          Using the orthonormal example, compute the ridge coefficient when the OLS value is 2 and{' '}
          <MathBlock inline math="\lambda = 4" />. Explain what happens to bias and variance as{' '}
          <MathBlock inline math="\lambda" /> increases.
        </li>
        <li>
          Describe a data-leakage pathway in a pipeline that scales features and selects variables before
          cross-validation. How would you restructure the pipeline, and what diagnostic would reveal the problem?
        </li>
        <li>
          A rare-event classifier has 98% accuracy. Explain why this may be uninformative, state a baseline you
          would compare it against, and explain why a subgroup error table is needed before deployment.
        </li>
      </ol>

      <QuizSection chapterId="ch22" />

    </ChapterLayout>
  )
}
