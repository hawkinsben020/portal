import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FolderOpen, 
  Plus, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  ArrowRight,
  X,
  Send,
  TrendingUp,
  Check,
  FileText
} from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';

export default function ClientDashboard() {
  const { projects, clients, addProjectRequest } = useData();
  const { user } = useAuth();
  const [showNewProjectModal, setShowNewProjectModal] = useState(false);
  const [projectTitle, setProjectTitle] = useState('');
  const [projectDescription, setProjectDescription] = useState('');
  const [projectRequirements, setProjectRequirements] = useState('');
  const [requestSent, setRequestSent] = useState(false);

  const userClient = clients.find(c => c.id === user?.clientId);
  const userProjects = projects.filter(p => p.clientId === user?.clientId);

  const getStatusProps = (status: string) => {
    switch (status) {
      case 'completed':
        return { icon: CheckCircle2, color: 'text-green-500 dark:text-green-400', bgColor: 'bg-green-100 dark:bg-green-900/50', textColor: 'text-green-800 dark:text-green-300' };
      case 'in-progress':
        return { icon: Clock, color: 'text-blue-500 dark:text-blue-400', bgColor: 'bg-blue-100 dark:bg-blue-900/50', textColor: 'text-blue-800 dark:text-blue-300' };
      case 'on-hold':
        return { icon: AlertCircle, color: 'text-yellow-500 dark:text-yellow-400', bgColor: 'bg-yellow-100 dark:bg-yellow-900/50', textColor: 'text-yellow-800 dark:text-yellow-300' };
      default:
        return { icon: Calendar, color: 'text-gray-500 dark:text-gray-400', bgColor: 'bg-gray-100 dark:bg-gray-700', textColor: 'text-gray-800 dark:text-gray-300' };
    }
  };

  const handleNewProjectRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (projectTitle && projectDescription && userClient) {
      addProjectRequest({
        clientId: userClient.id,
        clientName: userClient.company,
        title: projectTitle,
        description: projectDescription,
        requirements: projectRequirements,
        requestDate: new Date().toISOString().split('T')[0],
        status: 'pending'
      });
      
      setRequestSent(true);
      setTimeout(() => {
        setShowNewProjectModal(false);
        setRequestSent(false);
        setProjectTitle('');
        setProjectDescription('');
        setProjectRequirements('');
      }, 2000);
    }
  };

  const stats = [
    { name: 'Active Projects', value: userProjects.filter(p => p.status === 'in-progress').length, icon: TrendingUp, color: 'text-blue-600 dark:text-blue-400', bgColor: 'bg-blue-100 dark:bg-blue-900/50' },
    { name: 'Completed Projects', value: userProjects.filter(p => p.status === 'completed').length, icon: Check, color: 'text-green-600 dark:text-green-400', bgColor: 'bg-green-100 dark:bg-green-900/50' },
    { name: 'Total Projects', value: userProjects.length, icon: FolderOpen, color: 'text-purple-600 dark:text-purple-400', bgColor: 'bg-purple-100 dark:bg-purple-900/50' },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Welcome back, {user?.name}</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            {userClient?.company} • <span className="font-medium text-purple-600 dark:text-purple-400">{userClient?.subscriptionPlan} Plan</span>
          </p>
        </div>
        <button
          onClick={() => setShowNewProjectModal(true)}
          className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 font-semibold"
        >
          <Plus className="h-5 w-5 mr-2" />
          Request New Project
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white dark:bg-gray-800/80 rounded-2xl border border-gray-200/80 dark:border-gray-700/80 p-6 shadow-sm hover:shadow-blue-500/10 hover:shadow-lg transition-all duration-300">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{stat.name}</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Projects List */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">Recent Projects</h2>
          <Link to="/projects" className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 font-semibold text-sm flex items-center gap-1">
            View All <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {userProjects.length === 0 ? (
          <div className="text-center py-16 bg-gray-50 dark:bg-gray-800/50 rounded-2xl border-2 border-dashed border-gray-300 dark:border-gray-700">
            <FolderOpen className="h-12 w-12 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">No Projects Initiated</h3>
            <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto mb-6">Your projects will appear here once you create them. Get started by requesting your first project.</p>
            <button
              onClick={() => setShowNewProjectModal(true)}
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl shadow-md hover:shadow-lg transition-all duration-200 font-semibold"
            >
              <Plus className="h-5 w-5 mr-2" />
              Request First Project
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {userProjects.slice(0, 3).map((project) => {
              const statusProps = getStatusProps(project.status);
              const Icon = statusProps.icon;
              const progress = project.milestones.length > 0 
                ? (project.milestones.filter(m => m.status === 'completed').length / project.milestones.length) * 100
                : 0;

              return (
                <Link
                  key={project.id}
                  to={`/projects/${project.id}`}
                  className="group bg-white dark:bg-gray-800/80 rounded-2xl border border-gray-200/80 dark:border-gray-700/80 p-5 hover:shadow-md hover:border-blue-500/30 dark:hover:border-blue-500/50 transition-all duration-300 block"
                >
                  <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
                    <div className="flex-grow">
                      <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
                        {project.title}
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">
                        {project.description}
                      </p>
                    </div>
                    <div className="flex items-center gap-4 flex-shrink-0">
                      <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold ${statusProps.bgColor} ${statusProps.textColor}`}>
                        <Icon className={`h-4 w-4 ${statusProps.color}`} />
                        {project.status.charAt(0).toUpperCase() + project.status.slice(1).replace('-', ' ')}
                      </span>
                      <span className="text-xs text-gray-400 dark:text-gray-500 hidden md:block">
                        Updated {new Date(project.lastUpdated).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  {project.milestones.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700/80">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-medium text-gray-600 dark:text-gray-400">Progress</span>
                        <span className="text-xs font-bold text-gray-800 dark:text-white">{Math.round(progress)}%</span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${progress}%` }}
                        ></div>
                      </div>
                    </div>
                  )}
                </Link>
              );
            })}
          </div>
        )}
      </div>

      {/* New Project Request Modal */}
      {showNewProjectModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Request a New Project</h3>
              <button onClick={() => setShowNewProjectModal(false)} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-400 dark:text-gray-500">
                <X className="h-5 w-5" />
              </button>
            </div>
            
            {requestSent ? (
              <div className="flex flex-col items-center justify-center p-12 text-center">
                <div className="p-3 bg-gradient-to-br from-green-500 to-green-600 rounded-full w-16 h-16 mb-6 flex items-center justify-center shadow-lg">
                  <Send className="h-8 w-8 text-white" />
                </div>
                <h4 className="text-xl font-semibold text-gray-900 dark:text-white">Request Sent Successfully</h4>
                <p className="text-gray-500 dark:text-gray-400 mt-2">We have received your project request and will get back to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleNewProjectRequest} className="p-6 space-y-4 overflow-y-auto">
                <div>
                  <label htmlFor="project-title" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Project Title</label>
                  <input
                    type="text" id="project-title" required value={projectTitle} onChange={(e) => setProjectTitle(e.target.value)}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400"
                    placeholder="e.g., New Marketing Website"
                  />
                </div>
                <div>
                  <label htmlFor="project-description" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Core Objectives</label>
                  <textarea
                    id="project-description" required rows={4} value={projectDescription} onChange={(e) => setProjectDescription(e.target.value)}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400"
                    placeholder="Briefly describe the main goals of this project."
                  />
                </div>
                <div>
                  <label htmlFor="project-requirements" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Specific Requirements (Optional)</label>
                  <textarea
                    id="project-requirements" rows={4} value={projectRequirements} onChange={(e) => setProjectRequirements(e.target.value)}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400"
                    placeholder="List any key deliverables, technical specs, or deadlines."
                  />
                </div>
                <div className="flex items-center justify-end space-x-3 pt-4">
                  <button type="button" onClick={() => setShowNewProjectModal(false)}
                    className="px-5 py-2.5 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-200 dark:hover:bg-gray-500 font-semibold text-sm transition-colors">
                    Cancel
                  </button>
                  <button type="submit"
                    className="inline-flex items-center px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow-sm font-semibold text-sm transition-colors">
                    <Send className="h-4 w-4 mr-2" />
                    Submit Request
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}