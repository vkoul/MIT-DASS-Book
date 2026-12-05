import type { QuizQuestion, Flashcard, ConceptDefinition, FormulaEntry, CaseStudy } from '../types'
import { MathBlock } from '../../components/content/MathBlock'

// Independently authored. Aligned to the official course topic machine learning for
// prediction (Week 11 guest lecture). The lecture slides are not reproduced here.

export const quiz: QuizQuestion[] = [
  {
    id: 'ch22-q1',
    question: 'Why is a held-out test set used to report a predictor\'s performance?',
    options: [
      { id: 'a', text: 'Because training error is the quantity we want to minimize in the population' },
      { id: 'b', text: 'Because its error is an honest estimate of prediction risk on data the model was not fitted or tuned on' },
      { id: 'c', text: 'Because it always produces a lower error than the training set' },
      { id: 'd', text: 'Because it removes the need to choose a tuning parameter' },
    ],
    correctId: 'b',
    explanation: 'The test set is untouched by fitting and tuning, so its error estimates the risk on new draws from the population. Option a is tempting but wrong: training error is optimistic because the model was fitted to those points. Option c is backwards, since held-out error is usually larger than training error, and option d confuses reporting with tuning.',
  },
  {
    id: 'ch22-q2',
    question: 'In 5-fold cross-validation, what does each fit use, and how often is each observation held out?',
    options: [
      { id: 'a', text: 'All of the data, and each observation is held out zero times' },
      { id: 'b', text: 'Twenty percent of the data, and there are five fits in total' },
      { id: 'c', text: 'Eighty percent of the data, and each observation is held out exactly once' },
      { id: 'd', text: 'Eighty percent of the data, and each observation is held out five times' },
    ],
    correctId: 'c',
    explanation: 'Each fold is held out once while the other four folds train the model, so each fit uses 80% of the data and every observation is held out exactly once. Option d is the tempting confusion: the fold count is five, but each point appears in only one fold. Option b describes the held-out share, not the training share.',
  },
  {
    id: 'ch22-q3',
    question: 'What happens to the bias and variance of a ridge-penalized linear fit as the penalty lambda increases?',
    options: [
      { id: 'a', text: 'Bias increases and variance decreases, because coefficients are pulled toward zero' },
      { id: 'b', text: 'Both bias and variance increase, because the penalty adds noise' },
      { id: 'c', text: 'Coefficients grow larger, which reduces bias' },
      { id: 'd', text: 'The fit is unchanged, because the penalty only affects the intercept' },
    ],
    correctId: 'a',
    explanation: 'The penalty shrinks coefficients toward zero, so the fit is more biased toward zero but varies less across samples. In the orthonormal example the coefficient is 2/(1 + lambda), so it falls as lambda rises. Option c is the opposite of what the penalty does, and option b mistakes a bias-variance trade-off for a loss on both fronts.',
  },
  {
    id: 'ch22-q4',
    question: 'Which step most inflates a cross-validated score when it is done on the full sample before splitting the data?',
    options: [
      { id: 'a', text: 'Fitting the final model on all of the training data after cross-validation' },
      { id: 'b', text: 'Reporting the standard deviation of the fold errors' },
      { id: 'c', text: 'Choosing the number of folds K' },
      { id: 'd', text: 'Choosing the feature most correlated with the outcome on the full sample before splitting' },
    ],
    correctId: 'd',
    explanation: 'Selecting a feature using the outcome of every observation lets information from the held-out folds shape the model, so the held-out errors are no longer independent of the choice. Option a is the normal final fit and is not leakage. Option b is a reporting choice, and option c affects precision, not the direction of the bias.',
  },
  {
    id: 'ch22-q5',
    question: 'A rule predicts "no readmission" for everyone, and 1% of patients are readmitted. Which statement is correct?',
    options: [
      { id: 'a', text: 'The rule has 99% accuracy, so it is a strong model' },
      { id: 'b', text: 'The rule has 99% accuracy but zero recall, so accuracy alone is uninformative for this rare outcome' },
      { id: 'c', text: 'Accuracy is always the best metric, so the rule is the best available choice' },
      { id: 'd', text: 'A baseline is irrelevant when the outcome is rare' },
    ],
    correctId: 'b',
    explanation: 'The rule is right on the 99% who are not readmitted, so its accuracy is 0.99, but it catches none of the readmissions, so its recall is 0. For rare outcomes accuracy hides this, and the trivial rule is exactly the baseline a model must beat. Option a is the tempting trap, and option d reverses the point: rare outcomes make a baseline more important, not less.',
  },
]

