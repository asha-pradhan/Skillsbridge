import { useState, useEffect} from 'react'
import type { NavFn } from '../types'
import type { MockSkillCard } from '../types'
import { getSkillsByUser, getCompletedSessionsByUser } from '../services/api'

const currentUser = JSON.parse(
  localStorage.getItem('currentUser') || 'null'
)


const STATION_COLORS: Record<string, string> = {
  Explorer:   '#10B981',
  Connector:  '#06B6D4',
  Traveller:  '#7C5CFF',
  Guide:      '#F472B6',
  Collaborator: '#FBBF24',
  Mentor:     '#8B5CF6',
  Expert:     '#EF4444',
}

const CAT_ICONS: Record<string, string> = {
  Design: '🎨', Tech: '💻', Business: '📊', Lifestyle: '✍️',
}

// QR-like pattern (deterministic from skill name)
function QrPattern({ seed }: { seed: string }) {
  const bits = Array.from({ length: 49 }, (_, i) => {
    const val = (seed.charCodeAt(i % seed.length) + i * 7) % 3
    return val < 2
  })
  // Fixed corner squares
  const corners = new Set([0,1,2,7,8,14,42,43,49,35,41,36,6,13])

  return (
    <div className="qr-wrap">
      {bits.map((on, i) => (
        <div key={i} className="qr-cell"
          style={{ background: (on || corners.has(i)) ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.12)' }} />
      ))}
    </div>
  )
}

function SkillCardFace({ card, expanded, onClick }: { card: MockSkillCard; expanded: boolean; onClick: () => void }) {
  const stationColor = STATION_COLORS[card.station] || '#7C5CFF'
  const catIcon = CAT_ICONS[card.category] || '📚'

  return (
    <div
      className={`relative cursor-pointer transition-all duration-500 ${expanded ? 'animate-card-reveal' : 'card-hover'}`}
      style={{ perspective: 800 }}
      onClick={onClick}
    >
      <div
        className="relative rounded-3xl overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${stationColor} 0%, ${stationColor}CC 40%, ${stationColor}88 100%)`,
          boxShadow: expanded ? `0 20px 60px ${stationColor}50` : `0 4px 20px ${stationColor}30`,
          minHeight: expanded ? 240 : 180,
        }}
      >
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.6) 1px, transparent 0)',
          backgroundSize: '20px 20px',
        }} />
        {/* Horizontal stripe */}
        <div className="absolute left-0 top-0 bottom-0 w-10 flex items-center justify-center"
          style={{ background: 'rgba(0,0,0,0.15)', writingMode: 'vertical-rl' }}>
          <span className="text-white text-[10px] font-bold tracking-widest uppercase opacity-80">
            SKILL CARD
          </span>
        </div>

        <div className="ml-10 p-5">
          {/* Top row */}
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xl">{catIcon}</span>
                <span className="text-white text-[11px] font-medium opacity-70">SkillsBridge</span>
              </div>
              <h3 className="text-white text-xl font-bold leading-tight">{card.skill}</h3>
            </div>
            <span className="text-xs font-bold px-3 py-1.5 rounded-full"
              style={{ background: 'rgba(255,255,255,0.25)', color: '#fff' }}>
              Completed
            </span>
          </div>

          <div className={`flex items-end justify-between transition-all duration-300 ${expanded ? 'opacity-100' : 'opacity-80'}`}>
            {/* User info */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-full bg-white bg-opacity-30 flex items-center justify-center text-xs font-bold text-white">
                  AP
                </div>
                <div>
                  <div className="text-white text-xs font-semibold">{currentUser.name}</div>
                  <div className="text-white text-[10px] opacity-60">{currentUser.handle}</div>
                </div>
              </div>
              <div className="text-white text-[10px] opacity-60 mb-0.5">Completed on</div>
              <div className="text-white text-sm font-bold">{card.completedDate}</div>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-[10px] px-2 py-0.5 rounded-full font-medium"
                  style={{ background: 'rgba(255,255,255,0.2)', color: '#fff' }}>
                  🚇 {card.station} Station
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full font-medium"
                  style={{ background: 'rgba(255,255,255,0.2)', color: '#fff' }}>
                  {card.level}
                </span>
              </div>
            </div>

            {/* QR Pattern */}
            <div className="flex-shrink-0">
              <QrPattern seed={card.skill} />
            </div>
          </div>

          {/* Footer tagline */}
          <div className="mt-3 pt-3 border-t border-white border-opacity-20">
            <span className="text-[10px] italic" style={{ color: 'rgba(255,255,255,0.5)' }}>
              Learn. Teach. Connect. One Stop at a Time.
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function SkillCards({ navigate }: { navigate: NavFn }) {
  const [skillCards, setSkillCards] = useState<MockSkillCard[]>([])
  useEffect(() => {
  const loadSkillCards = async () => {
    if (!currentUser?.userId) return

    try {
      const [sessions, userSkills] = await Promise.all([
        getCompletedSessionsByUser(currentUser.userId),
        getSkillsByUser(currentUser.userId),
      ])

      const completedSkills = sessions
  .filter((session: any) =>
    session.skill &&
    session.skill.toLowerCase() !== 'skill exchange'
  )

const uniqueSkills = Array.from(
  new Map(
    completedSkills.map((session: any) => [
      session.skill.toLowerCase(),
      session,
    ])
  ).values()
)

const cards: MockSkillCard[] = uniqueSkills.map(
  (session: any, index: number) => {
    const matchingSkill = userSkills.find(
      (skill: any) =>
        skill.skillName.toLowerCase() === session.skill.toLowerCase()
    )

    return {
      id: String(session.sessionId),
      skill: session.skill,
      completedDate: session.sessionDate,
      station: 'Completed',
      stationIndex: 1,
      level: matchingSkill?.level || 'Beginner',
      category: matchingSkill?.category || 'Other',
    }
  }
)

setSkillCards(cards)
      console.log(
  'SESSION SKILL CHECK:',
  sessions.map((s: any) => ({
    id: s.sessionId,
    skill: s.skill,
    type: s.type,
    user: s.user?.userId,
    partner: s.partner?.userId,
  }))
)
    } catch (error) {
      console.error('Failed to load skill cards:', error)
    }
  }

  loadSkillCards()
}, [])
  const [expandedCard, setExpandedCard] = useState<string | null>(null)
  const [showAll, setShowAll] = useState(false)

  const toggleCard = (id: string) => setExpandedCard(prev => prev === id ? null : id)

  return (
    <div className="max-w-4xl mx-auto animate-page pb-8 space-y-8">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: 'var(--navy)' }}>Skill Cards</h1>
          <p className="text-sm mt-0.5" style={{ color: 'var(--muted)' }}>
            Your verified skill achievements — tap to expand
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="badge" style={{ background: 'var(--primary-pale)', color: 'var(--primary)', fontSize: '0.85rem', padding: '6px 14px' }}>
            {skillCards.length} Cards Earned
          </span>
        </div>
      </div>

      {/* Info banner */}
      <div className="card rounded-2xl p-4 flex items-center gap-4"
        style={{ background: 'linear-gradient(135deg,var(--primary-pale),#F0EEFF)', border: '1.5px solid var(--primary-pale)' }}>
        <div className="text-3xl">🃏</div>
        <div>
          <div className="font-semibold text-sm" style={{ color: 'var(--navy)' }}>What is a Skill Card?</div>
          <div className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>
            A Skill Card is issued when you complete sessions for a skill. It replaces traditional certificates — verifiable, shareable, and proudly yours.
          </div>
        </div>
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-2 gap-6">
        {skillCards.map((card, i) => (
          <div key={card.id} style={{ animationDelay: `${i * 0.12}s` }}>
            <SkillCardFace
              card={card}
              expanded={expandedCard === card.id}
              onClick={() => toggleCard(card.id)}
            />
            {expandedCard === card.id && (
              <div className="mt-3 card rounded-2xl p-4 animate-scale-in">
                <div className="flex gap-3">
                  <button className="btn btn-secondary btn-sm flex-1 justify-center">
                    📤 Share Card
                  </button>
                  <button className="btn btn-primary btn-sm flex-1 justify-center">
                    🔍 Verify Card
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}

        {/* "Earn more" placeholder cards */}
        {[1, 2].map(i => (
          <div key={`placeholder-${i}`}
            className="rounded-3xl flex flex-col items-center justify-center cursor-pointer transition-all hover:opacity-80"
            style={{
              minHeight: 180, background: 'rgba(0,0,0,0.03)',
              border: '2px dashed var(--border)',
            }}
            onClick={() => navigate('explore')}
          >
            <div className="text-3xl mb-2 opacity-30">🃏</div>
            <div className="text-sm font-semibold" style={{ color: 'var(--muted)' }}>Earn next card</div>
            <div className="text-xs mt-1" style={{ color: 'var(--muted-light)' }}>Complete more sessions</div>
            <button className="btn btn-secondary btn-sm mt-3" onClick={() => navigate('explore')}>
              Explore Skills →
            </button>
          </div>
        ))}
      </div>

      {/* All time cards section */}
      <div className="card rounded-3xl p-6">
        <h2 className="font-bold text-base mb-4" style={{ color: 'var(--navy)' }}>All Skill Cards</h2>
        <div className="space-y-3">
          {skillCards.map(card => {
            const color = STATION_COLORS[card.station] || '#7C5CFF'
            return (
              <div key={card.id}
                className="flex items-center gap-4 p-3 rounded-2xl cursor-pointer transition-all hover:bg-[var(--bg)]"
                onClick={() => toggleCard(card.id)}>
                <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-xl flex-shrink-0"
                  style={{ background: color + '20' }}>
                  {CAT_ICONS[card.category] || '📚'}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm" style={{ color: 'var(--navy)' }}>{card.skill}</div>
                  <div className="text-xs" style={{ color: 'var(--muted)' }}>
                    {card.completedDate} · {card.station} Station · {card.level}
                  </div>
                </div>
                <span className="badge" style={{ background: color + '20', color }}>✓ Earned</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
