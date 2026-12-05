import type { QuizQuestion, Flashcard, ConceptDefinition, FormulaEntry, CaseStudy } from '../types'
import { MathBlock } from '../../components/content/MathBlock'

export const quiz: QuizQuestion[] = [
  {
    id: 'ch12-q1',
    question: 'Before a survey is run, which quantity is random?',
    options: [
      { id: 'a', text: 'The estimand, the true population average' },
      { id: 'b', text: 'The estimator, the rule that maps the sample to a number' },
      { id: 'c', text: 'The estimate, the number computed from the observed sample' },
      { id: 'd', text: 'All three are random in the same way' },
    ],
    correctId: 'b',
    explanation: 'The estimator is a function of the sample, and the sample is random before it is drawn, so the estimator is random. The estimand is a fixed but unknown population feature, so option a is wrong. The estimate is one realised value computed from data we have already seen, so option c is not random in the same sense; a tempting wrong answer is option d, which mixes up the three objects.',
  },
  {
    id: 'ch12-q2',
    question: 'Which identity holds for any estimator with finite second moment?',
    options: [
      { id: 'a', text: 'MSE equals variance plus squared bias' },
      { id: 'b', text: 'MSE equals variance minus squared bias' },
      { id: 'c', text: 'MSE equals bias plus variance' },
      { id: 'd', text: 'MSE always equals the variance because bias averages out' },
    ],
    correctId: 'a',
    explanation: 'Adding and subtracting the expectation of the estimator and expanding the square gives E[(theta_hat - theta)^2] = Var + Bias^2, because the cross term has zero expectation. Option b reverses the sign on the squared bias, which would allow MSE to be negative. Option d is a tempting mistake: bias does not average out, it adds a squared penalty.',
  },
  {
    id: 'ch12-q3',
    question: 'A population takes the values 0 and 4 with probability one half each. Take a sample of size 2 with replacement and compute the variance estimator that divides the sum of squared deviations by n. What is its expectation?',
    options: [
      { id: 'a', text: '4, which equals the population variance' },
      { id: 'b', text: '2, which equals (n minus 1) over n times the variance' },
      { id: 'c', text: '8, which equals n minus 1 times the variance' },
      { id: 'd', text: '0, because half the samples have no spread' },
    ],
    correctId: 'b',
    explanation: 'The four samples give biased estimates 0, 4, 4, 0 with average 2. This equals (n-1)/n times sigma^2 = (1/2)(4) = 2. Option a is the unbiased estimator (dividing by n minus 1), which is a tempting wrong answer because it is the right target but not the expectation of the biased rule. Option c mixes up the multiplier, and option d ignores the samples that do have spread.',
  },
  {
    id: 'ch12-q4',
    question: 'For the three units with values 10, 20, 30 and selection probabilities 0.5, 0.3, 0.2 (one unit drawn), the Horvitz-Thompson estimator divides each drawn value by its probability. What is its expectation?',
    options: [
      { id: 'a', text: '20, the simple average of the values' },
      { id: 'b', text: '60, the population total' },
      { id: 'c', text: '10, the value with the highest probability' },
      { id: 'd', text: '66.67, the estimate from the middle unit' },
    ],
    correctId: 'b',
    explanation: 'Each estimate is value over probability: 20, 200/3, and 150. Weighting each by its probability gives 0.5(20) + 0.3(200/3) + 0.2(150) = 60, the population total, so the estimator is unbiased. Option a is the unweighted mean of the values, which ignores the sampling design. Option d is one possible estimate, not the expectation, which is a common confusion between estimate and estimator.',
  },
  {
    id: 'ch12-q5',
    question: 'A sample from a uniform distribution on [0, theta] is 0.2, 0.5, 0.9, 0.4. What is the method-of-moments estimate of theta?',
    options: [
      { id: 'a', text: '0.9, the sample maximum' },
      { id: 'b', text: '0.5, the sample mean' },
      { id: 'c', text: '1.0, twice the sample mean' },
      { id: 'd', text: '2.0, the sum of the observations' },
    ],
    correctId: 'c',
    explanation: 'The population mean of a uniform on [0, theta] is theta/2. Matching it to the sample mean 0.5 gives theta_hat = 2 times 0.5 = 1.0. Option a is the maximum-likelihood estimate, which is biased downward and is a different estimator. Option b is the sample mean, which estimates theta/2, not theta. Option d confuses the sum with the estimator.',
  },
]

