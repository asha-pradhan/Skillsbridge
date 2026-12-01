import type {
  MockUser,
  MockSkill,
  MockSwap,
  MockSession,
  MockConversation,
  MockNotification,
  MockResource,
  MockSkillCard,
  Station,
} from '../types'

/* =========================================================
   CURRENT USER
   ========================================================= */

export const currentUser = {
  id: '1',
  name: 'Asha Pradhan',
  handle: '@ashapradhan',
  station: 'Traveller',
  stationIndex: 3,

  teaches: 'Java',
  learns: 'UI/UX Design',

  rating: 4.8,
  sessionsCompleted: 12,

  skillsTaught: 18,
  skillsLearning: 12,
  swapsCompleted: 24,

  joinDate: 'Jan 2025',

  bio: 'Passionate about technology and helping others learn. Currently exploring UI/UX Design.',

  skillsTeach: [
    'Java',
    'Object-Oriented Programming',
  ],

  skillsLearn: [
    'UI/UX Design',
    'Figma',
    'Python Programming',
  ],
}

/* =========================================================
   METRO JOURNEY STATIONS
   ========================================================= */

export const stations: Station[] = [
  {
    name: 'Registration',
    icon: '👤',
    status: 'completed',
    date: 'Sep 2026',
    skills: ['Profile Setup'],
  },
  {
    name: 'Explorer',
    icon: '🔍',
    status: 'completed',
    date: 'Oct 2026',
    skills: ['Java'],
  },
  {
    name: 'Connector',
    icon: '🤝',
    status: 'completed',
    date: 'Nov 2026',
    skills: ['Java', 'Object-Oriented Programming'],
  },
  {
    name: 'Traveller',
    icon: '🚇',
    status: 'current',
    date: 'Nov 2026',
    skills: ['Java'],
  },
  {
    name: 'Guide',
    icon: '📖',
    status: 'locked',
    skills: ['3 skills required'],
  },
  {
    name: 'Collaborator',
    icon: '⭐',
    status: 'locked',
    skills: ['5 skills required'],
  },
  {
    name: 'Mentor',
    icon: '🎓',
    status: 'locked',
    skills: ['8 skills required'],
  },
  {
    name: 'Expert',
    icon: '👑',
    status: 'locked',
    skills: ['12 skills required'],
  },
]

/* =========================================================
   USERS
   ========================================================= */

export const users: MockUser[] = [
  {
    id: '2',
    name: 'Neha Verma',
    handle: '@nehaverma',
    station: 'Guide',
    stationIndex: 4,
    teaches: 'UI/UX Design',
    learns: 'Python Programming',
    rating: 4.9,
    sessionsCompleted: 34,
  },

  {
    id: '3',
    name: 'Rahul Sharma',
    handle: '@rahulsharma',
    station: 'Connector',
    stationIndex: 2,
    teaches: 'Excel Basics',
    learns: 'Data Analysis',
    rating: 4.6,
    sessionsCompleted: 8,
  },

  {
    id: '4',
    name: 'Priya Singh',
    handle: '@priyasingh',
    station: 'Explorer',
    stationIndex: 1,
    teaches: 'Digital Marketing',
    learns: 'Content Writing',
    rating: 4.6,
    sessionsCompleted: 6,
  },

  {
    id: '5',
    name: 'Aryan Mehta',
    handle: '@aryanmehta',
    station: 'Traveller',
    stationIndex: 3,
    teaches: 'Python Programming',
    learns: 'Web Development',
    rating: 4.7,
    sessionsCompleted: 15,
  },

  {
    id: '6',
    name: 'Sneha Roy',
    handle: '@sneharoy',
    station: 'Guide',
    stationIndex: 4,
    teaches: 'Content Writing',
    learns: 'Figma',
    rating: 4.8,
    sessionsCompleted: 21,
  },

  {
    id: '7',
    name: 'Vikram Das',
    handle: '@vikramdas',
    station: 'Collaborator',
    stationIndex: 5,
    teaches: 'Data Analysis',
    learns: 'Public Speaking',
    rating: 4.7,
    sessionsCompleted: 28,
  },
]

