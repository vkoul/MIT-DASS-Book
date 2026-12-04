import type { QuizQuestion, Flashcard, ConceptDefinition, FormulaEntry, CaseStudy } from '../types'
import { MathBlock } from '../../components/content/MathBlock'

export const quiz: QuizQuestion[] = [
  {
    id: 'ch1-q1',
    question: 'The lecture states that "correlation is not causality." Which statement best captures what this means?',
    options: [
      { id: 'a', text: 'Two variables that move together can never be useful for prediction' },
      { id: 'b', text: 'Two variables that move together do not by themselves show that one causes the other' },
      { id: 'c', text: 'Correlations are always caused by a hidden third variable' },
      { id: 'd', text: 'Only experiments can ever produce a correlation' },
    ],
    correctId: 'b',
    explanation: 'A correlation tells you two quantities are associated, not why. The lecture warns that patterns in data are not always meaningful, so a correlation alone cannot establish a causal link. Option a is wrong because correlations can still support useful predictions. Option c is too strong: a hidden variable is one possibility, not a rule. Option d is wrong because observational data can show correlations without any experiment.',
  },
  {
    id: 'ch1-q2',
    question: 'In the lecture, the arcade revenue and computer science doctorates example is best described as:',
    options: [
      { id: 'a', text: 'Evidence that arcades increase interest in computer science' },
      { id: 'b', text: 'A spurious correlation: two series move together without a meaningful causal link' },
      { id: 'c', text: 'A randomized controlled trial with a clear treatment group' },
      { id: 'd', text: 'A confidence interval that excludes zero' },
    ],
    correctId: 'b',
    explanation: 'The lecture uses this example to show that two series can move together over time without any real connection. Option a is the trap the example warns against: a story is not causality. Option c is wrong because nobody was randomly assigned to anything. Option d confuses a statistical summary with the lesson of the example.',
  },
  {
    id: 'ch1-q3',
    question: 'The lecture estimates that the change in life expectancy just north of the Huai River is −3.1 years, with a 95% confidence interval of −5.0 to −1.3 years. Which conclusion is most accurate?',
    options: [
      { id: 'a', text: 'Every person north of the river lost exactly 3.1 years of life' },
      { id: 'b', text: 'The estimate is negative, and because the interval excludes zero, the result is statistically significant at the 95% level' },
      { id: 'c', text: 'The result is meaningless because the interval is not centered on zero' },
      { id: 'd', text: 'The true effect is certain to lie between −5.0 and −1.3 years' },
    ],
    correctId: 'b',
    explanation: 'The point estimate is the best single guess, and the interval describes uncertainty about the average effect. Since the whole interval lies below zero, it excludes no change, which is why the lecture calls the result statistically significant. Option a misreads an average as an individual outcome. Option c is wrong because an interval need not be centered on zero to be informative. Option d overstates what a 95% interval guarantees.',
  },
  {
    id: 'ch1-q4',
    question: 'Why does random assignment, as in a randomized controlled trial, make a treatment comparison more trustworthy than comparing people who chose a program on their own?',
    options: [
      { id: 'a', text: 'It guarantees that the program works for every participant' },
      { id: 'b', text: 'It makes the treated and untreated groups comparable on average, so a difference can be attributed to the program' },
      { id: 'c', text: 'It removes the need to measure outcomes' },
      { id: 'd', text: 'It ensures the sample is larger than the population' },
    ],
    correctId: 'b',
    explanation: 'Random assignment means factors like motivation are spread across both groups on average, so the gap in outcomes is more likely to reflect the treatment itself. Option a overclaims: an average effect says nothing about each person. Option c is wrong because outcomes must still be measured. Option d describes a sampling issue that random assignment does not solve.',
  },
  {
    id: 'ch1-q5',
    question: 'A study finds that students who attend more review sessions score higher on exams. A colleague says the sessions cause the higher scores. Which response is most consistent with the lecture?',
    options: [
      { id: 'a', text: 'Accept the claim, because the data shows a clear pattern' },
      { id: 'b', text: 'Discard the data, because any pattern in data is misleading' },
      { id: 'c', text: 'Point out that motivated students may both attend more sessions and score higher, so the correlation alone cannot show causation, and suggest randomly assigning access to estimate the effect' },
      { id: 'd', text: 'Conclude the sessions have no effect, because the pattern is not perfect' },
    ],
    correctId: 'c',
    explanation: 'The lecture stresses that a correlation is not causality and that a plausible story is not proof. Students who are already motivated may attend more and score higher for reasons unrelated to the sessions. Randomizing access is a way to separate those explanations. Option a skips this step. Option b throws away useful information, and the lecture does not say all patterns are meaningless, only that they are not always meaningful. Option d also jumps to a conclusion the data cannot support in either direction.',
  },
]

