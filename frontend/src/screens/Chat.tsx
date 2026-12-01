import { useState, useRef, useEffect } from 'react'
import type { NavFn, MockConversation, MockMessage } from '../types'
import { Avatar } from '../components/ui'
import { IcoSearch, IcoSend } from '../components/Icons'
import {
  getConversation,
  sendMessage as sendMessageToBackend,
  getUsers,
  markMessagesAsRead,
  getUnreadCountFromSender
} from '../services/api'
import { useSkillsBridge } from '../context/SkillsBridgeContext'

export default function Chat({ navigate }: { navigate: NavFn }) {
 const { currentUser } = useSkillsBridge()
if (!currentUser) {
  return null
}
  const [activeConvo, setActiveConvo] = useState<MockConversation>({
  id: '',
  user: {
    id: '',
    name: '',
  },
  lastMessage: '',
  time: '',
  unread: 0,
  messages: [],
})

  const [input, setInput] = useState('')
  const [search, setSearch] = useState('')
  const [backendUsers, setBackendUsers] = useState<any[]>([])
  const [unreadSenders, setUnreadSenders] = useState<Record<number, boolean>>({})

  useEffect(() => {
  if (!currentUser?.userId || backendUsers.length === 0) return

  const loadUnreadStatuses = async () => {
    try {
      const results = await Promise.all(
        backendUsers.map(async (user: any) => {
          const count = await getUnreadCountFromSender(
            currentUser.userId,
            Number(user.userId)
          )
          console.log('Unread check:', {
  contact: user.name,
  senderId: user.userId,
  count: count,
})

          return {
            userId: Number(user.userId),
            hasUnread: count > 0,
          }
        })
      )

      const statusMap: Record<number, boolean> = {}

      results.forEach(item => {
        statusMap[item.userId] = item.hasUnread
      })

      setUnreadSenders(statusMap)
    } catch (error) {
      console.error('Failed to load unread statuses:', error)
    }
  }

  loadUnreadStatuses()

  const interval = setInterval(loadUnreadStatuses, 5000)

  return () => clearInterval(interval)
}, [backendUsers, currentUser?.userId])
  const bottomRef = useRef<HTMLDivElement>(null)

  const currentConvo = activeConvo
  const isChatOpen = Boolean(activeConvo.id)

  const messages = currentConvo.messages

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])
  useEffect(() => {
  const loadUsers = async () => {
    try {
      const users = await getUsers()
      console.log('Users from backend:', users)

      const realUsers = users.filter(
        (user: any) =>
          Number(user.userId) !== Number(currentUser?.userId)
      )

      console.log(
  'Filtered chat users:',
  realUsers.map((user: any) => ({
    userId: user.userId,
    name: user.name,
  }))
)

      setBackendUsers(realUsers)
    } catch (error) {
      console.error('Failed to load users:', error)
    }
  }

  loadUsers()
}, [currentUser?.userId])
 useEffect(() => {
  setActiveConvo({
    id: '',
    user: {
      id: '',
      name: '',
    },
    lastMessage: '',
    time: '',
    unread: 0,
    messages: [],
  })
  setInput('')
}, [currentUser?.userId])


