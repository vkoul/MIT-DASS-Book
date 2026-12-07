import { Routes, Route } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import { TooltipProvider } from './components/tooltip/TooltipProvider'
import { AppShell } from './components/layout/AppShell'

const Ch1 = lazy(() => import('./chapters/Ch1'))
const Ch2 = lazy(() => import('./chapters/Ch2'))
const Ch3 = lazy(() => import('./chapters/Ch3'))
const Ch4 = lazy(() => import('./chapters/Ch4'))
const Ch5 = lazy(() => import('./chapters/Ch5'))
const Ch6 = lazy(() => import('./chapters/Ch6'))
const Ch7 = lazy(() => import('./chapters/Ch7'))
const Ch8 = lazy(() => import('./chapters/Ch8'))
const Ch9 = lazy(() => import('./chapters/Ch9'))
const Ch10 = lazy(() => import('./chapters/Ch10'))
const Ch11 = lazy(() => import('./chapters/Ch11'))
const Ch12 = lazy(() => import('./chapters/Ch12'))
const Ch13 = lazy(() => import('./chapters/Ch13'))
const Ch14 = lazy(() => import('./chapters/Ch14'))
const Ch15 = lazy(() => import('./chapters/Ch15'))
const Ch16 = lazy(() => import('./chapters/Ch16'))
const Ch17 = lazy(() => import('./chapters/Ch17'))
const Ch18 = lazy(() => import('./chapters/Ch18'))
const Ch19 = lazy(() => import('./chapters/Ch19'))
const Ch20 = lazy(() => import('./chapters/Ch20'))
const Ch21 = lazy(() => import('./chapters/Ch21'))
const Ch22 = lazy(() => import('./chapters/Ch22'))

const Glossary = lazy(() => import('./pages/Glossary'))
const Formulas = lazy(() => import('./pages/Formulas'))
const Flashcards = lazy(() => import('./pages/Flashcards'))
const ConceptMap = lazy(() => import('./pages/ConceptMap'))
const CaseStudies = lazy(() => import('./pages/CaseStudies'))
const Home = lazy(() => import('./pages/Home'))
const Datasets = lazy(() => import('./pages/Datasets'))
const MockExam = lazy(() => import('./pages/MockExam'))
const MockExamIndex = lazy(() => import('./pages/MockExam').then(m => ({ default: m.MockExamIndex })))

const Loading = () => (
  <div className="p-8 text-gray-400 flex items-center justify-center min-h-[50vh]">
    <div className="animate-pulse">Loading...</div>
  </div>
)

function App() {
  return (
    <TooltipProvider>
      <AppShell>
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/ch1" element={<Ch1 />} />
            <Route path="/ch2" element={<Ch2 />} />
            <Route path="/ch3" element={<Ch3 />} />
            <Route path="/ch4" element={<Ch4 />} />
            <Route path="/ch5" element={<Ch5 />} />
            <Route path="/ch6" element={<Ch6 />} />
            <Route path="/ch7" element={<Ch7 />} />
            <Route path="/ch8" element={<Ch8 />} />
            <Route path="/ch9" element={<Ch9 />} />
            <Route path="/ch10" element={<Ch10 />} />
            <Route path="/ch11" element={<Ch11 />} />
            <Route path="/ch12" element={<Ch12 />} />
            <Route path="/ch13" element={<Ch13 />} />
            <Route path="/ch14" element={<Ch14 />} />
            <Route path="/ch15" element={<Ch15 />} />
            <Route path="/ch16" element={<Ch16 />} />
            <Route path="/ch17" element={<Ch17 />} />
            <Route path="/ch18" element={<Ch18 />} />
            <Route path="/ch19" element={<Ch19 />} />
            <Route path="/ch20" element={<Ch20 />} />
            <Route path="/ch21" element={<Ch21 />} />
            <Route path="/ch22" element={<Ch22 />} />
            <Route path="/glossary" element={<Glossary />} />
            <Route path="/formulas" element={<Formulas />} />
            <Route path="/flashcards" element={<Flashcards />} />
            <Route path="/map" element={<ConceptMap />} />
            <Route path="/case-studies" element={<CaseStudies />} />
            <Route path="/datasets" element={<Datasets />} />
            <Route path="/mock-exam" element={<MockExamIndex />} />
            <Route path="/mock-exam/:id" element={<MockExam />} />
          </Routes>
        </Suspense>
      </AppShell>
    </TooltipProvider>
  )
}

export default App
