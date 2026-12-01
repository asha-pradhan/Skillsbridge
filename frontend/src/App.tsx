import { useState } from 'react'
import type { Page } from './types'
import { SkillsBridgeProvider } from './context/SkillsBridgeContext'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Landing from './screens/Landing'
import Login from './screens/Login'
import Dashboard from './screens/Dashboard'
import ExploreSkills from './screens/ExploreSkills'
import SkillMatches from './screens/SkillMatches'
import SwapRequests from './screens/SwapRequests'
import Chat from './screens/Chat'
import Sessions from './screens/Sessions'
import Resources from './screens/Resources'
import MetroJourney from './screens/MetroJourney'
import SkillCards from './screens/SkillCards'
import Profile from './screens/Profile'
import Notifications from './screens/Notifications'
import AdminDashboard from './screens/AdminDashboard'
import IntroAnimation from './components/IntroAnimation'

function AppContent() {
  const [showIntro, setShowIntro] = useState(true)
  const [page, setPage] = useState<Page>('landing')
  const [navigationData, setNavigationData] = useState<any>(null)

  const navigate = (p: Page, data?: any) => {
  setPage(p)
  setNavigationData(data)
}

  const isPublic = page === 'landing' || page === 'login'

  if (showIntro) {
  return (
    <>
      {page === 'landing' && <Landing navigate={navigate} />}

      <IntroAnimation
        onComplete={() => setShowIntro(false)}
      />
    </>
  )
}

  // Public pages — no sidebar
  if (isPublic) {
    return (
      <div style={{ minHeight: '100vh' }}>
        {page === 'landing' && <Landing navigate={navigate} />}
        {page === 'login' && <Login navigate={navigate} />}
      </div>
    )
  }

  return (
    <div
      className="flex"
      style={{
        height: '100vh',
        overflow: 'hidden',
        background: 'var(--bg)',
      }}
    >
      {/* Sidebar */}
      <Sidebar page={page} navigate={navigate} />

      {/* Main content area */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <Header page={page} navigate={navigate} />

        <main
          key={page}
          className="flex-1 overflow-y-auto animate-page"
          style={{ padding: '24px' }}
        >
          {page === 'dashboard' && (
            <Dashboard navigate={navigate} />
          )}

          {page === 'explore' && (
            <ExploreSkills navigate={navigate} />
          )}

          {page === 'matches' && (
            <SkillMatches navigate={navigate} />
          )}

          {page === 'swaps' && (
            <SwapRequests navigate={navigate} />
          )}

          {page === 'chat' && (
            <Chat navigate={navigate} />
          )}

          {page === 'sessions' && (
            <Sessions navigate={navigate} navigationData={navigationData}/>
          )}

          {page === 'resources' && (
            <Resources navigate={navigate} />
          )}

          {page === 'metro' && (
            <MetroJourney navigate={navigate} />
          )}

          {page === 'skillcards' && (
            <SkillCards navigate={navigate} />
          )}

          {page === 'profile' && (
            <Profile navigate={navigate} />
          )}

          {page === 'notifications' && (
            <Notifications navigate={navigate} />
          )}

          {page === 'admin' && (
            <AdminDashboard navigate={navigate} />
          )}
        </main>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <SkillsBridgeProvider>
    <AppContent /> 
    </SkillsBridgeProvider>

  )
}