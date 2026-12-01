const API_BASE_URL = "http://localhost:8080/api";

export async function getUsers() {
  const response = await fetch(`${API_BASE_URL}/users`);

  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }

  return response.json();
}

export async function createUser(user: {
  name: string;
  email: string;
  password: string;
  profilePhoto?: string;
  bio?: string;
  location?: string;
  availability?: string;
  joinDate?: string;
  status?: string;

  
}) { 
    console.log("Sending user to backend:", user); 
  const response = await fetch(`${API_BASE_URL}/users`, {

    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(user),
  });

 // if (!response.ok) {
  //  throw new Error("Failed to create user");
 // }
 if (!response.ok) {
  const errorText = await response.text();
  console.error("Backend error:", response.status, errorText);
  throw new Error("Failed to create user");
}

  return response.json();
}
export async function loginUser(email: string, password: string) {
  const response = await fetch(`${API_BASE_URL}/users/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
      password,
    }),
  });

  if (!response.ok) {
    throw new Error("Invalid email or password");
  }

  return response.json();
}
// ==================== SKILLS API ====================

export const addSkill = async (skill: {
  user: {
    userId: number;
  };
  skillName: string;
  category: string;
  description: string;
  level: string;
  type: string;
}) => {
  const response = await fetch(`${API_BASE_URL}/skills`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(skill),
  });

  if (!response.ok) {
    throw new Error("Failed to add skill");
  }

  return response.json();
};

export const getAllSkills = async (): Promise<any[]> => {
  const response = await fetch(`${API_BASE_URL}/skills`);

  if (!response.ok) {
    throw new Error("Failed to fetch skills");
  }

  return response.json();
};

export const getSkillsByUser = async (userId: number) => {
  const response = await fetch(`${API_BASE_URL}/skills/user/${userId}`);

  if (!response.ok) {
    throw new Error("Failed to fetch user skills");
  }

  return response.json();
};

export const deleteSkill = async (skillId: number) => {
  const response = await fetch(`${API_BASE_URL}/skills/${skillId}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete skill");
  }
};
export interface BackendSkill {
  skillId: number;
  user: {
    userId: number;
    name: string;
    email: string;
  };
  skillName: string;
  category: string;
  description: string;
  level: string;
  type: string;
}
// ==================== SWAP REQUESTS API ====================
export const getSwapRequestsByUser = async (
  userId: number
): Promise<any[]> => {
  const response = await fetch(
    `${API_BASE_URL}/swap-requests/user/${userId}`
  )

  if (!response.ok) {
    throw new Error("Failed to fetch swap requests")
  }

  return response.json()
}
export const createSwapRequest = async (request: {
  sender: { userId: number };
  receiver: { userId: number };
  skill: { skillId: number };
  status?: string;
}) => {
  const response = await fetch(`${API_BASE_URL}/swap-requests`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error("Failed to create swap request");
  }

  return response.json();
};

export const getSentSwapRequests = async (userId: number) => {
  const response = await fetch(
    `${API_BASE_URL}/swap-requests/sent/${userId}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch sent swap requests");
  }

  return response.json();
};

export const getReceivedSwapRequests = async (userId: number) => {
  const response = await fetch(
    `${API_BASE_URL}/swap-requests/received/${userId}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch received swap requests");
  }

  return response.json();
};

