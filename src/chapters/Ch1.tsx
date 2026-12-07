import { ChapterLayout } from '../components/content/ChapterLayout'
import { MathBlock } from '../components/content/MathBlock'
import { ExpandableReading } from '../components/content/ExpandableReading'
import { KeyTakeaways } from '../components/content/KeyTakeaways'
import { DecisionScenario } from '../components/content/DecisionScenario'
import { QuizSection } from '../components/content/QuizSection'
import { ConceptLink } from '../components/tooltip/ConceptLink'
import { ChapterBridge } from '../components/content/ChapterBridge'
import { RunningCase } from '../components/content/RunningCase'
import { ProblemSet } from '../components/content/ProblemSet'
import { datasetStats as S } from '../data/datasets/stats'

export default function Ch1() {
  return (
    <ChapterLayout title="Data Is Plentiful, Beautiful, Insightful, Powerful" subtitle="Lecture 1">

      {/* ── Learning Objectives ── */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-r-lg">
        <h3 className="font-semibold text-blue-800 dark:text-blue-200">Learning Objectives</h3>
        <ul className="list-disc list-inside text-sm text-blue-700 dark:text-blue-300 mt-2 space-y-1">
          <li>Recognize why data is plentiful and why that abundance is both an opportunity and a trap</li>
          <li>Describe how data can be beautiful, insightful, and powerful when it is presented and analyzed well</li>
          <li>Explain the difference between <ConceptLink conceptId="correlation-vs-causation">correlation and causation</ConceptLink></li>
          <li>Recognize a <ConceptLink conceptId="spurious-correlation">spurious correlation</ConceptLink> when you see one</li>
          <li>Understand why a <ConceptLink conceptId="randomized-controlled-trial">randomized controlled trial</ConceptLink> helps answer causal questions</li>
          <li>Map the skills this course will teach, from probability to experiment design to clear communication</li>
        </ul>
      </div>

      <ChapterBridge
        leadsTo={[
          { to: '/ch4', label: 'Ch 4: Data sources', why: 'Where data comes from decides which questions it can answer, so sources and collection come next.' },
          { to: '/ch5', label: 'Ch 5: Exploratory data analysis', why: 'Describing data honestly is the first step, before any causal claim.' },
          { to: '/ch14', label: 'Ch 14: Causality and experiments', why: 'Potential outcomes and random assignment turn this chapter’s warning into a method that answers causal questions.' },
        ]}
      />

      {/* ── 1. Why This Course, and Why Now ── */}
      <h2>Why Data Matters: Plentiful, Beautiful, Insightful, Powerful</h2>

      <p>
        This first lecture is a tour of the ideas that run through the whole course. The lecture
        organizes them around four claims: data is <em>plentiful</em>, data can be <em>beautiful</em>,
        data can be <em>insightful</em>, and data can be <em>powerful</em>. Then it adds a warning:
        data can also be <em>deceitful</em>. Holding both halves of that story in mind is the
        point of the course.
      </p>

      <h3>Data Is Plentiful</h3>
      <p>
        The lecture opens with a slide of organizations that publish or hold large amounts of
        data: development institutions such as the World Bank, technology companies, health
        organizations such as the World Health Organization, media and streaming services, and
        data-driven journalism outlets. The message is simple. Data about people, markets,
        health, and the environment is no longer scarce. The hard part is knowing which data
        answers your question and how far you can trust it. Chapter 4 looks at where data comes from
        and how the way it was collected limits what it can tell you.
      </p>

      {/* ── 2. Data Is Beautiful ── */}
      <h2>Data Is Beautiful</h2>

      <p>
        Data can also be a visual medium. The lecture's example is a map of Facebook networks of
        individuals from Somalia living in Eastleigh. A good picture of a network can reveal who is connected to
        whom, where clusters form, and which groups sit at the edges. Beauty here is not decoration.
        A well-made graphic makes a pattern visible that a table of numbers would hide.
      </p>

      <ExpandableReading title="Beautiful is not the same as true">
        <p>
          A striking graph can persuade people more than it should. Color choices, scales,
          cropping, and which points are shown can all push a reader toward a conclusion the data
          does not support. The lecture ends with a reminder that results should be presented in
          a way that is <em>compelling and truthful</em>. Those two adjectives belong together.
          The rest of the course will return to this idea when we talk about presenting graphs,
          tables, and text.
        </p>
      </ExpandableReading>

      {/* ── 3. Data Is Insightful ── */}
      <h2>Data Is Insightful: Air Pollution and the Huai River</h2>

      <p>
        The lecture's first example of insight comes from China. The Huai River divides northern
        and southern China, and cities north of the river were covered by a home heating policy
        that the southern cities did not have. Researchers collected pollution data from monitoring
        stations and health data from disease surveillance points, then compared places that sat
        just north and just south of the river.
      </p>

      <p>
        The first figure plots particulate matter (PM10) against degrees north of the river.
        Each dot averages the monitors within a one-degree band of latitude, weighted by population.
        A line is fitted separately on each side of the boundary. The estimated change in PM10 just
        north of the river is <strong>41.6 µg/m³</strong>, and the lecture reports that it is
        statistically significant with a 95% confidence interval of <strong>11.6 to 71.6</strong>.
      </p>

      <p>
        The second figure does the same thing for life expectancy. The estimated change just north of
        the river is <strong>−3.1 years</strong>, with a 95% confidence interval of
        <strong> −5.0 to −1.3</strong>. The two figures together make a case that sustained exposure to
        more air pollution is associated with shorter life expectancy, and the study behind them is
        titled as evidence on exactly that question.
      </p>

      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-3">Worked Example: Reading the Life Expectancy Estimate</p>
        <p>
          The lecture gives us the numbers, so we can practice reading them. The estimate is a
          change of −3.1 years. The 95% confidence interval runs from −5.0 to −1.3 years.
        </p>
        <ul className="list-disc list-inside space-y-1 mt-2 ml-2 text-sm">
          <li>
            The point estimate, −3.1, is our single best guess for the size of the change.
          </li>
          <li>
            The interval tells us how precise that guess is. Plausible values run from about a
            5-year drop to about a 1.3-year drop.
          </li>
          <li>
            Because the whole interval lies below zero, it excludes "no change." That is why the
            lecture calls the result statistically significant.
          </li>
        </ul>
        <p className="mt-3 text-sm">
          Notice what the interval does <em>not</em> say: it does not say that every person
          north of the river lost exactly 3.1 years. It describes uncertainty about one average
          effect.
        </p>
      </div>

      <ExpandableReading title="What a confidence interval is telling you">
        <p>
          A <ConceptLink conceptId="confidence-interval">confidence interval</ConceptLink> is a
          range built from data that is meant to capture the true value in a stated share of
          repeated studies. For a 95% interval, the procedure captures the truth about 95% of the
          time across repetitions. It does not mean there is a 95% chance this one interval contains
          the truth, and the lecture does not ask you to read it that way.
        </p>
        <p className="mt-2">
          Wide intervals signal imprecision. The interval for the PM10 change is wide relative to
          the estimate, while the life expectancy interval is narrower. Both are informative, and
          both are worth reporting alongside the point estimate. Chapter 13 shows how such intervals are
          built (<ConceptLink conceptId="inf-confidence-interval">confidence intervals</ConceptLink> and
          their <ConceptLink conceptId="inf-coverage">coverage</ConceptLink>).
        </p>
      </ExpandableReading>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: an interval is an estimate with its error bars attached</p>
        <ul className="list-disc list-inside text-sm text-sky-900 dark:text-sky-100 mt-2 space-y-1">
          <li><strong>Picture.</strong> Imagine running the Huai River study 100 times on fresh data. Each run gives a slightly different estimate and its own interval; about 95 of those 100 intervals would cover the true change.</li>
          <li><strong>Why it works.</strong> Most intervals are &ldquo;estimate ± about 2 standard errors.&rdquo; The standard error measures how much the estimate would move from sample to sample, so ±2 of them catches the truth most of the time.</li>
          <li><strong>Reading it.</strong> If the interval excludes 0, the data rule out &ldquo;no effect&rdquo; at that level. The width tells you how precise the study is: the PM10 interval (11.6 to 71.6) has a half-width of 30, so its standard error is about 30/1.96 ≈ 15.</li>
          <li><strong>Common mistake.</strong> &ldquo;There is a 95% chance the truth lies in −5.0 to −1.3.&rdquo; The 95% belongs to the procedure, not to this one interval. A second mistake: treating &ldquo;significant&rdquo; as &ldquo;large.&rdquo; An effect of 0.1 years with a tiny interval is significant but small.</li>
        </ul>
      </div>

      {/* ── 4. Data Is Powerful ── */}
      <h2>Data Is Powerful: Changing Regulation in India</h2>

      <p>
        The third claim is that data can change what governments do. The lecture's example comes
        from India, where third-party auditors check the pollution reports that firms submit to the
        government. The lesson slide summarizes the problem: a <strong>conflict of interest</strong>
        leads the auditor to cheat on the data they report.
      </p>

      <p>
        The fix was an experiment. Researchers changed the reporting structure so that the conflict
        of interest was removed, and the lecture says this largely solved the problem. The
        demonstration then led the government of Gujarat to change its policy. The slide also notes
        that programs shown to be effective based on randomized controlled trials, by J-PAL, have
        touched 207 million people to date.
      </p>

      <ExpandableReading title="Why an experiment, and why does it persuade?">
        <p>
          Auditing is hard to study from observational reports alone, because the reports are the
          very thing that might be false. An experiment gives a clean comparison: some audits happen
          under the old structure and some under the new one, and differences in the results can be
          traced to the change in structure rather than to other factors. That is the logic of a{' '}
          <ConceptLink conceptId="randomized-controlled-trial">randomized controlled trial</ConceptLink>,
          which we will study in depth later in the course.
        </p>
        <p className="mt-2">
          Notice too that the data changed a decision. The lecture links the experiment directly to
          a change in the state government's policy, which is what it means by data being{' '}
          <em>powerful</em>.
        </p>
      </ExpandableReading>

      {/* ── 5. Data Can Be Deceitful ── */}
      <h2>Data Can Be Deceitful</h2>

      <p>
        Having praised data, the lecture turns to its dangers. The first example is a set of
        correlations with autism. The sources listed for that slide include a paper arguing that the
        herbicide glyphosate causes autism and a blog post rebutting the claim that genetically
        modified foods make people autistic. Put side by side, they show how a pattern in data can
        be pulled into a story that the data alone does not support.
      </p>

      <p>
        The lecture then shows less obvious examples. Two scatter plots from World Bank development
        indicators plot a country's log GDP per capita, and its growth in GDP per capita, against
        secondary school enrollment. Many countries are labeled, and the lecture's point is that
        such plots look authoritative even though a relationship between two variables is only one
        piece of the picture. The lecture does not spell out a single conclusion from those plots,
        and we should not invent one.
      </p>

      <div className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 p-4 rounded-r-lg my-4">
        <h4 className="font-semibold text-red-800 dark:text-red-200">The Arcade Trap</h4>
        <p className="text-sm text-red-700 dark:text-red-300 mt-1">
          The lecture's most memorable example plots the total revenue generated by arcades in the
          US against the number of computer science doctorates awarded in the US, from 2001 to 2009.
          The two series move together over these years, and it would be easy to tell a story about them. There is no
          reason to think arcade revenue drives doctorates or the reverse. The fact that two series
          move together over time is not evidence that one causes the other.
        </p>
      </div>

      {/* ── 6. Correlation Versus Causation ── */}
      <h2>Correlation Versus Causation</h2>

      <p>
        The lecture's central warning fits in three lines. <strong>Correlation is not causality.</strong>{' '}
        A <em>causal story</em> is not causality either, because a plausible explanation can still be
        wrong. And <em>even more sophisticated data use</em> may still fail to establish causality.
        Each line raises the bar. Finding a pattern is the first step. Explaining it is the second.
        Proving that one thing changes another is a third, harder step.
      </p>

      <p>
        The lecture also acknowledges that prediction works. There is so much data that a model can
        infer strong predictive patterns, such as what a person who searched for a particular kind of
        class is likely to buy next. Predicting an outcome is useful even when we do not know why the
        pattern exists. But the lecture cautions that patterns we observe in data are not always
        meaningful. A prediction tells you what to expect. It does not tell you what would happen if
        you intervened.
      </p>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: predicting is not the same as intervening</p>
        <ul className="list-disc list-inside text-sm text-sky-900 dark:text-sky-100 mt-2 space-y-1">
          <li><strong>In one sentence.</strong> A prediction answers &ldquo;what will I see next?&rdquo;; a causal effect answers &ldquo;what would change if I acted?&rdquo;</li>
          <li><strong>Picture.</strong> Carrying an umbrella predicts rain very well. Handing everyone an umbrella would not make it rain.</li>
          <li><strong>Why they differ.</strong> A predictive pattern can ride on any of the explanations of a correlation, including a third factor. As long as the world stays the same, the pattern keeps predicting. An intervention changes the world, which can break the pattern.</li>
          <li><strong>Common mistake.</strong> Using a good predictor as a policy lever. In the Riverton survey, having a savings account predicts higher income (909 versus 792 on average), but within urban or within rural households the gap nearly vanishes (Problem 6). Chapter 22 returns to prediction.</li>
        </ul>
      </div>

      <ExpandableReading title="Why do correlations appear without causes?">
        <p>
          Two series can rise together by chance, especially when both trend over time. The lecture's
          arcade and doctorate example is a clean case of this sort of{' '}
          <ConceptLink conceptId="spurious-correlation">spurious correlation</ConceptLink>. Even
          when a correlation is real in your sample, a third factor might be pushing both variables,
          or the causal arrow might point the other way. Telling these stories apart is the core job
          of causal inference.
        </p>
        <p className="mt-2">
          A useful habit: whenever you see a correlation, ask what else could produce it, and ask what
          data would change your mind.
        </p>
      </ExpandableReading>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: a correlation has (at least) four possible explanations</p>
        <ul className="list-disc list-inside text-sm text-sky-900 dark:text-sky-100 mt-2 space-y-1">
          <li><strong>In one sentence.</strong> Two things moving together tells you they are linked somehow, not that changing one would change the other.</li>
          <li><strong>Picture.</strong> Ice cream sales and drownings rise together every summer. Hot weather drives both; banning ice cream would save no one.</li>
          <li><strong>Why it fails as proof.</strong> The same pattern is produced by (1) X causing Y, (2) Y causing X, (3) a third factor causing both, or (4) chance, especially when both series trend over time, as in the arcade example. The data alone usually cannot tell these apart.</li>
          <li><strong>Common mistake.</strong> Checking that the story is plausible and stopping there. &ldquo;Heavy app users score higher, so the app works&rdquo; is plausible, but motivated students both use the app more and score higher; Problem 4 below shows a true effect of 3 points appearing as a gap of almost 9.</li>
        </ul>
      </div>

      <RunningCase dataset="household" title="Town versus village: describing a gap is not measuring an effect">
        <p>
          In the Riverton survey the median monthly income is {S.household.incomeUrban.median} in urban
          households and {S.household.incomeRural.median} in rural ones, so urban medians are about 1.9 times
          rural medians. That is a true <em>description</em> of the synthetic population, and a descriptive
          question (&ldquo;how much more do urban households earn?&rdquo;) is fully answered by it.
        </p>
        <p>
          It is not the effect of living in a town. Urban household heads have more schooling (9.8 versus 6.1
          years on average in the file), and schooling goes with higher income. Comparing only heads with 8 years
          of schooling, the ratio of medians falls to about 1.6 (949 versus 600). Because these data are synthetic,
          we know the recipe: the generator adds 0.4 to log income for urban households and 0.06 per year of
          schooling, so about 0.4 + 0.06 × 3.7 ≈ 0.62 of the raw log gap (about 0.65) comes from those two pieces.
        </p>
        <p>
          What the survey cannot show: what would happen to a rural family that moved. Real urban and rural
          families differ in many ways no survey records, and no household in the data is observed both ways.
          Even in this synthetic world, the 0.4 is a rule of the generator, not something you could recover from the
          file without assumptions. Answering the causal question needs a design, the subject of Chapter 14.
        </p>
      </RunningCase>

      {/* ── 7. Worked Example: A Hypothetical Experiment ── */}
      <h2>From Pattern to Evidence: A Hypothetical Experiment</h2>

      <p>
        To see how an experiment answers a causal question, consider a small example. The numbers
        below are <strong>hypothetical</strong>. The lecture does not provide them, and they exist
        only to make the logic concrete.
      </p>

      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-3">Worked Example (Hypothetical): A Tutoring Program</p>
        <p>
          Suppose 100 students are randomly assigned to a tutoring program, and 100 others are not.
          Random assignment means a coin flip, not self-selection, decides who gets tutoring. Suppose
          the average test score is 72 in the tutored group and 68 in the untutored group.
        </p>
        <p className="mt-2">
          The difference in averages is:
        </p>
        <MathBlock math="\bar{Y}_{\text{tutored}} - \bar{Y}_{\text{untutored}} = 72 - 68 = 4 \text{ points}" />
        <p className="text-sm mt-2">
          Because assignment was random, the two groups should be similar on average before the
          program started, so a 4-point gap is a reasonable estimate of the program's effect. Compare
          this with a survey of students who chose tutoring on their own. Those students may be more
          motivated, and some of the gap would then reflect motivation rather than the program. The
          random assignment is what makes the comparison interpretable.
        </p>
      </div>

      <div className="bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-4 rounded-r-lg my-4">
        <p className="font-semibold text-sky-900 dark:text-sky-100">Intuition: random assignment builds two groups that differ only by the treatment</p>
        <ul className="list-disc list-inside text-sm text-sky-900 dark:text-sky-100 mt-2 space-y-1">
          <li><strong>Picture.</strong> Shuffle 200 students and deal them into two piles. Motivation, family support, and every trait you never measured end up split roughly evenly between the piles.</li>
          <li><strong>Why it works.</strong> A coin flip cannot depend on anything about the student. So on average the two groups would have had the same scores without the program, and any remaining gap is the program plus chance. Chapter 14 writes this with{' '}
            <ConceptLink conceptId="exp-potential-outcomes">potential outcomes</ConceptLink> and shows that{' '}
            <ConceptLink conceptId="exp-random-assignment">random assignment</ConceptLink> sets the selection term to zero (Problem 7 below previews the algebra).</li>
          <li><strong>Common mistake.</strong> Thinking randomization makes the groups identical in every sample. With small groups chance imbalance is real; that is why studies report a confidence interval and check balance on baseline traits.</li>
        </ul>
      </div>

      {/* ── 8. The Roadmap ── */}
      <h2>What This Course Will Teach</h2>

      <p>
        The lecture closes with a roadmap that previews the whole course. It is organized around
        several kinds of questions.
      </p>

      <div className="grid md:grid-cols-2 gap-4 my-4">
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
          <h4 className="font-semibold text-orange-600 dark:text-orange-400">Modeling and Patterns</h4>
          <p className="text-sm mt-1">
            How do we model the processes that might have generated our data? That requires
            probability. How do we summarize data and uncover the process behind it? That requires
            statistics. How do we uncover patterns between variables? That brings in exploratory
            data analysis, econometrics, and machine learning. The lecture says to spend a good chunk
            of time on probability, because it is the foundation for everything after it.
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
          <h4 className="font-semibold text-orange-600 dark:text-orange-400">Causality and Experiments</h4>
          <p className="text-sm mt-1">
            How do we think about causality? The course introduces a causal framework, randomized
            controlled trials, A/B testing, and regressions. How do we do this in practice? That covers
            R, experiment design, and where to find data.
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4 md:col-span-2">
          <h4 className="font-semibold text-orange-600 dark:text-orange-400">Presenting Results</h4>
          <p className="text-sm mt-1">
            How do we present results in a way that is compelling and truthful? The lecture names
            three tools: beautiful graphs, including maps and networks, insightful tables, and
            enlightening text. Throughout the semester the course mixes in R, data sources,
            empirical techniques such as web scraping and online surveys, and not always in the order
            listed.
          </p>
        </div>
      </div>

      {/* ── 9. Decision Scenario ── */}
      <h2>Putting It Together</h2>

      <p>
        Let&apos;s test the central idea with a realistic dilemma. Pick the response you think a
        careful analyst would give.
      </p>

      <DecisionScenario
        scenario="You are an analyst at an education nonprofit. A dashboard shows that students who use the company's tutoring app most often have the highest end-of-year test scores. The program director wants to announce in a press release that the app raises test scores, and asks you to confirm it. What do you do?"
        options={[
          {
            label: 'Confirm the claim, since the highest-usage students clearly have the best scores',
            feedback: 'It is understandable to want a clear, positive result, and the dashboard does show a pattern. But students who use an app heavily may already be more motivated, have more support at home, or be more engaged in school. Those same traits could raise scores with or without the app. Confirming a causal claim from this pattern alone risks a conclusion the data cannot support.',
            isCorrect: false,
          },
          {
            label: 'Explain that the pattern is consistent with a benefit but cannot show causation, and propose a randomized rollout to measure the effect',
            feedback: 'This is the careful response. The dashboard shows a correlation, and motivated students may both use the app more and score higher. A randomized rollout, where some eligible students get access and others do not, lets you compare groups that were similar at the start. That is how you can learn whether the app causes the gain. Thoughtful framing also protects the nonprofit from making a claim it may have to retract.',
            isCorrect: true,
          },
          {
            label: 'Remove the app data from the analysis so the press release cannot be challenged',
            feedback: 'Hiding or dropping data to avoid an uncomfortable question does not make the question go away. It also withholds useful information from the team. The better path is to ask a sharper question and design a study that can answer it, even if the answer turns out to be less exciting than the press release hoped.',
            isCorrect: false,
          },
        ]}
      />

      {/* ── 10. Summary ── */}
      <h2>Chapter Summary</h2>

      <p>
        Data is plentiful, and it can be beautiful, insightful, and powerful. The Huai River and India
        examples show how careful comparisons and experiments can reveal real effects and change
        policy. The same tools can mislead. Correlations, spurious patterns, and plausible stories are
        not causal proof. The rest of the course builds the probability, statistics, and experimental
        thinking needed to tell these cases apart.
      </p>

      <KeyTakeaways items={[
        'Data is plentiful, but the hard part is choosing data that answers your question and judging whether it is trustworthy',
        'Correlation is not causality, a causal story is not causality, and even sophisticated analysis may fall short of proving cause',
        'Comparing places or people on either side of a boundary, or randomly assigning a treatment, can support causal claims that a raw pattern cannot',
        'A point estimate is only part of the story; a confidence interval tells you how precise the estimate is',
        'Graphs and text should be both compelling and truthful, because a persuasive presentation can also mislead',
      ]} />

      <h2>Review Questions</h2>
      <ol className="list-decimal list-inside space-y-2 text-gray-700 dark:text-gray-300">
        <li>Why does the lecture say that correlation is not causality, and what is the difference between a causal story and causality?</li>
        <li>In the Huai River example, what comparison makes the pollution and life expectancy estimates meaningful, and what do the 95% confidence intervals add?</li>
        <li>How did changing the reporting structure for auditors in India help answer whether the conflict of interest was the cause of cheating?</li>
        <li>Why is the arcade revenue and computer science doctorates example a spurious correlation rather than evidence of a causal link?</li>
        <li>Why does random assignment make an experimental comparison more trustworthy than a comparison between people who chose a program on their own?</li>
      </ol>

      <ProblemSet chapterId="ch1" />

      <QuizSection chapterId="ch1" />

    </ChapterLayout>
  )
}
