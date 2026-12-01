import { useEffect, useState } from 'react'
import type { NavFn } from '../types'
import { Rating, StationBadge, ProgressBar } from '../components/ui'
import { stations } from '../data/mockData'
import { getSkillsByUser, addSkill, getCompletedSessionsByUser, getResourcesByUser } from '../services/api'
import { useSkillsBridge } from '../context/SkillsBridgeContext'

export default function Profile({ navigate }: { navigate: NavFn }) {
  const { sessions } = useSkillsBridge()

const [tab, setTab] = useState<'overview' | 'skills' | 'journey' | 'activity'>('overview')
const [showAddSkill, setShowAddSkill] = useState(false)
const [skillName, setSkillName] = useState('')
const [skillType, setSkillType] = useState<'TEACH' | 'LEARN'>('TEACH')
const [skillCategory, setSkillCategory] = useState('Tech')
const [skillLevel, setSkillLevel] = useState('Beginner')
const [skillDescription, setSkillDescription] = useState('')

const currentUser = JSON.parse(
  localStorage.getItem('currentUser') || 'null'
)

const [userSkills, setUserSkills] = useState<any[]>([])

const [userResources, setUserResources] = useState<any[]>([])

const [completedSkillCards, setCompletedSkillCards] = useState<any[]>([])

useEffect(() =>  {
  const loadSkills = async () => {
    if (!currentUser?.userId) return

    try {
      const skills = await getSkillsByUser(currentUser.userId)
      setUserSkills(skills)
    } catch (error) {
      console.error('Failed to load user skills:', error)
    }
  }

  loadSkills()
}, [currentUser?.userId])
useEffect(() => {
  const loadResources = async () => {
    if (!currentUser?.userId) return

    try {
      const resources = await getResourcesByUser(currentUser.userId)
      setUserResources(resources)
    } catch (error) {
      console.error('Failed to load user resources:', error)
    }
  }

  loadResources()
}, [currentUser?.userId])
useEffect(() => {
  const loadCompletedSkillCards = async () => {
    if (!currentUser?.userId) return

    try {
      const sessions = await getCompletedSessionsByUser(currentUser.userId)

      const uniqueSkills = Array.from(
        new Set(
          sessions
            .map((session: any) => session.skill)
            .filter((skill: string) => skill && skill !== 'Skill Exchange')
        )
      )

      setCompletedSkillCards(uniqueSkills.map((skill, index) => ({
        id: index,
        skill
      })))
    } catch (error) {
      console.error('Failed to load completed skill cards:', error)
    }
  }

  loadCompletedSkillCards()
}, [currentUser?.userId])

const skillsTeach = userSkills
  .filter(skill => skill.type === 'TEACH')
  .map(skill => skill.skillName)

const skillsLearn = userSkills
  .filter(skill => skill.type === 'LEARN')
  .map(skill => skill.skillName)

  const completedSessions = sessions.filter(s => s.status === 'completed')

  return (
    <div className="max-w-4xl mx-auto animate-page pb-8 space-y-5">

      {/* ── Profile header ── */}
      <div className="card rounded-3xl overflow-hidden">
        {/* Cover */}
        <div className="h-36 relative"
          style={{ background: 'linear-gradient(135deg, var(--navy) 0%, #312E81 60%, var(--primary) 100%)' }}>
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.08) 1px, transparent 0)',
            backgroundSize: '24px 24px',
          }} />
          <button className="absolute top-4 right-4 btn btn-sm"
            style={{ background: 'rgba(255,255,255,0.15)', color: '#fff' }}>
            Edit Profile
          </button>
        </div>

        {/* Avatar + info */}
        <div className="px-6 pb-5">
          <div className="flex items-end justify-between -mt-10 mb-4">
            <div className="relative">
              <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-3xl font-bold text-white ring-4 ring-white"
                style={{ background: 'linear-gradient(135deg, var(--primary), #A78BFA)' }}>
                AP
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center text-[10px] bg-white shadow">
                🚇
              </div>
            </div>
            <div className="flex gap-2">
              <button className="btn btn-secondary btn-sm" onClick={() => navigate('chat')}>💬 Message</button>
              <button className="btn btn-primary btn-sm" onClick={() => navigate('swaps')}>🔄 Swap</button>
            </div>
          </div>

          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-xl font-bold" style={{ color: 'var(--navy)' }}>{currentUser.name}</h1>
              <div className="text-sm mb-1" style={{ color: 'var(--muted)' }}>{currentUser.handle}</div>
              <div className="flex items-center gap-2 flex-wrap mb-2">
                <StationBadge station={currentUser.station} index={currentUser.stationIndex} />
                <Rating value={currentUser.rating} count={currentUser.sessionsCompleted} />
              </div>
              <p className="text-sm" style={{ color: 'var(--muted)' }}>{currentUser.bio}</p>
            </div>
            <div className="text-sm" style={{ color: 'var(--muted)' }}>
              Joined {currentUser.joinDate}
            </div>
          </div>

          {/* Stats row */}
          <div className="flex items-center gap-6 mt-4 pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
            {[
              { label: 'Skills Taught',   value: currentUser.skillsTaught   },
              { label: 'Learning',         value: currentUser.skillsLearning },
              { label: 'Swaps Completed', value: currentUser.swapsCompleted },
              { label: 'Sessions',         value: currentUser.sessionsCompleted },
            ].map(s => (
              <div key={s.label} className="text-center">
                <div className="text-xl font-bold" style={{ color: 'var(--navy)' }}>{s.value}</div>
                <div className="text-xs" style={{ color: 'var(--muted)' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Tabs ── */}
      <div className="tab-bar">
        {(['overview','skills','journey','activity'] as const).map(t => (
          <button key={t} className={`tab-item ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}
            style={{ textTransform: 'capitalize' }}>
            {t}
          </button>
        ))}
      </div>

      {/* ── Tab content ── */}
      {tab === 'overview' && (
        <div className="grid grid-cols-2 gap-5 animate-page">
          {/* Skills I Teach */}
          <div className="card rounded-3xl p-5">
            <h3 className="font-bold text-sm mb-4" style={{ color: 'var(--navy)' }}>🎓 Skills I Teach</h3>
            <div className="space-y-3">
              {skillsTeach.map(sk => (
                <div key={sk} className="flex items-center gap-3 p-3 rounded-xl" style={{ background: 'var(--bg)' }}>
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center text-lg"
                    style={{ background: 'var(--primary-pale)' }}>🎨</div>
                  <span className="text-sm font-medium" style={{ color: 'var(--navy)' }}>{sk}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Skills I Want to Learn */}
          <div className="card rounded-3xl p-5">
            <h3 className="font-bold text-sm mb-4" style={{ color: 'var(--navy)' }}>📚 Skills I Want to Learn</h3>
            <div className="space-y-3">
              {skillsLearn.map(sk => (
                <div key={sk} className="flex items-center gap-3 p-3 rounded-xl" style={{ background: 'var(--bg)' }}>
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center text-lg"
                    style={{ background: '#DCFCE7' }}>💡</div>
                  <span className="text-sm font-medium" style={{ color: 'var(--navy)' }}>{sk}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Skill Cards earned */}
          <div className="card rounded-3xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-sm" style={{ color: 'var(--navy)' }}>🃏 Skill Cards</h3>
              <button className="text-xs font-semibold" style={{ color: 'var(--primary)' }}
                onClick={() => navigate('skillcards')}>View All</button>
            </div>
            <div className="space-y-3">
              {completedSkillCards.map(c => (
                <div key={c.id} className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center text-base"
                    style={{ background: 'linear-gradient(135deg,var(--primary),#A78BFA)' }}>
                    🃏
                  </div>
                  <div className="flex-1">
                    <div className="text-xs font-semibold" style={{ color: 'var(--navy)' }}>{c.skill}</div>
                    <div className="text-[10px]" style={{ color: 'var(--muted)' }}>Completed Skill</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Ratings */}
          <div className="card rounded-3xl p-5">
            <h3 className="font-bold text-sm mb-4" style={{ color: 'var(--navy)' }}>⭐ Reviews</h3>
            <div className="flex items-center gap-4 mb-4">
              <div className="text-4xl font-bold" style={{ color: 'var(--primary)' }}>{currentUser.rating}</div>
              <div>
                <div className="flex items-center gap-1 mb-1">
                  {Array(5).fill(null).map((_, i) => (
                    <span key={i} style={{ color: i < Math.floor(currentUser.rating) ? '#FBBF24' : 'var(--border)', fontSize: 16 }}>★</span>
                  ))}
                </div>
                <div className="text-xs" style={{ color: 'var(--muted)' }}>Based on {currentUser.sessionsCompleted} sessions</div>
              </div>
            </div>
            {[5,4,3].map(stars => (
              <div key={stars} className="flex items-center gap-2 mb-2">
                <span className="text-xs w-3" style={{ color: 'var(--muted)' }}>{stars}</span>
                <span style={{ color: '#FBBF24', fontSize: 12 }}>★</span>
                <ProgressBar value={stars === 5 ? 75 : stars === 4 ? 20 : 5} className="flex-1" />
                <span className="text-[10px] w-6 text-right" style={{ color: 'var(--muted)' }}>
                  {stars === 5 ? '75%' : stars === 4 ? '20%' : '5%'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'skills' && (
        <div className="card rounded-3xl p-6 animate-page">
          <h2 className="font-bold text-base mb-5" style={{ color: 'var(--navy)' }}>All Skills</h2>
          <button className="btn btn-primary btn-sm mb-5"
          onClick={() => setShowAddSkill(!showAddSkill)}>
         + Add Skill
          </button>

          {showAddSkill && (
  <div className="p-5 rounded-2xl mb-5" style={{ background: 'var(--bg)' }}>
    <div className="grid grid-cols-2 gap-4">

      <div>
        <label className="block text-sm font-medium mb-1.5">
          Skill Name
        </label>
        <input
          className="input-field"
          placeholder="e.g. Java"
          value={skillName}
          onChange={e => setSkillName(e.target.value)}
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1.5">
          I want to
        </label>
        <select
          className="input-field"
          value={skillType}
          onChange={e =>
            setSkillType(e.target.value as 'TEACH' | 'LEARN')
          }
        >
          <option value="TEACH">Teach</option>
          <option value="LEARN">Learn</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1.5">
          Category
        </label>
        <select
          className="input-field"
          value={skillCategory}
          onChange={e => setSkillCategory(e.target.value)}
        >
          <option>Tech</option>
          <option>Design</option>
          <option>Business</option>
          <option>Lifestyle</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1.5">
          Level
        </label>
        <select
          className="input-field"
          value={skillLevel}
          onChange={e => setSkillLevel(e.target.value)}
        >
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
        </select>
      </div>

      <div className="col-span-2">
        <label className="block text-sm font-medium mb-1.5">
          Description
        </label>
        <textarea
          className="input-field resize-none"
          rows={3}
          placeholder="Briefly describe this skill"
          value={skillDescription}
          onChange={e => setSkillDescription(e.target.value)}
        />
      </div>

    </div>

    <button
      className="btn btn-primary btn-sm mt-4"
      onClick={async () => {
        if (!currentUser?.userId || !skillName.trim()) {
          alert('Please enter a skill name.')
          return
        }

        try {
          await addSkill({
            user: { userId: currentUser.userId },
            skillName: skillName.trim(),
            category: skillCategory,
            description: skillDescription,
            level: skillLevel,
            type: skillType,
          })

          alert('Skill added successfully!')

          const updatedSkills = await getSkillsByUser(currentUser.userId)
          setUserSkills(updatedSkills)

          setSkillName('')
          setSkillDescription('')
          setShowAddSkill(false)
        } catch (error) {
          console.error('Failed to add skill:', error)
          alert('Failed to add skill.')
        }
      }}
    >
      Save Skill
    </button>
  </div>
)}

          <div className="grid grid-cols-2 gap-4">
            <div>
              <h3 className="text-sm font-semibold mb-3" style={{ color: 'var(--primary)' }}>🎓 I Teach</h3>
              {skillsTeach.map(sk => (
                <div key={sk} className="p-3 rounded-xl mb-2" style={{ background: 'var(--primary-pale)' }}>
                  <div className="font-medium text-sm" style={{ color: 'var(--navy)' }}>{sk}</div>
                </div>
              ))}
            </div>
            <div>
              <h3 className="text-sm font-semibold mb-3" style={{ color: '#10B981' }}>📚 I Learn</h3>
              {skillsLearn.map(sk => (
                <div key={sk} className="p-3 rounded-xl mb-2" style={{ background: '#DCFCE7' }}>
                  <div className="font-medium text-sm" style={{ color: 'var(--navy)' }}>{sk}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'journey' && (
        <div className="card rounded-3xl p-6 animate-page">
          <h2 className="font-bold text-base mb-5" style={{ color: 'var(--navy)' }}>Journey Progress</h2>
          <div className="space-y-3">
            {stations.map((st, i) => (
              <div key={st.name}
                className="flex items-center gap-4 p-4 rounded-2xl"
                style={{
                  background: st.status === 'current' ? 'var(--primary-pale)' : st.status === 'locked' ? 'var(--bg)' : '#F0FDF4',
                  border: `1.5px solid ${st.status === 'current' ? 'var(--primary)' : 'transparent'}`,
                }}>
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-xl flex-shrink-0"
                  style={{
                    background: st.status === 'locked' ? '#F3F4F6' : st.status === 'current' ? 'var(--primary)' : '#10B981',
                    color: st.status === 'locked' ? '#9CA3AF' : '#fff',
                  }}>
                  {st.status === 'completed' ? '✓' : st.icon}
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-sm" style={{ color: st.status === 'locked' ? 'var(--muted)' : 'var(--navy)' }}>
                    {st.name} Station
                  </div>
                  {st.date && <div className="text-xs" style={{ color: 'var(--muted)' }}>Reached {st.date}</div>}
                </div>
                <span className="text-xs font-semibold px-2 py-1 rounded-lg capitalize"
                  style={{
                    background: st.status === 'completed' ? '#DCFCE7' : st.status === 'current' ? 'var(--primary-pale)' : 'var(--bg)',
                    color: st.status === 'completed' ? '#16A34A' : st.status === 'current' ? 'var(--primary)' : 'var(--muted)',
                  }}>
                  {st.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'activity' && (
        <div className="card rounded-3xl p-6 animate-page">
          <h2 className="font-bold text-base mb-5" style={{ color: 'var(--navy)' }}>Recent Activity</h2>
          <div className="space-y-4">
            {completedSessions.map(s => (
              <div key={s.id} className="flex items-center gap-4 p-4 rounded-2xl" style={{ background: 'var(--bg)' }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: s.type === 'teaching' ? '#DCFCE7' : 'var(--primary-pale)' }}>
                  {s.type === 'teaching' ? '🎓' : '📚'}
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-sm" style={{ color: 'var(--navy)' }}>
                    {s.type === 'teaching' ? 'Taught' : 'Learned'} {s.skill}
                  </div>
                  <div className="text-xs" style={{ color: 'var(--muted)' }}>
                    with {s.partner.name} · {s.date} at {s.time}
                  </div>
                </div>
                <span className="badge status-completed">Completed</span>
              </div>
            ))}

{userResources.map(resource => (
  <div
    key={resource.resourceId}
    className="flex items-center gap-4 p-4 rounded-2xl"
    style={{ background: 'var(--bg)' }}
  >
    <div
      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
      style={{ background: 'var(--primary-pale)' }}
    >
      {resource.type === 'YouTube' ? '▶' : '🔗'}
    </div>

    <div className="flex-1 min-w-0">
      <div
        className="font-semibold text-sm"
        style={{ color: 'var(--navy)' }}
      >
        Shared {resource.title}
      </div>
      <div className="text-xs" style={{ color: 'var(--muted)' }}>
        {resource.type} · {resource.category}
      </div>
    </div>

    <a
      href={resource.url}
      target="_blank"
      rel="noopener noreferrer"
      className="text-xs font-semibold"
      style={{ color: 'var(--primary)' }}
    >
      View
    </a>
  </div>
))}

          </div>
        </div>
      )}
    </div>
  )
}