export const flashcards: Flashcard[] = [
  {
    front: 'What is the prediction risk of a function f-hat under squared error loss?',
    back: 'R(f-hat) = E[(Y - f-hat(X))^2], the expected squared error on a new draw from the population. It is the quantity we want to estimate, and it cannot be computed directly because the population is unobserved.',
    chapter: 'ch22',
  },
  {
    front: 'Why is the conditional mean E[Y | X] the best predictor under squared error?',
    back: 'Write Y = f*(X) + e with E[e | X] = 0. For any other function, the excess risk equals E[(f*(X) - f-hat(X))^2], which is never negative. So f*(X) = E[Y | X] has the smallest risk.',
    chapter: 'ch22',
  },
  {
    front: 'Distinguish estimand, estimator and estimate in prediction.',
    back: 'The estimand is the target, such as E[Y | X]. The estimator is the rule that maps a training sample to a function, such as least squares or nearest neighbours. The estimate is the specific fitted function or its predictions from one training sample.',
    chapter: 'ch22',
  },
  {
    front: 'What are the three data roles in a standard train, validate, test workflow?',
    back: 'Training data fit the candidate models; validation data choose among them, such as the penalty or flexibility level; test data are used once at the end to report performance and must be untouched by any decision.',
    chapter: 'ch22',
  },
  {
    front: 'What is the k-fold cross-validation estimate?',
    back: 'CV = (1/K) times the sum over k of MSE_k, where MSE_k is the mean squared error on fold k for the model fitted on the other K - 1 folds. Every observation is held out exactly once.',
    chapter: 'ch22',
  },
  {
    front: 'In leave-one-out cross-validation for the toy points (1,2), (2,4), (3,6), (4,8), what is the CV estimate for the mean-only predictor?',
    back: 'The squared errors are 16, 16/9, 16/9 and 16, summing to 320/9. Dividing by n = 4 gives 80/9, about 8.89. A line fitted by least squares gets 0 for the same toy data.',
    chapter: 'ch22',
  },
  {
    front: 'What does a ridge penalty do to coefficients, and what is the orthonormal-case formula?',
    back: 'It adds lambda times the sum of squared coefficients to the least-squares objective, pulling coefficients toward zero. With X-transpose X equal to I, the ridge coefficient is the OLS value divided by (1 + lambda).',
    chapter: 'ch22',
  },
  {
    front: 'What is data leakage in a prediction pipeline?',
    back: 'Leakage is information from held-out data reaching the fitting procedure, through steps such as full-sample feature selection or scaling, or through features recorded after the outcome. It makes the error estimate look better than the real performance.',
    chapter: 'ch22',
  },
  {
    front: 'Why can an overall error rate hide a poorly served subgroup?',
    back: 'The overall error is a case-weighted average. A small group with a high error rate contributes little to the average, so the headline can look acceptable while that group is wrong much more often. Report errors by subgroup with their sizes.',
    chapter: 'ch22',
  },
  {
    front: 'Why is a good predictor not enough to justify an intervention?',
    back: 'A predictor estimates E[Y | X], what outcomes look like among people with features X. An intervention changes X, and the prediction may reflect background risk that drives both X and Y. Answering what-if questions needs a causal design.',
    chapter: 'ch22',
  },
]