export const flashcards: Flashcard[] = [
  {
    front: 'What is the estimand?',
    back: 'The fixed, unknown population quantity we want to learn about, such as a population mean or total. It is not random.',
    chapter: 'ch12',
  },
  {
    front: 'What is the difference between an estimator and an estimate?',
    back: 'An estimator is a rule applied to a random sample, so it is random before the sample is drawn. An estimate is the number the rule gives for one observed sample.',
    chapter: 'ch12',
  },
  {
    front: 'Define the bias of an estimator.',
    back: 'Bias(theta_hat) = E[theta_hat] minus theta. The estimator is unbiased when this equals zero.',
    chapter: 'ch12',
  },
  {
    front: 'What is the mean squared error decomposition?',
    back: 'MSE = E[(theta_hat minus theta)^2] = Var(theta_hat) + Bias(theta_hat)^2.',
    chapter: 'ch12',
  },
  {
    front: 'Why does dividing the sum of squared deviations by n-1 give an unbiased variance estimator?',
    back: 'Because E[sum (X_i minus Xbar)^2] = (n minus 1) sigma^2, so dividing by n minus 1 gives expectation sigma^2.',
    chapter: 'ch12',
  },
  {
    front: 'When is an estimator consistent?',
    back: 'When for every epsilon > 0, the probability that its error exceeds epsilon goes to zero as n grows. A sufficient condition is that MSE goes to zero.',
    chapter: 'ch12',
  },
  {
    front: 'How does Chebyshev\'s inequality link MSE to consistency?',
    back: 'Pr(|theta_hat minus theta| >= epsilon) is at most MSE divided by epsilon squared. If MSE goes to zero, the probability of a large error goes to zero.',
    chapter: 'ch12',
  },
  {
    front: 'What is the method-of-moments estimator idea?',
    back: 'Write a population moment as a function of the parameter, invert it, and replace the population moment with its sample version. For a uniform on [0, theta], theta_hat = 2 times the sample mean.',
    chapter: 'ch12',
  },
  {
    front: 'What does the maximum likelihood estimator maximize?',
    back: 'The likelihood, the product of densities or probabilities of the observed data viewed as a function of the parameter, usually via the log-likelihood. For Bernoulli data with k successes in n trials, the MLE is k/n.',
    chapter: 'ch12',
  },
  {
    front: 'What is the Horvitz-Thompson estimator of a total?',
    back: 'The sum over sampled units of y_i divided by its inclusion probability pi_i. It is unbiased when every pi_i is positive and known.',
    chapter: 'ch12',
  },
]

