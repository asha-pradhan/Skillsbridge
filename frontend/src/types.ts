export type Page =
  | 'landing' | 'login'
  | 'dashboard' | 'explore' | 'matches' | 'swaps' | 'chat' | 'sessions'
  | 'resources' | 'metro' | 'skillcards'
  | 'notifications' | 'profile' | 'admin'

export type NavFn = (page: Page, data?: any) => void

export interface MockUser {
  id: string
  name: string
  handle: string
  station: string
  stationIndex: number
  teaches: string
  learns: string
  rating: number
  sessionsCompleted: number
}

export interface MockSkill {
  id: string
  name: string
  category: string
  teacher: MockUser
  level: string
  rating: number
  reviews: number
  availability: string
  languages: string[]
  description: string
}

export interface MockSwap {
  id: string
  direction: 'incoming' | 'outgoing'
  user: MockUser
  teaches: string
  wants: string
  status: 'pending' | 'accepted' | 'completed'
  date: string
  message: string
}

export interface MockSession {
  id: string
  skill: string
  partner:  {id: string 
             name: string}
  date: string
  time: string
  status: 'upcoming' | 'completed'
  platform: string
  type: 'learning' | 'teaching'
  meetingLink: string
}

export interface MockMessage {
  id: string
  from: string
  text: string
  time: string
  isMine: boolean
}

export interface MockConversation {
  id: string
  user: Pick<MockUser, 'id' | 'name'>
  lastMessage: string
  time: string
  unread: number
  messages: MockMessage[]
}

export interface MockNotification {
  id: string
  type: 'match' | 'swap' | 'session' | 'journey' | 'skillcard' 
  message: string
  time: string
  read: boolean
  icon: string
}


export interface MockResource {
  id: string
  title: string
  category: string
  type: string
  author: string
  savedBy: number
  readTime: string
  saved: boolean
}

export interface MockSkillCard {
  id: string
  skill: string
  completedDate: string
  station: string
  stationIndex: number
  level: string
  category: string
}

export interface Station {
  name: string
  icon: string
  status: 'completed' | 'current' | 'locked'
  date?: string
  skills?: string[]
}

export interface Resource {
  resourceId: number
  title: string
  description: string
  url: string
  type: 'YouTube' | 'Website'
  category: string
  status: 'PENDING' | 'APPROVED' | 'REJECTED'
  user: {
    userId: number
    name: string
    email: string
  }
}
