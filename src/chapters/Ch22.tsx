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
          labelled synthetic or hypothetical. Notation follows the course&apos;s earlier lectures on estimation and
          the linear model (Chapters 12 and 16). It is not an official MIT text.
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

      <ChapterBridge
        builtOn={[
          { to: '/ch12', label: 'Ch 12: Estimation', why: 'Prediction error is a mean squared error, and its bias-variance split is the one from estimation theory.' },
          { to: '/ch16', label: 'Ch 16: The Linear Model and Multiple Regression', why: 'Least squares is the workhorse predictor here, and ridge is least squares with a penalty.' },
        ]}
        leadsTo={[
          { to: '/ch14', label: 'Ch 14: Causality and Randomized Experiments', why: 'A predictor estimates what outcomes look like given features; only a design such as an experiment tells you what happens when you change them.' },
        ]}
      />

      {/* ── Prerequisites ── */}
      <h2>Prerequisites</h2>

      <p>
        This chapter assumes the expectation and variance rules from earlier chapters (ch1&ndash;ch10),
        in particular the{' '}
        <ConceptLink conceptId="conditional-expectation">conditional expectation</ConceptLink> of Chapter 9,
        the decomposition of{' '}
        <ConceptLink conceptId="est-bias-variance-mse">mean squared error into bias and variance</ConceptLink>{' '}
        from Chapter 12, and the{' '}
        <ConceptLink conceptId="lin-ols-objective">least-squares objective</ConceptLink> from Chapter 16, used
        here only as a fitting rule. Useful concept links:{' '}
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

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: under squared error, the best guess for a group is that group&apos;s average.</p>
        <ul className="list-disc list-inside text-sm text-sky-900 dark:text-sky-100 mt-2 space-y-1">
          <li><strong>Picture.</strong> Guess the log wage of a worker with 12 years of schooling: the guess that minimizes average squared error is the mean log wage of all such workers.</li>
          <li><strong>Why it works.</strong> Write <MathBlock inline math="Y - \hat f = (Y - f^*) + (f^* - \hat f)" />. The first piece is noise with mean zero given <MathBlock inline math="X" />, so it is uncorrelated with the second, and the risk splits into noise variance plus the squared distance from <MathBlock inline math="f^*" />.</li>
          <li><strong>Common mistake.</strong> Thinking a better model can push risk below the noise variance. Counterexample: if <MathBlock inline math="Y = f^*(X) + \varepsilon" /> with variance 0.06, no function of <MathBlock inline math="X" /> has risk below 0.06; the rest is unpredictable from these features.</li>
        </ul>
      </div>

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

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: cross-validation is a rehearsal in which every point takes one turn as the unseen case.</p>
        <ul className="list-disc list-inside text-sm text-sky-900 dark:text-sky-100 mt-2 space-y-1">
          <li><strong>Picture.</strong> A teacher writes five practice exams from five chapters of notes, each time studying four chapters and testing on the fifth.</li>
          <li><strong>Why it works.</strong> The point being scored never helped fit the model that scores it, so its error behaves like an error on new data. Averaging over folds uses every point for testing without ever testing on training data.</li>
          <li><strong>Common mistake.</strong> Scoring the model on the data it was fitted to. Even the sample mean is fooled: on 2, 4, 4, 6 its training MSE is 2 but its leave-one-out MSE is 32/9, about 3.56 (Problem 4).</li>
        </ul>
      </div>

      <RunningCase dataset="labor" title="Predicting log wages: training error, cross-validation and a test set">
        <p>
          Split the {S.labor.n} workers into the first 2,000 (training) and the last 1,000 (test). Fit by least
          squares on the training rows and score on the test rows:
        </p>
        <ul className="list-disc list-inside space-y-1">
          <li>Training mean only (the baseline): test MSE 0.2668, test R&sup2; about 0.</li>
          <li>Schooling, experience, experience squared and female: training MSE 0.1670, 5-fold CV MSE on the training half 0.168 (fold values from 0.151 to 0.184), test MSE 0.1914, test R&sup2; 0.28.</li>
          <li>The same plus region dummies: test MSE 0.1838, test R&sup2; 0.31.</li>
        </ul>
        <p>
          The model beats the baseline clearly. The training-to-test gap here is mostly not overfitting (five
          parameters and 2,000 rows add an optimism of under 0.001); the test half simply has more spread (variance
          0.2666 against 0.2368), which the spread of the fold errors already warned about. The{' '}
          <ConceptLink conceptId="lin-r-squared">R-squared</ConceptLink> of about 0.3 says that most variation in
          wages is not predictable from these features. <strong>What it cannot show:</strong> how wages would change
          if anyone&apos;s schooling were changed (see below), and how the model would do in a population with a
          different mix of workers.
        </p>
      </RunningCase>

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

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: a penalty buys stability with a little bias.</p>
        <ul className="list-disc list-inside text-sm text-sky-900 dark:text-sky-100 mt-2 space-y-1">
          <li><strong>Picture.</strong> A weather forecaster who has seen only three days of data does better by pulling her forecast toward the long-run average than by trusting those three days fully.</li>
          <li><strong>Why it works.</strong> Mean squared error is bias squared plus variance (Chapter 12). Shrinking by <MathBlock inline math="1/(1+\lambda)" /> multiplies the variance by <MathBlock inline math="1/(1+\lambda)^2" /> while adding bias <MathBlock inline math="-\lambda\beta/(1+\lambda)" />; for small λ the variance falls faster than the squared bias rises.</li>
          <li><strong>Common mistake.</strong> &ldquo;An unbiased estimator is always better.&rdquo; Counterexample: with <MathBlock inline math="\beta = 1" /> and OLS variance 0.5, ridge with λ = 0.5 has MSE 1/3 against 0.5 for OLS (Problem 7).</li>
        </ul>
      </div>

      <ExpandableReading title="Deep dive: other ways to control flexibility">
        <p>
          Ridge is one member of a family. The <strong>lasso</strong> replaces the squared penalty by{' '}
          <MathBlock inline math="\lambda\sum_j |\beta_j|" />; in the orthonormal case it subtracts λ/2 from the size
          of each OLS coefficient and sets small ones exactly to zero, so it also selects variables. A{' '}
          <strong>k-nearest-neighbour</strong> rule averages the outcomes of the k closest training points; small k
          is flexible and noisy, large k smooth and biased, the same{' '}
          <ConceptLink conceptId="np-bandwidth-tradeoff">bandwidth trade-off</ConceptLink> as kernel regression in
          Chapter 15. A <strong>regression tree</strong> splits the feature space into boxes and predicts the box
          mean, which is the binning estimator of Chapter 15 with data-chosen bins; its depth is the tuning
          parameter, and averaging many trees fitted to resampled data (a random forest) reduces variance.
        </p>
        <p>
          In every case the recipe is the same: a tuning parameter sets flexibility, cross-validation chooses it,
          and the test set reports the result once.
        </p>
      </ExpandableReading>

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

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: leakage is seeing the exam answers while writing the practice exam.</p>
        <ul className="list-disc list-inside text-sm text-sky-900 dark:text-sky-100 mt-2 space-y-1">
          <li><strong>Picture.</strong> A feature that is only filled in after the outcome is known is a copy of the answer key with a different column name.</li>
          <li><strong>Why it works.</strong> Held-out error is honest only if the held-out outcomes played no part in building the model. Any step that looks at them, or any feature computed from them, breaks that independence, so the score measures memory rather than prediction.</li>
          <li><strong>Common mistake.</strong> Asking &ldquo;does the feature improve the score?&rdquo; instead of &ldquo;will the feature exist, with the same meaning, at the moment of prediction?&rdquo; The pay band below improves the score enormously and fails the second question.</li>
        </ul>
      </div>

      <RunningCase dataset="labor" title="Leakage through employer_pay_band">
        <p>
          The study records each worker&apos;s employer pay band, five groups of 600 workers built from the wage
          itself (mean log wage 2.05 in band 1 and 3.43 in band 5). Add the band dummies to the wage model and the
          test MSE falls from 0.1838 to 0.0311, a test R&sup2; of 0.88 instead of 0.31. The split was honest and the
          test rows were never used for fitting, so cross-validation and the test set both look excellent.
        </p>
        <p>
          The leak is in the feature, not the procedure: for a new worker whose wage we want to predict, the pay
          band is not yet known, because it is defined by that wage. <strong>What the analysis shows:</strong> a
          too-good-to-be-true score is the signal to audit each feature&apos;s timing and construction.{' '}
          <strong>What it cannot show:</strong> no amount of resampling detects this kind of leakage; only knowing
          how the variable was made does (here, the codebook says so).
        </p>
      </RunningCase>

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
        tool; it simply does not answer what-if questions by itself. In the language of Chapter 14, a predictor
        compares different people who happen to have different features, while an intervention compares the{' '}
        <ConceptLink conceptId="exp-potential-outcomes">potential outcomes</ConceptLink> of the same people under
        different features.
      </p>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: a good predictor uses every correlation, including the ones a policy would break.</p>
        <ul className="list-disc list-inside text-sm text-sky-900 dark:text-sky-100 mt-2 space-y-1">
          <li><strong>Picture.</strong> Umbrellas predict rain very well; handing out umbrellas does not make it rain.</li>
          <li><strong>Why it works.</strong> The predictive coefficient on a feature absorbs everything that travels with it in the data. An intervention moves the feature alone, so it changes the outcome only through the feature&apos;s own causal path.</li>
          <li><strong>Common mistake.</strong> Reading a predictive coefficient as an effect. Counterexample: in the running case below, schooling predicts 0.11 log points per year but causes 0.08.</li>
        </ul>
      </div>

      <RunningCase dataset="labor" title="The schooling coefficient: excellent for prediction, wrong for policy">
        <p>
          Regressing log wage on schooling alone gives a slope of {S.labor.shortRegression.slope}; adding ability
          (recorded here only for teaching) gives {S.labor.longRegression.slopeEduc}, close to the true return of{' '}
          {S.labor.trueDgp.returnToSchooling} built into the data. The gap of {S.labor.ovbIdentity.shortMinusLong} is
          exactly the{' '}
          <ConceptLink conceptId="reg-omitted-variable-bias">omitted variable bias</ConceptLink> of Chapter 17:
          ability&apos;s coefficient ({S.labor.longRegression.slopeAbility}) times the slope of ability on schooling
          ({S.labor.abilityOnEduc}).
        </p>
        <p>
          For predicting the wage of a new worker whose ability we cannot see, the short slope is the right one: it
          uses schooling as a signal of ability, and it validates well on held-out workers. For a ministry asking
          what four extra years of school would do, it overstates the answer (0.44 against 0.32 log points).{' '}
          <strong>What it cannot show:</strong> held-out accuracy says nothing about which of the two numbers is
          causal; only the design (the distance instrument of Chapter 19 or the scholarship cutoff of Chapter 18)
          can.
        </p>
      </RunningCase>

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

      <ExpandableReading title="Deep dive: how optimistic is training error?">
        <p>
          For the sample mean there is an exact answer. Leaving out point <MathBlock inline math="i" /> changes the
          mean to <MathBlock inline math="(n\bar y - y_i)/(n-1)" />, so the held-out error is{' '}
          <MathBlock inline math="\tfrac{n}{n-1}(y_i - \bar y)" /> and the leave-one-out error is the training error
          times <MathBlock inline math="(n/(n-1))^2" />. The point being predicted pulled the fit toward itself.
        </p>
        <p>
          For least squares with <MathBlock inline math="p" /> coefficients and noise variance{' '}
          <MathBlock inline math="\sigma^2" />, the expected training error is{' '}
          <MathBlock inline math="\sigma^2 (n - p)/n" /> while the expected error at the same feature values with new
          noise is <MathBlock inline math="\sigma^2 (n + p)/n" />, an optimism of about{' '}
          <MathBlock inline math="2p\sigma^2/n" />. It grows with the number of parameters and shrinks with the
          sample size, which is why a flexible model on a small sample can look perfect in training and fail on new
          data. Cross-validation estimates this gap empirically, for any estimator, without a formula.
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

      <ProblemSet chapterId="ch22" />

      <QuizSection chapterId="ch22" />

    </ChapterLayout>
  )
}
