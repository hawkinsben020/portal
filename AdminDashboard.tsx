import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, 
  FolderOpen, 
  Clock, 
  CheckCircle2,
  ArrowRight,
  Calendar,
  Briefcase,
  FileText,
  Bell
} from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';

export default function AdminDashboard() {
  const { clients, projects, projectRequests } = useData();
  const { user } = useAuth();

  const activeClients = clients.filter(c => c.status === 'active').length;
  const activeProjects = projects.filter(p => p.status === 'in-progress').length;
  const pendingRequests = projectRequests.filter(r => r.status === 'pending').length;
  const completedProjectsThisMonth = projects.filter(p => {
    const completedDate = new Date(p.lastUpdated);
    const today = new Date();
    return p.status === 'completed' && 
           completedDate.getMonth() === today.getMonth() && 
           completedDate.getFullYear() === today.getFullYear();
  }).length;

  const recentProjects = [...projects]
    .sort((a, b) => new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime())
    .slice(0, 4);

  const recentRequests = [...projectRequests]
    .filter(r => r.status === 'pending')
    .sort((a, b) => new Date(b.requestDate).getTime() - new Date(a.requestDate).getTime())
    .slice(0, 3);

  const stats = [
    { name: 'Active Clients', value: activeClients, icon: Users, color: 'blue' },
    { name: 'Active Projects', value: activeProjects, icon: Briefcase, color: 'green' },
    { name: 'Pending Requests', value: pendingRequests, icon: Clock, color: 'yellow' },
    { name: 'Completed This Month', value: completedProjectsThisMonth, icon: CheckCircle2, color: 'purple' },
  ];

  const getStatusProps = (status: string) => {
    switch (status) {
      case 'completed':
        return { bgColor: 'bg-green-100 dark:bg-green-900/50', textColor: 'text-green-800 dark:text-green-300' };
      case 'in-progress':
        return { bgColor: 'bg-blue-100 dark:bg-blue-900/50', textColor: 'text-blue-800 dark:text-blue-300' };
      case 'on-hold':
        return { bgColor: 'bg-yellow-100 dark:bg-yellow-900/50', textColor: 'text-yellow-800 dark:text-yellow-300' };
      default:
        return { bgColor: 'bg-gray-100 dark:bg-gray-700', textColor: 'text-gray-800 dark:text-gray-300' };
    }
  };
  
  const statColorClasses: { [key: string]: { gradient: string; text: string; shadow: string; } } = {
    blue: { gradient: 'from-blue-500 to-blue-600', text: 'text-blue-600 dark:text-blue-400', shadow: 'shadow-blue-500/30' },
    green: { gradient: 'from-green-500 to-green-600', text: 'text-green-600 dark:text-green-400', shadow: 'shadow-green-500/30' },
    yellow: { gradient: 'from-yellow-500 to-yellow-600', text: 'text-yellow-600 dark:text-yellow-400', shadow: 'shadow-yellow-500/30' },
    purple: { gradient: 'from-purple-500 to-purple-600', text: 'text-purple-600 dark:text-purple-400', shadow: 'shadow-purple-500/30' },
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Admin Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Overview of your platform's activity and performance.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
            <Calendar className="h-4 w-4 mr-2" />
            {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const colors = statColorClasses[stat.color];
          return (
            <div key={stat.name} className={`bg-white dark:bg-gray-800/80 rounded-2xl border border-gray-200/80 dark:border-gray-700/80 p-6 shadow-sm hover:shadow-lg hover:${colors.shadow} transition-all duration-300`}>
              <div className="flex items-center justify-between">
                <div className={`p-3 rounded-xl bg-gradient-to-br ${colors.gradient} shadow-md`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
              </div>
              <div className="mt-4">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{stat.name}</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white mt-1">{stat.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Project Requests */}
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-white dark:bg-gray-800/80 rounded-2xl border border-gray-200/80 dark:border-gray-700/80 shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Project Requests</h2>
              {pendingRequests > 0 && (
                <span className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300 text-xs font-bold px-2.5 py-1 rounded-full">
                  {pendingRequests} New
                </span>
              )}
            </div>
            {recentRequests.length === 0 ? (
              <div className="text-center py-8">
                <Bell className="h-10 w-10 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                <p className="text-gray-500 dark:text-gray-400 text-sm">No pending requests.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {recentRequests.map((request) => (
                  <div key={request.id} className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-sm text-gray-800 dark:text-gray-200">{request.title}</h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">From {request.clientName}</p>
                      </div>
                      <Link to="/admin/requests" className="text-blue-600 dark:text-blue-400 hover:underline text-xs font-bold whitespace-nowrap">Details</Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
            <Link to="/admin/requests" className="block w-full text-center mt-6 px-4 py-2.5 bg-gray-100 dark:bg-gray-700/80 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200 font-semibold text-sm">
              View All Requests
            </Link>
          </div>
        </div>

        {/* Recent Projects */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-800/80 rounded-2xl border border-gray-200/80 dark:border-gray-700/80 shadow-sm">
          <div className="p-6 flex items-center justify-between border-b border-gray-200/80 dark:border-gray-700/80">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Projects</h2>
            <Link to="/projects" className="text-blue-600 dark:text-blue-400 hover:underline font-semibold text-sm flex items-center gap-1">
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="divide-y divide-gray-200/80 dark:divide-gray-700/80">
            {recentProjects.length === 0 ? (
              <div className="text-center py-16">
                <FileText className="h-12 w-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-1">No Projects Found</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Projects you are working on will appear here.</p>
              </div>
            ) : (
              recentProjects.map((project) => {
                const client = clients.find(c => c.id === project.clientId);
                const statusProps = getStatusProps(project.status);
                return (
                  <Link key={project.id} to={`/projects/${project.id}`} className="block p-6 hover:bg-gray-50/80 dark:hover:bg-gray-900/50 transition-colors duration-200">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div className="flex-grow">
                        <h3 className="font-semibold text-gray-800 dark:text-white">{project.title}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">For {client?.company}</p>
                      </div>
                      <div className="flex items-center gap-4 flex-shrink-0">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${statusProps.bgColor} ${statusProps.textColor}`}>
                          {project.status.charAt(0).toUpperCase() + project.status.slice(1).replace('-', ' ')}
                        </span>
                        <span className="text-xs text-gray-400 dark:text-gray-500 hidden md:block">
                          {new Date(project.lastUpdated).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </span>
                        <ArrowRight className="h-5 w-5 text-gray-400 dark:text-gray-500 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
