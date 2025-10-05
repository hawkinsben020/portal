import React, { useState } from 'react';
import { MessageSquare, Send, User, Search, PlusCircle, Users, Inbox } from 'lucide-react';

const mockThreads = [
  {
    id: '1',
    title: 'General Inquiry',
    lastMessage: 'Thanks for the update!',
    lastMessageTime: '2024-12-15T10:30:00Z',
    participants: ['Admin', 'John Smith'],
    messages: [
      { id: 'm1', sender: 'John Smith', content: 'I have a general question about my account.', time: '2024-12-15T10:00:00Z' },
      { id: 'm2', sender: 'Admin', content: 'Of course, how can I help?', time: '2024-12-15T10:05:00Z' },
      { id: 'm3', sender: 'John Smith', content: 'I was wondering when the next billing cycle is.', time: '2024-12-15T10:10:00Z' },
      { id: 'm4', sender: 'Admin', content: 'Your next bill is due on January 15th.', time: '2024-12-15T10:25:00Z' },
      { id: 'm5', sender: 'John Smith', content: 'Thanks for the update!', time: '2024-12-15T10:30:00Z' },
    ]
  },
  {
    id: '2',
    title: 'Feature Request: Bulk Upload',
    lastMessage: 'We\'ll add it to our roadmap.',
    lastMessageTime: '2024-12-14T15:00:00Z',
    participants: ['Admin', 'Sarah Johnson'],
    messages: []
  }
];

export default function CommunicationPage() {
  const [threads, setThreads] = useState(mockThreads);
  const [selectedThreadId, setSelectedThreadId] = useState(mockThreads[0].id);
  const [messageContent, setMessageContent] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredThreads = threads.filter(thread => 
    thread.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    thread.participants.some(p => p.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const selectedThread = threads.find(t => t.id === selectedThreadId);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (messageContent.trim() && selectedThread) {
      const newMessage = {
        id: `msg-${Date.now()}`,
        sender: 'Admin', // Assuming the current user is Admin
        content: messageContent.trim(),
        time: new Date().toISOString()
      };

      const updatedThreads = threads.map(thread => {
        if (thread.id === selectedThread.id) {
          return {
            ...thread,
            messages: [...thread.messages, newMessage],
            lastMessage: newMessage.content,
            lastMessageTime: newMessage.time,
          };
        }
        return thread;
      });

      setThreads(updatedThreads);
      setMessageContent('');
    }
  };

  return (
    <div className="h-[calc(100vh-100px)] flex bg-white dark:bg-gray-800/80 rounded-2xl shadow-lg border border-gray-200/80 dark:border-gray-700/80 overflow-hidden">
      {/* Thread List */}
      <div className="w-full md:w-1/3 border-r border-gray-200/80 dark:border-gray-700/80 flex flex-col">
        <div className="p-4 border-b border-gray-200/80 dark:border-gray-700/80 flex-shrink-0">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Inbox</h2>
            <button className="p-2 text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-700/60 rounded-lg">
              <PlusCircle className="h-5 w-5" />
            </button>
          </div>
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 dark:text-gray-500" />
            <input 
              type="text" 
              placeholder="Search inbox..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-2 bg-gray-50 dark:bg-gray-900/50 border border-gray-300 dark:border-gray-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:border-blue-500 dark:text-white"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto divide-y divide-gray-200/80 dark:divide-gray-700/80">
          {filteredThreads.map(thread => (
            <div 
              key={thread.id}
              onClick={() => setSelectedThreadId(thread.id)}
              className={`p-4 cursor-pointer transition-colors duration-200 ${selectedThread?.id === thread.id ? 'bg-blue-500/10 dark:bg-blue-500/20' : 'hover:bg-gray-50 dark:hover:bg-gray-700/50'}`}>
              <h3 className="font-semibold text-gray-900 dark:text-white">{thread.title}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 truncate mt-1">{thread.lastMessage}</p>
              <span className="text-xs text-gray-400 dark:text-gray-500 mt-2 block">
                {new Date(thread.lastMessageTime).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Message View */}
      <div className="w-2/3 flex-col hidden md:flex">
        {selectedThread ? (
          <>
            <div className="p-4 border-b border-gray-200/80 dark:border-gray-700/80 flex-shrink-0">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">{selectedThread.title}</h2>
              <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mt-1">
                <Users className="h-4 w-4 mr-2" />
                <span>{selectedThread.participants.join(', ')}</span>
              </div>
            </div>

            <div className="flex-1 p-6 space-y-6 overflow-y-auto bg-gray-50 dark:bg-gray-900/50">
              {selectedThread.messages.length > 0 ? (
                selectedThread.messages.map(message => (
                  <div key={message.id} className={`flex items-start gap-3 ${message.sender === 'Admin' ? 'justify-end' : 'justify-start'}`}>
                     {message.sender !== 'Admin' && <div className="w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center flex-shrink-0"><User className="h-4 w-4 text-gray-600 dark:text-gray-300" /></div>}
                     <div className={`max-w-xl ${message.sender === 'Admin' ? 'text-right' : 'text-left'}`}>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">{message.sender} • {new Date(message.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                        <div className={`p-3 rounded-xl ${message.sender === 'Admin' ? 'bg-blue-600 text-white' : 'bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 shadow-sm'}`}>
                          <p className="text-sm">{message.content}</p>
                        </div>
                     </div>
                     {message.sender === 'Admin' && <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"><User className="h-4 w-4 text-white" /></div>}
                  </div>
                ))
              ) : (
                <div className="text-center py-12">
                  <MessageSquare className="h-12 w-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white">No messages yet.</h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">Start the conversation by sending a message.</p>
                </div>
              )}
            </div>

            <div className="p-4 border-t border-gray-200/80 dark:border-gray-700/80 bg-white dark:bg-gray-800/80 flex-shrink-0">
              <form onSubmit={handleSendMessage}>
                <div className="relative">\n                  <textarea
                    value={messageContent}
                    onChange={(e) => setMessageContent(e.target.value)}
                    placeholder="Type your message..."
                    rows={1}
                    className="block w-full border border-gray-300 dark:border-gray-600 rounded-lg pl-4 pr-14 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50 dark:bg-gray-700/50 dark:text-white resize-none"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage(e as any);
                      }
                    }}
                  />
                   <button type="submit" disabled={!messageContent.trim()} className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"><Send className="h-4 w-4" /></button>\n                </div>
              </form>
            </div>
          </>
        ) : (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <Inbox className="h-16 w-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
              <h2 className="text-xl font-bold text-gray-800 dark:text-white">Select a conversation</h2>
              <p className="text-gray-500 dark:text-gray-400 mt-2">Choose a thread from the list to view and send messages.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
