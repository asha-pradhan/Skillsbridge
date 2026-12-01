import { useEffect, useState } from 'react'
import type { NavFn, MockSession } from '../types'
import { Avatar, StatusBadge } from '../components/ui'
import { IcoCalendar, IcoMapPin, IcoCheck } from '../components/Icons'
import { useSkillsBridge } from '../context/SkillsBridgeContext'
import {
  getSessionsByUser,
  getSessionsByPartner,
  createSession,
  updateSessionStatus,
  getUsers,
  getSkillsByUser
} from '../services/api'


const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const TIMES = [
  '5:00 PM',
  '6:00 PM',
  '7:00 PM',
  '7:30 PM',
  '8:00 PM',
  '8:30 PM',
]

export default function Sessions({
  navigate,
  navigationData,
}: {
  navigate: NavFn
  navigationData?: any
}) {
  const partnerIdFromChat = navigationData?.partnerId
  const [tab, setTab] = useState<'upcoming' | 'completed'>('upcoming')
  const [showSchedule, setShowSchedule] = useState(false)
  const [selectedTime, setSelectedTime] = useState('')
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedSkill, setSelectedSkill] = useState('')
  const [selectedPartner, setSelectedPartner] = useState(
  partnerIdFromChat ? String(partnerIdFromChat) : '')
  const [selectedPlatform, setSelectedPlatform] = useState('Google Meet')
  const [meetingLink, setMeetingLink] = useState('')
  const [completedSessions, setCompletedSessions] = useState<Set<string>>(new Set())
  const [justCompleted, setJustCompleted] = useState<string | null>(null)
  const [backendUsers, setBackendUsers] = useState<any[]>([])
  const [partnerSkills, setPartnerSkills] = useState<any[]>([])
  const { sessions, setSessions, setNotifications } = useSkillsBridge()
  const currentUser = JSON.parse(
  localStorage.getItem('currentUser') || 'null'
)

useEffect(() => {
  const loadSessions = async () => {
    try {
      const [userData, partnerData, usersData] = await Promise.all([
        getSessionsByUser(currentUser?.userId),
        getSessionsByPartner(currentUser?.userId),
        getUsers(),
      ])

      setBackendUsers(usersData)

      const allSessions = [
        ...userData,
        ...partnerData,
      ]

      // Remove duplicate sessions
      const uniqueSessions = Array.from(
        new Map(
          allSessions.map((session: any) => [
            session.sessionId,
            session,
          ])
        ).values()
      )

      const backendSessions: MockSession[] = uniqueSessions.map(
        (session: any) => {
          const isPartner =
            session.partner?.userId === currentUser.userId

          const otherUser = isPartner
            ? session.user
            : session.partner

          const originalType = session.type?.toLowerCase()

          const sessionType = isPartner
            ? originalType === 'teaching' ? 'learning' : 'teaching'
            : originalType === 'teaching' ? 'teaching' : 'learning'

          return {
            id: String(session.sessionId),
            skill: session.skill,
            partner: {
              id: String(otherUser?.userId),
              name: otherUser?.name || 'Unknown User',
              avatar: '',
            },
            date: session.sessionDate,
            time: session.sessionTime,
            meetingLink: session.meetingLink,
            status: session.status?.toLowerCase() === 'completed'
              ? 'completed'
              : 'upcoming',
            platform: session.platform,
            type: sessionType,
          }
        }
      )

      setSessions(prev => {
        const backendIds = new Set(
          backendSessions.map(session => session.id)
        )

        const originalSessions = prev.filter(
          session => !backendIds.has(session.id)
        )

        return [...originalSessions, ...backendSessions]
      })
    } catch (error) {
      console.error('Failed to load sessions:', error)
    }
  }

  if (currentUser?.userId) {
    loadSessions()
  }
}, [setSessions])
useEffect(() => {
  const loadPartnerSkills = async () => {
    if (!selectedPartner) {
      setPartnerSkills([])
      return
    }

    try {
      const skills = await getSkillsByUser(Number(selectedPartner))
      setPartnerSkills(skills)
    } catch (error) {
      console.error('Failed to load partner skills:', error)
      setPartnerSkills([])
    }
  }

  loadPartnerSkills()
}, [selectedPartner])

  const visible = sessions.filter(s => s.status === tab)

  const markComplete = async (id: string) => {
  try {
    await updateSessionStatus(Number(id), 'COMPLETED')

    setCompletedSessions(prev => new Set([...prev, id]))
    setJustCompleted(id)

    setSessions(prev =>
      prev.map(s =>
        s.id === id
          ? { ...s, status: 'completed' }
          : s
      )
    )

    setTimeout(() => setJustCompleted(null), 3000)
  } catch (error) {
    console.error('Failed to complete session:', error)
    alert('Failed to mark session as completed.')
  }
}

