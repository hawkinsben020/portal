export interface Client {
  id: string;
  name: string;
  email: string;
  company: string;
  status: 'active' | 'banned';
  subscriptionPlan: string;
  joinDate: string;
  lastActivity: string;
  notes?: string;
  users: Array<{
    id: string;
    name: string;
    email: string;
  }>;
}

export interface Project {
  id: string;
  title: string;
  clientId: string;
  status: 'pending' | 'in-progress' | 'completed' | 'on-hold';
  description: string;
  startDate: string;
  lastUpdated: string;
  budget: number;
  currentSpend: number;
  team: string[]; // Array of user IDs
  howToUse?: string;
  milestones: Array<{
    id: string;
    title: string;
    status: 'pending' | 'in-progress' | 'completed';
    dueDate: string;
  }>;
  files: Array<{
    id: string;
    name: string;
    url: string;
    uploadDate: string;
    size: string;
  }>;
  messages: Array<{
    id: string;
    senderId: string;
    senderName: string;
    content: string;
    timestamp: string;
  }>;
}

export interface ProjectRequest {
  id: string;
  clientId: string;
  clientName: string;
  title: string;
  description: string;
  requirements: string;
  requestDate: string;
  status: 'pending' | 'converted' | 'archived';
}

export interface App {
  id: string;
  name: string;
  description: string;
  url: string;
  icon: string;
  usageLimit?: number;
  clientAccess: Array<{
    clientId: string;
    usageCount: number;
    unlimitedAccess: boolean;
  }>;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  status: 'active' | 'archived';
}

export interface Idea {
  id: string;
  title: string;
  content: string;
  status: 'active' | 'archived';
}
