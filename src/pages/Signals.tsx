import React, { useState } from 'react';
import { Radio, Plus, Bell, Briefcase, Globe, X } from 'lucide-react';

export default function Signals() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const signals = [
    { id: 1, name: 'Series A Funding', type: 'Funding', icon: Briefcase, status: 'Active', matches: 12 },
    { id: 2, name: 'New VP of Sales', type: 'Hiring', icon: Bell, status: 'Active', matches: 5 },
    { id: 3, name: 'Added Salesforce', type: 'Technology', icon: Globe, status: 'Paused', matches: 0 },
  ];

  return (
    <div className="max-w-6xl mx-auto p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 tracking-tight">Signals</h1>
          <p className="text-sm text-gray-500 mt-1">Monitor intent signals and triggers.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Create Signal
        </button>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 text-gray-500 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 font-medium">Signal Name</th>
              <th className="px-6 py-3 font-medium">Type</th>
              <th className="px-6 py-3 font-medium">Status</th>
              <th className="px-6 py-3 font-medium">Recent Matches</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {signals.map(signal => {
              const Icon = signal.icon;
              return (
                <tr key={signal.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 flex items-center gap-3">
                    <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="font-medium text-gray-900">{signal.name}</span>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{signal.type}</td>
                  <td className="px-6 py-4">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                      signal.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                    }`}>
                      {signal.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-900">{signal.matches}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col">
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2 font-semibold text-gray-900 text-lg">
                Create Signal
              </div>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 p-1 rounded-md hover:bg-gray-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 text-center text-gray-500">
              Signal creation is coming soon.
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
