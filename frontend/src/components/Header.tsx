import { useState,useEffect } from 'react'
import type { NavFn, Page } from '../types'
import { Avatar } from './ui'
import {   IcoChevronRight } from './Icons'
import { useSkillsBridge } from '../context/SkillsBridgeContext'
import { getAllSkills, getSessionsByUser, getSwapRequestsByUser } from '../services/api'
const PAGE_TITLES: Record<Page, string> = {
  landing: 'Home', login: 'Login',
  dashboard: 'Dashboard', explore: 'Explore Skills', matches: 'Skill Matches',
  swaps: 'Swap Requests', chat: 'Chat', sessions: 'Sessions',
  resources: 'Resources',  metro: 'Metro Journey',
  skillcards: 'Skill Cards', notifications: 'Notifications',
  profile: 'My Profile',  admin: 'Admin Dashboard',
}

const GREETINGS: Partial<Record<Page, string>> = {
  dashboard: 'Welcome back, Asha! 👋',
  explore: 'Find your next skill',
  matches: 'Your perfect matches',
  metro: 'Your learning journey',
}

export default function Header({ page, navigate }: { page: Page; navigate: NavFn }) {
  
  const currentUser = JSON.parse(
  localStorage.getItem('currentUser') || 'null'
)
const [calculatedStation, setCalculatedStation] = useState(0)

useEffect(() => {
  const loadJourneyProgress = async () => {
    if (!currentUser?.userId) return

    try {
      const [skillsData, sessionsData, swapsData] = await Promise.all([
        getAllSkills(),
        getSessionsByUser(currentUser.userId),
        getSwapRequestsByUser(currentUser.userId),
      ])

      const userSkills = skillsData.filter(
        skill => skill.user?.userId === currentUser.userId
      )

      const taughtSkills = userSkills.filter(
        skill => skill.type === 'TEACH'
      )

      const completedSessions = sessionsData.filter(
        (session: any) => session.status?.toLowerCase() === 'completed'
      )

      const acceptedSwaps = swapsData.filter(
        swap => swap.status?.toLowerCase() === 'accepted'
      )

      let station = 0

      if (acceptedSwaps.length >= 1) station = 2
      if (userSkills.length >= 1) station = 3
      if (completedSessions.length >= 3) station = 4
      if (completedSessions.length >= 5 && acceptedSwaps.length >= 3) station = 5
      if (completedSessions.length >= 8 && taughtSkills.length >= 1) station = 6

      setCalculatedStation(station)
    } catch (error) {
      console.error('Failed to load header journey progress:', error)
    }
  }

  loadJourneyProgress()
}, [currentUser?.userId])

  const { notifications } = useSkillsBridge()

const unreadNotificationCount =
  notifications.filter(n => !n.read).length

  return (
    <header
      className="flex items-center gap-4 px-6 flex-shrink-0"
      style={{
        height: 'var(--header-h)',
        background: '#fff',
        borderBottom: '1.5px solid var(--border)',
      }}
    >
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 flex-shrink-0 ml-auto">
        <span className="text-xs font-medium" style={{ color: 'var(--muted)' }}>SkillsBridge</span>
        <IcoChevronRight size={14} style={{ color: 'var(--muted-light)' }} />
        <span className="text-sm font-semibold" style={{ color: 'var(--navy)' }}>
          {page === 'dashboard'
          ? `Welcome back, ${currentUser?.name || 'User'}! 👋`
          : GREETINGS[page] || PAGE_TITLES[page]}
        </span>
      </div>


      {/* Right actions */}
      <div className="flex items-center gap-2 flex-shrink-0">

        {/* User avatar */}
        <button
          className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-[var(--primary-pale)] transition-all"
          onClick={() => navigate('profile')}
        >
          <Avatar name={currentUser?.name || 'User'} size="sm" />
          <div className="text-left hidden md:block">
            <div className="text-xs font-semibold leading-tight" style={{ color: 'var(--navy)' }}>
            {currentUser?.name || 'User'}
            </div>
            <div className="text-[10px] leading-tight" style={{ color: 'var(--primary)' }}>{['Registration', 'Explorer', 'Connector', 'Traveller', 'Guide', 'Collaborator', 'Mentor', 'Expert'][calculatedStation]} 🚇</div>
          </div>
        </button>
      </div>
    </header>
  )
}