/* =========================================================
   SKILLS
   ========================================================= */

export const skills: MockSkill[] = [
  {
    id: '1',
    name: 'UI/UX Design',
    category: 'Design',
    teacher: users[0],
    level: 'Advanced',
    rating: 4.9,
    reviews: 138,
    availability: 'Evenings',
    languages: ['English', 'Hindi'],
    description:
      'Learn modern interface design, user experience principles, wireframing and prototyping.',
  },

  {
    id: '2',
    name: 'Figma',
    category: 'Design',
    teacher: users[0],
    level: 'Advanced',
    rating: 4.9,
    reviews: 87,
    availability: 'Weekends',
    languages: ['English'],
    description:
      'Learn interface design and interactive prototyping using Figma.',
  },

  {
    id: '3',
    name: 'Excel Basics',
    category: 'Business',
    teacher: users[1],
    level: 'Intermediate',
    rating: 4.6,
    reviews: 42,
    availability: 'Weekends',
    languages: ['English'],
    description:
      'Learn spreadsheets, formulas and basic data handling using Excel.',
  },

  {
    id: '4',
    name: 'Data Analysis',
    category: 'Tech',
    teacher: users[1],
    level: 'Intermediate',
    rating: 4.7,
    reviews: 54,
    availability: 'Weekends',
    languages: ['English', 'Hindi'],
    description:
      'Learn basic techniques for analyzing and understanding structured data.',
  },

  {
    id: '5',
    name: 'Digital Marketing',
    category: 'Marketing',
    teacher: users[2],
    level: 'Intermediate',
    rating: 4.6,
    reviews: 63,
    availability: 'Evenings',
    languages: ['English'],
    description:
      'Learn social media, digital marketing fundamentals and online promotion.',
  },

  {
    id: '6',
    name: 'Content Writing',
    category: 'Creative',
    teacher: users[2],
    level: 'Advanced',
    rating: 4.8,
    reviews: 78,
    availability: 'Flexible',
    languages: ['English'],
    description:
      'Improve writing skills for blogs, articles and digital content.',
  },

  {
    id: '7',
    name: 'Python Programming',
    category: 'Tech',
    teacher: users[3],
    level: 'Advanced',
    rating: 4.7,
    reviews: 91,
    availability: 'Weekends',
    languages: ['English', 'Hindi'],
    description:
      'Learn Python programming from fundamentals to practical projects.',
  },

  {
    id: '8',
    name: 'Web Development',
    category: 'Tech',
    teacher: users[3],
    level: 'Intermediate',
    rating: 4.7,
    reviews: 64,
    availability: 'Evenings',
    languages: ['English'],
    description:
      'Learn the fundamentals of building modern websites and web applications.',
  },

  {
    id: '9',
    name: 'Public Speaking',
    category: 'Communication',
    teacher: users[5],
    level: 'Intermediate',
    rating: 4.7,
    reviews: 55,
    availability: 'Weekends',
    languages: ['English', 'Hindi'],
    description:
      'Build confidence and improve presentation and communication skills.',
  },
]

/* =========================================================
   SWAP REQUESTS
   ========================================================= */

