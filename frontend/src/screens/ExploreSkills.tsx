import { useEffect, useState } from 'react';
import { getAllSkills, BackendSkill, createSwapRequest } from '../services/api';
import type { NavFn, MockSwap } from '../types'
import { Avatar, Rating, CategoryBadge, StatusBadge } from '../components/ui'
import { IcoSearch, IcoFilter, IcoStar, IcoBookmark } from '../components/Icons'
import { skills } from '../data/mockData'
import { useSkillsBridge } from '../context/SkillsBridgeContext'

const CATEGORIES = ['All', 'Design', 'Tech', 'Business', 'Lifestyle']

export default function ExploreSkills({ navigate }: { navigate: NavFn }) {
  const [activeCat, setActiveCat] = useState('All')
  const [search, setSearch] = useState('')
 // New state to hold skills fetched from the backend
  const [backendSkills, setBackendSkills] = useState<BackendSkill[]>([]);

  useEffect(() => {
  const loadSkills = async () => {
    try {
      const data = await getAllSkills();
      setBackendSkills(data);
      
    } catch (error) {
      console.error("Failed to load skills:", error);
    }
  };

  loadSkills();
}, []);

const currentUser = JSON.parse(
  localStorage.getItem('currentUser') || 'null'
)  

const displaySkills = backendSkills
  .filter(
    (skill) =>
      skill.type === "TEACH" &&
      skill.user?.userId !== currentUser?.userId
  )
  .map((skill) => ({
    id: String(skill.skillId),
    name: skill.skillName,
    category: skill.category,
    description: skill.description,
    level: skill.level,
    teacher: {
      userId: skill.user.userId,
      name: skill.user.name,
      handle: "",
    },
    rating: 0,
    reviews: 0,
    availability: "Flexible",
    languages: ["English"],
  }));

 const { savedSkills, setSavedSkills, swapRequests, setSwapRequests } = useSkillsBridge()


  const [selectedSkill, setSelectedSkill] = useState<any>(null);

  const filtered = displaySkills.filter(s => {
    const matchCat = activeCat === 'All' || s.category === activeCat
    const matchSearch = !search || s.name.toLowerCase().includes(search.toLowerCase()) || s.teacher.name.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  const toggleSave = (id: string) => setSavedSkills(prev => {
    const next = new Set(prev)
    next.has(id) ? next.delete(id) : next.add(id)
    return next
  })

  const handleRequestSwap = async (skill: any) => {
  if (skill.teacher.userId === currentUser?.userId) {
    alert("You cannot request your own skill.")
    return
  }

  const alreadySent = swapRequests.some(
    r =>
      r.direction === 'outgoing' &&
      r.user.id === String(skill.teacher.userId) &&
      r.status === 'pending'
  )

  if (alreadySent) {
    alert("You have already sent a request to this user.")
    return
  }

  try {
    const response = await createSwapRequest({
      sender: { userId: currentUser.userId },
      receiver: { userId: skill.teacher.userId },
      skill: { skillId: Number(skill.id) },
      status: "PENDING",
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

    alert("Swap request sent successfully!")
  } catch (error) {
    console.error("Failed to send swap request:", error)
    alert("Failed to send swap request.")
  }
}

  return (
    <div className="max-w-6xl mx-auto animate-page pb-8">

      {/* ── Header ── */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-1" style={{ color: 'var(--navy)' }}>Explore Skills</h1>
        <p className="text-sm" style={{ color: 'var(--muted)' }}>
          Discover {displaySkills.length} skills taught by verified community members
        </p>
      </div>

      {/* ── Search + Filter bar ── */}
      <div className="flex items-center gap-4 mb-6">
        <div className="flex-1 relative">
          <IcoSearch size={16} className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--muted-light)' }} />
          <input
            className="input-field pl-9"
            placeholder="Search skills, teachers, categories…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <button className="btn btn-secondary gap-2">
          <IcoFilter size={16} /> Filters
        </button>
      </div>

      {/* ── Category tabs ── */}
      <div className="flex items-center gap-2 mb-6 flex-wrap">
        {CATEGORIES.map(c => (
          <button
            key={c}
            onClick={() => setActiveCat(c)}
            className="px-4 py-2 rounded-full text-sm font-medium transition-all"
            style={{
              background: activeCat === c ? 'var(--primary)' : '#fff',
              color: activeCat === c ? '#fff' : 'var(--muted)',
              border: `1.5px solid ${activeCat === c ? 'var(--primary)' : 'var(--border)'}`,
            }}
          >
            {c}
            <span className="ml-1.5 text-xs opacity-70">
              {c === 'All' ? displaySkills.length : displaySkills.filter(s => s.category === c).length}
            </span>
          </button>
        ))}
      </div>

      {/* ── Skills grid ── */}
      <div className="grid grid-cols-3 gap-5">
        {filtered.map((sk, i) => (
          <div
            key={sk.id}
            className="card card-hover rounded-3xl overflow-hidden cursor-pointer"
            style={{ animationDelay: `${i * 0.05}s` }}
            onClick={() => setSelectedSkill(sk)}
          >
            {/* Card top colored band */}
            <div
              className="h-2"
              style={{
                background: sk.category === 'Design' ? 'linear-gradient(90deg,var(--primary),#A78BFA)' :
                  sk.category === 'Tech' ? 'linear-gradient(90deg,var(--teal),#06D6A0)' :
                  sk.category === 'Business' ? 'linear-gradient(90deg,var(--yellow),#F97316)' :
                  'linear-gradient(90deg,var(--pink),#EF4444)',
              }}
            />
            <div className="p-5">
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div
                    className="w-11 h-11 rounded-2xl flex items-center justify-center text-xl flex-shrink-0"
                    style={{
                      background: sk.category === 'Design' ? 'var(--primary-pale)' :
                        sk.category === 'Tech' ? '#DCFCE7' :
                        sk.category === 'Business' ? '#FEF9C3' : '#FCE7F3',
                    }}
                  >
                    {sk.category === 'Design' ? '🎨' : sk.category === 'Tech' ? '💻' : sk.category === 'Business' ? '📊' : '✍️'}
                  </div>
                  <div>
                    <h3 className="font-bold text-sm" style={{ color: 'var(--navy)' }}>{sk.name}</h3>
                    <CategoryBadge cat={sk.category} />
                  </div>
                </div>
                <button
                  className="btn btn-icon btn-ghost"
                  onClick={e => { e.stopPropagation(); toggleSave(sk.id) }}
                >
                  <IcoBookmark size={16} style={{ color: savedSkills.has(sk.id) ? 'var(--primary)' : 'var(--muted-light)', fill: savedSkills.has(sk.id) ? 'var(--primary)' : 'none' }} />
                </button>
              </div>

              {/* Description */}
              <p className="text-xs mb-4 leading-relaxed" style={{ color: 'var(--muted)' }}>
                {sk.description}
              </p>

              {/* Teacher */}
              <div className="flex items-center gap-2 mb-3 p-2 rounded-xl" style={{ background: 'var(--bg)' }}>
                <Avatar name={sk.teacher.name} size="sm" />
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold truncate" style={{ color: 'var(--navy)' }}>{sk.teacher.name}</div>
                  <div className="text-[10px]" style={{ color: 'var(--muted)' }}>{sk.teacher.handle}</div>
                </div>
                <Rating value={sk.rating} count={sk.reviews} />
              </div>

              {/* Meta */}
              <div className="grid grid-cols-2 gap-2 text-[11px] mb-4">
                <div>
                  <span style={{ color: 'var(--muted)' }}>Level: </span>
                  <span className="font-medium" style={{ color: 'var(--navy)' }}>{sk.level}</span>
                </div>
                <div>
                  <span style={{ color: 'var(--muted)' }}>Avail: </span>
                  <span className="font-medium" style={{ color: 'var(--navy)' }}>{sk.availability}</span>
                </div>
                <div className="col-span-2">
                  <span style={{ color: 'var(--muted)' }}>Languages: </span>
                  <span className="font-medium" style={{ color: 'var(--navy)' }}>{sk.languages.join(', ')}</span>
                </div>
              </div>

               
              <button className="btn btn-primary w-full justify-center"
                onClick={e => {
                e.stopPropagation();
                handleRequestSwap(sk);
              }}
>
  Request Skill Swap
</button>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16">
          <div className="text-5xl mb-4">🔍</div>
          <div className="font-semibold mb-1" style={{ color: 'var(--navy)' }}>No skills found</div>
          <div className="text-sm" style={{ color: 'var(--muted)' }}>Try a different search term or category</div>
        </div>
      )}

      {/* ── Skill Detail Modal ── */}
      {selectedSkill && (
        <div className="modal-overlay" onClick={() => setSelectedSkill(null)}>
          <div className="modal-box w-full max-w-lg mx-4" onClick={e => e.stopPropagation()}>
            <div className="h-2 rounded-t-2xl"
              style={{ background: `linear-gradient(90deg, var(--primary), var(--primary-light))` }} />
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-xl font-bold" style={{ color: 'var(--navy)' }}>{selectedSkill.name}</h2>
                  <CategoryBadge cat={selectedSkill.category} />
                </div>
                <button className="btn btn-icon btn-ghost" onClick={() => setSelectedSkill(null)}>✕</button>
              </div>
              <p className="text-sm mb-4 leading-relaxed" style={{ color: 'var(--muted)' }}>{selectedSkill.description}</p>
              <div className="flex items-center gap-3 p-3 rounded-2xl mb-4" style={{ background: 'var(--bg)' }}>
                <Avatar name={selectedSkill.teacher.name} size="md" />
                <div className="flex-1">
                  <div className="font-bold text-sm" style={{ color: 'var(--navy)' }}>{selectedSkill.teacher.name}</div>
                  <div className="text-xs" style={{ color: 'var(--muted)' }}>{selectedSkill.teacher.handle} · {selectedSkill.teacher.station} Station</div>
                </div>
                <Rating value={selectedSkill.rating} count={selectedSkill.reviews} />
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm mb-5">
                {[
                  ['Level', selectedSkill.level],
                  ['Availability', selectedSkill.availability],
                  ['Languages', selectedSkill.languages.join(', ')],
                  ['Sessions', `${selectedSkill.teacher.sessionsCompleted}+ completed`],
                ].map(([k, v]) => (
                  <div key={k} className="p-3 rounded-xl" style={{ background: 'var(--bg)' }}>
                    <div className="text-xs" style={{ color: 'var(--muted)' }}>{k}</div>
                    <div className="font-semibold text-sm mt-0.5" style={{ color: 'var(--navy)' }}>{v}</div>
                  </div>
                ))}
              </div>
              <div className="flex gap-3">
                <button className="btn btn-secondary flex-1 justify-center" onClick={() => { setSelectedSkill(null); navigate('chat') }}>
                  💬 Message
                </button>
                <button className="btn btn-primary flex-1 justify-center" onClick={() => { setSelectedSkill(null); navigate('swaps') }}>
                  🔄 Request Swap
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