const scheduleSession = async () => {
  if (!selectedTime) return

 const partnerId = Number(selectedPartner)

try {
  const backendUsers = await getUsers()

  const partner = backendUsers.find(
    (u: any) => u.userId === partnerId
  )

  const partnerName = partner?.name
  const skill = selectedSkill

    if (!partner) {
      alert('Partner not found.')
      return
    }

    const createdSession = await createSession({
      user: { userId: currentUser.userId },
      partner: { userId: partner.userId },
      skill,
      sessionDate: selectedDate,
      sessionTime: selectedTime,
      status: 'UPCOMING',
      platform: selectedPlatform,
      type: 'LEARNING',
      meetingLink,
    })

    const newSession: MockSession = {
      id: String(createdSession.sessionId),
      skill: createdSession.skill,
      partner: {
      id: String(partner.userId),
      name: partner.name,
      },
      date: createdSession.sessionDate,
      time: createdSession.sessionTime,
      status: 'upcoming',
      platform: createdSession.platform,
      type: 'learning',
      meetingLink: createdSession.meetingLink,
    }
    setSessions(prev => [...prev, newSession])
    
    setNotifications(prev => [
      {
        id: `notification-${Date.now()}`,
        type: 'session',
        message: `Session scheduled with ${partner.name} for ${skill}`,
        time: 'Just now',
        read: false,
        icon: '📅',
      },
      ...prev,
    ])

    setSelectedTime('')
    setShowSchedule(false)
    setTab('upcoming')
  } catch (error) {
    console.error('Failed to schedule session:', error)
    alert('Failed to schedule session. Please try again.')
  }
}

 // Dynamic current month calendar
const today = new Date()
const currentYear = today.getFullYear()
const currentMonth = today.getMonth()

const daysInMonth = new Date(
  currentYear,
  currentMonth + 1,
  0
).getDate()

const firstDayOfMonth = new Date(
  currentYear,
  currentMonth,
  1
).getDay()

const calDays = Array.from(
  { length: daysInMonth },
  (_, i) => i + 1
)

