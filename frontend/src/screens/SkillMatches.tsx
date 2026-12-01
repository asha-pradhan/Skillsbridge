import { useEffect, useState } from 'react'
import type { NavFn, MockSwap } from '../types'
import { Avatar, Rating, StationBadge } from '../components/ui'
import { IcoSwap, IcoChat } from '../components/Icons'

import { useSkillsBridge } from '../context/SkillsBridgeContext'
import {
  createSwapRequest,
  getAllSkills,
  getSessionsByUser,
  getSwapRequestsByUser,
} from '../services/api'

const MATCH_SCORES = [98, 87, 82, 76, 71, 65, 60]

export default function SkillMatches({ navigate }: { navigate: NavFn }) {
  const { swapRequests, setSwapRequests } = useSkillsBridge()
  const [filter, setFilter] = useState<'all' | 'high' | 'medium'>('all')
  const [userStations, setUserStations] = useState<Record<number, string>>({})
  const currentUser = JSON.parse(
  localStorage.getItem('currentUser') || 'null'
)

const [backendSkills, setBackendSkills] = useState<any[]>([])

useEffect(() => {
  const loadSkillsAndStations = async () => {
    try {
      const data = await getAllSkills()
      setBackendSkills(data)

      const userIds = [
        ...new Set(
          data
            .filter(
              skill =>
                skill.type === 'TEACH' &&
                skill.user?.userId !== currentUser?.userId
            )
            .map(skill => skill.user?.userId)
            .filter(Boolean)
        ),
      ]

      const stationEntries = await Promise.all(
        userIds.map(async userId => {
          const station = await calculateUserStation(Number(userId))
          return [Number(userId), station] as [number, string]
        })
      )

      setUserStations(Object.fromEntries(stationEntries))
    } catch (error) {
      console.error('Failed to load skills and stations:', error)
    }
  }

  loadSkillsAndStations()
}, [currentUser?.userId])

  const myLearnSkills = backendSkills
  .filter(
    skill =>
      skill.user?.userId === currentUser?.userId &&
      skill.type === 'LEARN'
  )
  .map(skill => skill.skillName.toLowerCase())

  const myTeachSkills = backendSkills
  .filter(
    skill =>
      skill.user?.userId === currentUser?.userId &&
      skill.type === 'TEACH'
  )
  .map(skill => skill.skillName.toLowerCase())

  const calculateUserStation = async (userId: number) => {
  try {
    const [skills, sessions, swaps] = await Promise.all([
      getAllSkills(),
      getSessionsByUser(userId),
      getSwapRequestsByUser(userId),
    ])

    const userSkills = skills.filter(
      skill => skill.user?.userId === userId
    )

    const taughtSkills = userSkills.filter(
      skill => skill.type === 'TEACH'
    )

    const completedSessions = sessions.filter(
      (session: any) =>
        session.status?.toLowerCase() === 'completed'
    )

    const acceptedSwaps = swaps.filter(
      (swap: any) =>
        swap.status?.toLowerCase() === 'accepted'
    )

    let station = 0

    if (acceptedSwaps.length >= 1) station = 2
    if (userSkills.length >= 1) station = 3
    if (completedSessions.length >= 3) station = 4
    if (
      completedSessions.length >= 5 &&
      acceptedSwaps.length >= 3
    ) station = 5
    if (
      completedSessions.length >= 8 &&
      taughtSkills.length >= 1
    ) station = 6

    const stationNames = [
      'Registration',
      'Explorer',
      'Connector',
      'Traveller',
      'Guide',
      'Collaborator',
      'Mentor',
      'Expert',
    ]

    return stationNames[station]
  } catch (error) {
    console.error('Failed to calculate user station:', error)
    return 'Traveller'
  }
}

const matchData = backendSkills
  .filter(
    skill =>
      skill.type === 'TEACH' &&
      skill.user?.userId !== currentUser?.userId &&
      myLearnSkills.includes(skill.skillName.toLowerCase())
  )
  .map((skill, index) => ({
    id: String(skill.user.userId),
    name: skill.user.name,
    teaches: skill.skillName,
    learns:backendSkills.filter(s =>
      s.user?.userId === skill.user?.userId &&
      s.type === 'LEARN'
    )
.map(s => s.skillName)
    .join(', ') || '—',
    matchScore:(myLearnSkills.includes(skill.skillName.toLowerCase()) ? 50 : 0) +
  (backendSkills.some(
      s =>
        s.user?.userId === skill.user?.userId &&
        s.type === 'LEARN' &&
        myTeachSkills.includes(s.skillName.toLowerCase())
    )
      ? 50
      : 0
  ),
    reason: `Teaches ${skill.skillName}`,
    station: userStations[skill.user.userId] || 'Traveller',
stationIndex: [
  'Registration',
  'Explorer',
  'Connector',
  'Traveller',
  'Guide',
  'Collaborator',
  'Mentor',
  'Expert',
].indexOf(userStations[skill.user.userId] || 'Traveller'),
    rating: 0,
    sessionsCompleted: 0,
  }))

  const filtered = matchData.filter(m =>
    filter === 'all' ? true :
    filter === 'high' ? m.matchScore >= 80 :
    m.matchScore < 80
  )

const sendRequest = async (id: string) => {
  const user = matchData.find(u => u.id === id)
  if (!user) return

  // Frontend mock ID → MySQL user ID
  const backendUserId = Number(id)

  if (!backendUserId) {
    alert('User not found.')
    return
  }

  // Asha's MySQL user ID is 4
  if (backendUserId === currentUser?.userId) {
  alert('You cannot request your own skill.')
  return
}

  try {
    const skills = await getAllSkills()

    // Find a skill taught by this user
    const skill = skills.find(
      (s: any) => s.user?.userId === backendUserId
    )

    if (!skill) {
      alert('Skill not found.')
      return
    }

    const alreadySent = swapRequests.some(
      r =>
        r.direction === 'outgoing' &&
        r.user.id === id &&
        r.status === 'pending'
    )

    if (alreadySent) {
      return
    }

    const response = await createSwapRequest({
  sender: { userId: currentUser.userId },
  receiver: { userId: backendUserId },
  skill: { skillId: skill.skillId },
  status: 'PENDING',
})

const newRequest: MockSwap = {
  id: String(response.requestId),
  direction: 'outgoing',
  user: {
    id: String(response.receiver.userId),
    name: response.receiver.name,
    handle: '',
    station: 'Traveller',
    stationIndex: 3,
    teaches: response.skill.skillName,
    learns: '',
    rating: 0,
    sessionsCompleted: 0,
  },
  teaches: response.skill.skillName,
  wants: '',
  status: 'pending',
  date: new Date().toISOString().split('T')[0],
  message: '',
}

setSwapRequests(prev => {
  const exists = prev.some(r => r.id === newRequest.id)

  if (exists) return prev

  return [...prev, newRequest]
})

console.log('REQUEST AFTER SENDING:', newRequest.id)

alert('Swap request sent successfully!')

  } catch (error) {
    console.error('Failed to send swap request:', error)
    alert('Failed to send swap request.')
  }
}

  const scoreColor = (score: number) =>
    score >= 90 ? '#10B981' : score >= 75 ? 'var(--primary)' : 'var(--yellow)'

  const ScoreRing = ({ score }: { score: number }) => {
    const r = 26
    const circ = 2 * Math.PI * r
    const dash = (score / 100) * circ
    const color = scoreColor(score)

    return (
      <div className="relative w-16 h-16 flex items-center justify-center flex-shrink-0">
        <svg
          width="64"
          height="64"
          viewBox="0 0 64 64"
          className="absolute inset-0"
          style={{ transform: 'rotate(-90deg)' }}
        >
          <circle
            cx="32"
            cy="32"
            r={r}
            fill="none"
            stroke="var(--border)"
            strokeWidth="5"
          />
          <circle
            cx="32"
            cy="32"
            r={r}
            fill="none"
            stroke={color}
            strokeWidth="5"
            strokeDasharray={`${dash} ${circ}`}
            strokeLinecap="round"
            style={{ transition: 'stroke-dasharray 1s ease' }}
          />
        </svg>

        <span
          className="text-sm font-bold relative z-10"
          style={{ color }}
        >
          {score}%
        </span>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto animate-page pb-8">

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1
            className="text-2xl font-bold"
            style={{ color: 'var(--navy)' }}
          >
            Skill Matches
          </h1>

          <p
            className="text-sm mt-0.5"
            style={{ color: 'var(--muted)' }}
          >
            {matchData.length} matches found based on your skills
          </p>
        </div>

        <div className="tab-bar">
          {(['all', 'high', 'medium'] as const).map(f => (
            <button
              key={f}
              className={`tab-item ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f === 'all'
                ? 'All'
                : f === 'high'
                  ? '80%+ Match'
                  : 'Good Match'}
            </button>
          ))}
        </div>
      </div>

      {/* Match info banner */}
      <div
        className="card rounded-2xl p-4 mb-6 flex items-center gap-4"
        style={{
          background:
            'linear-gradient(135deg, var(--primary-pale), #F0EEFF)',
        }}
      >
        <div className="text-3xl">🎯</div>

        <div>
          <div
            className="font-semibold text-sm"
            style={{ color: 'var(--navy)' }}
          >
            How matching works
          </div>

          <div
            className="text-xs mt-0.5"
            style={{ color: 'var(--muted)' }}
          >
            We compare what you teach with what others want to learn,
            and vice versa. Higher % = better fit.
          </div>
        </div>
      </div>

      {/* Matches grid */}
      <div className="grid grid-cols-2 gap-5">
        {filtered.map((u, i) => {
          const requestSent = swapRequests.some(
            r =>
              r.direction === 'outgoing' &&
              r.user.id === u.id &&
              r.status === 'pending'
          )

          return (
            <div
              key={u.id}
              className="card card-hover rounded-3xl p-5 flex flex-col gap-4"
              style={{ animationDelay: `${i * 0.06}s` }}
            >

              {/* Top row */}
              <div className="flex items-start gap-3">
                <ScoreRing score={u.matchScore} />

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <span
                      className="font-bold text-sm"
                      style={{ color: 'var(--navy)' }}
                    >
                      {u.name}
                    </span>

                    <StationBadge
                      station={u.station}
                      index={u.stationIndex}
                    />
                  </div>

                  <div
                    className="text-xs"
                    style={{ color: 'var(--muted)' }}
                  >
                    {u.name}
                  </div>

                  <Rating
                    value={u.rating}
                    count={u.sessionsCompleted}
                  />
                </div>

                <Avatar name={u.name} size="md" />
              </div>

              {/* Exchange diagram */}
              <div
                className="rounded-2xl p-3"
                style={{ background: 'var(--bg)' }}
              >
                <div className="flex items-center gap-2 text-xs">

                  <div
                    className="flex-1 p-2 rounded-xl text-center"
                    style={{ background: 'var(--primary-pale)' }}
                  >
                    <div
                      className="font-medium mb-0.5"
                      style={{ color: 'var(--muted)' }}
                    >
                      They Teach
                    </div>

                    <div
                      className="font-bold text-sm"
                      style={{ color: 'var(--primary)' }}
                    >
                      {u.teaches}
                    </div>
                  </div>

                  <div className="text-base">⇄</div>

                  <div
                    className="flex-1 p-2 rounded-xl text-center"
                    style={{ background: '#DCFCE7' }}
                  >
                    <div
                      className="font-medium mb-0.5"
                      style={{ color: 'var(--muted)' }}
                    >
                      They Want
                    </div>

                    <div
                      className="font-bold text-sm"
                      style={{ color: '#16A34A' }}
                    >
                      {u.learns}
                    </div>
                  </div>

                </div>
              </div>

              {/* Match reason */}
              <p
                className="text-xs"
                style={{ color: 'var(--muted)' }}
              >
                <span
                  className="font-semibold"
                  style={{ color: 'var(--navy)' }}
                >
                  Why matched:{' '}
                </span>

                {u.reason}
              </p>

              {/* Actions */}
              <div className="flex gap-2 mt-auto">

                <button
                  className="btn btn-ghost btn-sm flex-shrink-0"
                  onClick={() => navigate('chat')}
                >
                  <IcoChat size={15} /> Chat
                </button>

                <button
                  className={`btn btn-sm flex-1 justify-center ${
                    requestSent
                      ? 'btn-secondary'
                      : 'btn-primary'
                  }`}
                  onClick={() => sendRequest(u.id)}
                  disabled={requestSent}
                >
                  {requestSent ? (
                    '✓ Request Sent'
                  ) : (
                    <>
                      <IcoSwap size={15} /> Send Swap Request
                    </>
                  )}
                </button>

              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}