import { useState } from 'react'
import type { NavFn } from '../types'
import { Avatar } from '../components/ui'
import { IcoShield } from '../components/Icons'
const OVERVIEW_STATS = [
  { label: 'Total Users',         value: '1,248', delta: '+12%', icon: '👥', color: '#7C5CFF' },
  { label: 'Active Swaps',        value: '342',   delta: '+10%', icon: '🔄', color: '#06B6D4' },
  { label: 'Completed Sessions',  value: '1,093', delta: '+15%', icon: '✅', color: '#10B981' },
  { label: 'Skill Cards Issued',  value: '487',   delta: '+18%', icon: '🃏', color: '#FBBF24' },
  { label: 'Reports',             value: '18',    delta: 'New',  icon: '🚨', color: '#EF4444' },
]

const WEEK_ACTIVITY = [
  { day: 'Mon', sessions: 28, swaps: 12 },
  { day: 'Tue', sessions: 35, swaps: 18 },
  { day: 'Wed', sessions: 42, swaps: 25 },
  { day: 'Thu', sessions: 31, swaps: 14 },
  { day: 'Fri', sessions: 48, swaps: 30 },
  { day: 'Sat', sessions: 65, swaps: 38 },
  { day: 'Sun', sessions: 52, swaps: 27 },
]

const TOP_SKILLS = [
  { name: 'UI/UX Design',       count: 142, pct: 85, color: '#7C5CFF' },
  { name: 'Python',             count: 118, pct: 71, color: '#06B6D4' },
  { name: 'Excel Basics',       count: 97,  pct: 58, color: '#10B981' },
  { name: 'Digital Marketing',  count: 84,  pct: 50, color: '#FBBF24' },
  { name: 'Public Speaking',    count: 73,  pct: 44, color: '#F472B6' },
]

const RECENT_USERS = [
  { name: 'Asha Pradhan',  email: 'asha@email.com',  station: 'Traveller',    status: 'active',   joined: '16 May 2025' },
  { name: 'Neha Verma',    email: 'neha@email.com',  station: 'Guide',        status: 'active',   joined: '10 Apr 2025' },
  { name: 'Aryan Mehta',   email: 'aryan@email.com', station: 'Traveller',    status: 'active',   joined: '5 Apr 2025'  },
  { name: 'Priya Singh',   email: 'priya@email.com', station: 'Explorer',     status: 'inactive', joined: '20 Mar 2025' },
  { name: 'Aaron Mehta',   email: 'aaron@email.com', station: 'Connector',    status: 'active',   joined: '12 Mar 2025' },
]

const maxSessions = Math.max(...WEEK_ACTIVITY.map(d => d.sessions))