const sessionDays = new Set(
  sessions
    .filter(s => {
      const date = new Date(s.date)
      return (
        date.getFullYear() === currentYear &&
        date.getMonth() === currentMonth
      )
    })
    .map(s => new Date(s.date).getDate())
)

  return (
    <div className="max-w-5xl mx-auto animate-page pb-8 space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1
            className="text-2xl font-bold"
            style={{ color: 'var(--navy)' }}
          >
            Sessions
          </h1>

          <p
            className="text-sm mt-0.5"
            style={{ color: 'var(--muted)' }}
          >
            Manage your scheduled skill sessions
          </p>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => setShowSchedule(true)}
        >
          <IcoCalendar size={16} /> Schedule Session
        </button>
      </div>

      <div className="grid grid-cols-3 gap-6">

        {/* Session list */}
        <div className="col-span-2 space-y-4">

          <div className="tab-bar">
            <button
              className={`tab-item ${tab === 'upcoming' ? 'active' : ''}`}
              onClick={() => setTab('upcoming')}
            >
              Upcoming ({sessions.filter(s => s.status === 'upcoming').length})
            </button>

            <button
              className={`tab-item ${tab === 'completed' ? 'active' : ''}`}
              onClick={() => setTab('completed')}
            >
              Completed ({sessions.filter(s => s.status === 'completed').length})
            </button>
          </div>

          {visible.map((s, i) => (
            <div
              key={s.id}
              className="card rounded-3xl p-5"
              style={{
                animationDelay: `${i * 0.07}s`,
                opacity: 1,
              }}
            >
              <div className="flex items-start gap-4">

                {/* Date block */}
                <div
  className="w-14 flex-shrink-0 rounded-2xl flex flex-col items-center justify-center py-3"
  style={{
    background:
      s.type === 'learning'
        ? 'var(--primary-pale)'
        : '#DCFCE7',
  }}
>
  <div
    className="text-xs font-medium"
    style={{ color: 'var(--muted)' }}
  >
    {new Date(s.date).toLocaleString('en-US', { month: 'short' })}
  </div>

  <div
    className="text-2xl font-bold"
    style={{
      color:
        s.type === 'learning'
          ? 'var(--primary)'
          : '#16A34A',
    }}
  >
    {new Date(s.date).getDate()}
  </div>

  <div
    className="text-xs font-medium"
    style={{ color: 'var(--muted)' }}
  >
    {new Date(s.date).getFullYear()}
  </div>
</div>

                {/* Session info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <h3
                      className="font-bold text-sm"
                      style={{ color: 'var(--navy)' }}
                    >
                      {s.skill}
                    </h3>

                    <StatusBadge status={s.status} />

                    <span
                      className="text-xs px-2 py-0.5 rounded-lg"
                      style={{
                        background:
                          s.type === 'learning'
                            ? 'var(--primary-pale)'
                            : '#DCFCE7',
                        color:
                          s.type === 'learning'
                            ? 'var(--primary)'
                            : '#16A34A',
                      }}
                    >
                      {s.type === 'learning'
                        ? '📚 Learning'
                        : '🎓 Teaching'}
                    </span>
                  </div>

                  <div
                    className="flex items-center gap-3 text-xs mb-2"
                    style={{ color: 'var(--muted)' }}
                  >
                    <span>🕐 {s.time}</span>

                    <span>·</span>

                    <span>
                      <IcoMapPin
                        size={12}
                        style={{
                          display: 'inline',
                          verticalAlign: 'middle',
                        }}
                      />{' '}
                      {s.platform}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Avatar name={s.partner.name} size="xs" />

                    <span
                      className="text-xs font-medium"
                      style={{ color: 'var(--navy)' }}
                    >
                      with {s.partner.name}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-2 flex-shrink-0">
                  {s.status === 'upcoming' &&
                    !completedSessions.has(s.id) && (
                      <>
                      <button
                       className="btn btn-primary btn-sm"
                       onClick={() => {
                       if (s.meetingLink) {
                       window.open(s.meetingLink, '_blank')
                       } else {
                         alert('No meeting link available for this session.')
                        }
                       }}
                      >
                       Join Session
                      </button>

                        <button
                          className="btn btn-secondary btn-sm"
                          onClick={() => markComplete(s.id)}
                        >
                          Mark Complete
                        </button>
                      </>
                    )}

                  {(s.status === 'completed' ||
                    completedSessions.has(s.id)) && (
                    <div className="flex flex-col items-center gap-1">
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center"
                        style={{ background: '#DCFCE7' }}
                      >
                        <IcoCheck
                          size={16}
                          style={{ color: '#16A34A' }}
                        />
                      </div>

                      <span
                        className="text-xs"
                        style={{ color: '#16A34A' }}
                      >
                        Completed
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Completion message */}
              {justCompleted === s.id && (
                <div
                  className="mt-3 p-3 rounded-2xl text-center animate-scale-in"
                  style={{
                    background: '#DCFCE7',
                    border: '1.5px solid #BBF7D0',
                  }}
                >
                  <span
                    className="text-sm font-semibold"
                    style={{ color: '#16A34A' }}
                  >
                    🎉 Session completed! You moved closer to your next station.
                  </span>
                </div>
              )}
            </div>
          ))}

          {visible.length === 0 && (
            <div className="card rounded-3xl py-16 text-center">
              <div className="text-4xl mb-3">
                {tab === 'upcoming' ? '📅' : '✅'}
              </div>

              <div
                className="font-semibold"
                style={{ color: 'var(--navy)' }}
              >
                No {tab} sessions
              </div>

              {tab === 'upcoming' && (
                <button
                  className="btn btn-primary btn-sm mt-4"
                  onClick={() => setShowSchedule(true)}
                >
                  Schedule a Session
                </button>
              )}
            </div>
          )}
        </div>

        {/* Mini calendar */}
        <div className="space-y-4">

          <div className="card rounded-3xl p-5">
            <h3
              className="font-bold text-sm mb-4"
              style={{ color: 'var(--navy)' }}
            >
             {today.toLocaleString('en-US', {
             month: 'long',
             year: 'numeric',
             })}
            </h3>

            <div className="grid grid-cols-7 gap-1 text-center">

              {DAYS.map(d => (
                <div
                  key={d}
                  className="text-[10px] font-semibold py-1"
                  style={{ color: 'var(--muted)' }}
                >
                  {d}
                </div>
              ))}

              {/* May 2025 starts on Thursday */}
              {Array.from({ length: firstDayOfMonth }).map((_, i) => (
             <div key={`off-${i}`} />
         ))}

              {calDays.map(day => {
                const hasSession = sessionDays.has(day)
                const isToday =
               day === today.getDate() &&
               currentMonth === today.getMonth() &&
               currentYear === today.getFullYear()

                return (
                  <div
                    key={day}
                    className="aspect-square flex items-center justify-center text-xs font-medium rounded-full transition-all cursor-pointer"
                    style={{
                     background: isToday
                     ? 'var(--primary)'
                     : hasSession
                     ? 'var(--primary-pale)'
                     : 'transparent',

                      fontWeight:
                        hasSession || isToday ? '700' : '400',
                        color: isToday
                        ? '#fff'
                        : hasSession
                       ? 'var(--primary)'
                       : 'var(--navy)',
                    }}
                  >
                    {day}
                  </div>
                )
              })}
            </div>
          </div>
          

          {/* Session stats */}
          <div className="card rounded-3xl p-5">
            <h3
              className="font-bold text-sm mb-4"
              style={{ color: 'var(--navy)' }}
            >
              This Month
            </h3>

            {[
              {
                label: 'Sessions done',
                value: sessions.filter(s => {
               const date = new Date(s.date)

               return (
               s.status === 'completed' &&
               date.getMonth() === currentMonth &&
               date.getFullYear() === currentYear
               )
               }).length,
                icon: '✅',
                color: '#10B981',
              },
              {
                label: 'Hours learned',
                value: sessions.filter(s => {
  const date = new Date(s.date)

  return (
    s.status === 'completed' &&
    s.type === 'learning' &&
    date.getMonth() === currentMonth &&
    date.getFullYear() === currentYear
  )
}).length,
                icon: '📚',
                color: 'var(--primary)',
              },
              {
                label: 'Hours taught',
               value: sessions.filter(s => {
  const date = new Date(s.date)

  return (
    s.status === 'completed' &&
    s.type === 'teaching' &&
    date.getMonth() === currentMonth &&
    date.getFullYear() === currentYear
  )
}).length,
                icon: '🎓',
                color: 'var(--teal)',
              },
            ].map(s => (
              <div
                key={s.label}
                className="flex items-center gap-3 mb-3"
              >
                <div className="text-xl flex-shrink-0">
                  {s.icon}
                </div>

                <div className="flex-1">
                  <div
                    className="text-xs mb-1"
                    style={{ color: 'var(--muted)' }}
                  >
                    {s.label}
                  </div>

                  <div
                    className="h-1.5 rounded-full overflow-hidden"
                    style={{ background: 'var(--primary-pale)' }}
                  >
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${(s.value / 15) * 100}%`,
                        background: s.color,
                      }}
                    />
                  </div>
                </div>

                <span
                  className="text-sm font-bold"
                  style={{ color: s.color }}
                >
                  {s.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Schedule Modal */}
      {showSchedule && (
        <div
          className="modal-overlay"
          onClick={() => setShowSchedule(false)}
        >
          <div
            className="modal-box w-full max-w-md mx-4 p-6"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-5">
              <h2
                className="font-bold text-lg"
                style={{ color: 'var(--navy)' }}
              >
                Schedule a Session
              </h2>

              <button
                className="btn btn-icon btn-ghost"
                onClick={() => setShowSchedule(false)}
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">

              <div>
          
<label
    className="block text-sm font-medium mb-1.5"
    style={{ color: 'var(--navy)' }}
  >
    Select Partner
  </label>

  <select
    className="input-field"
    value={selectedPartner}
    onChange={e => setSelectedPartner(e.target.value)}
    disabled={Boolean(partnerIdFromChat)}
  >
    <option value="">Select a partner</option>

    {backendUsers
      .filter((u: any) => u.userId !== currentUser?.userId)
      .map((u: any) => (
        <option key={u.userId} value={u.userId}>
          {u.name}
        </option>
      ))}
  </select>
</div>

         <div>
  <label
    className="block text-sm font-medium mb-1.5"
    style={{ color: 'var(--navy)' }}
  >
    Select Skill
  </label>

  <select
    className="input-field"
    value={selectedSkill}
    onChange={e => setSelectedSkill(e.target.value)}
    disabled={!selectedPartner}
  >
    <option value="">Select a skill</option>

    {partnerSkills.map((skill: any) => (
      <option key={skill.skillId} value={skill.skillName}>
        {skill.skillName}
      </option>
    ))}
  </select>
</div>

            <div>
             <label
             className="block text-sm font-medium mb-1.5"
             style={{ color: 'var(--navy)' }}
             >
             Select Date
            </label>

             <input
             type="date"
             className="input-field"
             value={selectedDate}
             onChange={e => setSelectedDate(e.target.value)}
             min={new Date().toISOString().split('T')[0]}/>
            </div>

              <div>
                <label
                  className="block text-sm font-medium mb-2"
                  style={{ color: 'var(--navy)' }}
                >
                  Select Time
                </label>

                <div className="grid grid-cols-3 gap-2">
                  {TIMES.map(t => (
                    <button
                      key={t}
                      className="py-2 px-3 rounded-xl text-sm font-medium transition-all"
                      style={{
                        background:
                          selectedTime === t
                            ? 'var(--primary)'
                            : 'var(--bg)',

                        color:
                          selectedTime === t
                            ? '#fff'
                            : 'var(--navy)',

                        border: `1.5px solid ${
                          selectedTime === t
                            ? 'var(--primary)'
                            : 'var(--border)'
                        }`,
                      }}
                      onClick={() => setSelectedTime(t)}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  className="block text-sm font-medium mb-1.5"
                  style={{ color: 'var(--navy)' }}
                >
                  Platform
                </label>

                <select
                  className="input-field"
                  value={selectedPlatform}
                  onChange={e => setSelectedPlatform(e.target.value)}
                >
                  <option>Google Meet</option>
                  <option>Zoom</option>
                  <option>Microsoft Teams</option>
                </select>

                <div>
  <label
    className="block text-sm font-medium mb-1.5"
    style={{ color: 'var(--navy)' }}
  >
    Meeting Link
  </label>

  <input
    type="url"
    className="input-field"
    placeholder="Paste Google Meet or Zoom link"
    value={meetingLink}
    onChange={e => setMeetingLink(e.target.value)}
  />
</div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  className="btn btn-secondary flex-1 justify-center"
                  onClick={() => setShowSchedule(false)}
                >
                  Cancel
                </button>

                <button
                  className="btn btn-primary flex-1 justify-center"
                  onClick={scheduleSession}
                  disabled={!selectedPartner || !selectedSkill || !selectedDate || !selectedTime}
                >
                  Confirm Session ✓
                </button>
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  )
}