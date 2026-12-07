import { Link } from 'react-router-dom'
import { datasetStats as S } from '../data/datasets/stats'

const base = import.meta.env.BASE_URL

interface Variable { name: string; meaning: string }
interface DatasetInfo {
  key: string
  name: string
  file: string
  size: string
  question: string
  variables: Variable[]
  dgp: string[]
  chapters: { to: string; label: string; use: string }[]
}

const datasets: DatasetInfo[] = [
  {
    key: 'household',
    name: 'Riverton Household Survey',
    file: 'household_survey.csv',
    size: `${S.household.n.toLocaleString()} households in ${S.household.villages} villages (${S.household.householdsPerVillage} per village); villages 1–${S.household.urbanVillages} are urban`,
    question: 'How are income, consumption and health-care use distributed, and how do they differ between urban and rural households?',
    variables: [
      { name: 'id', meaning: 'household identifier' },
      { name: 'village', meaning: 'village 1–40 (the sampling cluster)' },
      { name: 'urban', meaning: '1 if the village is urban' },
      { name: 'school_head', meaning: 'years of schooling of the household head (0–16)' },
      { name: 'hh_size', meaning: 'number of household members' },
      { name: 'income_reported', meaning: 'monthly income; NA when the household refused to answer' },
      { name: 'consumption', meaning: 'monthly consumption' },
      { name: 'clinic_visits', meaning: 'clinic visits in the past year' },
      { name: 'savings_account', meaning: '1 if the household has a savings account' },
    ],
    dgp: [
      'log income = log(600) + 0.4·urban + 0.06·(school_head − 8) + village effect N(0, 0.15²) + N(0, 0.45²)',
      'consumption = 150 + 0.7·income − 0.00005·income² + N(0, 60²), floored at 40 (concave in income)',
      'clinic_visits ~ Poisson(1.5·exp(N(0, 0.6²))), a mixture that is overdispersed relative to a single Poisson',
      'savings_account ~ Bernoulli(0.45) in urban villages and Bernoulli(0.25) in rural villages',
      'Households above the 90th income percentile refuse to report income with probability 0.20, others with 0.02 (missing not at random)',
    ],
    chapters: [
      { to: '/ch1', label: 'Ch 1', use: 'descriptive versus causal questions' },
      { to: '/ch4', label: 'Ch 4', use: 'missing data and the sampling frame' },
      { to: '/ch5', label: 'Ch 5', use: 'skewed income, ECDFs' },
      { to: '/ch9', label: 'Ch 9', use: 'variance between and within villages' },
      { to: '/ch10', label: 'Ch 10', use: 'is clinic use Poisson?' },
      { to: '/ch11', label: 'Ch 11', use: 'design effect of clustered sampling' },
      { to: '/ch15', label: 'Ch 15', use: 'consumption as a function of income' },
    ],
  },
  {
    key: 'rct',
    name: 'Reading Boost Trial',
    file: 'reading_rct.csv',
    size: `${S.rct.n.toLocaleString()} students in ${S.rct.schools} schools (${S.rct.studentsPerSchool} per school); ${S.rct.treatedSchools} schools offered tutoring, randomized within matched pairs`,
    question: 'Does offering after-school reading tutoring raise test scores, and by how much for students who attend?',
    variables: [
      { name: 'id', meaning: 'student identifier' },
      { name: 'school', meaning: 'school 1–60 (the unit of randomization)' },
      { name: 'pair', meaning: 'matched pair of schools 1–30' },
      { name: 'treated', meaning: '1 if the school was offered tutoring (random assignment)' },
      { name: 'baseline', meaning: 'reading score before the program' },
      { name: 'attended', meaning: '1 if the student attended tutoring (take-up)' },
      { name: 'endline_observed', meaning: 'reading score after the program; NA if the student left the study' },
      { name: 'attrited', meaning: '1 if the student left the study' },
    ],
    dgp: [
      'Scores have total standard deviation 10 and intraclass correlation 0.15 across schools; mean 50',
      'Take-up: logistic(0.85 + 0.06·(baseline − 50)) in treated schools; 0.05 in control schools',
      'endline = 22 + 0.6·baseline + 0.4·school effect + 5·attended + N(0, 6²): the true effect of attending is 5 points',
      'Attrition: 8% in control schools; in treated schools 22% for students with baseline below 45 and 7% otherwise',
    ],
    chapters: [
      { to: '/ch2', label: 'Ch 2', use: 'the probability of assignment' },
      { to: '/ch13', label: 'Ch 13', use: 'testing the effect, clustered standard errors' },
      { to: '/ch14', label: 'Ch 14', use: 'intent to treat, attrition, compliance' },
      { to: '/ch19', label: 'Ch 19', use: 'assignment as an instrument' },
      { to: '/ch20', label: 'Ch 20', use: 'design with clustering and baseline data' },
    ],
  },
  {
    key: 'labor',
    name: 'Labor Market Study',
    file: 'labor_study.csv',
    size: `${S.labor.n.toLocaleString()} workers`,
    question: 'What is the return to a year of schooling, and how do different research designs estimate it?',
    variables: [
      { name: 'id', meaning: 'worker identifier' },
      { name: 'region', meaning: 'region 1–5' },
      { name: 'female', meaning: '1 if female' },
      { name: 'test_score', meaning: 'test score at age 18' },
      { name: 'scholarship', meaning: '1 if test_score ≥ 70 (sharp eligibility rule)' },
      { name: 'distance_km', meaning: 'distance to the nearest college (assigned at random)' },
      { name: 'educ', meaning: 'years of schooling' },
      { name: 'exper', meaning: 'years of work experience' },
      { name: 'log_wage', meaning: 'log hourly wage' },
      { name: 'employer_pay_band', meaning: 'employer’s pay band 1–5, built from log_wage itself (a leaky feature for Ch 22)' },
      { name: 'ability', meaning: 'ability: unobserved in real data, included here so you can check the bias' },
    ],
    dgp: [
      'ability ~ N(0, 1); test_score = 60 + 8·ability + N(0, 6²); scholarship = 1 if test_score ≥ 70',
      'educ = max(8, round(12 + ability − 0.05·(distance_km − 20) + N(0, 1.5²))) + scholarship',
      'log_wage = 1.5 + 0.08·educ + 0.10·ability + 0.03·exper − 0.0005·exper² − 0.12·female + region effect + 0.02·scholarship + noise whose standard deviation grows with experience',
      'True return to schooling: 0.08. True total effect of the scholarship at the cutoff: 0.08 × 1 year + 0.02 = 0.10',
    ],
    chapters: [
      { to: '/ch7', label: 'Ch 7', use: 'from log wages to wages' },
      { to: '/ch16', label: 'Ch 16', use: 'the wage regression' },
      { to: '/ch17', label: 'Ch 17', use: 'omitted ability bias' },
      { to: '/ch18', label: 'Ch 18', use: 'the scholarship cutoff' },
      { to: '/ch19', label: 'Ch 19', use: 'distance as an instrument' },
      { to: '/ch22', label: 'Ch 22', use: 'prediction and leakage' },
    ],
  },
]

