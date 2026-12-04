import { caseStudyData } from '../data/caseStudyData'

export default function CaseStudies() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2">Case Studies</h1>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
        Real examples from the lectures, showing how data and probability are used in practice.
      </p>
      <div className="space-y-5">
        {caseStudyData.map((c, i) => (
          <div key={i} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-5">
            <div className="flex items-baseline justify-between mb-2">
              <h2 className="font-semibold text-gray-800 dark:text-gray-200">{c.title}</h2>
              <span className="text-xs text-gray-400 shrink-0 ml-3">{c.chapter}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{c.summary}</p>
            <div className="text-sm bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800 rounded px-3 py-2 text-primary-800 dark:text-primary-200">
              <span className="font-medium">Key Takeaway:</span> {c.takeaway}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
