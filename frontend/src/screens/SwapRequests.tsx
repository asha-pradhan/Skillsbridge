import { useEffect, useState } from 'react'
import type { NavFn } from '../types'
import { Avatar, StatusBadge } from '../components/ui'
import { IcoCheck, IcoX, IcoChat } from '../components/Icons'
import { useSkillsBridge } from '../context/SkillsBridgeContext'
import {
  getSentSwapRequests,
  getReceivedSwapRequests,
  updateSwapRequestStatus,
} from '../services/api'

type TabType = 'pending' | 'accepted' | 'completed'

export default function SwapRequests({ navigate }: { navigate: NavFn }) {
  const [tab, setTab] = useState<TabType>('pending')

const { swapRequests, setSwapRequests, setNotifications } = useSkillsBridge()

const currentUser = JSON.parse(
  localStorage.getItem('currentUser') || 'null'
)


  const byStatus = swapRequests.filter(r => r.status === tab)
  console.log('SWAP PAGE REQUESTS:', swapRequests)
  
  console.log(
  'REQUESTS:',
  swapRequests.map(r => ({
    id: r.id,
    name: r.user.name,
    direction: r.direction,
    status: r.status,
  }))
)


 const accept = async (id: string) => {
  const request = swapRequests.find(r => r.id === id)

  if (!request) return

  try {
    await updateSwapRequestStatus(
      Number(id),
      'ACCEPTED'
    )

    setSwapRequests(prev =>
  prev.map(r =>
    r.id === id
      ? { ...r, status: 'accepted' as const }
      : r
  )
)

    setNotifications(prev => [
      {
        id: `notification-${Date.now()}`,
        type: 'swap',
        message: `Swap request from ${request.user.name} was accepted`,
        time: 'Just now',
        read: false,
        icon: '🤝',
      },
      ...prev,
    ])
  } catch (error) {
    console.error('Failed to accept swap request:', error)
    alert('Failed to accept swap request.')
  }
}

const decline = async (id: string) => {
  const request = swapRequests.find(r => r.id === id)

  if (!request) return

  try {
    await updateSwapRequestStatus(
      Number(id),
      'DECLINED'
    )

   setSwapRequests(prev =>
  prev.filter(r => r.id !== id)
)

    setNotifications(prev => [
      {
        id: `notification-${Date.now()}`,
        type: 'swap',
        message: `Swap request from ${request.user.name} was declined`,
        time: 'Just now',
        read: false,
        icon: '✕',
      },
      ...prev,
    ])
  } catch (error) {
    console.error('Failed to decline swap request:', error)
    alert('Failed to decline swap request.')
  }
}

  const counts = {
    pending: swapRequests.filter(r => r.status === 'pending').length,
    accepted: swapRequests.filter(r => r.status === 'accepted').length,
    completed: swapRequests.filter(r => r.status === 'completed').length,
  }

  return (
    <div className="max-w-3xl mx-auto animate-page pb-8">

      <div className="flex items-center justify-between mb-6">
        <div>
          <h1
            className="text-2xl font-bold"
            style={{ color: 'var(--navy)' }}
          >
            Swap Requests
          </h1>

          <p
            className="text-sm mt-0.5"
            style={{ color: 'var(--muted)' }}
          >
            Manage your skill exchange requests
          </p>
        </div>

        <button
          className="btn btn-primary btn-sm"
          onClick={() => navigate('matches')}
        >
          + New Request
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        {(['pending', 'accepted', 'completed'] as TabType[]).map(s => (
          <div
            key={s}
            className="card rounded-2xl p-4 text-center cursor-pointer card-hover"
            style={{
              borderBottom:
                tab === s
                  ? `3px solid var(--primary)`
                  : '3px solid transparent',
            }}
            onClick={() => setTab(s)}
          >
            <div
              className="text-2xl font-bold mb-0.5"
              style={{
                color:
                  tab === s ? 'var(--primary)' : 'var(--navy)',
              }}
            >
              {counts[s]}
            </div>

            <div
              className="text-xs font-medium capitalize"
              style={{ color: 'var(--muted)' }}
            >
              {s}
            </div>
          </div>
        ))}
      </div>

      <div className="tab-bar mb-6">
        {(['pending', 'accepted', 'completed'] as TabType[]).map(t => (
          <button
            key={t}
            className={`tab-item ${tab === t ? 'active' : ''}`}
            onClick={() => setTab(t)}
          >
            {t.charAt(0).toUpperCase() + t.slice(1)}

            {counts[t] > 0 && (
              <span
                className="ml-1.5 text-[10px] font-bold px-1.5 py-0.5 rounded-full"
                style={{
                  background:
                    tab === t
                      ? 'rgba(255,255,255,0.3)'
                      : 'var(--primary-pale)',
                  color:
                    tab === t ? '#fff' : 'var(--primary)',
                }}
              >
                {counts[t]}
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {byStatus.length === 0 ? (
          <div className="text-center py-16 card rounded-3xl">
            <div className="text-4xl mb-3">
              {tab === 'pending'
                ? '📭'
                : tab === 'accepted'
                ? '🤝'
                : '🏆'}
            </div>

            <div
              className="font-semibold"
              style={{ color: 'var(--navy)' }}
            >
              No {tab} requests
            </div>

            <div
              className="text-sm mt-1"
              style={{ color: 'var(--muted)' }}
            >
              {tab === 'pending'
                ? 'Find matches and send swap requests!'
                : 'Keep swapping to fill this up.'}
            </div>

            {tab === 'pending' && (
              <button
                className="btn btn-primary btn-sm mt-4"
                onClick={() => navigate('matches')}
              >
                Find Matches
              </button>
            )}
          </div>
        ) : (
          byStatus.map((req, i) => (
            <div
              key={req.id}
              className="card rounded-3xl p-5 flex items-start gap-4"
              style={{ animationDelay: `${i * 0.07}s` }}
            >
              <div
                className="text-xs font-bold px-2 py-0.5 rounded-lg flex-shrink-0 mt-1"
                style={{
                  background:
                    req.direction === 'incoming'
                      ? '#DBEAFE'
                      : 'var(--primary-pale)',
                  color:
                    req.direction === 'incoming'
                      ? '#2563EB'
                      : 'var(--primary)',
                }}
              >
                {req.direction === 'incoming' ? '← IN' : '→ OUT'}
              </div>

              <Avatar name={req.user.name} size="md" />

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span
                    className="font-bold text-sm"
                    style={{ color: 'var(--navy)' }}
                  >
                    {req.user.name}
                  </span>

                  <StatusBadge status={req.status} />

                  <span
                    className="text-xs"
                    style={{ color: 'var(--muted)' }}
                  >
                    {req.date}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-xs mb-2">
                  <span
                    className="px-2 py-1 rounded-lg font-medium"
                    style={{
                      background: 'var(--primary-pale)',
                      color: 'var(--primary)',
                    }}
                  >
                    📤 {req.teaches}
                  </span>

                  <span>⇄</span>

                  <span
                    className="px-2 py-1 rounded-lg font-medium"
                    style={{
                      background: '#DCFCE7',
                      color: '#16A34A',
                    }}
                  >
                    📥 {req.wants}
                  </span>
                </div>

                <p
                  className="text-xs italic"
                  style={{ color: 'var(--muted)' }}
                >
                  "{req.message}"
                </p>
              </div>

              <div className="flex flex-col gap-2 flex-shrink-0 min-w-[110px]">
                {req.status === 'pending' && req.direction === 'incoming' && (
                  <>
                  <button className="btn btn-sm gap-1" style={{
                    background: '#DCFCE7',
                    color: '#16A34A',
                  }}
                  onClick={() => accept(req.id)}
                  >
                    <IcoCheck size={14} /> Accept
                    </button>
                    <button className="btn btn-sm btn-danger gap-1"
                    onClick={() => decline(req.id)}
                    >
                    <IcoX size={14} /> Decline
                    </button>
                    </> 
                  )}
                  
                {req.status === 'accepted' && (
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => navigate('sessions')}
                  >
                    Schedule Session
                  </button>
                )}

                {req.status === 'completed' && (
                  <button className="btn btn-secondary btn-sm">
                    Leave Review ★
                  </button>
                )}

                <button
                  className="btn btn-ghost btn-sm gap-1"
                  onClick={() => navigate('chat')}
                >
                  <IcoChat size={14} /> Chat
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}