export const concepts: ConceptDefinition[] = [
  {
    id: 'ml-prediction-risk',
    displayName: 'Prediction Risk',
    shortDefinition: 'The expected loss of a predictor on a new draw from the population.',
    content: (
      <div>
        <p>
          For a prediction function <MathBlock inline math="\hat f" />, the prediction risk under squared error is{' '}
          <MathBlock inline math="R(\hat f) = E[(Y - \hat f(X))^2]" />. It averages over new draws, so it measures
          performance on unseen data rather than on the data used to fit the model.
        </p>
        <p>
          Under squared error the best possible risk-minimizing function is the conditional mean{' '}
          <MathBlock inline math="E[Y \mid X]" />. Any estimated predictor can be judged by how far its risk
          exceeds this floor.
        </p>
      </div>
    ),
    prerequisites: [],
    chapterOrigin: 'ch22',
    category: 'prediction',
  },
  {
    id: 'ml-train-test-split',
    displayName: 'Train, Validation and Test Split',
    shortDefinition: 'Separating data into roles so that fitting, tuning and reporting never share the same points.',
    content: (
      <div>
        <p>
          Training data fit candidate models, validation data choose among them, and test data give the final
          report. The test set must stay untouched by every decision, or its error no longer estimates risk on
          new data.
        </p>
        <p>
          The split is only meaningful if the held-out data come from the same population and are independent
          of the fit. Time-ordered or clustered data need splits that respect that structure.
        </p>
      </div>
    ),
    prerequisites: ['ml-prediction-risk'],
    chapterOrigin: 'ch22',
    category: 'prediction',
  },
  {
    id: 'ml-cross-validation',
    displayName: 'k-Fold Cross-Validation',
    shortDefinition: 'Averaging held-out error over K folds so that every observation is used for testing once.',
    content: (
      <div>
        <p>
          Split the data into K folds. For each fold, fit on the other folds and record the mean squared error on
          the held-out fold. The cross-validation estimate is the average of these fold errors:{' '}
          <MathBlock inline math="\widehat{CV} = \tfrac{1}{K}\sum_k MSE_k" />.
        </p>
        <p>
          It uses the data more efficiently than a single split, but the folds share training data, so the estimate
          is only approximately unbiased and its standard error is not a simple formula.
        </p>
      </div>
    ),
    prerequisites: ['ml-train-test-split'],
    chapterOrigin: 'ch22',
    category: 'prediction',
  },
  {
    id: 'ml-regularization',
    displayName: 'Regularization (Ridge Penalty)',
    shortDefinition: 'Adding a penalty on coefficient size to trade a little bias for lower variance.',
    content: (
      <div>
        <p>
          Ridge regression minimizes the residual sum of squares plus{' '}
          <MathBlock inline math="\lambda \sum_j \beta_j^2" />. The penalty shrinks coefficients toward zero.
          In an orthonormal design the ridge coefficient is the OLS value divided by{' '}
          <MathBlock inline math="1 + \lambda" />.
        </p>
        <p>
          The penalty strength is chosen by cross-validation. Too little penalty overfits; too much underfits.
        </p>
      </div>
    ),
    prerequisites: ['ml-cross-validation'],
    chapterOrigin: 'ch22',
    category: 'prediction',
  },
  {
    id: 'ml-leakage',
    displayName: 'Data Leakage',
    shortDefinition: 'Information from held-out data reaching the fitting procedure, which inflates measured performance.',
    content: (
      <div>
        <p>
          Common forms include selecting features on the full sample, scaling with full-sample statistics, and using
          variables recorded after the outcome. The result looks better than the real performance.
        </p>
        <p>
          The fix is to put every data-dependent step inside each training fold, a pattern often called nested or
          pipelined cross-validation. A diagnostic is to rerun the full pipeline on shuffled outcomes: a pipeline that
          still scores well is using information it should not have.
        </p>
      </div>
    ),
    prerequisites: ['ml-cross-validation'],
    chapterOrigin: 'ch22',
    category: 'prediction',
  },
  {
    id: 'ml-baseline-metric',
    displayName: 'Baseline and Class-Balance Metrics',
    shortDefinition: 'Comparing a model with a trivial rule and reporting metrics that suit the class balance.',
    content: (
      <div>
        <p>
          A rule that always predicts the majority class can have high accuracy and zero recall for a rare outcome.
          Always compare against such a trivial baseline.
        </p>
        <p>
          For imbalanced outcomes report recall, precision or calibration alongside accuracy, and report errors by
          subgroup, since the case-weighted overall error can hide a poorly served group.
        </p>
      </div>
    ),
    prerequisites: ['ml-prediction-risk'],
    chapterOrigin: 'ch22',
    category: 'prediction',
  },
]

export const formulas: FormulaEntry[] = [
  {
    name: 'Prediction risk (squared error)',
    tex: 'R(\\hat f) = E\\big[(Y - \\hat f(X))^2\\big]',
    chapter: 'Ch 22',
    note: 'The expected loss on a new draw; the quantity cross-validation and test sets estimate.',
  },
  {
    name: 'k-fold cross-validation estimate',
    tex: '\\widehat{CV} = \\frac{1}{K}\\sum_{k=1}^{K} MSE_k',
    chapter: 'Ch 22',
    note: 'Each observation is held out exactly once; each fit uses (K - 1)/K of the data.',
  },
  {
    name: 'Ridge objective and orthonormal shrinkage',
    tex: '\\hat\\beta_\\lambda = \\arg\\min_\\beta \\sum_i (y_i - x_i^\\top\\beta)^2 + \\lambda\\sum_j \\beta_j^2, \\qquad \\hat\\beta_\\lambda = \\frac{\\hat\\beta_{OLS}}{1+\\lambda} \\text{ when } X^\\top X = I',
    chapter: 'Ch 22',
    note: 'The penalty shrinks coefficients toward zero; lambda is chosen by cross-validation.',
  },
]

export const caseStudies: CaseStudy[] = [
  {
    title: 'The Netflix Prize (2006 to 2009)',
    chapter: 'Ch 22',
    summary: 'Netflix offered a prize for improving its movie-rating predictor. Entries were scored on ratings held back by the organizers, so the teams could not tune against the scoring data.',
    takeaway: 'A prediction contest works as a test of generalization only when the scored data are held out from the people who build the model.',
  },
  {
    title: 'Hypothetical: a readmission model with a late-recorded feature (labelled hypothetical)',
    chapter: 'Ch 22',
    summary: 'In a made-up scenario, a readmission model includes a discharge code that is only entered after a readmission is recorded. Cross-validated accuracy looks excellent. Removing the late feature drops the score to a level closer to the baseline.',
    takeaway: 'A feature that is only known after the outcome is leakage, and it can make a model look far better than it is.',
  },
]
