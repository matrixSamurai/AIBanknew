import React, { useState } from 'react';
import { Mail, Plus, Settings, Play, Pause, MoreVertical, X, Users, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';

export default function ReachOutSales() {
  const [activeTab, setActiveTab] = useState<'campaigns' | 'accounts'>('campaigns');
  const [isNewCampaignModalOpen, setIsNewCampaignModalOpen] = useState(false);
  const [isAddAccountModalOpen, setIsAddAccountModalOpen] = useState(false);

  const campaigns = [
    { id: 1, name: 'Q3 Tech M&A Outreach', list: 'Tech Founders (Saved)', status: 'Active', sent: 145, opened: 82, replied: 12, steps: 3 },
    { id: 2, name: 'Renewable Energy LPs', list: 'Green Energy Investors', status: 'Draft', sent: 0, opened: 0, replied: 0, steps: 1 },
    { id: 3, name: 'Series B Follow-ups', list: 'Series B Leads', status: 'Completed', sent: 45, opened: 38, replied: 24, steps: 2 },
  ];

  const emailAccounts = [
    { id: 1, email: 'nodezilla88@gmail.com', provider: 'Google', status: 'Connected', dailyLimit: 500, sentToday: 145 },
    { id: 2, email: 'sales@wasaibi.com', provider: 'Outlook', status: 'Connected', dailyLimit: 1000, sentToday: 0 },
  ];

  const savedLists = [
    'Tech Founders (Saved)',
    'Green Energy Investors',
    'Series B Leads',
    'Marketing Directors NY'
  ];

  return (
    <div className="max-w-6xl mx-auto p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 tracking-tight">GTM Campaigns</h1>
          <p className="text-sm text-gray-500 mt-1">Run sequenced email campaigns to your saved lead lists.</p>
        </div>
        <div className="flex items-center gap-3">
          {activeTab === 'campaigns' ? (
            <button 
              onClick={() => setIsNewCampaignModalOpen(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              New Campaign
            </button>
          ) : (
            <button 
              onClick={() => setIsAddAccountModalOpen(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Email Account
            </button>
          )}
        </div>
      </div>

      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('campaigns')}
            className={`whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'campaigns'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Email Campaigns
          </button>
          <button
            onClick={() => setActiveTab('accounts')}
            className={`whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'accounts'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Sender Accounts
          </button>
        </nav>
      </div>

      {activeTab === 'campaigns' && (
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Campaign</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Target List</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Performance</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {campaigns.map((campaign) => (
                <tr key={campaign.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10 bg-blue-50 rounded-lg flex items-center justify-center">
                        <Mail className="h-5 w-5 text-blue-600" />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{campaign.name}</div>
                        <div className="text-sm text-gray-500">{campaign.steps} steps</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center text-sm text-gray-900">
                      <Users className="w-4 h-4 text-gray-400 mr-2" />
                      {campaign.list}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2.5 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      campaign.status === 'Active' ? 'bg-green-100 text-green-800' : 
                      campaign.status === 'Draft' ? 'bg-gray-100 text-gray-800' : 
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {campaign.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">Sent:</span> <span className="font-medium text-gray-900">{campaign.sent}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Opened:</span> <span className="font-medium text-gray-900">{campaign.opened}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Replied:</span> <span className="font-medium text-gray-900">{campaign.replied}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button className="text-gray-400 hover:text-gray-600 p-1">
                      <MoreVertical className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'accounts' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {emailAccounts.map((account) => (
            <div key={account.id} className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-gray-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">{account.email}</h3>
                    <p className="text-xs text-gray-500">{account.provider}</p>
                  </div>
                </div>
                <span className="flex items-center gap-1 text-xs font-medium text-green-700 bg-green-50 px-2 py-1 rounded-full">
                  <CheckCircle2 className="w-3 h-3" />
                  {account.status}
                </span>
              </div>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-500">Daily Limit</span>
                    <span className="text-gray-900 font-medium">{account.sentToday} / {account.dailyLimit}</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-1.5">
                    <div 
                      className="bg-blue-600 h-1.5 rounded-full" 
                      style={{ width: `${(account.sentToday / account.dailyLimit) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
              <div className="mt-6 flex gap-2">
                <button className="flex-1 bg-gray-50 hover:bg-gray-100 text-gray-700 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                  Settings
                </button>
                <button className="flex-1 bg-gray-50 hover:bg-gray-100 text-red-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                  Disconnect
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* New Campaign Modal */}
      {isNewCampaignModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between shrink-0">
              <h2 className="text-lg font-semibold text-gray-900">Create New Campaign</h2>
              <button onClick={() => setIsNewCampaignModalOpen(false)} className="text-gray-400 hover:text-gray-600 p-1 rounded-md hover:bg-gray-100">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto flex-1 space-y-6">
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Campaign Name</label>
                  <input type="text" placeholder="e.g. Q4 Outreach" className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-blue-500 focus:border-blue-500" />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Select Target List (from Leads)</label>
                  <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-blue-500 focus:border-blue-500">
                    <option value="">Select a saved list...</option>
                    {savedLists.map(list => (
                      <option key={list} value={list}>{list}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Sender Account</label>
                  <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-blue-500 focus:border-blue-500">
                    {emailAccounts.map(acc => (
                      <option key={acc.id} value={acc.email}>{acc.email}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <h3 className="text-sm font-medium text-gray-900 mb-4">Email Sequence</h3>
                
                <div className="space-y-4">
                  {/* Step 1 */}
                  <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-medium text-gray-900">Step 1: Initial Email</span>
                      <span className="text-xs text-gray-500">Day 1</span>
                    </div>
                    <div className="space-y-3">
                      <input type="text" placeholder="Subject" className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm" defaultValue="Quick question regarding {{companyName}}" />
                      <textarea rows={4} placeholder="Email body..." className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm" defaultValue={"Hi {{firstName}},\n\nI noticed that {{companyName}} is currently hiring for..."}></textarea>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-medium text-gray-900">Step 2: Follow-up</span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-500">Wait</span>
                        <input type="number" defaultValue={3} className="w-16 border border-gray-300 rounded-md px-2 py-1 text-xs" />
                        <span className="text-xs text-gray-500">days</span>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <input type="text" placeholder="Subject (leave blank to reply in thread)" className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm" />
                      <textarea rows={3} placeholder="Email body..." className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm" defaultValue="Just bubbling this up to the top of your inbox..."></textarea>
                    </div>
                  </div>

                  <button className="w-full py-3 border-2 border-dashed border-gray-300 rounded-lg text-sm font-medium text-gray-600 hover:border-gray-400 hover:text-gray-800 transition-colors flex items-center justify-center gap-2">
                    <Plus className="w-4 h-4" />
                    Add Step
                  </button>
                </div>
              </div>

            </div>
            <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 flex justify-end gap-3 shrink-0">
              <button onClick={() => setIsNewCampaignModalOpen(false)} className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-md">
                Cancel
              </button>
              <button onClick={() => setIsNewCampaignModalOpen(false)} className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700">
                Save & Start Campaign
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Account Modal */}
      {isAddAccountModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col">
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between shrink-0">
              <h2 className="text-lg font-semibold text-gray-900">Connect Email Account</h2>
              <button onClick={() => setIsAddAccountModalOpen(false)} className="text-gray-400 hover:text-gray-600 p-1 rounded-md hover:bg-gray-100">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-sm text-gray-600 mb-4">Connect your email provider to start sending campaigns.</p>
              
              <button className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-white border border-gray-200 rounded flex items-center justify-center">
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                    </svg>
                  </div>
                  <span className="font-medium text-gray-900">Google Workspace</span>
                </div>
                <ArrowRight className="w-4 h-4 text-gray-400" />
              </button>

              <button className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-white border border-gray-200 rounded flex items-center justify-center">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M11.4 24L0 22.2V1.8L11.4 0V24Z" fill="#00A4EF"/>
                      <path d="M24 22.8L12.6 24V0L24 1.2V22.8Z" fill="#00A4EF"/>
                    </svg>
                  </div>
                  <span className="font-medium text-gray-900">Microsoft Outlook</span>
                </div>
                <ArrowRight className="w-4 h-4 text-gray-400" />
              </button>

              <button className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gray-100 border border-gray-200 rounded flex items-center justify-center">
                    <Mail className="w-4 h-4 text-gray-600" />
                  </div>
                  <span className="font-medium text-gray-900">SMTP / IMAP</span>
                </div>
                <ArrowRight className="w-4 h-4 text-gray-400" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
