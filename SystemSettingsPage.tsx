import React, { useState } from 'react';
import { 
  Mail, 
  Database, 
  StickyNote,
  Archive,
  Book,
} from 'lucide-react';
import NotesSettings from '../../components/admin/settings/NotesSettings';
import IdeasSettings from '../../components/admin/settings/IdeasSettings';
import ChangelogSettings from '../../components/admin/settings/ChangelogSettings';
import EmailSettings from '../../components/admin/settings/EmailSettings';
import DatabaseSettings from '../../components/admin/settings/DatabaseSettings';
import { featureFlags } from '../../config';

export default function SystemSettingsPage() {
  const [activeTab, setActiveTab] = useState('notes');

  const tabs = [
    { id: 'notes', name: 'Internal Notes', icon: StickyNote, component: <NotesSettings /> },
    { id: 'ideas', name: 'Ideas', icon: Archive, component: <IdeasSettings /> },
    ...(featureFlags.changelog ? [{ id: 'changelog', name: 'Changelog', icon: Book, component: <ChangelogSettings /> }] : []),
    { id: 'email', name: 'Email', icon: Mail, component: <EmailSettings /> },
    { id: 'database', name: 'Database', icon: Database, component: <DatabaseSettings /> },
  ];

  const activeComponent = tabs.find(tab => tab.id === activeTab)?.component;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">System Settings</h1>
        <p className="text-gray-600 mt-1 dark:text-gray-400">Manage system-wide configurations and internal documentation.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 dark:bg-gray-800 dark:border-gray-700">
            <nav className="space-y-1">
              {tabs.map(tab => (
                <button 
                  key={tab.id} 
                  onClick={() => setActiveTab(tab.id)} 
                  className={`w-full flex items-center px-4 py-2.5 text-sm font-medium rounded-lg text-left ${
                    activeTab === tab.id 
                      ? 'bg-blue-600 text-white' 
                      : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700'
                  }`}>
                  <tab.icon className="h-5 w-5 mr-3" />
                  {tab.name}
                </button>
              ))}
            </nav>
          </div>
        </div>

        <div className="lg:col-span-3">
          {activeComponent}
        </div>
      </div>
    </div>
  );
}
