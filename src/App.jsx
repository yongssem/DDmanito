import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { MotionConfig } from 'framer-motion'
import Home from './pages/Home'
import TeacherSetup from './pages/TeacherSetup'
import LegacyNotice from './pages/LegacyNotice'
import TeacherShare from './pages/TeacherShare'
import TeacherReveal from './pages/TeacherReveal'
import StudentAdventure from './pages/StudentAdventure'

export default function App() {
  return (
    <MotionConfig reducedMotion="user"><BrowserRouter>
      <Toaster
        position="top-center"
        toastOptions={{ className: 'ink-toast' }}
      />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/teacher" element={<TeacherSetup />} />
        <Route path="/share/:encoded" element={<LegacyNotice />} />
        <Route path="/r/:encoded" element={<LegacyNotice />} />
        <Route path="/teacher/share/:activityId" element={<TeacherShare />} />
        <Route path="/teacher/reveal/:activityId" element={<TeacherReveal />} />
        <Route path="/s" element={<StudentAdventure />} />
        <Route path="/demo" element={<StudentAdventure />} />
      </Routes>
    </BrowserRouter></MotionConfig>
  )
}
