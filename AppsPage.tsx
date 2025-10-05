import React, { useState } from 'react';
import { Grid3X3, ExternalLink, Lock, Zap, X, Send, ArrowRight } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import * as LucideIcons from 'lucide-react';

export default function AppsPage() {
  const { apps } = useData();
  const { user } = useAuth();
  const [selectedApp, setSelectedApp] = useState<string | null>(null);
  const [requestingApp, setRequestingApp] = useState<any | null>(null);
  const [requestSent, setRequestSent] = useState(false);

  const userApps = apps.filter(app => 
    app.clientAccess.some(access => access.clientId === user?.clientId)
  );

  const getAppAccess = (appId: string) => {
    return apps.find(app => app.id === appId)?.clientAccess.find(access => access.clientId === user?.clientId);
  };

  const getIcon = (iconName: string) => {
    const Icon = (LucideIcons as any)[iconName] || Grid3X3;
    return Icon;
  };

  const handleLaunchApp = (app: any) => {
    const access = getAppAccess(app.id);
    if (access && (access.unlimitedAccess || (app.usageLimit && access.usageCount < app.usageLimit))) {
      setSelectedApp(app.id);
    }
  };

  const handleRequestMore = (app: any) => {
    setRequestingApp(app);
    setRequestSent(false);
  };

  const confirmRequestMore = () => {
    // Request more usage functionality would be implemented here
    setRequestSent(true);
    setTimeout(() => {
      setRequestingApp(null);
    }, 2500);
  };

  const selectedAppData = apps.find(app => app.id === selectedApp);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Applications</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Access your specialized applications and tools.
        </p>
      </div>

      {/* Apps Grid */}
      {userApps.length === 0 ? (
        <div className="text-center py-16 bg-gray-50 dark:bg-gray-800/50 rounded-2xl border border-dashed border-gray-300 dark:border-gray-700">
          <Grid3X3 className="h-12 w-12 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">No Applications Found</h3>
          <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto">It seems there are no applications assigned to your account. Please contact your administrator to request access.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {userApps.map((app) => {
            const IconComponent = getIcon(app.icon);
            const access = getAppAccess(app.id);
            const canAccess = access && (access.unlimitedAccess || (app.usageLimit && access.usageCount < app.usageLimit));
            const usagePercentage = app.usageLimit && access 
              ? (access.usageCount / app.usageLimit) * 100 
              : 0;

            return (
              <div 
                key={app.id} 
                className="bg-white dark:bg-gray-800/80 rounded-2xl border border-gray-200/80 dark:border-gray-700/80 p-6 shadow-sm hover:shadow-lg hover:scale-[1.02] transition-all duration-300 flex flex-col group"
              >
                <div className="flex-grow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-md">
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                    {access?.unlimitedAccess && (
                      <span className="inline-flex items-center px-2.5 py-1 bg-green-100 dark:bg-green-900/50 text-green-800 dark:text-green-300 text-xs font-semibold rounded-full">
                        <Zap className="h-3 w-3 mr-1.5" />
                        Unlimited
                      </span>
                    )}
                  </div>

                  <h3 className="font-semibold text-lg text-gray-900 dark:text-white">{app.name}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{app.description}</p>
                </div>

                <div className="mt-6">
                  {app.usageLimit && access && !access.unlimitedAccess && (
                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-2 text-sm">
                        <span className="text-gray-600 dark:text-gray-400">Usage</span>
                        <span className="text-gray-900 dark:text-white font-medium">
                          {access.usageCount} / {app.usageLimit} runs
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full bg-gradient-to-r ${
                            usagePercentage >= 90 ? 'from-red-500 to-red-600' :
                            usagePercentage >= 70 ? 'from-yellow-500 to-yellow-600' : 'from-green-500 to-green-600'
                          }`}
                          style={{ width: `${Math.min(usagePercentage, 100)}%` }}
                        ></div>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => handleLaunchApp(app)}
                      disabled={!canAccess}
                      className={`w-full flex items-center justify-center px-4 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${
                        canAccess 
                          ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-sm' 
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-400 dark:text-gray-500'
                      }`}
                    >
                      {canAccess ? <ExternalLink className="h-4 w-4 mr-2" /> : <Lock className="h-4 w-4 mr-2" />}
                      {canAccess ? 'Launch App' : 'No Access'}
                    </button>

                    {!canAccess && app.usageLimit && access && access.usageCount >= app.usageLimit && (
                      <button onClick={() => handleRequestMore(app)} className="ml-4 text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 text-sm font-medium whitespace-nowrap">
                        Request More
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* App Modal */}
      {selectedApp && selectedAppData && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in">
          <div className="bg-white dark:bg-gray-800/90 border border-gray-200 dark:border-gray-700/80 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-md">
                  {React.createElement(getIcon(selectedAppData.icon), { className: "h-6 w-6 text-white" })}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{selectedAppData.name}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{selectedAppData.description}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedApp(null)}
                className="text-gray-400 hover:text-gray-600 dark:text-gray-400 dark:hover:text-white p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 p-6 bg-gray-50 dark:bg-gray-900/50 flex items-center justify-center">
                <div className="text-center bg-white dark:bg-gray-800 p-12 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-700 w-full">
                  <div className="p-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full w-16 h-16 mx-auto mb-6 flex items-center justify-center shadow-lg">
                    {React.createElement(getIcon(selectedAppData.icon), { className: "h-8 w-8 text-white" })}
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Launching {selectedAppData.name}</h4>
                  <p className="text-gray-500 dark:text-gray-400">Application content would load in this container.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Request More Modal */}
      {requestingApp && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-md p-8 transform transition-all">
            <div className="flex justify-between items-start">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Request More Usage</h3>
              <button
                onClick={() => setRequestingApp(null)}
                className="text-gray-400 hover:text-gray-600 dark:text-gray-400 dark:hover:text-white p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors -mt-2 -mr-2"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {requestSent ? (
              <div className="text-center py-8 transition-all duration-300">
                <div className="p-3 bg-gradient-to-br from-green-500 to-green-600 rounded-full w-16 h-16 mx-auto mb-6 flex items-center justify-center shadow-lg">
                  <Send className="h-8 w-8 text-white" />
                </div>
                <h4 className="text-xl font-semibold text-gray-900 dark:text-white">Request Sent</h4>
                <p className="text-gray-500 dark:text-gray-400 mt-2">Your administrator has been notified.</p>
              </div>
            ) : (
              <div>
                <p className="text-gray-600 dark:text-gray-400 mt-4">You have reached the usage limit for the <strong>{requestingApp.name}</strong> application. Would you like to request more usage credits?</p>
                <div className="flex justify-end space-x-4 mt-8">
                  <button 
                    onClick={() => setRequestingApp(null)}
                    className="px-5 py-2.5 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600 font-semibold text-sm transition-colors">
                    Cancel
                  </button>
                  <button 
                    onClick={confirmRequestMore}
                    className="inline-flex items-center px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow-sm font-semibold text-sm transition-colors">
                    <Send className="h-4 w-4 mr-2" />
                    Confirm Request
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