export default function AdminDashboard({ navigate }: { navigate: NavFn }) {
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'skills' | 'reports'>('overview')

  return (
    <div className="max-w-6xl mx-auto animate-page pb-8 space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl flex items-center justify-center"
            style={{ background: 'var(--navy)' }}>
            <IcoShield size={20} style={{ color: '#fff' }} />
          </div>
          <div>
            <h1 className="text-2xl font-bold" style={{ color: 'var(--navy)' }}>Admin Dashboard</h1>
            <p className="text-sm" style={{ color: 'var(--muted)' }}>Platform overview and management</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="badge" style={{ background: '#DCFCE7', color: '#16A34A', fontSize: '0.75rem', padding: '6px 12px' }}>
            ● Platform Healthy
          </span>
          <button className="btn btn-ghost btn-sm" onClick={() => navigate('dashboard')}>← Exit Admin</button>
        </div>
      </div>

      {/* Tabs */}
      <div className="tab-bar">
        {(['overview','users','skills','reports'] as const).map(t => (
          <button key={t} className={`tab-item ${activeTab === t ? 'active' : ''}`}
            onClick={() => setActiveTab(t)} style={{ textTransform: 'capitalize' }}>
            {t}
          </button>
        ))}
      </div>

      {/* ── Overview Tab ── */}
      {activeTab === 'overview' && (
        <div className="space-y-6 animate-page">

          {/* Stats grid */}
          <div className="grid grid-cols-3 gap-4">
            {OVERVIEW_STATS.map(s => (
              <div key={s.label} className="card card-hover rounded-2xl p-4 flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl flex items-center justify-center text-xl flex-shrink-0"
                  style={{ background: s.color + '18' }}>
                  {s.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xl font-bold" style={{ color: 'var(--navy)' }}>{s.value}</div>
                  <div className="text-xs" style={{ color: 'var(--muted)' }}>{s.label}</div>
                </div>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-lg"
                  style={{
                    background: s.delta === 'New' ? '#FEE2E2' : '#DCFCE7',
                    color: s.delta === 'New' ? '#EF4444' : '#16A34A',
                  }}>
                  {s.delta}
                </span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-6">
            {/* Activity Bar Chart */}
            <div className="col-span-2 card rounded-3xl p-5">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h3 className="font-bold text-sm" style={{ color: 'var(--navy)' }}>Weekly Activity</h3>
                  <p className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>Sessions & Swaps this week</p>
                </div>
                <div className="flex items-center gap-4 text-xs">
                  <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded" style={{ background: 'var(--primary)', display: 'inline-block' }} /> Sessions</span>
                  <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded" style={{ background: 'var(--teal)', display: 'inline-block' }} /> Swaps</span>
                </div>
              </div>
              <div className="flex items-end justify-between gap-2" style={{ height: 160 }}>
                {WEEK_ACTIVITY.map(d => (
                  <div key={d.day} className="flex-1 flex flex-col items-center gap-1">
                    <div className="w-full flex flex-col items-center gap-1" style={{ height: 140 }}>
                      <div className="w-full flex items-end gap-1" style={{ height: '100%' }}>
                        <div
                          className="flex-1 rounded-t-lg transition-all"
                          style={{
                            height: `${(d.sessions / maxSessions) * 100}%`,
                            background: 'linear-gradient(180deg,var(--primary),#A78BFA)',
                            minHeight: 4,
                          }}
                        />
                        <div
                          className="flex-1 rounded-t-lg transition-all"
                          style={{
                            height: `${(d.swaps / maxSessions) * 100}%`,
                            background: 'linear-gradient(180deg,var(--teal),#06D6A0)',
                            minHeight: 4,
                          }}
                        />
                      </div>
                    </div>
                    <div className="text-[10px]" style={{ color: 'var(--muted)' }}>{d.day}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Skills Donut */}
            <div className="card rounded-3xl p-5">
              <h3 className="font-bold text-sm mb-4" style={{ color: 'var(--navy)' }}>Top Skills</h3>
              <div className="space-y-3">
                {TOP_SKILLS.map(sk => (
                  <div key={sk.name}>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-medium" style={{ color: 'var(--navy)' }}>{sk.name}</span>
                      <span style={{ color: 'var(--muted)' }}>{sk.count}</span>
                    </div>
                    <div className="h-2 rounded-full overflow-hidden" style={{ background: 'var(--bg)' }}>
                      <div className="h-full rounded-full transition-all duration-700"
                        style={{ width: `${sk.pct}%`, background: sk.color }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Users Tab ── */}
      {activeTab === 'users' && (
        <div className="card rounded-3xl p-5 animate-page">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-base" style={{ color: 'var(--navy)' }}>All Users</h2>
            <div className="flex gap-2">
              <input className="input-field py-2 text-sm" style={{ width: 220 }} placeholder="Search users…" />
              <button className="btn btn-primary btn-sm">+ Invite User</button>
            </div>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: '1.5px solid var(--border)' }}>
                {['User','Email','Station','Status','Joined','Actions'].map(h => (
                  <th key={h} className="text-left pb-3 pr-4 text-xs font-semibold"
                    style={{ color: 'var(--muted)' }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {RECENT_USERS.map((u, i) => (
                <tr key={u.name} className="border-b" style={{ borderColor: 'var(--border)' }}>
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-2">
                      <Avatar name={u.name} size="sm" />
                      <span className="font-medium" style={{ color: 'var(--navy)' }}>{u.name}</span>
                    </div>
                  </td>
                  <td className="py-3 pr-4 text-xs" style={{ color: 'var(--muted)' }}>{u.email}</td>
                  <td className="py-3 pr-4">
                    <span className="badge badge-design text-xs">🚇 {u.station}</span>
                  </td>
                  <td className="py-3 pr-4">
                    <span className="badge text-xs"
                      style={{ background: u.status === 'active' ? '#DCFCE7' : '#F3F4F6', color: u.status === 'active' ? '#16A34A' : '#9CA3AF' }}>
                      {u.status}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-xs" style={{ color: 'var(--muted)' }}>{u.joined}</td>
                  <td className="py-3">
                    <div className="flex gap-1">
                      <button className="btn btn-secondary btn-sm">View</button>
                      <button className="btn btn-ghost btn-sm">Edit</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ── Skills Tab ── */}
      {activeTab === 'skills' && (
        <div className="card rounded-3xl p-5 animate-page">
          <h2 className="font-bold text-base mb-5" style={{ color: 'var(--navy)' }}>Skill Analytics</h2>
          <div className="grid grid-cols-3 gap-4">
            {TOP_SKILLS.map(sk => (
              <div key={sk.name} className="card rounded-2xl p-4"
                style={{ border: `2px solid ${sk.color}20` }}>
                <div className="font-semibold text-sm mb-1" style={{ color: 'var(--navy)' }}>{sk.name}</div>
                <div className="text-2xl font-bold mb-2" style={{ color: sk.color }}>{sk.count}</div>
                <div className="h-2 rounded-full" style={{ background: sk.color + '20' }}>
                  <div className="h-full rounded-full" style={{ width: `${sk.pct}%`, background: sk.color }} />
                </div>
                <div className="text-xs mt-1" style={{ color: 'var(--muted)' }}>{sk.pct}% of all sessions</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Reports Tab ── */}
      {activeTab === 'reports' && (
        <div className="card rounded-3xl p-5 animate-page">
          <h2 className="font-bold text-base mb-5" style={{ color: 'var(--navy)' }}>Reports</h2>
          <div className="space-y-3">
            {[
              { type: 'Spam', user: 'Anonymous', target: 'Rahul Sharma', time: '2h ago', severity: 'low' },
              { type: 'Inappropriate profile content', user: 'Priya Singh', target: 'User profile', time: '5h ago', severity: 'medium' },
              { type: 'No show', user: 'Aaron Mehta', target: 'Aryan Mehta', time: '1d ago', severity: 'low' },
            ].map((r, i) => (
              <div key={i} className="flex items-center gap-4 p-4 rounded-2xl"
                style={{ background: 'var(--bg)', border: `1.5px solid var(--border)` }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: r.severity === 'medium' ? '#FEF9C3' : '#F3F4F6' }}>
                  🚨
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm" style={{ color: 'var(--navy)' }}>{r.type}</div>
                  <div className="text-xs" style={{ color: 'var(--muted)' }}>
                    Reported by {r.user} · Against {r.target} · {r.time}
                  </div>
                </div>
                <span className="badge text-xs"
                  style={{
                    background: r.severity === 'medium' ? '#FEF9C3' : '#F3F4F6',
                    color: r.severity === 'medium' ? '#CA8A04' : '#9CA3AF',
                  }}>
                  {r.severity}
                </span>
                <div className="flex gap-2">
                  <button className="btn btn-secondary btn-sm">Review</button>
                  <button className="btn btn-ghost btn-sm">Dismiss</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