export const flashcards: Flashcard[] = [
  {
    front: 'What does the lecture mean by saying that correlation is not causality?',
    back: 'Two variables that move together do not, by themselves, show that one causes the other. A correlation is an association that still needs a causal argument and evidence behind it.',
    chapter: 'ch1',
  },
  {
    front: 'What is a spurious correlation?',
    back: 'A pattern in which two variables move together without a meaningful causal link. The lecture\'s example pairs arcade revenue with computer science doctorates awarded in the US over 2001 to 2009.',
    chapter: 'ch1',
  },
  {
    front: 'In the Huai River example, what is the boundary used for comparison?',
    back: 'The Huai River, which divides cities covered by a home heating policy in the north from those south of it. Researchers compare places just north and just south of the river.',
    chapter: 'ch1',
  },
  {
    front: 'What did the Huai River analysis estimate for PM10 just north of the river?',
    back: 'A change of 41.6 µg/m³, described in the lecture as statistically significant, with a 95% confidence interval of 11.6 to 71.6.',
    chapter: 'ch1',
  },
  {
    front: 'What did the Huai River analysis estimate for life expectancy just north of the river?',
    back: 'A change of −3.1 years, with a 95% confidence interval of −5.0 to −1.3 years. The interval lies entirely below zero, so the lecture treats the result as statistically significant.',
    chapter: 'ch1',
  },
  {
    front: 'What problem did the India auditing example identify?',
    back: 'A conflict of interest led third-party auditors to cheat on the data they reported to the government. The lecture presents this as the problem an experiment was designed to address.',
    chapter: 'ch1',
  },
  {
    front: 'What change largely solved the auditing problem in the India example?',
    back: 'Changing the reporting structure to eliminate the conflict of interest. The lecture says this experiment largely solved the problem and led the government of Gujarat to change its policy.',
    chapter: 'ch1',
  },
  {
    front: 'What is a randomized controlled trial, in the simplest terms?',
    back: 'An experiment in which participants are assigned to a treatment or a comparison group by chance. Because assignment is random, the groups are comparable on average, so differences in outcomes can be attributed to the treatment.',
    chapter: 'ch1',
  },
  {
    front: 'What does a 95% confidence interval tell you?',
    back: 'It is a range built from data so that, across repeated studies, the procedure would capture the true value about 95% of the time. It describes the precision of an estimate, not a probability for this one interval.',
    chapter: 'ch1',
  },
  {
    front: 'According to the lecture, what are the three tools for presenting results in a compelling and truthful way?',
    back: 'Beautiful graphs (including maps and network visualizations), insightful tables, and enlightening text. The lecture stresses that results should be both compelling and truthful.',
    chapter: 'ch1',
  },
]

