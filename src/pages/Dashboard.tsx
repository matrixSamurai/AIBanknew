import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Search, Plus, Star, FileText, ChevronUp, Users, Building2, Megaphone } from 'lucide-react';

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="max-w-6xl mx-auto p-8 space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">Hey Admin, ready to get started?</h1>
        <button className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-md hover:bg-gray-50">
          Show less <ChevronUp className="w-4 h-4" />
        </button>
      </div>

      {/* Search / AI Prompt */}
      <div className="relative">
        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
          <Sparkles className="w-5 h-5 text-blue-500" />
        </div>
        <input 
          type="text" 
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              navigate('/find-leads/companies');
            }
          }}
          placeholder="Ask me anything about Agent Scout or describe what you'd like to do..." 
          className="w-full pl-12 pr-12 py-4 bg-white border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
        />
        <button 
          onClick={() => navigate('/find-leads/companies')}
          className="absolute inset-y-2 right-2 px-3 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors flex items-center justify-center"
        >
          <span className="text-lg font-medium">↑</span>
        </button>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div 
          onClick={() => navigate('/find-leads/companies')}
          className="p-5 bg-gray-50 border border-gray-100 rounded-xl hover:border-gray-200 transition-colors cursor-pointer group"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-green-100 text-green-600 rounded-lg">
              <Search className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-gray-900">Find leads</h3>
          </div>
          <p className="text-sm text-gray-500">Find people, companies, jobs and more.</p>
        </div>
        
        <div 
          onClick={() => navigate('/find-leads/companies')}
          className="p-5 bg-gray-50 border border-gray-100 rounded-xl hover:border-gray-200 transition-colors cursor-pointer group"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-purple-100 text-purple-600 rounded-lg">
              <span className="text-lg font-bold">↑</span>
            </div>
            <h3 className="font-semibold text-gray-900">Import data</h3>
          </div>
          <p className="text-sm text-gray-500">Import your existing list from CRM or CSV.</p>
        </div>

        <div 
          onClick={() => navigate('/campaigns')}
          className="p-5 bg-gray-50 border border-gray-100 rounded-xl hover:border-gray-200 transition-colors cursor-pointer group"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-yellow-100 text-yellow-600 rounded-lg">
              <Megaphone className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-gray-900">Create a campaign</h3>
          </div>
          <p className="text-sm text-gray-500">Build and automate your outreach campaigns.</p>
        </div>
      </div>

      {/* Files Section */}
      <div className="pt-8">
        <div className="flex items-center gap-6 border-b border-gray-200 mb-6">
          <button className="pb-3 text-sm font-medium text-blue-600 border-b-2 border-blue-600">All files</button>
          <button className="pb-3 text-sm font-medium text-gray-500 hover:text-gray-700">Recents</button>
          <button className="pb-3 text-sm font-medium text-gray-500 hover:text-gray-700">Favorites</button>
        </div>

        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">All Files</h2>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="text" 
                className="pl-9 pr-4 py-1.5 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
            <button 
              onClick={() => navigate('/find-leads/companies')}
              className="flex items-center gap-2 px-3 py-1.5 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700"
            >
              <Plus className="w-4 h-4" /> New
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="border border-gray-200 rounded-lg overflow-hidden">
          <div className="bg-gray-50 px-4 py-2 border-b border-gray-200 flex items-center gap-4 text-sm">
            <button className="flex items-center gap-1 text-gray-600 bg-white border border-gray-200 px-2 py-1 rounded">
              Owner: All <ChevronUp className="w-3 h-3 rotate-180" />
            </button>
            <button className="flex items-center gap-1 text-gray-600">
              <Search className="w-3 h-3" /> Filters
            </button>
          </div>
          <table className="w-full text-left text-sm">
            <thead className="bg-white text-gray-500 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">Favorite</th>
                <th className="px-4 py-3 font-medium">Tags</th>
                <th className="px-4 py-3 font-medium">Created at</th>
                <th className="px-4 py-3 font-medium">Owner</th>
                <th className="px-4 py-3 font-medium">Access</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr className="hover:bg-gray-50 group">
                <td className="px-4 py-3 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-gray-400" />
                  <span className="font-medium text-gray-900">Agent Scout Starter Table</span>
                </td>
                <td className="px-4 py-3 text-gray-400 hover:text-yellow-400 cursor-pointer">
                  <Star className="w-4 h-4" />
                </td>
                <td className="px-4 py-3"></td>
                <td className="px-4 py-3 text-gray-500">Mar 14, 2026</td>
                <td className="px-4 py-3 flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-medium">
                    AD
                  </div>
                  <span className="text-gray-600">Admin</span>
                </td>
                <td className="px-4 py-3 text-gray-500">Edit</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
