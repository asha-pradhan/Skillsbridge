import { useEffect, useState } from 'react'
import type { NavFn, Page } from '../types'
import { Avatar } from './ui'
import {
  IcoDashboard, IcoExplore, IcoMatches, IcoSwap, IcoChat, IcoCalendar,
  IcoBook, IcoTrain, IcoAward, IcoUser,
  IcoLogout, IcoShield,
} from './Icons'
import { useSkillsBridge } from '../context/SkillsBridgeContext'
import {
  getSentSwapRequests,
  getUnreadMessageCount,
} from '../services/api'
interface Props {
  page: Page
  navigate: NavFn
}

interface NavItem {
  id: Page
  label: string
  icon: React.ReactNode
}

const SECTIONS: { title?: string; items: NavItem[] }[] = [
  {
    items: [
      { id: 'dashboard', label: 'Dashboard',     icon: <IcoDashboard size={18} /> },
      { id: 'explore',   label: 'Explore Skills', icon: <IcoExplore size={18} /> },
      { id: 'matches',   label: 'Skill Matches',  icon: <IcoMatches size={18} /> },
      { id: 'swaps',     label: 'Swap Requests',  icon: <IcoSwap size={18} /> },
      { id: 'chat',      label: 'Chat',           icon: <IcoChat size={18} /> },
      { id: 'sessions',  label: 'Sessions',       icon: <IcoCalendar size={18} /> },
    ],
  },
  {
    title: 'Learn & Connect',
    items: [
      { id: 'resources', label: 'Resources', icon: <IcoBook size={18} /> }]
  },
  {
    title: 'Your Journey',
    items: [
      { id: 'metro',      label: 'Metro Journey', icon: <IcoTrain size={18} /> },
      { id: 'skillcards', label: 'Skill Cards',   icon: <IcoAward size={18} /> },
    ],
  },

{
  title: 'Account',
  items: [
    { id: 'profile', label: 'Profile', icon: <IcoUser size={18} /> },
  ],
},
]
export default function Sidebar({ page, navigate }: Props) {
  const { currentUser, swapRequests } = useSkillsBridge()

  useEffect(() => {
  const loadPendingRequests = async () => {
    if (!currentUser?.userId) return

    try {
      const requests = await getSentSwapRequests(currentUser.userId)

      setBackendPendingCount(
        requests.filter((r: any) => r.status === 'PENDING').length
      )
    } catch (error) {
      console.error('Failed to load sidebar requests:', error)
    }
  }

  loadPendingRequests()

  const interval = setInterval(loadPendingRequests, 5000)

  return () => clearInterval(interval)
}, [currentUser?.userId])

useEffect(() => {
  const loadUnreadMessages = async () => {
    if (!currentUser?.userId) return

    try {
      const count = await getUnreadMessageCount(currentUser.userId)
      setBackendUnreadChatCount(count)
    } catch (error) {
      console.error('Failed to load unread messages:', error)
    }
  }

  loadUnreadMessages()

  const interval = setInterval(loadUnreadMessages, 5000)

  return () => clearInterval(interval)
}, [currentUser?.userId])

  // Live sidebar counts
  const [backendPendingCount, setBackendPendingCount] = useState(0)
  const [backendUnreadChatCount, setBackendUnreadChatCount] = useState(0)
  

  const pendingSwapCount =
  Math.max(
    backendPendingCount,
    swapRequests.filter(r => r.status === 'pending').length
  )

 


  const getBadge = (id: Page) => {
    if (id === 'swaps') return pendingSwapCount
    if (id === 'chat') return backendUnreadChatCount
  
    return 0
  }

  return (
    <aside
      className="flex flex-col h-screen overflow-y-auto flex-shrink-0"
      style={{
        width: 'var(--sidebar-w)',
        background: '#fff',
        borderRight: '1.5px solid var(--border)',
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5 flex-shrink-0">
        <div
          className="w-10 h-10 rounded-2xl flex items-center justify-center text-xl flex-shrink-0"
          style={{
            background:
              'linear-gradient(135deg, var(--primary), #A78BFA)',
          }}
        >
          🚇
        </div>

        <div>
          <div
            className="font-bold text-base leading-tight"
            style={{ color: 'var(--navy)' }}
          >
            SkillsBridge
          </div>

          <div
            className="text-[11px] font-medium"
            style={{ color: 'var(--muted)' }}
          >
            Learn. Teach. Connect.
          </div>
        </div>
      </div>

      {/* Journey badge */}
      <div
        className="mx-4 mb-4 p-3 rounded-2xl flex items-center gap-3"
        style={{
          background:
            'linear-gradient(135deg, var(--primary-pale), #F0EEFF)',
        }}
      >
        <div className="text-2xl">🚇</div>

        <div className="flex-1 min-w-0">
          <div
            className="text-[11px] font-medium"
            style={{ color: 'var(--muted)' }}
          >
            Your Station
          </div>

          <div
            className="font-bold text-sm"
            style={{ color: 'var(--primary)' }}
          >
            Traveller
          </div>

          <div className="flex items-center gap-1 mt-1">
            {[0, 1, 2, 3].map(i => (
              <div
                key={i}
                className="h-1.5 flex-1 rounded-full"
                style={{
                  background:
                    i < 3
                      ? 'var(--primary)'
                      : '#DDD6FE',
                }}
              />
            ))}

            {[4, 5, 6, 7].map(i => (
              <div
                key={i}
                className="h-1.5 flex-1 rounded-full"
                style={{ background: '#DDD6FE' }}
              />
            ))}
          </div>

          <div
            className="text-[10px] mt-1"
            style={{ color: 'var(--muted)' }}
          >
            4 of 8 stations
          </div>
        </div>
      </div>

      {/* Nav sections */}
      <nav className="flex-1 px-3 pb-2">
        {SECTIONS.map((section, si) => (
          <div key={si} className="mb-2">

            {section.title && (
              <div
                className="px-3 py-2 text-[11px] font-semibold uppercase tracking-wider"
                style={{ color: 'var(--muted-light)' }}
              >
                {section.title}
              </div>
            )}

            {section.items.map(item => {
              const badge = getBadge(item.id)

              return (
                <button
                  key={item.id}
                  className={`nav-item w-full text-left mb-0.5 ${
                    page === item.id ? 'active' : ''
                  }`}
                  onClick={() => navigate(item.id)}
                >
                  <span className="flex-shrink-0">
                    {item.icon}
                  </span>

                  <span className="flex-1 truncate">
                    {item.label}
                  </span>

                  {badge > 0 && page !== item.id && (
                    <span
                      className="text-[10px] font-bold px-1.5 py-0.5 rounded-full leading-none"
                      style={{
                        background: 'var(--pink)',
                        color: '#fff',
                      }}
                    >
                      {badge}
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        ))}
      </nav>

      {/* User profile + logout */}
      <div
        className="px-3 pb-4 border-t flex-shrink-0"
        style={{ borderColor: 'var(--border)' }}
      >
        <button
          className="w-full flex items-center gap-3 p-3 rounded-2xl mt-3 text-left hover:bg-[var(--primary-pale)] transition-all"
          onClick={() => navigate('profile')}
        ><Avatar name={currentUser?.name || 'User'} size="sm" />
          

          <div className="flex-1 min-w-0">
            <div
              className="text-sm font-semibold truncate"
              style={{ color: 'var(--navy)' }}
            >
              {currentUser?.name || 'User'}
            </div>

            <div
              className="text-[11px] truncate"
              style={{ color: 'var(--muted)' }}
            >
              @{currentUser?.name?.toLowerCase().replace(/\s+/g, '') || 'user'} · Traveller
            </div>
          </div>
        </button>

        <button
          className="nav-item w-full mt-1 text-left"
          style={{ color: '#EF4444' }}
          onClick={() => navigate('landing')}
        >
          <IcoLogout size={18} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  )
}