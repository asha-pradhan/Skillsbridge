import { useEffect,useState } from 'react'
import type { NavFn, MockNotification } from '../types'
import { useSkillsBridge } from '../context/SkillsBridgeContext'
import { getNotificationsByUser } from '../services/api'

const TYPE_COLORS: Record<string, { bg: string; color: string }> = {
  match:     { bg: '#EDE9FE', color: '#7C5CFF' },
  swap:      { bg: '#DBEAFE', color: '#2563EB' },
  session:   { bg: '#DCFCE7', color: '#16A34A' },
  journey:   { bg: '#FEF9C3', color: '#CA8A04' },
  skillcard: { bg: '#FCE7F3', color: '#DB2777' },
}

export default function Notifications({ navigate }: { navigate: NavFn }) {
  const { notifications, setNotifications } = useSkillsBridge()

  const currentUser = JSON.parse(
  localStorage.getItem('currentUser') || 'null'
)
const userId = currentUser?.userId

useEffect(() => {
  if (!userId) return

  getNotificationsByUser(userId)
    .then((data) => {
      console.log('Backend notifications:', data)
    })
    .catch((error) => {
      console.error('Failed to load notifications:', error)
    })
}, [userId])


  const [filter, setFilter] = useState<'all' | 'unread'>('all')

  const markAllRead = () => {
    setNotifications(prev =>
      prev.map(n => ({ ...n, read: true }))
    )
  }

  const markRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n =>
        n.id === id
          ? { ...n, read: true }
          : n
      )
    )
  }

  const dismiss = (id: string) => {
    setNotifications(prev =>
      prev.filter(n => n.id !== id)
    )
  }

  const visible =
    filter === 'unread'
      ? notifications.filter(n => !n.read)
      : notifications

  const unreadCount =
    notifications.filter(n => !n.read).length

  const newNotifs =
    visible.filter(n => !n.read)

  const oldNotifs =
    visible.filter(n => n.read)

  const pageForType = (type: string): string => {
    const map: Record<string, string> = {
      match: 'matches',
      swap: 'swaps',
      session: 'sessions',
      journey: 'metro',
      skillcard: 'skillcards',
    }

    return map[type] || 'dashboard'
  }

  const NotifCard = ({ n }: { n: MockNotification }) => {
    const style =
      TYPE_COLORS[n.type] || {
        bg: 'var(--bg)',
        color: 'var(--muted)',
      }

    return (
      <div
        className="flex items-start gap-4 p-4 rounded-2xl cursor-pointer transition-all"
        style={{
          background: n.read
            ? '#fff'
            : 'linear-gradient(135deg, var(--primary-ultra), #fff)',
          border: `1.5px solid ${
            n.read
              ? 'var(--border)'
              : 'var(--primary-pale)'
          }`,
        }}
        onClick={() => {
          markRead(n.id)
          navigate(pageForType(n.type) as any)
        }}
      >
        {/* Icon */}
        <div
          className="w-10 h-10 rounded-2xl flex items-center justify-center text-xl flex-shrink-0"
          style={{ background: style.bg }}
        >
          {n.icon}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <p
            className="text-sm leading-snug"
            style={{
              color: 'var(--navy)',
              fontWeight: n.read ? '400' : '600',
            }}
          >
            {n.message}
          </p>

          <div className="flex items-center gap-2 mt-1">
            <span
              className="text-xs"
              style={{ color: 'var(--muted)' }}
            >
              {n.time}
            </span>

            {!n.read && (
              <span
                className="text-[10px] font-bold px-1.5 py-0.5 rounded-full"
                style={{
                  background: 'var(--primary)',
                  color: '#fff',
                }}
              >
                New
              </span>
            )}
          </div>
        </div>

        {/* Unread dot + dismiss */}
        <div className="flex items-center gap-2 flex-shrink-0">
          {!n.read && (
            <div
              className="w-2.5 h-2.5 rounded-full"
              style={{ background: 'var(--primary)' }}
            />
          )}

          <button
            className="btn btn-icon btn-ghost opacity-0 group-hover:opacity-100 transition-opacity"
            style={{ color: 'var(--muted)' }}
            onClick={e => {
              e.stopPropagation()
              dismiss(n.id)
            }}
          >
            ✕
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto animate-page pb-8">

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1
            className="text-2xl font-bold"
            style={{ color: 'var(--navy)' }}
          >
            Notifications
          </h1>

          <p
            className="text-sm mt-0.5"
            style={{ color: 'var(--muted)' }}
          >
            {unreadCount > 0
              ? `${unreadCount} unread notification${
                  unreadCount > 1 ? 's' : ''
                }`
              : 'All caught up!'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="tab-bar">
            <button
              className={`tab-item ${
                filter === 'all' ? 'active' : ''
              }`}
              onClick={() => setFilter('all')}
            >
              All ({notifications.length})
            </button>

            <button
              className={`tab-item ${
                filter === 'unread' ? 'active' : ''
              }`}
              onClick={() => setFilter('unread')}
            >
              Unread ({unreadCount})
            </button>
          </div>

          {unreadCount > 0 && (
            <button
              className="btn btn-ghost btn-sm"
              onClick={markAllRead}
            >
              Mark all read
            </button>
          )}
        </div>
      </div>

      {/* New notifications */}
      {newNotifs.length > 0 && (
        <div className="mb-6">
          <div
            className="text-xs font-semibold uppercase tracking-wider mb-3"
            style={{ color: 'var(--muted)' }}
          >
            New
          </div>

          <div className="space-y-2 group">
            {newNotifs.map(n => (
              <NotifCard key={n.id} n={n} />
            ))}
          </div>
        </div>
      )}

      {/* Earlier notifications */}
      {oldNotifs.length > 0 && (
        <div>
          <div
            className="text-xs font-semibold uppercase tracking-wider mb-3"
            style={{ color: 'var(--muted)' }}
          >
            Earlier
          </div>

          <div className="space-y-2 group">
            {oldNotifs.map(n => (
              <NotifCard key={n.id} n={n} />
            ))}
          </div>
        </div>
      )}

      {/* Empty state */}
      {visible.length === 0 && (
        <div className="card rounded-3xl py-16 text-center">
          <div className="text-4xl mb-3">🔔</div>

          <div
            className="font-semibold"
            style={{ color: 'var(--navy)' }}
          >
            {filter === 'unread'
              ? 'No unread notifications'
              : 'No notifications yet'}
          </div>

          <div
            className="text-sm mt-1"
            style={{ color: 'var(--muted)' }}
          >
            {filter === 'unread'
              ? 'You are all caught up!'
              : 'Start exploring to get notified about matches and sessions.'}
          </div>
        </div>
      )}
    </div>
  )
}