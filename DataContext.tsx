import React, { createContext, useContext, useState } from 'react';
import { Client, Project, ProjectRequest, App } from '../types';

interface DataContextType {
  clients: Client[];
  setClients: React.Dispatch<React.SetStateAction<Client[]>>;
  projects: Project[];
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
  projectRequests: ProjectRequest[];
  apps: App[];
  setApps: React.Dispatch<React.SetStateAction<App[]>>;
  addProject: (project: Omit<Project, 'id'>) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  addProjectRequest: (request: Omit<ProjectRequest, 'id'>) => void;
  updateProjectRequest: (id: string, updates: Partial<ProjectRequest>) => void;
  convertProjectRequest: (requestId: string) => void;
  archiveProjectRequest: (requestId: string) => void;
}

export const DataContext = createContext<DataContextType | undefined>(undefined);

// Mock data - in a real app, this would come from an API
const mockClients: Client[] = [
  {
    id: '1',
    name: 'John Smith',
    email: 'client@example.com',
    company: 'Tech Innovations Inc.',
    status: 'active',
    subscriptionPlan: 'Enterprise',
    joinDate: '2024-01-15',
    lastActivity: '2024-12-15',
    notes: 'Key client with multiple ongoing projects. Very responsive and detail-oriented.',
    users: [
      { id: 'u1', name: 'John Smith', email: 'client@example.com' },
      { id: 'u2', name: 'Mike Wilson', email: 'mike@example.com' }
    ]
  },
  {
    id: '2',
    name: 'Sarah Johnson',
    email: 'client2@company.com',
    company: 'Global Solutions Ltd.',
    status: 'active',
    subscriptionPlan: 'Professional',
    joinDate: '2024-02-20',
    lastActivity: '2024-12-14',
    users: [
      { id: 'u3', name: 'Sarah Johnson', email: 'client2@company.com' }
    ]
  }
];

const mockProjects: Project[] = [
  {
    id: 'proj-1',
    title: 'E-commerce Platform Redesign',
    clientId: '1',
    status: 'in-progress',
    description: 'Complete redesign of the existing e-commerce platform with modern UI/UX and enhanced functionality.',
    startDate: '2024-11-01',
    lastUpdated: '2024-12-15',
    budget: 50000,
    currentSpend: 32000,
    team: ['u1', 'u4', 'u5'], // User IDs
    howToUse: '### Accessing the Staging Environment... etc.',
    milestones: [
      { id: 'm1', title: 'Design Mockups', status: 'completed', dueDate: '2024-11-15' },
      { id: 'm2', title: 'Frontend Development', status: 'in-progress', dueDate: '2024-12-20' },
      { id: 'm3', title: 'Backend Integration', status: 'pending', dueDate: '2025-01-10' },
    ],
    files: [],
    messages: []
  },
  {
    id: 'proj-2',
    title: 'Data Analytics Dashboard',
    clientId: '2',
    status: 'completed',
    description: 'Custom analytics dashboard for business intelligence and reporting.',
    startDate: '2024-09-15',
    lastUpdated: new Date().toISOString(),
    budget: 30000,
    currentSpend: 30000,
    team: ['u3', 'u6'],
    howToUse: '',
    milestones: [],
    files: [],
    messages: []
  }
];

const mockProjectRequests: ProjectRequest[] = [
  {
    id: 'req-1',
    clientId: '1',
    clientName: 'John Smith',
    title: 'Mobile App for E-commerce Platform',
    description: 'A native mobile app for both iOS and Android to complement the new web platform.',
    requirements: 'Push notifications, order tracking, and a streamlined checkout process.',
    requestDate: '2024-12-10',
    status: 'pending'
  },
  {
    id: 'req-2',
    clientId: '2',
    clientName: 'Sarah Johnson',
    title: 'Integration with Salesforce',
    description: 'Sync customer data and order information between our portal and Salesforce.',
    requirements: 'Real-time, two-way data synchronization. Handle custom fields.',
    requestDate: '2024-12-12',
    status: 'pending'
  }
];

const mockApps: App[] = [];

interface DataProviderProps {
  children: React.ReactNode;
}

export function DataProvider({ children }: DataProviderProps) {
  const [clients, setClients] = useState<Client[]>(mockClients);
  const [projects, setProjects] = useState<Project[]>(mockProjects);
  const [projectRequests, setProjectRequests] = useState<ProjectRequest[]>(mockProjectRequests);
  const [apps, setApps] = useState<App[]>(mockApps);

  const addProject = (project: Omit<Project, 'id'>) => {
    const newProject: Project = {
      id: `proj-${Date.now()}`,
      ...project,
      lastUpdated: new Date().toISOString(),
      budget: 0, // Initialize default values
      currentSpend: 0,
      team: [],
      howToUse: '',
    };
    setProjects(prev => [newProject, ...prev]);
  };

  const updateProject = (id: string, updates: Partial<Project>) => {
    setProjects(prev => prev.map(p => 
      p.id === id ? { ...p, ...updates, lastUpdated: new Date().toISOString() } : p
    ));
  };

  const addProjectRequest = (request: Omit<ProjectRequest, 'id'>) => {
    const newRequest: ProjectRequest = {
      id: `req-${Date.now()}`,
      ...request,
      requestDate: new Date().toISOString(),
    };
    setProjectRequests(prev => [newRequest, ...prev]);
  };

  const updateProjectRequest = (id: string, updates: Partial<ProjectRequest>) => {
    setProjectRequests(prev => prev.map(req => 
      req.id === id ? { ...req, ...updates } : req
    ));
  };

  const convertProjectRequest = (requestId: string) => {
    const request = projectRequests.find(req => req.id === requestId);
    if (request) {
      const newProject: Omit<Project, 'id' | 'lastUpdated' | 'budget' | 'currentSpend' | 'team' | 'howToUse'> = {
        clientId: request.clientId,
        title: request.title,
        description: request.description,
        status: 'pending',
        startDate: new Date().toISOString(),
        milestones: [],
        files: [],
        messages: []
      };
      addProject(newProject as any);
      setProjectRequests(prev => prev.map(req => 
        req.id === requestId ? { ...req, status: 'converted' } : req
      ));
    }
  };

  const archiveProjectRequest = (requestId: string) => {
    setProjectRequests(prev => prev.map(req => 
      req.id === requestId ? { ...req, status: 'archived' } : req
    ));
  };

  const value = {
    clients,
    setClients,
    projects,
    setProjects,
    projectRequests,
    apps,
    setApps,
    addProject,
    updateProject,
    addProjectRequest,
    updateProjectRequest,
    convertProjectRequest,
    archiveProjectRequest
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
