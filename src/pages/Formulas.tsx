import { useEffect, useRef } from 'react'
import katex from 'katex'
import { formulaData } from '../data/formulaData'

function KaTeX({ tex }: { tex: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    if (ref.current) katex.render(tex, ref.current, { displayMode: true, throwOnError: false })
  }, [tex])
  return <span ref={ref} />
}

export default function Formulas() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2">Formula Sheet</h1>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
        Key equations from all chapters, rendered with KaTeX.
      </p>
      <div className="space-y-4">
        {formulaData.map((f, i) => (
          <div key={i} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
            <div className="flex items-baseline justify-between mb-2">
              <h3 className="font-semibold text-gray-800 dark:text-gray-200">{f.name}</h3>
              <span className="text-xs text-gray-400">{f.chapter}</span>
            </div>
            <div className="overflow-x-auto text-center">
              <KaTeX tex={f.tex} />
            </div>
            {f.note && <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 italic">{f.note}</p>}
          </div>
        ))}
      </div>
    </div>
  )
}
