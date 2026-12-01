import { useState, useEffect } from 'react'
import type { NavFn } from '../types'
import { stations } from '../data/mockData'
import {
  getAllSkills,
  getSessionsByUser,
  getSwapRequestsByUser,
} from '../services/api'
import { IcoLock, IcoCheck } from '../components/Icons'

export default function MetroJourney({ navigate }: { navigate: NavFn }) {
  const currentUser = JSON.parse(
  localStorage.getItem('currentUser') || 'null'
)
const [calculatedStation, setCalculatedStation] = useState(0)
const [completedSessionsCount, setCompletedSessionsCount] = useState(0)
const [completedSwapsCount, setCompletedSwapsCount] = useState(0)
const [skillsTaughtCount, setSkillsTaughtCount] = useState(0)
const [skillsLearningCount, setSkillsLearningCount] = useState(0)

const [trainPos, setTrainPos] = useState(0)
  const [progressWidth, setProgressWidth] = useState(0)
  const [activeStation, setActiveStation] = useState(0)
  const [revealed, setRevealed] = useState(false)

  const totalStations = stations.length
  const currentIdx = calculatedStation

  useEffect(() => {
    const loadJourneyProgress = async () => {
      if (!currentUser?.userId) return

      try {
        const [skills, sessions, swaps] = await Promise.all([
          getAllSkills(),
          getSessionsByUser(currentUser.userId),
          getSwapRequestsByUser(currentUser.userId),
        ])

        const userSkills = skills.filter(
          (skill: any) =>
            skill.user?.userId === currentUser.userId
        )

        const taughtSkills = userSkills.filter(
  (skill: any) => skill.type === 'TEACH'
)

const learningSkills = userSkills.filter(
  (skill: any) => skill.type === 'LEARN'
)

setSkillsTaughtCount(taughtSkills.length)
setSkillsLearningCount(learningSkills.length)

        const completedSessions = sessions.filter(
          (session: any) =>
            session.status?.toLowerCase() === 'completed'
        )
        setCompletedSessionsCount(completedSessions.length)

        const acceptedSwaps = swaps.filter(
          (swap: any) =>
            swap.status?.toLowerCase() === 'accepted'
        )

        setCompletedSwapsCount(acceptedSwaps.length)

        let station = 0

        // Registration
        station = 0

        // Connector: 1+ accepted swap
       if (acceptedSwaps.length >= 1) {
       station = 2
      }

       // Traveller: 1+ TEACH or LEARN skill
       if (userSkills.length >= 1) {
       station = 3
    }

        // Guide: 3+ completed sessions
        if (completedSessions.length >= 3) {
          station = 4
        }

        // Collaborator: 5+ completed sessions + 3+ accepted swaps
        if (
          completedSessions.length >= 5 &&
          acceptedSwaps.length >= 3
        ) {
          station = 5
        }

        // Mentor: 8+ completed sessions + has taught skills
        if (
          completedSessions.length >= 8 &&
          taughtSkills.length >= 1
        ) {
          station = 6
        }

        // Expert will remain locked for now because
        // Skill Cards and Resources are not yet in the backend.

        setCalculatedStation(station)
      } catch (error) {
        console.error('Failed to load journey progress:', error)
      }
    }

    loadJourneyProgress()
  }, [currentUser?.userId])

  useEffect(() => {
    setActiveStation(calculatedStation)
  }, [calculatedStation])

  const targetProgress = (currentIdx / (totalStations - 1)) * 100

  useEffect(() => {
    // Animate progress fill on mount
    const t = setTimeout(() => {
      setProgressWidth(targetProgress)
      setRevealed(true)
    }, 200)
    return () => clearTimeout(t)
  }, [targetProgress])

  // Train bobs at the current station
  const trainLeft = `calc(${(currentIdx / (totalStations - 1)) * 100}% - 20px)`

  const selected = stations[activeStation]

  const STATION_COLORS = [
    '#6B7280','#10B981','#06B6D4','#7C5CFF','#F472B6','#FBBF24','#8B5CF6','#EF4444',
  ]

  return (
    <div className="max-w-5xl mx-auto animate-page pb-8 space-y-8">

      {/* ── Header ── */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: 'var(--navy)' }}>Metro Journey</h1>
          <p className="text-sm mt-0.5" style={{ color: 'var(--muted)' }}>
            Your learning progress visualised as a metro route
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 rounded-2xl text-sm font-semibold"
            style={{ background: 'var(--primary-pale)', color: 'var(--primary)' }}>
            🚇 Currently at: <strong>{stations[currentIdx]?.name} Station</strong>
          </div>
        </div>
      </div>

      {/* ── Metro Track ── */}
      <div className="card rounded-3xl p-8"
        style={{ background: 'linear-gradient(135deg, var(--navy) 0%, #312E81 100%)' }}>

        <div className="text-center mb-8">
          <div className="text-xs font-semibold uppercase tracking-widest mb-1"
            style={{ color: 'rgba(255,255,255,0.4)' }}>
            Your Journey Progress
          </div>
          <div className="text-3xl font-bold text-white mb-1">
            {Math.round(targetProgress)}% Complete
          </div>
          <div className="text-sm" style={{ color: 'rgba(255,255,255,0.5)' }}>
            {currentIdx + 1} of {totalStations} stations reached
          </div>
        </div>

        {/* Track visualization */}
        <div className="relative px-6 pt-8 pb-16">
          {/* Base track line */}
          <div className="absolute left-6 right-6"
            style={{ top: '50%', transform: 'translateY(-14px)', height: 6, background: 'rgba(255,255,255,0.12)', borderRadius: 3, zIndex: 0 }} />

          {/* Progress fill */}
          <div className="absolute left-6"
            style={{
              top: '50%', transform: 'translateY(-14px)', height: 6,
              borderRadius: 3, zIndex: 1,
              background: 'linear-gradient(90deg, var(--primary), #A78BFA, var(--pink))',
              width: revealed ? `${progressWidth}%` : '0%',
              transition: 'width 1.8s cubic-bezier(0.4, 0, 0.2, 1)',
              maxWidth: 'calc(100% - 48px)',
            }} />

          {/* Animated train */}
          <div
            className="absolute flex flex-col items-center animate-train-float"
            style={{ top: 'calc(50% - 42px)', left: trainLeft, zIndex: 10, transition: 'left 1.8s cubic-bezier(0.4,0,0.2,1)' }}
          >
            <div className="text-3xl">🚇</div>
            <div className="w-0.5 h-3" style={{ background: 'rgba(255,255,255,0.4)' }} />
          </div>

          {/* Stations */}
          <div className="relative flex items-start justify-between" style={{ zIndex: 2 }}>
            {stations.map((st, i) => {
              const isCurrent = i === currentIdx
              const isDone = i < currentIdx
              const isLocked = i > currentIdx
              const isActive = i === activeStation
              const color = STATION_COLORS[i]

              return (
                <div
                  key={st.name}
                  className="flex flex-col items-center cursor-pointer"
                  style={{ flex: 1 }}
                  onClick={() => setActiveStation(i)}
                >
                  {/* Station circle */}
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center text-xl mb-2 relative transition-all ${isCurrent ? 'animate-pulse-station' : ''}`}
                    style={{
                      background: isLocked ? 'rgba(255,255,255,0.1)' : color,
                      border: isActive ? '3px solid #fff' : isCurrent ? '3px solid rgba(255,255,255,0.6)' : 'none',
                      boxShadow: isDone || isCurrent ? `0 0 20px ${color}60` : 'none',
                      transform: isActive ? 'scale(1.2)' : 'scale(1)',
                      transition: 'all 0.25s ease',
                    }}
                  >
                    {isDone ? (
                      <IcoCheck size={20} style={{ color: '#fff', strokeWidth: 3 }} />
                    ) : isLocked ? (
                      <IcoLock size={16} style={{ color: 'rgba(255,255,255,0.3)' }} />
                    ) : (
                      st.icon
                    )}
                  </div>

                  {/* Label */}
                  <div
                    className="text-center"
                    style={{
                      color: isLocked ? 'rgba(255,255,255,0.3)' : isActive ? '#fff' : 'rgba(255,255,255,0.7)',
                      fontWeight: isActive || isCurrent ? '700' : '400',
                    }}
                  >
                    <div style={{ fontSize: 11 }}>{st.name}</div>
                    {st.date && !isLocked && (
                      <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>{st.date}</div>
                    )}
                    {isLocked && (
                      <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.25)', marginTop: 2 }}>Locked</div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* ── Station Detail Card ── */}
      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2">
          <div className="card rounded-3xl p-6 animate-scale-in" key={activeStation}>
            <div className="flex items-start gap-4 mb-5">
              <div
                className="w-16 h-16 rounded-3xl flex items-center justify-center text-3xl flex-shrink-0"
                style={{
                  background: STATION_COLORS[activeStation] + '20',
                  border: `2px solid ${STATION_COLORS[activeStation]}30`,
                }}
              >
                {selected.icon}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1 flex-wrap">
                  <h2 className="text-xl font-bold" style={{ color: 'var(--navy)' }}>{selected.name} Station</h2>
                  <span
                    className="badge text-xs"
                    style={{
                      background: selected.status === 'completed' ? '#DCFCE7' : selected.status === 'current' ? 'var(--primary-pale)' : 'var(--bg)',
                      color: selected.status === 'completed' ? '#16A34A' : selected.status === 'current' ? 'var(--primary)' : 'var(--muted)',
                    }}
                  >
                    {activeStation === currentIdx
                    ? '📍 You are here'
                    : activeStation < currentIdx
                    ? '✓ Completed'
                    : '🔒 Locked'}
                  </span>
                </div>
                {selected.date && (
                  <p className="text-sm" style={{ color: 'var(--muted)' }}>Reached: {selected.date}</p>
                )}
              </div>
            </div>

            <div className="mb-5">
              <h3 className="font-semibold text-sm mb-3" style={{ color: 'var(--navy)' }}>
                {activeStation > currentIdx ? 'Required to unlock' : 'Skills at this station'}
              </h3>
              <div className="flex flex-wrap gap-2">
                {selected.skills?.map(sk => (
                  <span key={sk} className="badge"
                    style={{ background: 'var(--primary-pale)', color: 'var(--primary)', fontSize: '0.8rem', padding: '6px 14px' }}>
                    {sk}
                  </span>
                ))}
              </div>
            </div>

            {activeStation === currentIdx && (
              <div className="p-4 rounded-2xl mb-5" style={{ background: 'linear-gradient(135deg,var(--primary-pale),#F0EEFF)' }}>
                <div className="font-semibold text-sm mb-1" style={{ color: 'var(--navy)' }}>
                  🎯 Next Milestone
                </div>
                <div className="text-sm" style={{ color: 'var(--muted)' }}>
                  {activeStation === 0 && (
  <>Explore a skill to reach the <strong style={{ color: 'var(--primary)' }}>Explorer Station</strong>.</>
)}
{activeStation === 1 && (
  <>Accept 1 swap request to reach the <strong style={{ color: 'var(--primary)' }}>Connector Station</strong>.</>
)}
{activeStation === 2 && (
  <>Add a TEACH or LEARN skill to reach the <strong style={{ color: 'var(--primary)' }}>Traveller Station</strong>.</>
)}
{activeStation === 3 && (
  <>Complete {Math.max(0, 3 - completedSessionsCount)} more sessions to reach the <strong style={{ color: 'var(--primary)' }}>Guide Station</strong>.</>
)}
{activeStation === 4 && (
  <>Complete 5 sessions and 3 accepted swaps to reach the <strong style={{ color: 'var(--primary)' }}>Collaborator Station</strong>.</>
)}
{activeStation === 5 && (
  <>Complete 8 sessions and teach a skill to reach the <strong style={{ color: 'var(--primary)' }}>Mentor Station</strong>.</>
)}
{activeStation === 6 && (
  <>Complete the remaining Expert requirements: 8 swaps, 8 Skill Cards, and uploaded resources.</>
)}
                </div>
                <div className="mt-3 h-2 rounded-full overflow-hidden" style={{ background: '#DDD6FE' }}>
                  <div className="h-full rounded-full animate-progress-fill"
                   style={{width: `${activeStation === 1
                    ? Math.min(100, completedSwapsCount * 100)
                    : activeStation === 2
                    ? (skillsTaughtCount + skillsLearningCount > 0 ? 100 : 0)
                    : activeStation === 3
                    ? Math.min(100, (completedSessionsCount / 3) * 100)
                    : activeStation === 4
                    ? Math.min(100, (completedSessionsCount / 5) * 50 + (completedSwapsCount / 3) * 50)
                    : activeStation === 5
                    ? Math.min(100, (completedSessionsCount / 8) * 50 + (skillsTaughtCount > 0 ? 50 : 0))
                    : 0
                    }%`,background: 'linear-gradient(90deg,var(--primary),var(--primary-light))'}} />
                </div>
                <div className="flex items-center justify-between text-xs mt-1">
                  <span style={{ color: 'var(--muted)' }}>
                  {activeStation === 1
                  ? `${Math.min(completedSwapsCount, 1)} of 1 accepted swaps`
                  : activeStation === 2
                  ? `${skillsTaughtCount + skillsLearningCount > 0 ? 1 : 0} of 1 skill`
                  : activeStation === 3
                  ? `${Math.min(completedSessionsCount, 3)} of 3 sessions`
                  : activeStation === 4
                  ? `${Math.min(completedSessionsCount, 5)} of 5 sessions · ${Math.min(completedSwapsCount, 3)} of 3 swaps`
                  : activeStation === 5
                  ? `${Math.min(completedSessionsCount, 8)} of 8 sessions · ${skillsTaughtCount > 0 ? 1 : 0} of 1 taught skill`
                  : ''
                  }
                  </span>
                  <span className="font-semibold" style={{ color: 'var(--primary)' }}>{activeStation === 1
  ? `${Math.min(100, completedSwapsCount * 100)}%`
  : activeStation === 2
    ? `${skillsTaughtCount + skillsLearningCount > 0 ? 100 : 0}%`
    : activeStation === 3
      ? `${Math.min(100, (completedSessionsCount / 3) * 100)}%`
      : activeStation === 4
        ? `${Math.min(100, (completedSessionsCount / 5) * 50 + (completedSwapsCount / 3) * 50)}%`
        : activeStation === 5
          ? `${Math.min(100, (completedSessionsCount / 8) * 50 + (skillsTaughtCount > 0 ? 50 : 0))}%`
          : '0%'}</span>
                </div>
              </div>
            )}

            {selected.status !== 'locked' && (
              <button className="btn btn-primary" onClick={() => navigate('skillcards')}>
                View Skill Cards from This Station →
              </button>
            )}
          </div>
        </div>

        {/* ── Progress stats ── */}
        <div className="space-y-4">
          <div className="card rounded-3xl p-5">
            <h3 className="font-bold text-sm mb-4" style={{ color: 'var(--navy)' }}>Journey Stats</h3>
            {[
              { label: 'Stations Reached', value: `${activeStation + 1}/8`, icon: '🚉', color: 'var(--primary)' },
              { label: 'Skill Cards Earned', value: '—', icon: '🃏', color: 'var(--teal)' },
              { label: 'Sessions Completed', value: completedSessionsCount, icon: '✅', color: 'var(--mint)' },
              { label: 'Skills Taught', value: skillsTaughtCount, icon: '🎓', color: 'var(--pink)' },
              ].map(s => (
              <div key={s.label} className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                  style={{ background: s.color + '18' }}>
                  {s.icon}
                </div>
                <div className="flex-1">
                  <div className="text-xs" style={{ color: 'var(--muted)' }}>{s.label}</div>
                  <div className="font-bold text-base" style={{ color: s.color }}>{s.value}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="card rounded-3xl p-5"
            style={{ background: 'linear-gradient(135deg, var(--navy), #312E81)' }}>
            <div className="text-white font-bold text-sm mb-2">🌟 Keep it up!</div>
            <div className="text-sm" style={{ color: 'rgba(255,255,255,0.7)' }}>
              You are in the top <strong className="text-white">15%</strong> of learners at your station.
            </div>
            <button className="btn btn-sm mt-4 w-full justify-center"
              style={{ background: 'rgba(255,255,255,0.15)', color: '#fff' }}
              onClick={() => navigate('explore')}>
              Find More Skills →
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
