import React, { useState } from 'react';
import { FileText, Download, Search, Upload, Filter, File, Image, FileVideo, Grid3X3, List } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface FileItem {
  id: string;
  name: string;
  type: 'document' | 'image' | 'video' | 'other';
  size: string;
  uploadDate: string;
  uploadedBy: string;
  url: string;
  category: 'contract' | 'onboarding' | 'general';
}

export default function FilesPage() {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const files: FileItem[] = [
    { id: '1', name: 'Service Agreement.pdf', type: 'document', size: '2.4 MB', uploadDate: '2024-12-10', uploadedBy: 'Admin User', url: '#', category: 'contract' },
    { id: '2', name: 'Getting Started Guide.pdf', type: 'document', size: '1.8 MB', uploadDate: '2024-12-08', uploadedBy: 'Admin User', url: '#', category: 'onboarding' },
    { id: '3', name: 'Brand Guidelines.pdf', type: 'document', size: '5.2 MB', uploadDate: '2024-12-05', uploadedBy: 'Admin User', url: '#', category: 'general' },
    { id: '4', name: 'Company Logo.png', type: 'image', size: '256 KB', uploadDate: '2024-12-03', uploadedBy: 'John Smith', url: '#', category: 'general' },
    { id: '5', name: 'Introductory Video.mp4', type: 'video', size: '15.8 MB', uploadDate: '2024-12-01', uploadedBy: 'Admin User', url: '#', category: 'onboarding' },
  ];

  const filteredFiles = files.filter(file => {
    const matchesSearch = file.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || file.category === categoryFilter;
    const matchesType = typeFilter === 'all' || file.type === typeFilter;
    return matchesSearch && matchesCategory && matchesType;
  });

  const getFileIcon = (type: string, className?: string) => {
    const props = { className: className || 'h-8 w-8' };
    switch (type) {
      case 'document': return <FileText {...props} color="#ef4444" />;
      case 'image': return <Image {...props} color="#22c55e" />;
      case 'video': return <FileVideo {...props} color="#a855f7" />;
      default: return <File {...props} color="#6b7280" />;
    }
  };

  const getCategoryProps = (category: string) => {
    switch (category) {
      case 'contract': return { bgColor: 'bg-red-100 dark:bg-red-900/50', textColor: 'text-red-800 dark:text-red-300' };
      case 'onboarding': return { bgColor: 'bg-blue-100 dark:bg-blue-900/50', textColor: 'text-blue-800 dark:text-blue-300' };
      case 'general': return { bgColor: 'bg-gray-100 dark:bg-gray-700/80', textColor: 'text-gray-800 dark:text-gray-300' };
      default: return { bgColor: 'bg-gray-100 dark:bg-gray-700/80', textColor: 'text-gray-800 dark:text-gray-300' };
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Files Repository</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Access and manage all shared documents and resources.</p>
        </div>
        {user?.role === 'admin' && (
           <button className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 font-semibold">
            <Upload className="h-5 w-5 mr-2" />
            Upload File
          </button>
        )}
      </div>

      {/* Search and Filters */}
      <div className="bg-white dark:bg-gray-800/80 rounded-2xl border border-gray-200/80 dark:border-gray-700/80 p-5 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 dark:text-gray-500" />
              <input type="text" placeholder="Search files..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="block w-full pl-12 pr-4 py-2.5 bg-gray-50 dark:bg-gray-900/50 border border-gray-300 dark:border-gray-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:border-blue-500 dark:text-white"/>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Filter className="h-5 w-5 text-gray-400 dark:text-gray-500" />
              <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2.5 bg-gray-50 dark:bg-gray-900/50 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white">
                <option value="all">All Categories</option>
                <option value="contract">Contracts</option>
                <option value="onboarding">Onboarding</option>
                <option value="general">General</option>
              </select>
              <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2.5 bg-gray-50 dark:bg-gray-900/50 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white">
                 <option value="all">All Types</option>
                 <option value="document">Documents</option>
                 <option value="image">Images</option>
                 <option value="video">Videos</option>
                 <option value="other">Other</option>
              </select>
            </div>
            <div className="hidden sm:flex items-center bg-gray-100 dark:bg-gray-900/50 rounded-lg p-1">
              <button onClick={() => setViewMode('grid')} className={`p-1.5 rounded-md transition-colors ${viewMode === 'grid' ? 'bg-white dark:bg-gray-700 text-blue-600 dark:text-white shadow-sm' : 'text-gray-400 hover:text-gray-600 dark:hover:text-white'}`}><Grid3X3 className="h-5 w-5" /></button>
              <button onClick={() => setViewMode('list')} className={`p-1.5 rounded-md transition-colors ${viewMode === 'list' ? 'bg-white dark:bg-gray-700 text-blue-600 dark:text-white shadow-sm' : 'text-gray-400 hover:text-gray-600 dark:hover:text-white'}`}><List className="h-5 w-5" /></button>
            </div>
          </div>
        </div>
      </div>

      {/* Files Content */}
      {filteredFiles.length === 0 ? (
        <div className="text-center py-16 bg-gray-50 dark:bg-gray-800/50 rounded-2xl border-2 border-dashed border-gray-300 dark:border-gray-700">
          <FileText className="h-12 w-12 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">No Files Found</h3>
          <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto">Try adjusting your search filters or upload a new file.</p>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredFiles.map(file => {
            const categoryProps = getCategoryProps(file.category);
            return (
              <div key={file.id} className="bg-white dark:bg-gray-800/80 rounded-2xl border border-gray-200/80 dark:border-gray-700/80 p-5 shadow-sm hover:shadow-lg hover:scale-[1.02] transition-all duration-300 flex flex-col">
                <div className="flex-grow">
                  <div className="flex items-center justify-between mb-4">
                    {getFileIcon(file.type, 'h-10 w-10')}
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${categoryProps.bgColor} ${categoryProps.textColor}`}>{file.category}</span>
                  </div>
                  <h3 className="font-semibold text-gray-900 dark:text-white break-words">{file.name}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{file.size}</p>
                </div>
                <div className="mt-6">
                  <p className="text-xs text-gray-400 dark:text-gray-500 mb-2">Uploaded by {file.uploadedBy}</p>
                  <a href={file.url} download className="w-full flex items-center justify-center px-4 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 bg-blue-600 text-white hover:bg-blue-700 shadow-sm"><Download className="h-4 w-4 mr-2" />Download</a>
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="bg-white dark:bg-gray-800/80 rounded-2xl border border-gray-200/80 dark:border-gray-700/80 shadow-sm overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200/80 dark:divide-gray-700/80">
            <thead className="bg-gray-50 dark:bg-gray-900/50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">File</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Category</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Size</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Uploaded</th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200/80 dark:divide-gray-700/80">
              {filteredFiles.map(file => {
                const categoryProps = getCategoryProps(file.category);
                return (
                  <tr key={file.id} className="hover:bg-gray-50/80 dark:hover:bg-gray-900/40 transition-colors duration-200">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-4">
                        {getFileIcon(file.type, 'h-7 w-7')}
                        <div>
                          <div className="font-semibold text-gray-800 dark:text-white">{file.name}</div>
                          <div className="text-sm text-gray-500 dark:text-gray-400 capitalize">{file.type}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap"><span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${categoryProps.bgColor} ${categoryProps.textColor}`}>{file.category}</span></td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">{file.size}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-700 dark:text-gray-300">{new Date(file.uploadDate).toLocaleDateString()}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">by {file.uploadedBy}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <a href={file.url} download className="inline-flex items-center px-3 py-1.5 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/50 rounded-lg transition-colors">
                        <Download className="h-4 w-4 mr-1.5" /> Download
                      </a>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
