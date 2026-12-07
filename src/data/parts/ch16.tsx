import type { QuizQuestion, Flashcard, ConceptDefinition, FormulaEntry, CaseStudy } from '../types'
import { MathBlock } from '../../components/content/MathBlock'

export const quiz: QuizQuestion[] = [
  {
    id: 'ch16-q1',
    question: 'The OLS coefficient vector is defined as the vector b that minimizes which quantity?',
    options: [
      { id: 'a', text: 'The sum of the absolute residuals' },
      { id: 'b', text: 'The sum of the squared residuals' },
      { id: 'c', text: 'The R-squared of the fitted model' },
      { id: 'd', text: 'The number of regressors in the model' },
    ],
    correctId: 'b',
    explanation: 'OLS chooses b to make the sum of squared residuals, (y - Xb)\'(y - Xb), as small as possible. Option a describes a different criterion (least absolute deviations), which gives a different estimator. Option c is a fit summary computed after the coefficients are chosen, not the thing being minimized. Option d is fixed by the model design, not chosen by OLS.',
  },
  {
    id: 'ch16-q2',
    question: 'Under full column rank of the design matrix X, why does the normal-equation solution b = (X\'X)^(-1) X\'y exist and is unique?',
    options: [
      { id: 'a', text: 'Because the residuals always sum to one' },
      { id: 'b', text: 'Because X\'X is invertible, so the linear system has exactly one solution' },
      { id: 'c', text: 'Because the R-squared equals one for every full-rank model' },
      { id: 'd', text: 'Because the errors are assumed to be normally distributed' },
    ],
    correctId: 'b',
    explanation: 'Full column rank means no regressor is an exact linear combination of the others, and this makes X\'X invertible. The normal equations then have a single solution. Option a is false: the residuals sum to zero when the model has an intercept, not one. Option c is false, since R-squared is generally below one. Option d is not needed for the algebra of OLS; normality matters only for exact small-sample t intervals.',
  },
  {
    id: 'ch16-q3',
    question: 'In a multiple regression, the Frisch-Waugh-Lovell result says the coefficient on x1 equals which of the following?',
    options: [
      { id: 'a', text: 'The slope from a simple regression of y on x1 alone' },
      { id: 'b', text: 'The slope from regressing the residuals of y on the other regressors on the residuals of x1 on the other regressors' },
      { id: 'c', text: 'The correlation between y and x1 multiplied by the standard deviation of y' },
      { id: 'd', text: 'The average of y divided by the average of x1' },
    ],
    correctId: 'b',
    explanation: 'Partialling out the other regressors from both y and x1, and then regressing one residual on the other, gives exactly the multiple-regression coefficient on x1. Option a is the tempting wrong answer: it omits the adjustment for the other regressors, so in general it gives a different number. In the lab design, the simple slope on x1 is about 1.4 while the partial effect is 2. Option c and option d are not the FWL result.',
  },
  {
    id: 'ch16-q4',
    question: 'In Worked Example 2 (four points, x1 = 1, 2, 3, 4; x2 = 1, 0, 1, 0; y = 2, 3, 5, 7), what is the R-squared?',
    options: [
      { id: 'a', text: '0.25' },
      { id: 'b', text: '58/59, about 0.983' },
      { id: 'c', text: '14.75' },
      { id: 'd', text: '1' },
    ],
    correctId: 'b',
    explanation: 'The residual sum of squares is 0.25 and the total sum of squares around the mean is 14.75 = 59/4, so R-squared = 1 - 0.25/14.75 = 58/59. Option a is the residual sum of squares, not R-squared. Option c is the total sum of squares, not a proportion. Option d would require a perfect fit, which the residuals of plus or minus 0.25 rule out.',
  },
  {
    id: 'ch16-q5',
    question: 'Which statement about R-squared in an OLS model with an intercept is correct?',
    options: [
      { id: 'a', text: 'A high R-squared shows that a coefficient is causal' },
      { id: 'b', text: 'R-squared cannot fall when a regressor is added to the model' },
      { id: 'c', text: 'A high R-squared proves the model is correctly specified' },
      { id: 'd', text: 'R-squared is the t statistic of the slope coefficient' },
    ],
    correctId: 'b',
    explanation: 'With an intercept, the larger model contains the smaller one, and OLS minimizes the residual sum of squares, so the fit cannot get worse when a regressor is added. That is why adjusted R-squared and out-of-sample checks exist. Option a confuses fit with causation, and option c confuses fit with correct specification: a misspecified model can fit well. Option d is a different statistic, computed as the coefficient divided by its standard error.',
  },
]

