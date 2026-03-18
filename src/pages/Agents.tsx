import React, { useState } from 'react';
import { Bot, Plus, X, Search, Mail, Database } from 'lucide-react';

export default function Agents() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const agents = [
    { id: 1, name: 'Lead Scraper', type: 'Data Collection', icon: Search, status: 'Active', tasks: 124 },
    { id: 2, name: 'Email Personalizer', type: 'Outreach', icon: Mail, status: 'Active', tasks: 89 },
    { id: 3, name: 'CRM Sync', type: 'Integration', icon: Database, status: 'Paused', tasks: 0 },
  ];

  return (
    <div className="max-w-6xl mx-auto p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 tracking-tight">Wasaibi Agents</h1>
          <p className="text-sm text-gray-500 mt-1">Manage your AI agents and their tasks.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Create Agent
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {agents.map(agent => {
          const Icon = agent.icon;
          return (
            <div key={agent.id} className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
                  <Icon className="w-6 h-6" />
                </div>
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                  agent.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                }`}>
                  {agent.status}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">{agent.name}</h3>
              <p className="text-sm text-gray-500 mb-4">{agent.type}</p>
              <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-sm">
                <span className="text-gray-500">Tasks Completed</span>
                <span className="font-medium text-gray-900">{agent.tasks}</span>
              </div>
            </div>
          );
        })}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col">
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2 font-semibold text-gray-900 text-lg">
                Create Agent
              </div>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 p-1 rounded-md hover:bg-gray-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 text-center text-gray-500">
              Agent creation is coming soon.
            </div>
            <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 flex justify-end shrink-0">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
