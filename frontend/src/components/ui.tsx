const AVATAR_COLORS = ['#7C5CFF','#06B6D4','#F472B6','#FBBF24','#10B981','#EF4444','#8B5CF6','#EC4899','#0EA5E9']

export function Avatar({ name, size = 'md' }: { name: string | null; size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' }) {
  const safeName = name?.trim() || 'User'

  const initials = safeName
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  const bg = AVATAR_COLORS[safeName.charCodeAt(0) % AVATAR_COLORS.length]

  const s = {
    xs: 'w-6 h-6 text-[10px]',
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base',
    xl: 'w-16 h-16 text-xl'
  }

  return (
    <div
      className={`${s[size]} rounded-full flex items-center justify-center font-bold text-white flex-shrink-0 select-none`}
      style={{ background: bg }}
    >
      {initials}
    </div>
  )
}

export function Rating({ value, count }: { value: number; count?: number }) {
  return (
    <span className="flex items-center gap-1">
      <span style={{ color: '#FBBF24' }}>★</span>
      <span className="font-semibold text-sm" style={{ color: 'var(--navy)' }}>{value}</span>
      {count !== undefined && <span className="text-xs" style={{ color: 'var(--muted)' }}>({count})</span>}
    </span>
  )
}

const CAT_CLASS: Record<string, string> = {
  Design: 'badge-design', Tech: 'badge-tech', Business: 'badge-business', Lifestyle: 'badge-lifestyle',
}

export function CategoryBadge({ cat }: { cat: string }) {
  return <span className={`badge ${CAT_CLASS[cat] || 'badge-all'}`}>{cat}</span>
}

export function StatusBadge({ status }: { status: string }) {
  const cls: Record<string, string> = {
    pending: 'status-pending', accepted: 'status-accepted', completed: 'status-completed',
    upcoming: 'status-upcoming', locked: 'status-locked badge',
  }
  return <span className={`badge ${cls[status] || 'badge-all'}`} style={{ textTransform: 'capitalize' }}>{status}</span>
}

export function StationBadge({ station, index }: { station: string; index: number }) {
  const colors = ['#6B7280','#10B981','#06B6D4','#7C5CFF','#F472B6','#FBBF24','#8B5CF6','#EF4444']
  const bg = (colors[index] || '#7C5CFF') + '20'
  const color = colors[index] || '#7C5CFF'
  return (
    <span className="badge" style={{ background: bg, color }}>
      🚇 {station}
    </span>
  )
}

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-lg font-bold mb-4" style={{ color: 'var(--navy)' }}>{children}</h2>
  )
}

export function EmptyState({ icon, title, desc }: { icon: string; title: string; desc: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="text-5xl mb-4">{icon}</div>
      <div className="font-semibold text-base mb-1" style={{ color: 'var(--navy)' }}>{title}</div>
      <div className="text-sm" style={{ color: 'var(--muted)' }}>{desc}</div>
    </div>
  )
}

export function Divider() {
  return <div className="my-4" style={{ height: 1, background: 'var(--border)' }} />
}

export function Toggle({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  return (
    <div
      className="toggle-track cursor-pointer flex-shrink-0"
      style={{ background: on ? 'var(--primary)' : '#D1D5DB' }}
      onClick={() => onChange(!on)}
      role="switch"
      aria-checked={on}
    >
      <div className="toggle-thumb" style={{ left: on ? '23px' : '3px' }} />
    </div>
  )
}

export function ProgressBar({ value, color = 'var(--primary)', className = '' }: { value: number; color?: string; className?: string }) {
  return (
    <div className={`w-full h-2 rounded-full overflow-hidden ${className}`} style={{ background: 'var(--primary-pale)' }}>
      <div className="h-full rounded-full transition-all duration-700" style={{ width: `${value}%`, background: color }} />
    </div>
  )
}

export function StatCard({ icon, label, value, delta, color = 'var(--primary)' }: {
  icon: string; label: string; value: string | number; delta?: string; color?: string
}) {
  return (
    <div className="card p-5 card-hover flex items-center gap-4">
      <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
        style={{ background: color + '15' }}>
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-2xl font-bold" style={{ color: 'var(--navy)' }}>{value}</div>
        <div className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>{label}</div>
      </div>
      {delta && (
        <span className="text-xs font-semibold px-2 py-1 rounded-lg" style={{ background: '#DCFCE7', color: '#16A34A' }}>
          {delta}
        </span>
      )}
    </div>
  )
}