export const flashcards: Flashcard[] = [
  {
    front: 'What is the difference between the estimand, the estimator and the estimate in a regression?',
    back: 'The estimand is the population quantity of interest, such as the coefficient beta_j. The estimator is the rule that turns data into a guess, such as (X\'X)^(-1) X\'y. The estimate is the number that results from one sample. The estimand is fixed; the estimate changes from sample to sample.',
    chapter: 'ch16',
  },
  {
    front: 'What does OLS minimize, and what are the normal equations?',
    back: 'OLS minimizes the sum of squared residuals, S(b) = (y - Xb)\'(y - Xb). Setting the gradient to zero gives the normal equations X\'Xb = X\'y, which under full column rank have the unique solution b = (X\'X)^(-1) X\'y.',
    chapter: 'ch16',
  },
  {
    front: 'What orthogonality property do OLS residuals have?',
    back: 'X\'e = 0. Every column of X, including the column of ones for the intercept, is orthogonal to the residual vector. So the residuals sum to zero and carry no leftover linear information from any regressor.',
    chapter: 'ch16',
  },
  {
    front: 'In Worked Example 1 (x = 1 to 5, y = 2, 4, 5, 4, 5), what are the OLS slope and intercept?',
    back: 'The centred sums are S_xx = 10 and S_xy = 6. So the slope is 6/10 = 0.6, and the intercept is 4 - 0.6 times 3 = 2.2. The fitted line is 2.2 + 0.6x.',
    chapter: 'ch16',
  },
  {
    front: 'State the Frisch-Waugh-Lovell result in words.',
    back: 'The coefficient on one regressor in a multiple regression equals the slope from regressing the residualized outcome on the residualized regressor, where both residuals come from regressing on the other regressors. This is the exact meaning of holding the other variables fixed.',
    chapter: 'ch16',
  },
  {
    front: 'What are the classical assumptions that make OLS standard errors valid?',
    back: 'Linearity in parameters, full column rank of X, exogeneity E[e given X] = 0, and homoskedasticity Var(e given X) = sigma^2 I. For exact small-sample t intervals, normal errors are also assumed; otherwise results hold approximately in large samples.',
    chapter: 'ch16',
  },
  {
    front: 'How is the error variance estimated, and what are the degrees of freedom?',
    back: 'sigma-hat squared equals SSR divided by n minus k minus 1, where k is the number of regressors excluding the intercept. The n minus k minus 1 degrees of freedom are the observations minus the estimated coefficients. In Worked Example 1, SSR = 2.4 and n - 2 = 3, so sigma-hat squared = 0.8.',
    chapter: 'ch16',
  },
  {
    front: 'What is the variance inflation factor, and what does it measure?',
    back: 'VIF_j = 1 / (1 - R_j squared), where R_j squared comes from regressing x_j on the other regressors. It shows how much the variance of beta-hat_j is inflated by the linear relationship among the regressors. In Worked Example 2, R_1 squared = 0.2 gives VIF_1 = 1.25.',
    chapter: 'ch16',
  },
  {
    front: 'Why is R-squared not evidence of causation or correct specification?',
    back: 'R-squared measures how much variation in the outcome the fitted values capture. A misspecified model with an omitted confounder can fit well in-sample, and a coefficient can be a conditional association without any causal design behind it. Interpret R-squared as a fit summary only.',
    chapter: 'ch16',
  },
  {
    front: 'Why does R-squared never fall when a regressor is added to an OLS model with an intercept?',
    back: 'The larger model nests the smaller one, and OLS chooses coefficients that minimize the residual sum of squares. Adding a regressor can only lower or keep SSR the same, so R-squared = 1 - SSR/SST cannot fall. This is why adjusted R-squared exists.',
    chapter: 'ch16',
  },
  {
    front: 'What does the lab for this chapter check, and why use a synthetic dataset?',
    back: 'The lab, labs/ch16/ch16_lab.R, compares hand-computed OLS with lm(), verifies Frisch-Waugh-Lovell, estimates the coverage of 95% intervals over repeated samples, and computes a VIF. A synthetic dataset from a known process lets every estimate be checked against the true coefficients.',
    chapter: 'ch16',
  },
]