const selectConvo = async (c: MockConversation) => {
  setActiveConvo(c)
  setInput('')

  try {
    // Mark incoming messages as read
    await markMessagesAsRead(
      currentUser.userId,
      Number(c.user.id)
    )
    setUnreadSenders(prev => ({
  ...prev,
  [Number(c.user.id)]: false,
}))

    // Fetch conversation messages
    const messages = await getConversation(
      currentUser.userId,
      Number(c.user.id)
    )

    const backendMessages: MockMessage[] = messages.map((message: any) => ({
      id: `backend-${message.messageId}`,
      from:
        Number(message.sender.userId) === Number(currentUser.userId)
          ? 'me'
          : 'them',
      text: message.message,
      time: new Date(message.sentAt).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
      isMine:
        Number(message.sender.userId) === Number(currentUser.userId),
    }))

    setActiveConvo(prev => ({
      ...prev,
      messages: backendMessages,
      lastMessage:
        backendMessages[backendMessages.length - 1]?.text || '',
    }))

  } catch (error) {
    console.error('Failed to load conversation:', error)
  }
}



 const sendMessage = async () => {
  if (!input.trim()) return

  try {
    const receiverId = Number(currentConvo.user.id)
    if (!receiverId) return

    console.log('Sending message:', {
  senderId: currentUser.userId,
  receiverId,
  conversationUser: currentConvo.user,
})

    const createdMessage = await sendMessageToBackend(
      currentUser.userId,
      receiverId,
      input.trim()
    )

    const msg: MockMessage = {
      id: `backend-${createdMessage.messageId}-${Date.now()}`,
      from: 'me',
      text: createdMessage.message,
      time: new Date(createdMessage.sentAt).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
      isMine: true,
    }

    setActiveConvo(prev => ({
  ...prev,
  messages: [...prev.messages, msg],
  lastMessage: msg.text,
  time: msg.time,
}))

    setInput('')
  } catch (error) {
    console.error('Failed to send message:', error)
  }
}


  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

 const filteredUsers = backendUsers.filter((user: any) =>
  !search ||
  user.name.toLowerCase().includes(search.toLowerCase())
)

  return (
    <div
     className="h-full rounded-3xl overflow-hidden card animate-page relative"
     style={{ height: 'calc(100vh - 140px)' }}
    >

      {/* Left: Conversation list */}
     {!isChatOpen && (
    <div
   className={`flex flex-col ${
   isChatOpen ? 'hidden' : 'w-full'
   }`}
   style={{
    borderRight: 'none',
  }}
>

        {/* Header */}
        <div
          className="p-4 border-b"
          style={{ borderColor: 'var(--border)' }}
        >
          <h2
            className="font-bold text-base mb-3"
            style={{ color: 'var(--navy)' }}
          >
            Messages
          </h2>

          <div className="relative">
            <IcoSearch
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              style={{ color: 'var(--muted-light)' }}
            />

            <input
              className="input-field pl-8 py-2 text-xs"
              placeholder="Search conversations…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          </div>
        </div>
     )}
{/* Conversation list */}
<div className="flex-1 overflow-y-auto">
  {filteredUsers.map((user: any) => (
    <button
      key={user.userId}
      className="w-full flex items-center gap-3 px-4 py-3 text-left transition-all hover:bg-[var(--bg)]"
      style={{
        background:
          activeConvo?.user?.id === String(user.userId)
            ? 'var(--primary-pale)'
            : 'transparent',

        borderLeft:
          activeConvo?.user?.id === String(user.userId)
            ? '3px solid var(--primary)'
            : '3px solid transparent',
      }}
      onClick={() =>
        selectConvo({
          id: String(user.userId),
          user: {
            id: String(user.userId),
            name: user.name,
          },
          lastMessage: '',
          time: '',
          unread: 0,
          messages: [],
        })
      }
    >
      <div className="relative flex-shrink-0">
        <Avatar name={user.name} size="md" />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
  <span
    className="font-semibold text-sm truncate"
    style={{ color: 'var(--navy)' }}
  >
    {user.name}
  </span>

  {unreadSenders[Number(user.userId)] && (
    <span className="w-2.5 h-2.5 rounded-full bg-red-500 flex-shrink-0 ml-2" />
  )}
</div>
      </div>
    </button>
  ))}
</div>
      {/* Right: Chat window */}
      <div
  className={`flex-1 flex-col overflow-hidden bg-white z-10 ${
    isChatOpen ? 'flex absolute inset-0' : 'hidden'
  }`}
>
        {/* Chat header */}
        <div
          className="flex items-center justify-between px-5 py-4 border-b flex-shrink-0"
          style={{ borderColor: 'var(--border)' }}
        >
          <div className="flex items-center gap-3">
  <button
    className="text-xl"
    onClick={() => setActiveConvo(prev => ({
      ...prev,
      id: '',
    }))}
  >
    ←
  </button>

  <Avatar name={currentConvo.user.name} size="md" />

            <div>
              <div
                className="font-bold text-sm"
                style={{ color: 'var(--navy)' }}
              >
                {currentConvo.user.name}
              </div>

              <div className="flex items-center gap-1.5 text-xs">
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ background: '#10B981' }}
                />

                <span style={{ color: 'var(--muted)' }}>
                  Online
                </span>

                <span style={{ color: 'var(--border)' }}>
                  ·
                </span>

                <span style={{ color: 'var(--primary)' }}>
                  🚇 {''}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              className="btn btn-secondary btn-sm"
             onClick={() => navigate('sessions', {
             partnerId: currentConvo.user.id,
             })
              }
            >
              📅 Schedule Session
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">

          <div className="flex items-center gap-3 my-2">
            <div
              className="flex-1 h-px"
              style={{ background: 'var(--border)' }}
            />

            <span
              className="text-[11px] font-medium px-2"
              style={{ color: 'var(--muted)' }}
            >
              Today
            </span>

            <div
              className="flex-1 h-px"
              style={{ background: 'var(--border)' }}
            />
          </div>

          {messages.map(msg => (
            <div
              key={msg.id}
              className={`flex items-end gap-2 ${
                msg.isMine ? 'flex-row-reverse' : ''
              }`}
            >
              {!msg.isMine && (
                <Avatar
                  name={currentConvo.user.name}
                  size="xs"
                />
              )}

              <div
                className="max-w-xs px-4 py-2.5 rounded-2xl text-sm leading-relaxed"
                style={{
                  background: msg.isMine
                    ? 'var(--primary)'
                    : '#F3F4F6',

                  color: msg.isMine
                    ? '#fff'
                    : 'var(--navy)',

                  borderBottomRightRadius:
                    msg.isMine ? 4 : undefined,

                  borderBottomLeftRadius:
                    msg.isMine ? undefined : 4,
                }}
              >
                {msg.text}

                <div
                  className="text-[10px] mt-1"
                  style={{
                    color: msg.isMine
                      ? 'rgba(255,255,255,0.6)'
                      : 'var(--muted)',

                    textAlign: 'right',
                  }}
                >
                  {msg.time}
                </div>
              </div>
            </div>
          ))}

          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div
          className="flex items-center gap-3 px-5 py-4 border-t flex-shrink-0"
          style={{ borderColor: 'var(--border)' }}
        >
          <input
            className="input-field flex-1"
            placeholder="Type a message…"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKey}
          />

          <button
            className="btn btn-primary btn-icon flex-shrink-0"
            onClick={sendMessage}
            disabled={!input.trim()}
          >
            <IcoSend size={18} />
          </button>
        </div>
      </div>
      
    </div>
   )
}