export default function Datasets() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2">Running Datasets</h1>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
        Three datasets run through the book, so you can see one question move from description to probability,
        estimation and finally causal analysis. All three are <strong>synthetic</strong>: they were generated from
        the stated data-generating processes with fixed random seeds. That means every &ldquo;true&rdquo; value is
        known exactly, so you can check whether a method recovers it. None of these numbers is a finding about any
        real place or person.
      </p>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-8">
        The generator is <code>scripts/datasets/generate.mjs</code> in the repository. Running it reproduces the CSV
        files and every statistic quoted in the chapters.
      </p>

      <div className="space-y-10">
        {datasets.map(d => (
          <section key={d.key} id={d.key} aria-labelledby={`${d.key}-title`}>
            <h2 id={`${d.key}-title`} className="text-xl font-semibold text-gray-800 dark:text-gray-100">{d.name}</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{d.size}.</p>
            <p className="text-sm mt-2"><strong>Research question:</strong> {d.question}</p>
            <p className="text-sm mt-2">
              <a className="text-blue-700 dark:text-blue-300 underline" href={`${base}data/${d.file}`} download>
                Download {d.file}
              </a>
            </p>

            <h3 className="text-base font-semibold mt-4">Variables</h3>
            <table className="mt-2 w-full text-sm border border-gray-200 dark:border-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-800">
                <tr><th className="text-left px-3 py-1.5">Variable</th><th className="text-left px-3 py-1.5">Meaning</th></tr>
              </thead>
              <tbody>
                {d.variables.map(v => (
                  <tr key={v.name} className="border-t border-gray-200 dark:border-gray-700">
                    <td className="px-3 py-1.5 font-mono">{v.name}</td><td className="px-3 py-1.5">{v.meaning}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <h3 className="text-base font-semibold mt-4">Data-generating process</h3>
            <ul className="list-disc list-inside text-sm mt-1 space-y-1">
              {d.dgp.map(line => <li key={line}>{line}</li>)}
            </ul>

            <h3 className="text-base font-semibold mt-4">Where it appears</h3>
            <ul className="text-sm mt-1 space-y-1">
              {d.chapters.map(c => (
                <li key={c.to}><Link to={c.to} className="text-blue-700 dark:text-blue-300 hover:underline">{c.label}</Link>: {c.use}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