export const swapRequests: MockSwap[] = [
  {
    id: '1',
    direction: 'incoming',
    user: users[0],
    teaches: 'UI/UX Design',
    wants: 'Java',
    status: 'pending',
    date: '14 May 2025',
    message:
      'Hi Asha! I would love to learn Java from you. I can teach UI/UX Design in exchange.',
  },

  {
    id: '2',
    direction: 'incoming',
    user: users[1],
    teaches: 'Excel Basics',
    wants: 'Java',
    status: 'pending',
    date: '13 May 2025',
    message:
      'I can teach Excel Basics and would love to learn Java from you.',
  },

  {
    id: '3',
    direction: 'outgoing',
    user: users[0],
    teaches: 'Java',
    wants: 'UI/UX Design',
    status: 'accepted',
    date: '10 May 2025',
    message:
      'I would love to learn UI/UX Design in exchange for Java.',
  },

  {
    id: '4',
    direction: 'outgoing',
    user: users[3],
    teaches: 'Java',
    wants: 'Python Programming',
    status: 'accepted',
    date: '8 May 2025',
    message:
      'Your Python skills look interesting. I would love to exchange skills.',
  },

  {
    id: '5',
    direction: 'outgoing',
    user: users[5],
    teaches: 'Java',
    wants: 'Data Analysis',
    status: 'completed',
    date: '1 May 2025',
    message:
      'Completed our skill exchange. It was a great learning experience!',
  },

  {
    id: '6',
    direction: 'incoming',
    user: users[2],
    teaches: 'Digital Marketing',
    wants: 'Java',
    status: 'completed',
    date: '20 Apr 2025',
    message:
      'Thanks for the great sessions Asha!',
  },
]

/* =========================================================
   SESSIONS
   ========================================================= */

export const sessions: MockSession[] = [
  {
    id: '1',
    skill: 'UI/UX Design',
    partner: users[0],
    date: '16 May 2025',
    time: '7:00 PM',
    status: 'upcoming',
    platform: 'Google Meet',
    meetingLink: '',
    type: 'learning',
  },

  {
    id: '2',
    skill: 'Python Programming',
    partner: users[3],
    date: '18 May 2025',
    time: '6:00 PM',
    status: 'upcoming',
    platform: 'Google Meet',
    meetingLink: '',
    type: 'learning',
  },

  {
    id: '3',
    skill: 'Java',
    partner: users[1],
    date: '10 May 2025',
    time: '5:00 PM',
    status: 'completed',
    platform: 'Google Meet',
    meetingLink: '',
    type: 'teaching',
  },

  {
    id: '4',
    skill: 'UI/UX Design',
    partner: users[0],
    date: '8 May 2025',
    time: '7:00 PM',
    status: 'completed',
    platform: 'Google Meet',
    type: 'learning',
    meetingLink: ''
  },

  {
    id: '5',
    skill: 'Data Analysis',
    partner: users[5],
    date: '1 May 2025',
    time: '6:30 PM',
    status: 'completed',
    platform: 'Google Meet',
    type: 'teaching',
    meetingLink: ''
  },
]

/* =========================================================
   CONVERSATIONS
   ========================================================= */

export const conversations: MockConversation[] = [
  {
    id: '1',
    user: users[0],
    lastMessage: 'See you tomorrow at 7 PM!',
    time: '10:35 AM',
    unread: 2,

    messages: [
      {
        id: '1',
        from: 'Neha Verma',
        text: 'Hi Asha! Ready to start learning?',
        time: '10:30 AM',
        isMine: false,
      },

      {
        id: '2',
        from: 'me',
        text: 'Yes! When are you available for a session?',
        time: '10:32 AM',
        isMine: true,
      },

      {
        id: '3',
        from: 'Neha Verma',
        text: 'How about tomorrow 7 PM? I can share my screen for the demo.',
        time: '10:33 AM',
        isMine: false,
      },

      {
        id: '4',
        from: 'me',
        text: 'Tomorrow 7 PM works great for me!',
        time: '10:34 AM',
        isMine: true,
      },

      {
        id: '5',
        from: 'Neha Verma',
        text: 'Perfect! See you tomorrow at 7 PM!',
        time: '10:35 AM',
        isMine: false,
      },
    ],
  },

  {
    id: '2',
    user: users[3],
    lastMessage: "I'll send the Python resources tonight",
    time: 'Yesterday',
    unread: 0,

    messages: [
      {
        id: '1',
        from: 'Aryan Mehta',
        text: 'Hey! When would you like to start our Python sessions?',
        time: '2:00 PM',
        isMine: false,
      },

      {
        id: '2',
        from: 'me',
        text: 'Maybe next week? This week is a bit packed for me.',
        time: '2:05 PM',
        isMine: true,
      },

      {
        id: '3',
        from: 'Aryan Mehta',
        text: "No worries! I'll send the Python resources tonight so you can get a head start.",
        time: '2:10 PM',
        isMine: false,
      },
    ],
  },

  {
    id: '3',
    user: users[1],
    lastMessage: 'Thanks for the session!',
    time: 'Mon',
    unread: 0,

    messages: [
      {
        id: '1',
        from: 'Rahul Sharma',
        text: 'Great session today! You picked up the concepts so fast!',
        time: '6:00 PM',
        isMine: false,
      },

      {
        id: '2',
        from: 'me',
        text: 'Thank you Rahul! You picked up the concepts so fast!',
        time: '6:02 PM',
        isMine: true,
      },

      {
        id: '3',
        from: 'Rahul Sharma',
        text: 'Thanks for the session!',
        time: '6:03 PM',
        isMine: false,
      },
    ],
  },
]

