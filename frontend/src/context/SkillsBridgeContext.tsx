
import { createContext, useContext, useState, useEffect } from 'react'

import type {
  MockSwap,
  MockSession,
  MockConversation,
  MockNotification,
  MockResource,
} from '../types'

import {
  swapRequests as initialSwapRequests,
  conversations as initialConversations,
  notifications as initialNotifications,
  resources as initialResources,
} from '../data/mockData'

import {
  getSentSwapRequests,
  getReceivedSwapRequests,
} from '../services/api'

interface SkillsBridgeContextType {
  currentUser: {
  userId: number
  name: string
  email: string
} | null

  swapRequests: MockSwap[]
  setSwapRequests: React.Dispatch<React.SetStateAction<MockSwap[]>>

  savedResources: MockResource[]
  setSavedResources: React.Dispatch<React.SetStateAction<MockResource[]>>

  sessions: MockSession[]
  setSessions: React.Dispatch<React.SetStateAction<MockSession[]>>

  conversations: MockConversation[]
  setConversations: React.Dispatch<React.SetStateAction<MockConversation[]>>

  notifications: MockNotification[]
  setNotifications: React.Dispatch<React.SetStateAction<MockNotification[]>>

  savedSkills: Set<string>
  setSavedSkills: React.Dispatch<React.SetStateAction<Set<string>>>
}

const SkillsBridgeContext =
  createContext<SkillsBridgeContextType | undefined>(undefined)

export function SkillsBridgeProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const [swapRequests, setSwapRequests] =
    useState<MockSwap[]>([])

  const [currentUser, setCurrentUser] = useState(() =>
  JSON.parse(localStorage.getItem('currentUser') || 'null')
)

useEffect(() => {
  const handleUserChange = () => {
    const user = JSON.parse(
      localStorage.getItem('currentUser') || 'null'
    )
    setCurrentUser(user)
  }

  window.addEventListener('currentUserChanged', handleUserChange)

  return () => {
    window.removeEventListener('currentUserChanged', handleUserChange)
  }
}, [])

  console.log('Current real user:', currentUser)

  const [sessions, setSessions] =
  useState<MockSession[]>([])

  const [conversations, setConversations] =
    useState<MockConversation[]>(initialConversations)

  const [notifications, setNotifications] =
    useState<MockNotification[]>(initialNotifications)

  const [savedResources, setSavedResources] =
    useState<MockResource[]>(initialResources.filter(r => r.saved))

  const [savedSkills, setSavedSkills] =
    useState<Set<string>>(new Set())

    useEffect(() => {
  const loadRequests = async () => {
    if (!currentUser?.userId) return

    try {
      const sent = await getSentSwapRequests(currentUser.userId)
      const received = await getReceivedSwapRequests(currentUser.userId)

      const sentRequests = sent.map((r: any) => ({
        id: String(r.requestId),
        user: { name: r.receiver.name || 'User', avatar: '' },
        direction: 'outgoing' as const,
        status: r.status.toLowerCase() as 'pending' | 'accepted' | 'completed',
        date: 'Just now',
        teaches: r.skill.skillName,
        wants: 'Skill Exchange',
        message: `Request sent for ${r.skill.skillName}`,
      }))

      const receivedRequests = received
        .filter((r: any) => !sent.some((s: any) => s.requestId === r.requestId))
        .map((r: any) => ({
          id: String(r.requestId),
          user: { name: r.sender.name || 'User', avatar: '' },
          direction: 'incoming' as const,
          status: r.status.toLowerCase() as 'pending' | 'accepted' | 'completed',
          date: 'Just now',
          teaches: r.skill.skillName,
          wants: 'Skill Exchange',
          message: `Request from ${r.sender.name || 'User'}`,
        }))

      setSwapRequests([...sentRequests, ...receivedRequests])
    } catch (error) {
      console.error('Failed to load swap requests:', error)
    }
  }

  loadRequests()
}, [currentUser?.userId])

  return (
    <SkillsBridgeContext.Provider
      value={{
         currentUser,
        swapRequests,
        setSwapRequests,

        sessions,
        setSessions,

        savedResources,
        setSavedResources,

        conversations,
        setConversations,

        notifications,
        setNotifications,

        savedSkills,
        setSavedSkills,
      }}
    >
      {children}
    </SkillsBridgeContext.Provider>
  )
}


export function useSkillsBridge() {
  const context = useContext(SkillsBridgeContext)

  if (!context) {
    throw new Error(
      'useSkillsBridge must be used inside SkillsBridgeProvider'
    )
  }

  return context
}
