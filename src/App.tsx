import { HashRouter, Route, Routes } from 'react-router-dom'
import { Sidebar } from './components/layout/Sidebar'
import { TopBar } from './components/layout/TopBar'
import { Home } from './components/home/Home'
import { LessonPage } from './components/lesson/LessonPage'
import { PlaygroundPage } from './pages/PlaygroundPage'
import { ExercisesPage } from './pages/ExercisesPage'
import { ExamPage } from './pages/ExamPage'
import { ScrollToTop } from './components/layout/ScrollToTop'

export default function App() {
  return (
    <HashRouter>
      <div className="app-shell">
        <Sidebar />
        <TopBar />
        <main className="app-shell__main" id="main-scroll">
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/lesson/:tierId/:slug" element={<LessonPage />} />
            <Route path="/playground" element={<PlaygroundPage />} />
            <Route path="/exercises" element={<ExercisesPage />} />
            <Route path="/exam/:tierId" element={<ExamPage />} />
          </Routes>
        </main>
      </div>
    </HashRouter>
  )
}