export const concepts: ConceptDefinition[] = [
  {
    id: 'correlation-vs-causation',
    displayName: 'Correlation vs. Causation',
    shortDefinition: 'Correlation means two variables are associated; causation means changing one would change the other. Association alone does not establish causation.',
    content: (
      <div className="space-y-2">
        <p>
          Correlation describes how two quantities move together. Causation describes what would happen if one were changed. The lecture's three-line warning captures the gap: correlation is not causality, a causal story is not causality either, and even more sophisticated data use may still fall short.
        </p>
        <p>
          Correlation can arise from a third factor that drives both variables, from reverse causation, or from pure coincidence over time. Establishing causation usually requires a comparison that rules these out, such as an experiment.
        </p>
      </div>
    ),
    prerequisites: [],
    chapterOrigin: 'ch1',
    category: 'causal',
  },
  {
    id: 'spurious-correlation',
    displayName: 'Spurious Correlation',
    shortDefinition: 'A correlation between two variables that has no meaningful causal or logical link, often arising from chance or a shared trend.',
    content: (
      <div className="space-y-2">
        <p>
          A spurious correlation is a strong-looking association that does not reflect any real relationship. The lecture's example plots arcade revenue against computer science doctorates awarded in the US from 2001 to 2009. The two series move together over those years, yet there is no reason to think one drives the other.
        </p>
        <p>
          Series that both trend over time are especially prone to this. Checking whether a relationship survives a sensible causal argument, and whether it holds in new data, is the first defense.
        </p>
      </div>
    ),
    prerequisites: ['correlation-vs-causation'],
    chapterOrigin: 'ch1',
    category: 'causal',
  },
  {
    id: 'randomized-controlled-trial',
    displayName: 'Randomized Controlled Trial',
    shortDefinition: 'An experiment in which participants are assigned to treatment or comparison groups by chance, so that the groups are comparable on average and differences in outcomes can be attributed to the treatment.',
    content: (
      <div className="space-y-2">
        <p>
          In a randomized controlled trial, a chance mechanism decides who receives the treatment. Because no one chooses their group, traits such as motivation or income tend to be spread evenly across groups as the sample grows, which removes the most common reason observational comparisons mislead.
        </p>
        <p>
          The lecture connects this approach to the India auditing example and to programs that J-PAL has shown to be effective based on randomized evaluations. The course returns to RCTs, A/B testing, and experiment design later on.
        </p>
      </div>
    ),
    prerequisites: ['correlation-vs-causation'],
    chapterOrigin: 'ch1',
    category: 'experiments',
  },
  {
    id: 'confidence-interval',
    displayName: 'Confidence Interval',
    shortDefinition: 'A range built from data around an estimate, designed so that across repeated studies it captures the true value at a stated rate such as 95%.',
    content: (
      <div className="space-y-2">
        <p>
          A confidence interval reports both an estimate and how precisely it is pinned down. The lecture's life expectancy result is a point estimate of −3.1 years with a 95% interval from −5.0 to −1.3 years. Because the whole interval lies below zero, it excludes no change.
        </p>
        <p>
          Many introductory treatments use an approximate form built from the estimate, a multiple of its standard error, and a critical value near 1.96 for 95% coverage. The lecture does not show this formula, so treat it as background:
        </p>
        <MathBlock math="\hat{\theta} \pm 1.96 \, \text{SE}(\hat{\theta})" />
      </div>
    ),
    prerequisites: [],
    chapterOrigin: 'ch1',
    category: 'statistics',
  },
  {
    id: 'local-linear-regression',
    displayName: 'Local Linear Regression',
    shortDefinition: 'A straight-line fit estimated separately on each side of a cutoff or boundary, using nearby observations, to describe how outcomes change across that boundary.',
    content: (
      <div className="space-y-2">
        <p>
          The lecture's Huai River figures plot average PM10 and life expectancy against degrees north of the river. A regression line is estimated separately on each side of the boundary, so that the fitted values just north and just south of the river can be compared.
        </p>
        <p>
          Fitting separate lines on each side lets the analysis focus on places that are close to the boundary and therefore similar in most other respects.
        </p>
      </div>
    ),
    prerequisites: [],
    chapterOrigin: 'ch1',
    category: 'statistics',
  },
]

export const formulas: FormulaEntry[] = [
  {
    name: 'Difference in averages (illustrative)',
    tex: '\\bar{Y}_{\\text{treated}} - \\bar{Y}_{\\text{control}}',
    chapter: 'Ch 1',
    note: 'Used in the hypothetical tutoring example. The lecture does not give this formula; it is shown here to make the comparison concrete.',
  },
  {
    name: '95% confidence interval (approximate form)',
    tex: '\\hat{\\theta} \\pm 1.96 \\, \\text{SE}(\\hat{\\theta})',
    chapter: 'Ch 1',
    note: 'Background formula for the interval concept. The lecture reports 95% intervals without showing this equation.',
  },
]

export const caseStudies: CaseStudy[] = [
  {
    title: 'Air Pollution and Life Expectancy Along the Huai River',
    chapter: 'Ch 1',
    summary: 'Cities north of the Huai River were covered by a home heating policy, and the south was not. Comparing places just north and just south of the river, the lecture reports a statistically significant PM10 change of 41.6 µg/m³ (95% CI: 11.6 to 71.6) and a life expectancy change of −3.1 years (95% CI: −5.0 to −1.3).',
    takeaway: 'A well-chosen boundary and a clear comparison can turn observational data into evidence about the effect of a policy, while reporting uncertainty alongside the estimate.',
  },
  {
    title: 'Changing Auditor Reporting in India',
    chapter: 'Ch 1',
    summary: 'Third-party auditors had a conflict of interest that led them to cheat on the data they reported to the government. An experiment changed the reporting structure to remove the conflict of interest, which the lecture says largely solved the problem and led the government of Gujarat to change its policy.',
    takeaway: 'Designing an experiment around the mechanism behind a problem can produce evidence persuasive enough to change policy, and programs shown to work in randomized evaluations have reached millions of people.',
  },
]
