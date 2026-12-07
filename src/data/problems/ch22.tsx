import type { Problem } from '../types'
import { MathBlock } from '../../components/content/MathBlock'
import { datasetStats as S } from '../datasets/stats'

// Exam-style problems for Chapter 22 (Machine learning for prediction).
// Every number is verified in scripts/checks/problems-ch22.mjs; the labor numbers are
// recomputed there from public/data/labor_study.csv (synthetic data).
export const problems: Problem[] = [
  {
    id: 'ch22-p1',
    title: 'Averaging fold errors',
    level: 'core',
    topic: 'Machine learning for prediction: cross-validation',
    points: 4,
    statement: (
      <p>
        A model is evaluated by 5-fold cross-validation on 500 observations. The fold mean squared errors are
        0.20, 0.18, 0.22, 0.19 and 0.21. What is the cross-validation estimate, and how many observations train
        each fit?
      </p>
    ),
    solution: (
      <div className="space-y-2">
        <MathBlock math="\widehat{\text{CV}} = \tfrac{1}{5}(0.20 + 0.18 + 0.22 + 0.19 + 0.21) = \tfrac{1.00}{5} = 0.20." />
        <p>
          Each fit leaves out one fold of 100 and trains on the other 400 (80%). Assumption: equal fold sizes, so
          the simple average equals the average squared error over all 500 held-out predictions. Meaning: 0.20 is
          our estimate of the error on new data for a model trained on about 400 points.
        </p>
      </div>
    ),
    answer: 'CV = 0.20; 400 observations per fit',
  },
  {
    id: 'ch22-p2',
    title: 'Ridge shrinkage',
    level: 'core',
    topic: 'Machine learning for prediction: regularization',
    points: 4,
    statement: (
      <p>
        With one standardized predictor and <MathBlock inline math="X^\top X = 1" />, least squares gives{' '}
        <MathBlock inline math="\hat\beta_{\text{OLS}} = 3" />. Find the ridge estimate at{' '}
        <MathBlock inline math="\lambda = 0.5" />, and the penalty that halves it again to 1.
      </p>
    ),
    solution: (
      <div className="space-y-2">
        <p>
          Minimizing <MathBlock inline math="\sum_i (y_i - x_i\beta)^2 + \lambda\beta^2" /> gives the first-order
          condition <MathBlock inline math="-2X^\top y + 2(X^\top X + \lambda)\beta = 0" />, so{' '}
          <MathBlock inline math="\hat\beta_\lambda = X^\top y/(1+\lambda) = \hat\beta_{\text{OLS}}/(1+\lambda)" />.
        </p>
        <MathBlock math="\hat\beta_{0.5} = 3/1.5 = 2, \qquad 3/(1+\lambda) = 1 \Rightarrow \lambda = 2." />
        <p>Meaning: the penalty pulls the coefficient toward zero but never to zero for finite λ.</p>
      </div>
    ),
    answer: '2; λ = 2',
  },
  {
    id: 'ch22-p3',
    title: 'Predicting wages in the Labor Market Study',
    level: 'exam',
    topic: 'Machine learning for prediction: train and test error',
    points: 10,
    statement: (
      <div className="space-y-2">
        <p>
          In the synthetic Labor Market Study ({S.labor.n} workers), the first 2,000 rows train each model by
          least squares and the last 1,000 rows are the test set. The test-set variance of log wage is 0.2666.
          Mean squared errors:
        </p>
        <table className="text-sm my-2">
          <thead><tr><th className="pr-4 text-left">Model</th><th className="pr-4">Train MSE</th><th>Test MSE</th></tr></thead>
          <tbody>
            <tr><td className="pr-4">M0: training mean only</td><td className="pr-4">0.2368</td><td>0.2668</td></tr>
            <tr><td className="pr-4">M1: educ, exper, exper², female</td><td className="pr-4">0.1670</td><td>0.1914</td></tr>
            <tr><td className="pr-4">M2: M1 plus region dummies</td><td className="pr-4">0.1630</td><td>0.1838</td></tr>
            <tr><td className="pr-4">M3: M2 plus employer_pay_band dummies</td><td className="pr-4">0.0252</td><td>0.0311</td></tr>
          </tbody>
        </table>
        <ol className="list-[lower-alpha] list-inside space-y-1">
          <li>Compute the test R² of M1, M2 and M3.</li>
          <li>The codebook says employer_pay_band is built from log_wage. Should M3 be reported? Explain.</li>
          <li>
            M1 has 5 parameters and 2,000 training rows. The usual optimism of training error is about{' '}
            <MathBlock inline math="2p\sigma^2/n" />. Is overfitting the main reason test MSE exceeds training
            MSE? What else explains the gap? (Hint: compare 0.2368 and 0.2666.)
          </li>
          <li>Which model would you report, and against which baseline?</li>
        </ol>
      </div>
    ),
    solution: (
      <div className="space-y-2">
        <p>(a) Test R² = 1 − test MSE / test variance:</p>
        <MathBlock math="R^2_{M1} = 1 - \tfrac{0.1914}{0.2666} \approx 0.282, \quad R^2_{M2} = 1 - \tfrac{0.1838}{0.2666} \approx 0.311, \quad R^2_{M3} = 1 - \tfrac{0.0311}{0.2666} \approx 0.883." />
        <p>
          (b) No. The pay band is a function of the outcome itself, so it would not be known for a new worker whose
          wage we want to predict. Its huge R² is leakage, not skill. Classic mistake: judging a feature by how much
          it improves the score instead of asking whether it is available at prediction time.
        </p>
        <p>
          (c) Optimism is about <MathBlock inline math="2 \times 5 \times 0.167 / 2000 \approx 0.0008" />, far less
          than the gap of 0.024. Even the mean-only model, which cannot overfit, is 0.030 worse on the test set,
          because this test half happens to have more spread (0.2666 vs 0.2368 in training). So most of the gap is
          sampling variation between the two halves. Assumption: rows are independent draws, so the split is
          random.
        </p>
        <p>
          (d) M2, with test R² about 0.31, compared with M0 (R² about 0). Meaning: schooling, experience, sex and
          region explain roughly a third of the variation in log wages for new workers; the rest is
          unpredictable from these features.
        </p>
      </div>
    ),
    answer: '(a) 0.282, 0.311, 0.883; (b) no, leakage; (c) mostly sampling noise; (d) M2 vs M0',
  },
  {
    id: 'ch22-p4',
    title: 'Leave-one-out for the sample mean',
    level: 'exam',
    topic: 'Machine learning for prediction: cross-validation',
    points: 10,
    statement: (
      <div className="space-y-2">
        <p>The outcomes are 2, 4, 4, 6. The predictor ignores features and predicts the mean of its training data.</p>
        <ol className="list-[lower-alpha] list-inside space-y-1">
          <li>Compute the training MSE (fit on all four points).</li>
          <li>Compute the leave-one-out CV estimate.</li>
          <li>
            Show that for any data the leave-one-out error for point <MathBlock inline math="i" /> is{' '}
            <MathBlock inline math="\tfrac{n}{n-1}(y_i - \bar y)" />, so CV equals training MSE times{' '}
            <MathBlock inline math="(n/(n-1))^2" />.
          </li>
          <li>What does the factor become for n = 100, and what does this say about training error?</li>
        </ol>
      </div>
    ),
    solution: (
      <div className="space-y-2">
        <p>(a) The mean is 4; residuals −2, 0, 0, 2; training MSE = (4 + 0 + 0 + 4)/4 = 2.</p>
        <p>
          (b) Leaving out 2, the mean of 4, 4, 6 is 14/3, error −8/3. Leaving out a 4, the mean of the rest is 4,
          error 0 (twice). Leaving out 6, the mean is 10/3, error 8/3. So
        </p>
        <MathBlock math="\widehat{\text{CV}} = \tfrac{1}{4}\left(\tfrac{64}{9} + 0 + 0 + \tfrac{64}{9}\right) = \tfrac{32}{9} \approx 3.56." />
        <p>(c) The mean without point i is <MathBlock inline math="\bar y_{(-i)} = (n\bar y - y_i)/(n-1)" />, so</p>
        <MathBlock math="y_i - \bar y_{(-i)} = \frac{(n-1)y_i - n\bar y + y_i}{n-1} = \frac{n}{n-1}(y_i - \bar y)." />
        <p>
          Squaring and averaging gives CV = training MSE × <MathBlock inline math="(n/(n-1))^2" />; here 2 × 16/9 =
          32/9.
        </p>
        <p>
          (d) <MathBlock inline math="(100/99)^2 \approx 1.020" />. Training error understates held-out error even
          for the simplest model, because the point being predicted helped fit the model. The understatement
          shrinks with n and grows with flexibility. Meaning: never report training error as prediction error.
        </p>
      </div>
    ),
    answer: '(a) 2; (b) 32/9 ≈ 3.56; (d) about 1.02',
  },
  {
    id: 'ch22-p5',
    title: 'Accuracy, recall and a hidden subgroup',
    level: 'exam',
    topic: 'Machine learning for prediction: metrics and baselines',
    points: 10,
    statement: (
      <div className="space-y-2">
        <p>
          A screening model is tested on 1,000 cases, 50 of which are positive. It flags 80 cases, of which 40 are
          truly positive. Group A (900 cases) contains 40 positives, of which 38 are flagged; group B (100 cases)
          contains 10 positives, of which 2 are flagged.
        </p>
        <ol className="list-[lower-alpha] list-inside space-y-1">
          <li>Compute accuracy, recall and precision.</li>
          <li>Compute the accuracy of the rule “flag nobody”. What do you conclude about accuracy here?</li>
          <li>Compute recall in each group.</li>
          <li>Write one sentence for the model report.</li>
        </ol>
      </div>
    ),
    solution: (
      <div className="space-y-2">
        <p>
          (a) TP = 40, FP = 80 − 40 = 40, FN = 50 − 40 = 10, TN = 950 − 40 = 910. Accuracy = (40 + 910)/1000 =
          0.95; recall = 40/50 = 0.80; precision = 40/80 = 0.50.
        </p>
        <p>
          (b) Flag nobody: 950/1000 = 0.95, the same accuracy. Classic mistake: reading 95% accuracy as success on
          a rare outcome. Accuracy cannot separate this model from a useless one; recall and precision can.
        </p>
        <p>(c) Group A recall = 38/40 = 0.95; group B recall = 2/10 = 0.20.</p>
        <p>
          (d) “The model finds 80% of positives overall (half of its flags are correct), but only 2 of 10 positives
          in group B; group B is too small to estimate this precisely, and the model should not be used for group
          B without more data.” Meaning: the headline recall is a weighted average that is dominated by group A.
        </p>
      </div>
    ),
    answer: '(a) 0.95, 0.80, 0.50; (b) 0.95; (c) 0.95 and 0.20',
  },
  {
    id: 'ch22-p6',
    title: 'A good predictor is not a policy guide',
    level: 'exam',
    topic: 'Machine learning for prediction: prediction versus causation',
    points: 10,
    statement: (
      <div className="space-y-2">
        <p>
          In the synthetic Labor Market Study, the regression of log wage on schooling alone gives a slope of{' '}
          {S.labor.shortRegression.slope}. Adding ability (observed here only for teaching) gives{' '}
          {S.labor.longRegression.slopeEduc}. The data were built with a true return of{' '}
          {S.labor.trueDgp.returnToSchooling} per year.
        </p>
        <ol className="list-[lower-alpha] list-inside space-y-1">
          <li>For predicting wages of new workers whose ability is unknown, which slope is the right one to use?</li>
          <li>A ministry asks how much four more years of school would raise a worker’s log wage. Give the predictive and the causal answers.</li>
          <li>Explain the gap using omitted variable bias, with the numbers.</li>
          <li>Why does cross-validation not detect this problem?</li>
        </ol>
      </div>
    ),
    solution: (
      <div className="space-y-2">
        <p>
          (a) The short slope {S.labor.shortRegression.slope}: it is the best linear predictor given the features
          we will actually see. It correctly uses schooling as a signal of ability.
        </p>
        <p>
          (b) Predictive: workers with four more years earn about 4 × 0.11 = 0.44 more log points on average.
          Causal: four more years raise log wage by 4 × 0.08 = 0.32.
        </p>
        <p>(c) From Chapter 17, short minus long equals the ability coefficient times the slope of ability on schooling:</p>
        <MathBlock math={`${S.labor.shortRegression.slope} - ${S.labor.longRegression.slopeEduc} = ${S.labor.ovbIdentity.shortMinusLong} \\approx ${S.labor.longRegression.slopeAbility} \\times ${S.labor.abilityOnEduc}.`} />
        <p>
          (d) Cross-validation scores predictions on new draws from the same population, where schooling and
          ability stay correlated, so the short model predicts well there. A policy changes schooling without
          changing ability, a different population. Classic mistake: reading a predictive coefficient as the effect
          of an intervention. Meaning: use the predictor to forecast, and an experiment, RD or IV design (Chapters
          14, 18, 19) to answer what-if questions.
        </p>
      </div>
    ),
    answer: '(a) 0.11; (b) 0.44 predictive vs 0.32 causal; (c) gap 0.031 = 0.111 × 0.279',
  },
  {
    id: 'ch22-p7',
    title: 'The best ridge penalty',
    level: 'stretch',
    topic: 'Machine learning for prediction: bias-variance trade-off',
    points: 8,
    statement: (
      <p>
        In the orthonormal case, <MathBlock inline math="\hat\beta_{\text{OLS}} \sim N(\beta, \sigma^2)" /> and the
        ridge estimate is <MathBlock inline math="\hat\beta_\lambda = \hat\beta_{\text{OLS}}/(1+\lambda)" />. Derive
        its bias, variance and mean squared error, find the penalty that minimizes the MSE, and evaluate it for{' '}
        <MathBlock inline math="\beta = 1,\ \sigma^2 = 0.5" />.
      </p>
    ),
    solution: (
      <div className="space-y-2">
        <MathBlock math="\text{Bias} = \frac{\beta}{1+\lambda} - \beta = -\frac{\lambda\beta}{1+\lambda}, \qquad \text{Var} = \frac{\sigma^2}{(1+\lambda)^2}, \qquad \text{MSE}(\lambda) = \frac{\lambda^2\beta^2 + \sigma^2}{(1+\lambda)^2}." />
        <p>Differentiate and set to zero:</p>
        <MathBlock math="\frac{2\lambda\beta^2}{(1+\lambda)^2} - \frac{2(\lambda^2\beta^2+\sigma^2)}{(1+\lambda)^3} = 0 \;\Rightarrow\; \lambda\beta^2(1+\lambda) = \lambda^2\beta^2 + \sigma^2 \;\Rightarrow\; \lambda^* = \frac{\sigma^2}{\beta^2}." />
        <p>
          With <MathBlock inline math="\beta = 1, \sigma^2 = 0.5" />: <MathBlock inline math="\lambda^* = 0.5" />, bias
          −1/3, variance 0.5/2.25 = 2/9, MSE = 1/9 + 2/9 = 1/3, against 0.5 for OLS. In general{' '}
          <MathBlock inline math="\text{MSE}(\lambda^*) = \sigma^2\beta^2/(\beta^2+\sigma^2) < \sigma^2" />.
        </p>
        <p>
          Twist: the best λ depends on the unknown β, which is why it is chosen by cross-validation in practice.
          Meaning: accepting some bias can lower total error when the estimate is noisy relative to the signal
          (Chapter 12’s bias–variance decomposition of MSE).
        </p>
      </div>
    ),
    answer: 'λ* = σ²/β² = 0.5; MSE = 1/3 (vs 0.5 for OLS)',
  },
]
