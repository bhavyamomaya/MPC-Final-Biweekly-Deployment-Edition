import { Routes, Route } from 'react-router-dom'
import MainLayout from './components/layout/MainLayout'
import Leaderboard from './pages/Leaderboard'
import TeamActivities from './pages/TeamActivities'
import TeamStatistics from './pages/TeamStatistics'
import WhatsNew from './pages/WhatsNew'
import ThankYou from './pages/ThankYou'
import Landing from './pages/Landing'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route element={<MainLayout />}>
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/activities" element={<TeamActivities />} />
        <Route path="/statistics" element={<TeamStatistics />} />
        {/* <Route path="/cards" element={<TeamCards />} /> */}
        <Route path="/whats-new" element={<WhatsNew />} />
      </Route>
      <Route path="/thank-you" element={<ThankYou />} />
    </Routes>
  )
}

export default App
