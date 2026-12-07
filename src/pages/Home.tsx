import { Link } from 'react-router-dom'
import { getAllConcepts } from '../data/conceptDefinitions'
import { flashcardData } from '../data/flashcardData'
import { formulaData } from '../data/formulaData'

const chapters = [
  { path: '/ch1', num: 1, title: 'Data Is Plentiful, Beautiful, Insightful, Powerful', desc: 'Why data matters for social science: sources, examples, and what questions data can answer' },
  { path: '/ch2', num: 2, title: 'Probability — Sample Spaces, Events, Axioms', desc: 'Sample spaces, events, and the basic rules of probability' },
  { path: '/ch3', num: 3, title: 'Random Variables & Joint Distributions', desc: 'Discrete and continuous random variables, distributions, and joint PDFs' },
  { path: '/ch4', num: 4, title: "Let's Get Data", desc: 'Existing data libraries, collecting your own data, and sampling' },
  { path: '/ch5', num: 5, title: 'Exploratory Data Analysis', desc: 'Looking at data before modeling: summary statistics and visual checks' },
  { path: '/ch6', num: 6, title: 'Probability — Example with a Joint PDF', desc: 'Working through a full joint-density calculation step by step' },
  { path: '/ch7', num: 7, title: 'Probability — Functions of Random Variables', desc: 'Finding the distribution of a function of a random variable' },
  { path: '/ch8', num: 8, title: 'Probability — Transformations', desc: 'The probability integral transform and inverse transformations' },
  { path: '/ch9', num: 9, title: 'Probability — Moments of a Distribution', desc: 'Expectation, variance, and higher moments' },
  { path: '/ch10', num: 10, title: 'Special Distributions', desc: 'Standard distributions and where they show up in data' },
  { path: '/ch11', num: 11, title: 'Sampling Distributions & the CLT', desc: 'Sample means, standard errors, and when the normal approximation works' },
  { path: '/ch12', num: 12, title: 'Estimation', desc: 'Estimands, estimators, bias, variance, and mean squared error' },
  { path: '/ch13', num: 13, title: 'Confidence Intervals, Tests & Power', desc: 'Interval coverage, hypothesis tests, errors, and power' },
  { path: '/ch14', num: 14, title: 'Causality & Randomized Experiments', desc: 'Potential outcomes, random assignment, ITT, noncompliance, attrition' },
  { path: '/ch15', num: 15, title: 'Nonparametric Regression', desc: 'Binning, kernel smoothing, bandwidth, and boundary problems' },
  { path: '/ch16', num: 16, title: 'The Linear Model & Multiple Regression', desc: 'OLS, residuals, partial association, and interpretation' },
  { path: '/ch17', num: 17, title: 'Regression Inference, Practical Issues & OVB', desc: 'Inference in the linear model, covariates, fixed effects, robust errors, omitted variable bias' },
  { path: '/ch18', num: 18, title: 'Regression Discontinuity', desc: 'Local causal estimates at a cutoff, continuity, and manipulation' },
  { path: '/ch19', num: 19, title: 'Endogeneity & Instrumental Variables', desc: 'Relevance, exclusion, 2SLS, and weak instruments' },
  { path: '/ch20', num: 20, title: 'Experimental Design', desc: 'Power, minimum detectable effects, clustering, and analysis plans' },
  { path: '/ch21', num: 21, title: 'Visualization & Communication', desc: 'Honest charts, uncertainty, scales, and accessibility' },
  { path: '/ch22', num: 22, title: 'Machine Learning for Prediction', desc: 'Train/test, cross-validation, regularization, leakage (independently authored)' },
]

const resources = [
  { path: '/glossary', label: 'Glossary', desc: 'Key terms with definitions and prerequisites' },
  { path: '/formulas', label: 'Formula Sheet', desc: 'Essential equations from every chapter' },
  { path: '/flashcards', label: 'Flashcards', desc: 'Flip-animated review cards by chapter' },
  { path: '/case-studies', label: 'Case Studies', desc: 'Real examples from the lectures' },
  { path: '/map', label: 'Concept Map', desc: 'Prerequisite graph across all concepts' },
  { path: '/datasets', label: 'Running Datasets', desc: 'Three synthetic datasets that run through the book' },
  { path: '/mock-exam', label: 'Mock Final Exams', desc: 'Two cumulative practice exams with full solutions' },
]