export const concepts: ConceptDefinition[] = [
  {
    id: 'est-estimand',
    displayName: 'Estimand',
    shortDefinition: 'The fixed population quantity a study aims to learn about; it is unknown but not random.',
    content: (
      <div>
        <p>
          The estimand is the target of inference, for example a population mean <MathBlock inline math="\mu" />, a
          proportion, or a total. It is defined before any data are collected, from the research question. Choosing it
          carefully matters because an estimator can only be judged against the quantity it is meant to estimate.
        </p>
      </div>
    ),
    prerequisites: [],
    chapterOrigin: 'ch12',
    category: 'inference',
  },
  {
    id: 'est-estimator-estimate',
    displayName: 'Estimator and Estimate',
    shortDefinition: 'An estimator is a rule mapping data to a number; an estimate is the number it produces for one sample.',
    content: (
      <div>
        <p>
          An estimator <MathBlock inline math="\hat\theta = g(X_1,\ldots,X_n)" /> is a random variable because it depends
          on the sample. Its properties (bias, variance, consistency) describe the rule across all possible samples. An
          estimate is a realised value from observed data. Confusing the two is a common error: a single estimate cannot be
          biased or consistent.
        </p>
      </div>
    ),
    prerequisites: ['est-estimand'],
    chapterOrigin: 'ch12',
    category: 'inference',
  },
  {
    id: 'est-bias-variance-mse',
    displayName: 'Bias, Variance and MSE',
    shortDefinition: 'Bias is the gap between the expected estimator and the estimand; mean squared error is variance plus squared bias.',
    content: (
      <div>
        <p>
          The bias of <MathBlock inline math="\hat\theta" /> is <MathBlock inline math="E[\hat\theta]-\theta" />, its
          variance is <MathBlock inline math="E[(\hat\theta-E\hat\theta)^2]" />, and the mean squared error is{' '}
          <MathBlock inline math="E[(\hat\theta-\theta)^2] = \text{Var}(\hat\theta) + \text{Bias}(\hat\theta)^2" />. The
          decomposition shows that a small amount of bias can be worthwhile if it buys a large cut in variance.
        </p>
      </div>
    ),
    prerequisites: ['est-estimator-estimate'],
    chapterOrigin: 'ch12',
    category: 'inference',
  },
  {
    id: 'est-consistency',
    displayName: 'Consistency',
    shortDefinition: 'An estimator is consistent when its probability of a large error goes to zero as the sample grows.',
    content: (
      <div>
        <p>
          A consistent estimator converges in probability to the estimand. A convenient sufficient condition is that the
          MSE goes to zero, which follows from Chebyshev&apos;s inequality. Consistency is an asymptotic property and says
          nothing about how far off a particular small sample will be.
        </p>
      </div>
    ),
    prerequisites: ['est-bias-variance-mse'],
    chapterOrigin: 'ch12',
    category: 'inference',
  },
  {
    id: 'est-horvitz-thompson',
    displayName: 'Horvitz-Thompson Estimator',
    shortDefinition: 'An unbiased estimator of a population total that weights each sampled value by the inverse of its inclusion probability.',
    content: (
      <div>
        <p>
          With inclusion probabilities <MathBlock inline math="\pi_i > 0" />, the estimator{' '}
          <MathBlock inline math="\sum_{i\in S} y_i/\pi_i" /> is unbiased for the population total. Units that are hard to
          select stand in for more of the population, which is why the estimator can be unstable when some probabilities
          are very small.
        </p>
      </div>
    ),
    prerequisites: ['est-estimand'],
    chapterOrigin: 'ch12',
    category: 'sampling',
  },
]

export const formulas: FormulaEntry[] = [
  {
    name: 'MSE decomposition',
    tex: '\\text{MSE}(\\hat\\theta) = \\text{Var}(\\hat\\theta) + \\text{Bias}(\\hat\\theta)^2',
    chapter: 'Ch 12',
    note: 'Holds whenever the second moment of the estimator is finite. Cross term vanishes by the zero-mean deviation property.',
  },
  {
    name: 'Expected sum of squared deviations',
    tex: 'E\\left[\\sum_{i=1}^n (X_i-\\bar X)^2\\right] = (n-1)\\sigma^2',
    chapter: 'Ch 12',
    note: 'Explains why dividing by n-1 gives an unbiased variance estimator for i.i.d. samples.',
  },
  {
    name: 'Horvitz-Thompson estimator of a total',
    tex: '\\hat Y_{HT} = \\sum_{i \\in S} \\frac{y_i}{\\pi_i}, \\qquad E[\\hat Y_{HT}] = \\sum_{i=1}^N y_i',
    chapter: 'Ch 12',
    note: 'Requires every inclusion probability to be positive and known.',
  },
]

export const caseStudies: CaseStudy[] = [
  {
    title: 'Hypothetical: a bus waiting-time survey with unequal selection',
    chapter: 'Ch 12',
    summary: 'A hypothetical transport office surveys residents with unequal probabilities, selecting more often from districts with fewer bus stops. Its analysts compare a plain sample mean with a weighted estimator. The weights come from the known selection probabilities, and the comparison is made over simulated samples from a known synthetic population, not from real data.',
    takeaway: 'Name the estimand first, then judge each estimator by bias and variance across samples. Weighting by inverse selection probability keeps the estimator unbiased for the population total, but its variance depends on how small the probabilities are.',
  },
]