export const concepts: ConceptDefinition[] = [
  {
    id: 'lin-ols-objective',
    displayName: 'OLS Objective',
    shortDefinition: 'Ordinary least squares chooses coefficients that minimize the sum of squared residuals between the outcome and its linear prediction.',
    content: (
      <div className="space-y-2">
        <p>
          For a candidate coefficient vector b, the residual is y minus Xb. Ordinary least squares (OLS) chooses b to
          make the sum of squared residuals as small as possible. Squaring stops positive and negative errors from
          cancelling and gives a smooth objective with a unique minimum when the regressors are not perfectly
          collinear.
        </p>
        <MathBlock math="S(\mathbf{b}) = (\mathbf{y} - \mathbf{X}\mathbf{b})^\top(\mathbf{y} - \mathbf{X}\mathbf{b})" />
        <p>
          The objective is a criterion for fit in the sample. Whether the resulting coefficients have a causal meaning
          is a separate question that depends on the design.
        </p>
      </div>
    ),
    prerequisites: [],
    chapterOrigin: 'ch16',
    category: 'regression',
  },
  {
    id: 'lin-normal-equations',
    displayName: 'Normal Equations',
    shortDefinition: 'The normal equations X\'Xb = X\'y are the first-order conditions of the OLS problem; under full rank they give a unique solution.',
    content: (
      <div className="space-y-2">
        <p>
          Setting the gradient of the sum of squared residuals to zero gives the normal equations. Their solution is the
          OLS estimator, and they say that the residuals are orthogonal to every column of the design matrix.
        </p>
        <MathBlock math="\mathbf{X}^\top\mathbf{X}\,\hat{\boldsymbol\beta} = \mathbf{X}^\top\mathbf{y}, \qquad \hat{\boldsymbol\beta} = (\mathbf{X}^\top\mathbf{X})^{-1}\mathbf{X}^\top\mathbf{y}" />
        <p>
          The inverse exists when the design matrix has full column rank. Without it, several coefficient vectors fit
          equally well and the regression cannot separate the regressors.
        </p>
      </div>
    ),
    prerequisites: ['lin-ols-objective'],
    chapterOrigin: 'ch16',
    category: 'regression',
  },
  {
    id: 'lin-frisch-waugh-lovell',
    displayName: 'Frisch-Waugh-Lovell Result',
    shortDefinition: 'In a multiple regression, a coefficient equals the slope from regressing the residualized outcome on the residualized regressor, where both are residualized on the other regressors.',
    content: (
      <div className="space-y-2">
        <p>
          The Frisch-Waugh-Lovell result says that the coefficient on one regressor can be computed in two steps. First,
          remove the part of the outcome and of that regressor explained by the other regressors. Second, regress one
          residual on the other. The slope is the same as the multiple-regression coefficient.
        </p>
        <MathBlock math="\hat b_1 = \frac{\tilde{\mathbf{x}}_1^\top \tilde{\mathbf{y}}}{\tilde{\mathbf{x}}_1^\top \tilde{\mathbf{x}}_1}" />
        <p>
          This is why "holding the other variables fixed" has an exact meaning, and why the coefficient can differ
          from the simple slope when the regressors are related.
        </p>
      </div>
    ),
    prerequisites: ['lin-normal-equations'],
    chapterOrigin: 'ch16',
    category: 'regression',
  },
  {
    id: 'lin-classical-inference',
    displayName: 'Classical Inference for OLS',
    shortDefinition: 'Under linearity, exogeneity, full rank and homoskedastic errors, OLS standard errors and t intervals follow from the error variance estimated as SSR over the residual degrees of freedom.',
    content: (
      <div className="space-y-2">
        <p>
          Classical inference uses assumptions about the errors to turn an estimate into a standard error and an
          interval. Under exogeneity and constant error variance, the variance of the estimator is sigma squared times
          the inverse of X transpose X. The unknown sigma squared is estimated from the residuals.
        </p>
        <MathBlock math="\hat\sigma^2 = \frac{\text{SSR}}{n-k-1}, \qquad \hat\beta_j \pm t_{0.975,\,n-k-1}\,\widehat{\operatorname{se}}(\hat\beta_j)" />
        <p>
          If the error variance depends on the regressors, these standard errors are wrong, and robust standard errors
          are needed. Exogeneity failures are a separate problem that no standard error fixes.
        </p>
      </div>
    ),
    prerequisites: ['lin-normal-equations'],
    chapterOrigin: 'ch16',
    category: 'inference',
  },
  {
    id: 'lin-r-squared',
    displayName: 'R-squared',
    shortDefinition: 'R-squared is the share of the outcome\'s variation captured by the fitted values; it never falls when a regressor is added and says nothing about causation.',
    content: (
      <div className="space-y-2">
        <p>
          R-squared equals one minus the residual sum of squares divided by the total sum of squares around the mean.
          It measures in-sample fit, so it is useful for describing how much variation a model explains.
        </p>
        <MathBlock math="R^2 = 1 - \frac{\text{SSR}}{\text{SST}}" />
        <p>
          It cannot certify that the model is correct, that a coefficient is causal, or that the model will predict well
          elsewhere. Adding irrelevant regressors raises it, which is why adjusted R-squared and out-of-sample checks are
          used.
        </p>
      </div>
    ),
    prerequisites: ['lin-ols-objective'],
    chapterOrigin: 'ch16',
    category: 'regression',
  },
  {
    id: 'lin-f-test',
    displayName: 'F-test of Linear Restrictions',
    shortDefinition: 'Tests H0: R beta = c by comparing the residual sum of squares of the model with and without the restrictions imposed.',
    content: (
      <div className="space-y-2">
        <p>
          Write the null as r linear restrictions on the coefficients, R beta = c. Estimate the unrestricted model and the
          model with the restrictions imposed, and compare their fits. If imposing the null barely raises the sum of
          squared residuals, the data are consistent with it; if it raises it a lot, reject.
        </p>
        <MathBlock math="T = \frac{(\text{SSR}_R - \text{SSR}_U)/r}{\text{SSR}_U/(n - (k+1))} \sim F_{r,\,n-(k+1)} \text{ under } H_0" />
        <p>
          With one restriction the F statistic is the square of the t statistic. The F framework cannot test one-sided hypotheses.
        </p>
      </div>
    ),
    prerequisites: ['lin-classical-inference', 'lin-r-squared'],
    chapterOrigin: 'ch16',
    category: 'inference',
  },
]