export default function Home() {
  const stats = [
    { num: String(chapters.length), label: 'Chapters' },
    { num: String(getAllConcepts().length), label: 'Concepts' },
    { num: String(flashcardData.length), label: 'Flashcards' },
    { num: String(formulaData.length), label: 'Formulas' },
  ]

  return (
    <div className="max-w-4xl mx-auto">
      {/* Hero */}
      <div className="text-center py-10">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-3">
          DASS Interactive Textbook
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          A companion guide to data analysis for social scientists — from data sources to probability and special distributions
        </p>
        <p className="text-sm text-gray-500 dark:text-gray-500 mt-2 max-w-xl mx-auto">
          Designed to follow along with MIT&apos;s 14.310x course on edX
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link
            to="/ch1"
            className="px-5 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Start Reading
          </Link>
          <Link
            to="/flashcards"
            className="px-5 py-2.5 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
          >
            Review Flashcards
          </Link>
        </div>
      </div>

      {/* About */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-3">About This Textbook</h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
          This interactive textbook is designed to follow along with MIT&apos;s 14.310x
          &ldquo;Data Analysis for Social Scientists&rdquo; course on edX. It covers where data
          comes from, how to explore it, and the probability foundations (random variables,
          joint distributions, transformations, moments, and special distributions) needed to
          reason about it. The material is structured to mirror the course lectures, but this is
          an independent, community-created resource — not official MIT or edX content.
        </p>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-3">
          Each chapter includes interactive quizzes, decision scenarios, expandable deep-dives,
          and hoverable concept tooltips with a full prerequisite graph.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
          {stats.map(s => (
            <div key={s.label} className="text-center p-4 rounded-lg bg-gray-50 dark:bg-gray-800/50">
              <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{s.num}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Table of Contents */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Table of Contents</h2>
        <div className="space-y-2">
          {chapters.map(ch => (
            <Link
              key={ch.path}
              to={ch.path}
              className="flex items-start gap-4 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors group"
            >
              <span className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 flex items-center justify-center text-sm font-semibold">
                {ch.num}
              </span>
              <div>
                <div className="font-medium text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {ch.title}
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400">{ch.desc}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Resources */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Resources</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {resources.map(r => (
            <Link
              key={r.path}
              to={r.path}
              className="p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600 transition-colors"
            >
              <div className="font-medium text-gray-900 dark:text-white">{r.label}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">{r.desc}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Features</h2>
        <div className="grid sm:grid-cols-2 gap-3 text-sm">
          {[
            ['Concept Tooltips', 'Hover any linked term to see its definition, with nested prerequisite chains'],
            ['Interactive Quizzes', 'Multiple-choice questions with instant feedback and explanations'],
            ['Exam-Style Problems', 'Seven worked problems per chapter, plus two mock finals'],
            ['Interactive Widgets', 'Predict first, then test it: CLT, coverage, omitted variable bias and more'],
            ['Decision Scenarios', 'Real-world dilemmas that test your research-design intuition'],
            ['KaTeX Math', 'Beautiful typeset equations — display and inline — throughout every chapter'],
            ['Dark Mode', 'System-aware with manual toggle, persisted across sessions'],
            ['Full-Text Search', 'Ctrl+K to search all chapters and resources instantly'],
            ['Keyboard Navigation', 'Arrow keys to move between chapters'],
            ['Mobile Responsive', 'Collapsible sidebar for comfortable reading on any device'],
          ].map(([title, desc]) => (
            <div key={title} className="p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50">
              <div className="font-medium text-gray-900 dark:text-white">{title}</div>
              <div className="text-gray-500 dark:text-gray-400 mt-0.5">{desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Disclaimer */}
      <section className="mb-10 p-5 rounded-lg bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-800">
        <h2 className="text-lg font-semibold text-amber-800 dark:text-amber-200 mb-2">Disclaimer</h2>
        <ul className="text-sm text-amber-700 dark:text-amber-300 space-y-2">
          <li>
            This is an <strong>unofficial, community-created</strong> companion resource.
            It is designed to follow along with MIT&apos;s 14.310x course but is <strong>not
            the course itself</strong>. It is not endorsed by, affiliated with, or certified
            by MIT, MITx, or edX.
          </li>
          <li>
            The content draws on publicly available course material and the author&apos;s
            understanding of the topics. It may contain errors, simplifications, or omissions.
            Always refer to the official course lectures, notes, and assignments as the
            authoritative source of truth.
          </li>
          <li>
            This textbook is provided <strong>as-is for educational purposes only</strong>.
            No warranty of accuracy or completeness is implied. Use at your own discretion
            as a supplementary study aid.
          </li>
        </ul>
      </section>

      {/* Footer credit */}
      <footer className="text-center text-xs text-gray-400 dark:text-gray-600 pb-8">
        Built with React, TypeScript, Vite, and Tailwind CSS
      </footer>
    </div>
  )
}