export const updateSwapRequestStatus = async (
  requestId: number,
  status: string
) => {
  const response = await fetch(
    `${API_BASE_URL}/swap-requests/${requestId}/status?status=${status}`,
    {
      method: "PUT",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to update swap request");
  }

  return response.json();
};
export const createSession = async (session: {
  user: { userId: number };
  partner: { userId: number };
  skill: string;
  sessionDate: string;
  sessionTime: string;
  status: string;
  platform: string;
  type: string;
  meetingLink: string;
}) => {
  const response = await fetch(`${API_BASE_URL}/sessions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(session),
  });

  if (!response.ok) {
    throw new Error("Failed to create session");
  }

  return response.json();
};

export const getAllSessions = async () => {
  const response = await fetch(`${API_BASE_URL}/sessions`);

  if (!response.ok) {
    throw new Error("Failed to fetch sessions");
  }

  return response.json();
};

export const getSessionsByUser = async (userId: number) => {
  const response = await fetch(`${API_BASE_URL}/sessions/user/${userId}`);

  if (!response.ok) {
    throw new Error("Failed to fetch user sessions");
  }

  return response.json();
};
export const getSessionsByPartner = async (userId: number) => {
  const response = await fetch(
    `${API_BASE_URL}/sessions/partner/${userId}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch partner sessions");
  }

  return response.json();
};

export const getCompletedSessionsByUser = async (userId: number) => {
  const response = await fetch(
    `${API_BASE_URL}/sessions/completed/user/${userId}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch completed sessions");
  }

  return response.json();
};

export const updateSessionStatus = async (
  sessionId: number,
  status: string
) => {
  const response = await fetch(
    `${API_BASE_URL}/sessions/${sessionId}/status?status=${status}`,
    {
      method: "PUT",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to update session");
  }

  return response.json();
};

export const deleteSession = async (sessionId: number) => {
  const response = await fetch(`${API_BASE_URL}/sessions/${sessionId}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete session");
  }
};


export const getNotificationsByUser = async (userId: number) => {
  const response = await fetch(
    `${API_BASE_URL}/notifications/user/${userId}`
  );

  if (!response.ok) {
  throw new Error(
    `Failed to fetch notifications: ${response.status} ${response.statusText}`
  );
}

  return response.json();
};

// ==================== MESSAGES API ====================

export const sendMessage = async (
  senderId: number,
  receiverId: number,
  message: string
) => {
  const response = await fetch(
    `${API_BASE_URL}/messages?senderId=${senderId}&receiverId=${receiverId}&message=${encodeURIComponent(message)}`,
    {
      method: "POST",
    }
  );

  if (!response.ok) {
  const errorText = await response.text()
  console.error('Backend send message error:', errorText)
  throw new Error('Failed to send message')
}

  return response.json();
};

export const getConversation = async (
  user1: number,
  user2: number
) => {
  const response = await fetch(
    `${API_BASE_URL}/messages/conversation?user1=${user1}&user2=${user2}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch conversation");
  }

  return response.json();
};


// ==================== RESOURCES API ====================

import type { Resource } from '../types';

export const getApprovedResources = async (): Promise<Resource[]> => {
  const response = await fetch(`${API_BASE_URL}/resources`);

  if (!response.ok) {
    throw new Error("Failed to fetch resources");
  }

  return response.json();
};

export const getResourcesByUser = async (
  userId: number
): Promise<Resource[]> => {
  const response = await fetch(
    `${API_BASE_URL}/resources/user/${userId}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch user resources");
  }

  return response.json();
};

export const createResource = async (resource: {
  title: string;
  description: string;
  url: string;
  type: 'YouTube' | 'Website';
  category: string;
  user: { userId: number };
}): Promise<Resource> => {
  const response = await fetch(`${API_BASE_URL}/resources`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(resource),
  });

  if (!response.ok) {
    throw new Error("Failed to create resource");
  }

  return response.json();
};

export const updateResourceStatus = async (
  resourceId: number,
  status: string
): Promise<Resource> => {
  const response = await fetch(
    `${API_BASE_URL}/resources/${resourceId}/status?status=${encodeURIComponent(status)}`,
    { method: "PUT" }
  );

  if (!response.ok) {
    throw new Error("Failed to update resource status");
  }

  return response.json();
};

export const deleteResource = async (resourceId: number) => {
  const response = await fetch(
    `${API_BASE_URL}/resources/${resourceId}`,
    { method: "DELETE" }
  );

  if (!response.ok) {
    throw new Error("Failed to delete resource");
  }
};

export const getUnreadMessageCount = async (receiverId: number) => {
  const response = await fetch(
    `${API_BASE_URL}/messages/unread-count?receiverId=${receiverId}`
  )

  if (!response.ok) {
    throw new Error('Failed to fetch unread message count')
  }

  return response.json()
}

export const getUnreadCountFromSender = async (
  receiverId: number,
  senderId: number
) => {
  const response = await fetch(
    `${API_BASE_URL}/messages/unread-count-from-sender?receiverId=${receiverId}&senderId=${senderId}`
  )

  if (!response.ok) {
    throw new Error('Failed to fetch unread count from sender')
  }

  return response.json()
}

export const markMessagesAsRead = async (
  receiverId: number,
  senderId: number
) => {
  const response = await fetch(
    `${API_BASE_URL}/messages/read?receiverId=${receiverId}&senderId=${senderId}`,
    {
      method: 'PUT',
    }
  )

  if (!response.ok) {
    throw new Error('Failed to mark messages as read')
  }
}