/* =========================================================
   NOTIFICATIONS
   ========================================================= */

export const notifications: MockNotification[] = []


/* =========================================================
   RESOURCES
   ========================================================= */

export const resources: MockResource[] = [
  {
    id: '1',
    title: 'The Design Thinking Playbook',
    category: 'Design',
    type: 'Article',
    author: 'Neha Verma',
    savedBy: 142,
    readTime: '8 min',
    saved: false,
  },

  {
    id: '2',
    title: 'Python for Beginners: Complete Guide',
    category: 'Tech',
    type: 'Tutorial',
    author: 'Aryan Mehta',
    savedBy: 89,
    readTime: '25 min',
    saved: true,
  },

  {
    id: '3',
    title: 'Excel Basics and Useful Formulas',
    category: 'Business',
    type: 'Cheatsheet',
    author: 'Rahul Sharma',
    savedBy: 67,
    readTime: '12 min',
    saved: false,
  },

  {
    id: '4',
    title: 'Digital Marketing 101',
    category: 'Marketing',
    type: 'Article',
    author: 'Priya Singh',
    savedBy: 103,
    readTime: '10 min',
    saved: false,
  },

  {
    id: '5',
    title: 'Data Analysis Fundamentals',
    category: 'Tech',
    type: 'Tutorial',
    author: 'Vikram Das',
    savedBy: 156,
    readTime: '20 min',
    saved: true,
  },

  {
    id: '6',
    title: 'Content Writing for Digital Platforms',
    category: 'Creative',
    type: 'Guide',
    author: 'Sneha Roy',
    savedBy: 78,
    readTime: '15 min',
    saved: false,
  },

  {
    id: '7',
    title: 'Figma Components Best Practices',
    category: 'Design',
    type: 'Guide',
    author: 'Neha Verma',
    savedBy: 91,
    readTime: '18 min',
    saved: true,
  },

  {
    id: '8',
    title: 'Data Analysis with Practical Examples',
    category: 'Tech',
    type: 'Tutorial',
    author: 'Vikram Das',
    savedBy: 63,
    readTime: '30 min',
    saved: false,
  },
]

/* =========================================================
   SKILL CARDS
   ========================================================= */

export const skillCards: MockSkillCard[] = [
  {
    id: '1',
    skill: 'Java',
    completedDate: '16 May 2025',
    station: 'Traveller',
    stationIndex: 3,
    level: 'Intermediate',
    category: 'Tech',
  },

  {
    id: '2',
    skill: 'Excel Basics',
    completedDate: '10 Apr 2025',
    station: 'Connector',
    stationIndex: 2,
    level: 'Beginner',
    category: 'Business',
  },

  {
    id: '3',
    skill: 'UI/UX Design',
    completedDate: '22 Mar 2025',
    station: 'Explorer',
    stationIndex: 1,
    level: 'Beginner',
    category: 'Design',
  },
]