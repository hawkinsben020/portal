import React, { useState, useEffect } from 'react';
import { FolderPlus, Eye, Edit, Trash2, CheckSquare, X, Briefcase, FileText, Save } from 'lucide-react';
import { useData } from '../../contexts/DataContext';
import { ProjectRequest } from '../../types';

export default function ProjectRequestsPage() {
  const { projectRequests, convertProjectRequest, archiveProjectRequest, updateProjectRequest } = useData();
  const [filter, setFilter] = useState('pending');
  const [selectedRequest, setSelectedRequest] = useState<ProjectRequest | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editFormData, setEditFormData] = useState<Partial<ProjectRequest>>({});

  useEffect(() => {
    if (selectedRequest && isEditing) {
      setEditFormData(selectedRequest);
    } else {
      setEditFormData({});
    }
  }, [selectedRequest, isEditing]);

  const filteredRequests = projectRequests.filter(req => req.status === filter);

  const handleSaveEdit = () => {
    if (editFormData.id) {
      updateProjectRequest(editFormData.id, editFormData);
    }
    setIsEditing(false);
    setSelectedRequest(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Project Requests</h1>
          <p className="text-gray-600 mt-1">Manage and convert client project requests.</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          {['pending', 'converted', 'archived'].map(status => (
            <button 
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 text-sm font-medium rounded-lg ${
                filter === status ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}>
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRequests.map(request => (
          <div key={request.id} className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200 flex flex-col">
            <div className="p-6 flex-1">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900">{request.title}</h3>
                  <p className="text-sm text-gray-600 mt-1">From: <span className="font-medium">{request.clientName}</span></p>
                  <p className="text-xs text-gray-500 mt-1">Requested on: {new Date(request.requestDate).toLocaleDateString()}</p>
                </div>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                  filter === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                  filter === 'converted' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                }`}>
                  {request.status}
                </span>
              </div>
              <p className="text-sm text-gray-700 mt-4 line-clamp-3">{request.description}</p>
            </div>
            <div className="p-4 bg-gray-50 border-t border-gray-200 flex items-center justify-end space-x-2">
              {filter === 'pending' && (
                <>
                  <button onClick={() => convertProjectRequest(request.id)} className="p-2 text-green-600 bg-green-50 hover:bg-green-100 rounded-lg"><CheckSquare className="h-5 w-5" /></button>
                  <button onClick={() => { setSelectedRequest(request); setIsEditing(true); }} className="p-2 text-yellow-600 bg-yellow-50 hover:bg-yellow-100 rounded-lg"><Edit className="h-5 w-5" /></button>
                </>
              )}
              <button onClick={() => setSelectedRequest(request)} className="p-2 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg"><Eye className="h-5 w-5" /></button>
              {filter !== 'archived' && (
                <button onClick={() => archiveProjectRequest(request.id)} className="p-2 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg"><Trash2 className="h-5 w-5" /></button>
              )}
            </div>
          </div>
        ))}
      </div>

      {(selectedRequest && !isEditing) && (
         <div className="fixed inset-0 bg-gray-900 bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl">
            <div className="p-6 border-b border-gray-200 flex items-start justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{selectedRequest.title}</h2>
                <p className="text-sm text-gray-600 mt-1">From: <span className="font-medium text-gray-800">{selectedRequest.clientName}</span></p>
                <p className="text-xs text-gray-500 mt-1">Requested on: {new Date(selectedRequest.requestDate).toLocaleDateString()}</p>
              </div>
              <button onClick={() => setSelectedRequest(null)} className="text-gray-400 hover:text-gray-600 p-2 rounded-lg hover:bg-gray-100 -mt-2 -mr-2"><X className="h-6 w-6" /></button>
            </div>
            <div className="p-8 max-h-[60vh] overflow-y-auto">
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2 flex items-center"><FileText className="h-5 w-5 mr-2 text-blue-500"/>Description</h4>
                  <p className="text-sm text-gray-700 bg-gray-50 p-4 rounded-lg">{selectedRequest.description}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2 flex items-center"><Briefcase className="h-5 w-5 mr-2 text-blue-500"/>Requirements</h4>
                  <p className="text-sm text-gray-700 bg-gray-50 p-4 rounded-lg">{selectedRequest.requirements}</p>
                </div>
              </div>
            </div>
            <div className="p-6 bg-gray-50 border-t border-gray-200 flex justify-end items-center space-x-4">
              {selectedRequest.status === 'pending' && (
                <button onClick={() => { convertProjectRequest(selectedRequest.id); setSelectedRequest(null); }} className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium"><CheckSquare className="h-5 w-5 mr-2" />Convert to Project</button>
              )}
              <button onClick={() => setSelectedRequest(null)} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300">Close</button>
            </div>
          </div>
        </div>
      )}

      {(selectedRequest && isEditing) && (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Edit Project Request</h2>
              <button onClick={() => { setIsEditing(false); setSelectedRequest(null); }} className="text-gray-400 hover:text-gray-600 p-2 rounded-lg hover:bg-gray-100 -mt-2 -mr-2"><X className="h-6 w-6" /></button>
            </div>
            <div className="p-8 max-h-[60vh] overflow-y-auto">
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Title</label>
                        <input type="text" value={editFormData.title} onChange={e => setEditFormData({...editFormData, title: e.target.value})} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Description</label>
                        <textarea rows={4} value={editFormData.description} onChange={e => setEditFormData({...editFormData, description: e.target.value})} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"></textarea>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Requirements</label>
                        <textarea rows={4} value={editFormData.requirements} onChange={e => setEditFormData({...editFormData, requirements: e.target.value})} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"></textarea>
                    </div>
                </div>
            </div>
            <div className="p-6 bg-gray-50 border-t border-gray-200 flex justify-end space-x-4">
              <button onClick={() => { setIsEditing(false); setSelectedRequest(null); }} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300">Cancel</button>
              <button onClick={handleSaveEdit} className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"><Save className="h-5 w-5 mr-2"/>Save Changes</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}