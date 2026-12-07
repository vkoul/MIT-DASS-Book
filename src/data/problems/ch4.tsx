import type { Problem } from '../types'
import { MathBlock } from '../../components/content/MathBlock'

// Exam-style problems for Chapter 4 (Lecture 4: data sources, harvesting data, collecting your own,
// human subjects). Every numeric answer is recomputed in scripts/checks/problems-ch4.mjs.
// API prices are the lecture's 2023 figures, used only as an exercise in cost structure.
export const problems: Problem[] = [
  {
    id: 'ch4-p1',
    title: 'Pricing a query plan',
    level: 'core',
    topic: 'Harvesting data with an API (cost structure)',
    points: 4,
    statement: (
      <p>
        Using the lecture&apos;s 2023 pricing (first 2,500 queries per day free, then 1 USD per 2,000 queries), what
        does it cost per day to query 50 routes every 15 minutes, around the clock?
      </p>
    ),
    solution: (
      <>
        <p>
          A day has 1,440 minutes, so each route is queried 1440 / 15 = 96 times. Total:{' '}
          <MathBlock inline math="50 \times 96 = 4{,}800" /> queries.
        </p>
        <p>
          Billable queries: 4,800 &minus; 2,500 = 2,300. Cost: <MathBlock inline math="2300 / 2000 = 1.15" /> USD per day.
          Assumption: the provider bills fractions of a block pro rata (if it bills whole blocks, the cost is 2 USD).
        </p>
        <p>Meaning: the free tier covers about half of this plan; the rest costs about a dollar a day.</p>
      </>
    ),
    answer: '4,800 queries; 1.15 USD per day',
  },
  {
    id: 'ch4-p2',
    title: 'How much do missing incomes move the mean?',
    level: 'core',
    topic: 'Data quality: missing data in a survey',
    points: 4,
    statement: (
      <p>
        In the synthetic Riverton survey, 72 of 2,000 households refused to report income. The mean of the
        reported incomes is 832.2; the mean of all true incomes (known only because the data are synthetic) is
        849.8. Give the share missing and the bias of the observed mean, in levels and in percent.
      </p>
    ),
    solution: (
      <>
        <p>Share missing: 72 / 2000 = 0.036, or 3.6 percent.</p>
        <p>
          Bias: <MathBlock inline math="832.2 - 849.8 = -17.6" />, which is <MathBlock inline math="-17.6/849.8 \approx -2.1\%" /> of
          the true mean. The observed mean is too low because high earners refuse more often (the generating
          process sets refusal at 20 percent above the 90th percentile and 2 percent below it).
        </p>
        <p>Meaning: a small missing share can still bias the mean when who goes missing depends on income.</p>
      </>
    ),
    answer: '3.6% missing; bias −17.6 (about −2.1%)',
  },
  {
    id: 'ch4-p3',
    title: 'Budgeting the Delhi travel-time design',
    level: 'exam',
    topic: 'Harvesting data with an API (design and cost)',
    points: 10,
    statement: (
      <>
        <p>
          The lecture&apos;s Delhi study queried 93 routes every 20 minutes. Use the lecture&apos;s 2023 pricing.
        </p>
        <p>
          (a) How many queries per day? (b) Daily cost, and cost for a 365-day year? (c) If the team queries every
          40 minutes instead, what is the daily cost? (d) What is the largest number of routes they could query
          every 20 minutes and stay in the free tier? (e) Why can the team not simply download the historical
          travel times once?
        </p>
      </>
    ),
    solution: (
      <>
        <p>(a) 1440 / 20 = 72 queries per route per day; 93 &times; 72 = 6,696 queries.</p>
        <p>
          (b) Billable: 6,696 &minus; 2,500 = 4,196. Daily cost 4196 / 2000 = 2.098 USD; for a year,{' '}
          <MathBlock inline math="365 \times 2.098 = 765.77" /> USD.
        </p>
        <p>(c) Every 40 minutes: 36 per route, 93 &times; 36 = 3,348 queries; billable 848; cost 0.424 USD per day.</p>
        <p>(d) Each route uses 72 queries a day, and 2500 / 72 = 34.7, so at most 34 routes.</p>
        <p>
          (e) The API returns predictions, not the raw historical record, so a time series has to be built by
          recording the answers as they come in. Halving the frequency cuts cost by about 80 percent here (the
          free tier is fixed), but it also coarsens the time series, so the choice should follow the research
          question.
        </p>
        <p>Meaning: the cost of harvested data is set by the design (routes times frequency), and the free tier makes cost non-linear.</p>
      </>
    ),
    answer: '6,696/day; 2.098 USD/day, 765.77 USD/year; 0.424 USD/day; 34 routes',
  },
  {
    id: 'ch4-p4',
    title: 'A sampling frame that misses households',
    level: 'exam',
    topic: 'Collecting your own data: who is in the frame',
    points: 10,
    statement: (
      <>
        <p>
          In the synthetic Riverton survey, 800 households are urban (mean income 1,208.7) and 1,200 are rural
          (mean income 610.6).
        </p>
        <p>
          (a) Show that the overall mean is about 849.8. (b) A team builds its sampling frame from a list that
          covers only urban households. What mean will it estimate, and what is the bias? (c) A second list covers
          every rural household but only half of the urban households (the missing half is a random half). What
          mean does it target? (d) Knowing the true urban share is 0.4, how can the second team fix its estimate?
        </p>
      </>
    ),
    solution: (
      <>
        <p>
          (a) The overall mean is the share-weighted average of group means:{' '}
          <MathBlock inline math="0.4 \times 1208.7 + 0.6 \times 610.6 = 483.48 + 366.36 = 849.84" />.
        </p>
        <p>
          (b) An urban-only frame targets 1,208.7, a bias of <MathBlock inline math="1208.7 - 849.8 = 358.9" />.
          No sample size fixes this: a larger sample from the wrong frame only estimates the wrong number more precisely.
        </p>
        <p>
          (c) The frame has 400 urban and 1,200 rural households, so urban share is 0.25 and the target is{' '}
          <MathBlock inline math="(400 \times 1208.7 + 1200 \times 610.6)/1600 = 760.1" />, too low by 89.7.
        </p>
        <p>
          (d) Estimate the urban and rural means separately (each is unbiased within its group, because the
          urban half was missing at random) and reweight with the true shares 0.4 and 0.6. This recovers 849.8.
          The fix needs the assumption that the covered urban households look like the uncovered ones.
        </p>
        <p>Meaning: the frame decides which population you are estimating, before any sampling happens.</p>
      </>
    ),
    answer: '849.8; urban-only 1,208.7 (bias +358.9); half-urban frame 760.1; reweight group means by 0.4/0.6',
  },
  {
    id: 'ch4-p5',
    title: 'Refusals that depend on income',
    level: 'exam',
    topic: 'Data quality: missing not at random',
    points: 10,
    statement: (
      <>
        <p>
          A stylized town has 100 households: 90 earn 600 a month and 10 earn 3,000. Low earners refuse the income
          question with probability 0.02, high earners with probability 0.20.
        </p>
        <p>
          (a) True mean income? (b) Expected number of respondents in each group, and the expected mean of the
          reported incomes. (c) What would the expected reported mean be if everyone refused with probability 0.05?
          (d) A report says &ldquo;only 3.8 percent of incomes are missing, so the mean is fine.&rdquo; Evaluate this claim.
        </p>
      </>
    ),
    solution: (
      <>
        <p>(a) <MathBlock inline math="(90 \times 600 + 10 \times 3000)/100 = 840" />.</p>
        <p>
          (b) Respondents: 90 &times; 0.98 = 88.2 low earners and 10 &times; 0.80 = 8 high earners, 96.2 in all.
          Reported mean:{' '}
          <MathBlock inline math="(88.2 \times 600 + 8 \times 3000)/96.2 = 76920/96.2 \approx 799.6" />, about 40 below the truth.
        </p>
        <p>
          (c) With the same refusal rate for everyone, each group shrinks by the same factor, the group shares among
          respondents stay 0.9 and 0.1, and the expected reported mean is 840: no bias (missing completely at random).
        </p>
        <p>
          (d) Expected missing share is 3.8/100 = 3.8 percent, yet the mean is biased by about 4.8 percent. The classic
          mistake is judging bias by the missing share. Bias depends on whether missingness is related to the
          value: here the rich are ten times more likely to refuse.
        </p>
        <p>Meaning: what matters is who is missing, not only how many.</p>
      </>
    ),
    answer: '840; 799.6 (bias ≈ −40.4); 840 under equal refusal; the missing share alone does not measure bias',
  },
  {
    id: 'ch4-p6',
    title: 'Planning a used-book price scraper',
    level: 'exam',
    topic: 'Harvesting data: web scraping',
    points: 10,
    statement: (
      <>
        <p>
          For a study in the spirit of the lecture&apos;s used-book example, you scrape the online price of 400 titles
          once a week for 2 years (104 weeks), waiting 2 seconds between page requests to keep the load on the site low.
        </p>
        <p>
          (a) How many rows does the final title-date-price table have? (b) How long does each weekly run take?
          (c) If 5 percent of page requests fail at random, how many rows do you expect? (d) Suppose instead that
          failures happen mostly when a cheap copy has just sold and its listing vanished. What happens to the
          average recorded price? (e) Is this study human subjects research under the lecture&apos;s definitions?
        </p>
      </>
    ),
    solution: (
      <>
        <p>(a) One row per title per week: 400 &times; 104 = 41,600 rows.</p>
        <p>(b) 400 requests &times; 2 seconds = 800 seconds, about 13.3 minutes per run.</p>
        <p>(c) 0.95 &times; 41,600 = 39,520 rows. Random failures lose precision but do not bias the average.</p>
        <p>
          (d) Missing rows are then concentrated among low prices, so the recorded average is biased upward. This
          is the same logic as refusals that depend on income: failures related to the value cause bias.
        </p>
        <p>
          (e) No. Human subjects research needs data about living individuals, through interaction or identifiable
          private information. Book prices are neither. You still need to respect the site&apos;s terms of use.
        </p>
        <p>Meaning: harvested data has a design (who, what, how often) and a missing-data pattern, just like a survey.</p>
      </>
    ),
    answer: '41,600 rows; ≈13.3 min per run; 39,520 rows; upward bias; not human subjects research',
  },
  {
    id: 'ch4-p7',
    title: 'A formula for nonresponse bias',
    level: 'stretch',
    topic: 'Data quality: missing not at random (derivation)',
    points: 8,
    statement: (
      <p>
        Each household has income Y and responds with probability <MathBlock inline math="\rho(Y)" /> that may depend
        on Y. Let R = 1 if it responds. Show that the mean among respondents satisfies{' '}
        <MathBlock inline math="E[Y \mid R=1] - E[Y] = \mathrm{Cov}(\rho(Y), Y)/E[\rho(Y)]" />, and check it on the town in
        Problem 5. When is the bias zero?
      </p>
    ),
    solution: (
      <>
        <p>
          By the definition of conditional expectation, <MathBlock inline math="E[Y \mid R=1] = E[RY]/P(R=1)" />. Given Y,
          R is Bernoulli with mean <MathBlock inline math="\rho(Y)" />, so <MathBlock inline math="E[RY] = E[\rho(Y)Y]" /> and{' '}
          <MathBlock inline math="P(R=1) = E[\rho(Y)]" />. Then
        </p>
        <MathBlock math="E[Y \mid R=1] - E[Y] = \frac{E[\rho Y] - E[\rho]E[Y]}{E[\rho]} = \frac{\mathrm{Cov}(\rho, Y)}{E[\rho]}." />
        <p>
          Check: <MathBlock inline math="E[\rho] = 0.9(0.98) + 0.1(0.80) = 0.962" />,{' '}
          <MathBlock inline math="E[\rho Y] = 0.9(0.98)(600) + 0.1(0.80)(3000) = 769.2" />, so{' '}
          <MathBlock inline math="\mathrm{Cov} = 769.2 - 0.962 \times 840 = -38.88" /> and the bias is
          &minus;38.88 / 0.962 &asymp; &minus;40.4, matching Problem 5.
        </p>
        <p>
          The bias is zero exactly when response probability is uncorrelated with income, for example a constant
          refusal rate. A higher response rate (larger <MathBlock inline math="E[\rho]" />) shrinks the bias only if
          the covariance does not grow with it.
        </p>
        <p>Meaning: nonresponse bias is the covariance between responding and the outcome, scaled by the response rate.</p>
      </>
    ),
    answer: 'Bias = Cov(ρ, Y)/E[ρ] = −38.88/0.962 ≈ −40.4; zero iff ρ is uncorrelated with Y',
  },
]
