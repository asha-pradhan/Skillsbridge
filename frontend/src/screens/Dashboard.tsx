import { useState, useEffect } from 'react'
import type { NavFn } from '../types'
import { Avatar, Rating, CategoryBadge, StationBadge } from '../components/ui'
import { IcoChevronRight, IcoTrain, IcoCalendar, IcoArrowLeft } from '../components/Icons'
import { getAllSkills, getUsers, getSessionsByUser, getSwapRequestsByUser } from '../services/api'

export default function Dashboard({ navigate }: { navigate: NavFn }) {
  const currentUser = JSON.parse(
  localStorage.getItem('currentUser') || 'null'
)
const [recommendedSkills, setRecommendedSkills] = useState<any[]>([])
const [backendUsers, setBackendUsers] = useState<any[]>([])
const [backendSkills, setBackendSkills] = useState<any[]>([])
const [calculatedStation, setCalculatedStation] = useState(0)
const [completedSessionsCount, setCompletedSessionsCount] = useState(0)
const [skillsTaughtCount, setSkillsTaughtCount] = useState(0)
const [skillsLearningCount, setSkillsLearningCount] = useState(0)
const [completedSwapsCount, setCompletedSwapsCount] = useState(0)
const [backendSessions, setBackendSessions] = useState<any[]>([])
const relatedSkills: Record<string, string[]> = {
  java: ['oop', 'spring boot', 'sql'],
  javascript: ['react', 'typescript', 'node.js'],
  python: ['flask', 'django', 'sql'],
  html: ['css', 'javascript'],
  css: ['javascript', 'react'],
  react: ['typescript', 'node.js'],
}
useEffect(() => {
  const loadSkills = async () => {
    try {
      const data = await getAllSkills()

const wantedSkills = data
  .filter(
    skill =>
      skill.user?.userId === currentUser?.userId &&
      skill.type === 'LEARN'
  )
  .map(skill => skill.skillName.toLowerCase())

const relatedWantedSkills = wantedSkills.flatMap(
  skill => relatedSkills[skill] || []
)

const relatedRecommendations = data.filter(
  skill =>
    skill.type === 'TEACH' &&
    skill.user?.userId !== currentUser?.userId &&
    relatedWantedSkills.includes(skill.skillName.toLowerCase())
)

let recommendations = relatedRecommendations

if (recommendations.length === 0) {
  const wantedCategories = data
    .filter(
      skill =>
        skill.user?.userId === currentUser?.userId &&
        skill.type === 'LEARN'
    )
    .map(skill => skill.category)

  recommendations = data.filter(
    skill =>
      skill.type === 'TEACH' &&
      skill.user?.userId !== currentUser?.userId &&
      wantedCategories.includes(skill.category)
  )
}

setRecommendedSkills(recommendations)
    } 
    catch (error) {
      console.error('Failed to load recommended skills:', error)
    }
  }

  loadSkills()
  
  const loadBackendSkills = async () => {
  try {
    const data: any[] = await getAllSkills()
    setBackendSkills(data)
  } catch (error) {
    console.error('Failed to load skills:', error)
  }
}

loadBackendSkills()
  const loadUsers = async () => {
  try {
    const data = await getUsers()
    setBackendUsers(data)
  } catch (error) {
    console.error('Failed to load users:', error)
  }
}
loadUsers()

const loadSessions = async () => {
  try {
    const data = await getSessionsByUser(currentUser?.userId)
    setBackendSessions(data)
  } catch (error) {
    console.error('Failed to load sessions:', error)
  }
}

loadSessions()

  const loadJourneyProgress = async () => {
    try {
      const [skillsData, sessionsData, swapsData] = await Promise.all([
        getAllSkills(),
        getSessionsByUser(currentUser?.userId),
        getSwapRequestsByUser(currentUser?.userId),
      ])

      const userSkills = skillsData.filter(
        skill => skill.user?.userId === currentUser?.userId
      )

      const learningSkills = userSkills.filter(
  skill => skill.type === 'LEARN'
)

setSkillsLearningCount(learningSkills.length)

      const taughtSkills = userSkills.filter(
        skill => skill.type === 'TEACH'
      )

      setSkillsTaughtCount(taughtSkills.length)

      const completedSessions = sessionsData.filter(
  (session: any) => session.status?.toLowerCase() === 'completed'
)
setCompletedSessionsCount(completedSessions.length)
      const acceptedSwaps = swapsData.filter(
        swap => swap.status?.toLowerCase() === 'accepted'
      )
      setCompletedSwapsCount(acceptedSwaps.length)
      let station = 0

      // Connector
      if (acceptedSwaps.length >= 1) {
        station = 2
      }

      // Traveller
      if (userSkills.length >= 1) {
        station = 3
      }

      // Guide
      if (completedSessions.length >= 3) {
        station = 4
      }

      // Collaborator
      if (
        completedSessions.length >= 5 &&
        acceptedSwaps.length >= 3
      ) {
        station = 5
      }

      // Mentor
      if (
        completedSessions.length >= 8 &&
        taughtSkills.length >= 1
      ) {
        station = 6
      }

      setCalculatedStation(station)
    } catch (error) {
      console.error('Failed to load journey progress:', error)
    }
  }

  loadJourneyProgress()
}, [])

const myWantedSkills = backendSkills
  .filter(
    skill =>
      skill.user?.userId === currentUser?.userId &&
      skill.type === 'LEARN'
  )
  .map(skill => skill.skillName.toLowerCase())

const greatMatches = backendUsers.filter(user => {
  if (user.userId === currentUser?.userId) return false

  const userTeaches = backendSkills
    .filter(
      skill =>
        skill.user?.userId === user.userId &&
        skill.type === 'TEACH'
    )
    .map(skill => skill.skillName.toLowerCase())

  return myWantedSkills.some(skill => userTeaches.includes(skill))
})
  const [confettiVisible, setConfettiVisible] = useState(false)
  const upcoming = backendSessions
  .filter(s => s.status?.toLowerCase() === 'upcoming')
  .slice(0, 2)
  
  const stations = [
  { name: 'Registration Station', icon: '🚉', status: 'completed', date: '' },
  { name: 'Explorer Station', icon: '🗺️', status: 'locked', date: '' },
  { name: 'Connector Station', icon: '🔗', status: 'locked', date: '' },
  { name: 'Traveller Station', icon: '🚇', status: 'locked', date: '' },
  { name: 'Guide Station', icon: '🧭', status: 'locked', date: '' },
  { name: 'Collaborator Station', icon: '🤝', status: 'locked', date: '' },
  { name: 'Mentor Station', icon: '🎓', status: 'locked', date: '' },
  { name: 'Expert Station', icon: '⭐', status: 'locked', date: '' },
  ].map((station, index) => ({
  ...station,
  status: index < calculatedStation
    ? 'completed'
    : index === calculatedStation
      ? 'current'
      : 'locked',
}))

  const stationProgress = (calculatedStation / (stations.length - 1)) * 100

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-page pb-8">

      {/* ── Welcome banner ── */}
      <div
        className="relative overflow-hidden rounded-3xl p-7 flex items-center justify-between"
        style={{ background: 'linear-gradient(135deg, var(--navy) 0%, #312E81 60%, #4C1D95 100%)' }}
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute rounded-full" style={{ width: 300, height: 300, top: -100, right: -80, background: 'radial-gradient(circle,rgba(124,92,255,0.35),transparent 70%)' }} />
          <div className="absolute rounded-full" style={{ width: 200, height: 200, bottom: -60, right: 200, background: 'radial-gradient(circle,rgba(6,182,212,0.2),transparent 70%)' }} />
        </div>
        <div className="relative z-10">
          <p className="text-sm mb-1" style={{ color: 'rgba(255,255,255,0.6)' }}>Good morning,</p>
          <h1 className="text-3xl font-bold text-white mb-2">{currentUser.name} 👋</h1>
          <p className="text-sm mb-4" style={{ color: 'rgba(255,255,255,0.7)' }}>
            You are at the <strong className="text-white">{stations[calculatedStation]?.name}</strong>. Keep going!
          </p>
          <div className="flex items-center gap-3">
            <button className="btn btn-sm" style={{ background: 'rgba(255,255,255,0.15)', color: '#fff', backdropFilter: 'blur(8px)' }}
              onClick={() => navigate('metro')}>
              <IcoTrain size={16} /> View Journey
            </button>
            <button className="btn btn-sm" style={{ background: 'var(--primary)', color: '#fff' }}
              onClick={() => navigate('explore')}>
              Explore Skills →
            </button>
          </div>
        </div>
        <div className="relative z-10 text-right hidden md:block">
          <div className="text-6xl animate-train-float mb-2">🚇</div>
          <div className="flex items-center gap-1 justify-end">
            {stations.map((st, i) => (
              <div key={st.name}
                className="transition-all"
                style={{
                  width: i === calculatedStation ? 24 : 8,
                  height: 8,
                  borderRadius: 4,
                  background: i <= calculatedStation? 'var(--primary-light)' : 'rgba(255,255,255,0.2)',
                }}
              />
            ))}
          </div>
          <p className="text-xs mt-1" style={{ color: 'rgba(255,255,255,0.5)' }}>
            {calculatedStation + 1} of {stations.length} stations
          </p>
        </div>
      </div>

      {/* ── Stats row ── */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { icon: '🎓', label: 'Skills Taught',   value: skillsTaughtCount,   color: 'var(--primary)' },
          { icon: '📚', label: 'Skills Learning', value: skillsLearningCount, color: 'var(--teal)' },
          { icon: '🔄', label: 'Swaps Completed', value: completedSwapsCount, color: 'var(--pink)' },
          { icon: '📅', label: 'Sessions Done',   value: completedSessionsCount, color: 'var(--yellow)' },
        ].map(s => (
          <div key={s.label} className="card card-hover p-5 flex items-center gap-4 rounded-2xl">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
              style={{ background: s.color + '18' }}>
              {s.icon}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-2xl font-bold" style={{ color: 'var(--navy)' }}>{s.value}</div>
              <div className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* ── Recommended skills ── */}
        <div className="col-span-2 card rounded-3xl p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-base font-bold" style={{ color: 'var(--navy)' }}>Recommended for You</h2>
              <p className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>Skills you might want to learn next</p>
            </div>
            <button className="btn btn-secondary btn-sm" onClick={() => navigate('explore')}>View All</button>
          </div>
          <div className="space-y-3">
            {recommendedSkills.slice(0, 4).map(sk => (
              <div key={sk.skillId}
                className="flex items-center gap-4 p-3 rounded-2xl cursor-pointer transition-all hover:bg-[var(--bg)]"
                onClick={() => navigate('explore')}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: 'var(--primary-pale)' }}>
                  {sk.category === 'Design' ? '🎨' : sk.category === 'Tech' ? '💻' : sk.category === 'Business' ? '📊' : '✍️'}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm" style={{ color: 'var(--navy)' }}>{sk.skillName}</span>
                    <CategoryBadge cat={sk.category} />
                  </div>
                  <div className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>
                    by {sk.user?.name} · {sk.level}
                  </div>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  <Rating value={sk.rating} />
                  <button className="btn btn-secondary btn-sm"
                    onClick={e => { e.stopPropagation(); navigate('matches') }}>
                    Learn
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Journey progress sidebar ── */}
        <div className="space-y-4">
          {/* Journey card */}
          <div className="card rounded-3xl p-5 cursor-pointer card-hover" onClick={() => navigate('metro')}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-bold" style={{ color: 'var(--navy)' }}>Metro Journey</h2>
              <IcoChevronRight size={16} style={{ color: 'var(--muted)' }} />
            </div>
            {/* Mini station list */}
            <div className="space-y-2">
              {stations.map((st, i) => (
                <div key={st.name} className="flex items-center gap-3">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-sm flex-shrink-0 ${st.status === 'current' ? 'animate-pulse-station' : ''}`}
                    style={{
                      background: st.status === 'locked' ? '#F3F4F6' : 'var(--primary)',
                      color: st.status === 'locked' ? '#9CA3AF' : '#fff',
                      fontSize: '0.9rem',
                    }}
                  >
                    {st.status === 'completed' ? '✓' : st.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-medium truncate" style={{ color: st.status === 'locked' ? 'var(--muted)' : 'var(--navy)' }}>
                      {st.name}
                    </div>
                    {st.date && <div className="text-[10px]" style={{ color: 'var(--muted)' }}>{st.date}</div>}
                  </div>
                  {st.status === 'current' && (
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                      style={{ background: 'var(--primary-pale)', color: 'var(--primary)' }}>
                      You
                    </span>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-4">
              <div className="flex items-center justify-between text-xs mb-1">
                <span style={{ color: 'var(--muted)' }}>Progress</span>
                <span className="font-semibold" style={{ color: 'var(--primary)' }}>
                  {Math.round(stationProgress)}%
                </span>
              </div>
              <div className="h-2 rounded-full overflow-hidden" style={{ background: 'var(--primary-pale)' }}>
                <div className="h-full rounded-full animate-progress-fill"
                  style={{ width: `${stationProgress}%`, background: 'linear-gradient(90deg,var(--primary),var(--primary-light))' }} />
              </div>
            </div>
          </div>

          {/* Upcoming sessions */}
          <div className="card rounded-3xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-bold" style={{ color: 'var(--navy)' }}>Upcoming Sessions</h2>
              <button className="text-xs font-semibold hover:underline" style={{ color: 'var(--primary)' }}
                onClick={() => navigate('sessions')}>
                View all
              </button>
            </div>
            {upcoming.length === 0 ? (
              <p className="text-xs text-center py-4" style={{ color: 'var(--muted)' }}>No upcoming sessions</p>
            ) : (
              <div className="space-y-3">
                {upcoming.map(s => (
                  <div key={s.sessionId}
                    className="flex items-center gap-3 p-3 rounded-xl"
                    style={{ background: 'var(--bg)' }}>
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: s.type === 'learning' ? 'var(--primary-pale)' : '#DCFCE7' }}>
                      <IcoCalendar size={16} style={{ color: s.type === 'learning' ? 'var(--primary)' : '#16A34A' }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-semibold truncate" style={{ color: 'var(--navy)' }}>{s.skill}</div>
                      <div className="text-[10px] mt-0.5" style={{ color: 'var(--muted)' }}>
                        {s.sessionDate} · {s.sessionTime}
                      </div>
                    </div>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-lg"
                      style={{ background: 'var(--primary-pale)', color: 'var(--primary)' }}>
                      {s.type === 'learning' ? '📚' : '🎓'}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── Recent Matches ── */}
      <div className="card rounded-3xl p-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-base font-bold" style={{ color: 'var(--navy)' }}>Great Matches for You</h2>
            <p className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>Skill exchange opportunities waiting</p>
          </div>
          <button className="btn btn-secondary btn-sm" onClick={() => navigate('matches')}>See All Matches</button>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {greatMatches.length === 0 ? (
          <p className="text-sm text-center py-8" style={{ color: 'var(--muted)' }}>
           No great matches yet. Add more skills to find new matches!
         </p>
          ) : (
          greatMatches.slice(0, 3).map((u) => (
           <div key={u.userId}
              className="card-hover rounded-2xl p-4 border"
              style={{ borderColor: 'var(--border)', background: '#FAFAFA' }}>
              <div className="flex items-center gap-3 mb-3">
                <Avatar name={u.name} size="md" />
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm truncate" style={{ color: 'var(--navy)' }}>{u.name}</div>
                  <StationBadge station="Explorer" index={1} />
                </div>
              </div>
              <div className="space-y-1.5 text-xs mb-3">
                <div className="flex items-center gap-1.5">
                  <span className="w-14 font-medium" style={{ color: 'var(--muted)' }}>Teaches</span>
                  <span className="font-semibold" style={{ color: 'var(--navy)' }}>{backendSkills.find(
                  skill => skill.user?.userId === u.userId && skill.type === 'TEACH'
                  )?.skillName || '—'}
                 </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-14 font-medium" style={{ color: 'var(--muted)' }}>Wants</span>
                  
                </div><span className="font-semibold" style={{ color: 'var(--navy)' }}> {backendSkills.find(
                  skill => skill.user?.userId === u.userId && skill.type === 'LEARN'
                )?.skillName || '—'}
                  </span>
              </div>
              <div className="flex items-center justify-between">
                <Rating value={u.rating} />
                <button className="btn btn-primary btn-sm" onClick={() => navigate('swaps')}>Swap</button>
              </div>
            </div>
          )))}
          </div>
      </div>
    </div>
  )
}
