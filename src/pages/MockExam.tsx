import { Link, useParams } from 'react-router-dom'
import { mockExams } from '../data/mockExams'
import { ProblemSet } from '../components/content/ProblemSet'

export function MockExamIndex() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2">Mock Final Exams</h1>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
        Two cumulative practice exams covering the whole course, with full worked solutions. They are original
        problems written for this companion, not past MIT exams. Sit each one under exam conditions: set a timer,
        work on paper, and open a solution only after you have finished the whole exam.
      </p>
      <ul className="space-y-3">
        {mockExams.map(e => {
          const points = e.problems.reduce((s, p) => s + (p.points ?? 0), 0)
          return (
            <li key={e.id}>
              <Link to={`/mock-exam/${e.id}`} className="block p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600">
                <span className="font-medium text-gray-900 dark:text-white">{e.title}</span>
                <span className="block text-sm text-gray-500 dark:text-gray-400">
                  {e.problems.length} problems · {points} points · {e.durationMinutes} minutes
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default function MockExam() {
  const { id } = useParams()
  const exam = mockExams.find(e => e.id === id)
  if (!exam) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8">
        <p>That exam does not exist. <Link to="/mock-exam" className="underline">See all mock exams</Link>.</p>
      </div>
    )
  }
  const points = exam.problems.reduce((s, p) => s + (p.points ?? 0), 0)
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <p className="text-sm"><Link to="/mock-exam" className="text-blue-700 dark:text-blue-300 hover:underline">← All mock exams</Link></p>
      <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mt-2 mb-1">{exam.title}</h1>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">{exam.problems.length} problems · {points} points · {exam.durationMinutes} minutes</p>
      <div className="text-sm text-gray-700 dark:text-gray-300 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded p-3 mb-4">
        {exam.instructions}
      </div>
      <ProblemSet problems={exam.problems} heading={null} />
    </div>
  )
}