export const formulas: FormulaEntry[] = [
  {
    name: 'OLS estimator',
    tex: '\\hat{\\boldsymbol\\beta} = (\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{X}^\\top\\mathbf{y}',
    chapter: 'Ch 16',
    note: 'The solution of the normal equations X\'Xb = X\'y under full column rank. X includes a column of ones for the intercept.',
  },
  {
    name: 'Frisch-Waugh-Lovell coefficient',
    tex: '\\hat b_1 = \\frac{\\tilde{\\mathbf{x}}_1^\\top \\tilde{\\mathbf{y}}}{\\tilde{\\mathbf{x}}_1^\\top \\tilde{\\mathbf{x}}_1}',
    chapter: 'Ch 16',
    note: 'tilde x_1 and tilde y are residuals from regressing x_1 and y on the other regressors. The slope has no intercept because residuals have mean zero.',
  },
  {
    name: 'Classical standard error and interval',
    tex: '\\widehat{\\operatorname{se}}(\\hat\\beta_j) = \\hat\\sigma\\sqrt{\\big[(\\mathbf{X}^\\top\\mathbf{X})^{-1}\\big]_{jj}}, \\quad \\hat\\sigma^2 = \\frac{\\text{SSR}}{n-k-1}',
    chapter: 'Ch 16',
    note: 'Valid under exogeneity and homoskedasticity. The interval uses the t distribution with n-k-1 degrees of freedom when errors are normal.',
  },
]

export const caseStudies: CaseStudy[] = [
  {
    title: 'Hypothetical: Weekly Sales, Advertising and Price',
    chapter: 'Ch 16',
    summary: 'A hypothetical analyst regresses weekly sales on advertising spend and price, and reports a coefficient on advertising and an R-squared. The coefficient is a conditional association in the data. The R-squared summarizes fit but does not show that advertising causes the change in sales. This example is illustrative only and uses no real figures.',
    takeaway: 'Read a regression coefficient as a statement about what is held fixed in the model, and keep causal claims for designs that justify them.',
  },
  {
    title: 'Synthetic Check: Partialling Out a Second Regressor',
    chapter: 'Ch 16',
    summary: 'A four-observation example with two regressors shows that the coefficient on the first regressor equals the slope after both variables are residualized on the second. The numbers are constructed for illustration, not taken from any study, and the same identity is verified numerically in the chapter checks.',
    takeaway: 'The multiple-regression coefficient is the relationship left after the other regressors are accounted for, and the algebra makes that exact.',
  },
]
