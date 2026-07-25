import React, { useState } from 'react';
import { User } from '../types';
import { AlertTriangle, TreePine, LayoutDashboard } from 'lucide-react';

interface AdminUsersManagementProps {
  usersList: User[];
  handleUpdateStatus: (userId: string, newStatus: string) => void;
}

export default function AdminUsersManagement({ usersList, handleUpdateStatus }: AdminUsersManagementProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredUsersList = usersList.filter((usr) => {
    const matchesSearch = usr.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          usr.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === 'all' || usr.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-black/40 p-4 rounded-2xl border border-white/5">
        <h3 className="text-white font-bold">User Management & Memberships</h3>
        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, email..." 
            className="bg-[#111] border border-[#222] text-sm text-white rounded-lg px-3 py-1.5 outline-none focus:border-[#B7FF2A] w-full sm:w-64" 
          />
          <select 
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="bg-[#111] border border-[#222] text-sm text-white rounded-lg px-3 py-1.5 outline-none focus:border-[#B7FF2A] appearance-none"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="dormant">Dormant</option>
            <option value="frozen">Frozen</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto bg-black/40 border border-white/5 rounded-2xl">
        <table className="w-full text-left text-sm text-gray-400 border-collapse min-w-[800px]">
          <thead>
            <tr className="border-b border-[#222] text-gray-500 text-xs uppercase tracking-wider bg-black/60">
              <th className="py-4 px-4 font-semibold">Member</th>
              <th className="py-4 px-4 font-semibold">Status</th>
              <th className="py-4 px-4 font-semibold">Membership Expires</th>
              <th className="py-4 px-4 font-semibold">Tree / Stage</th>
              <th className="py-4 px-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1a1a1a]">
            {filteredUsersList.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-8 text-center text-gray-500">
                  No users found matching your criteria.
                </td>
              </tr>
            ) : (
              filteredUsersList.map((usr) => (
                <tr key={usr.id} className="hover:bg-white/[0.02] transition">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <img src={usr.avatar} alt={usr.name} className="w-9 h-9 rounded-full border border-neutral-800" />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-white block">{usr.name}</span>
                          {usr.fraudFlag && (
                            <span className="bg-red-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded flex items-center gap-1 uppercase">
                              <AlertTriangle className="w-3 h-3"/> Flag
                            </span>
                          )}
                        </div>
                        <span className="text-xs text-gray-500 block truncate max-w-[150px]">{usr.email}</span>
                      </div>
                    </div>
                  </td>
                
                <td className="py-3 px-4 text-xs font-bold uppercase tracking-widest">
                  <span className={`px-2 py-1 rounded-md border ${
                    usr.status === 'active' ? 'bg-[#B7FF2A]/10 text-[#B7FF2A] border-[#B7FF2A]/20' : 
                    usr.status === 'dormant' ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' : 
                    'bg-gray-800 text-gray-400 border-gray-700'
                  }`}>
                    {usr.status}
                  </span>
                </td>

                <td className="py-3 px-4 text-xs">
                  <span className="text-gray-300 block">{new Date(usr.membershipExpiresAt).toLocaleDateString()}</span>
                  {new Date(usr.membershipExpiresAt) < new Date() ? (
                      <span className="text-red-400 font-bold text-[10px] uppercase tracking-wider">Expired</span>
                  ) : (
                      <span className="text-[#B7FF2A] font-bold text-[10px] uppercase tracking-wider">Active</span>
                  )}
                </td>

                <td className="py-3 px-4 text-xs">
                    <div className="flex items-center gap-1 text-gray-300">
                      <TreePine className="w-3.5 h-3.5 text-[#B7FF2A]" /> Stage {usr.currentStage}
                    </div>
                    <div className="text-[10px] text-gray-500 mt-0.5">Sponsor: {usr.sponsorId || 'None'}</div>
                </td>

                <td className="py-3 px-4 text-right">
                  <div className="flex justify-end gap-2">
                    {usr.status === 'active' ? (
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleUpdateStatus(usr.id, 'dormant')}
                          className="bg-[#222] hover:bg-amber-500/20 hover:text-amber-400 border border-[#333] hover:border-amber-500/30 text-gray-300 text-xs font-semibold py-1.5 px-3 rounded-lg transition"
                        >
                          Mark Dormant
                        </button>
                        <button
                          onClick={() => handleUpdateStatus(usr.id, 'frozen')}
                          className="bg-[#222] hover:bg-red-500/20 hover:text-red-400 border border-[#333] hover:border-red-500/30 text-gray-300 text-xs font-semibold py-1.5 px-3 rounded-lg transition"
                        >
                          Freeze
                        </button>
                      </div>
                    ) : (
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleUpdateStatus(usr.id, 'active')}
                          className="bg-[#222] hover:bg-[#B7FF2A]/20 hover:text-[#B7FF2A] border border-[#333] hover:border-[#B7FF2A]/30 text-gray-300 text-xs font-semibold py-1.5 px-3 rounded-lg transition"
                        >
                          Activate
                        </button>
                      </div>
                    )}
                    <button className="bg-[#222] hover:bg-[#333] border border-[#333] text-gray-300 py-1.5 px-2 rounded-lg transition">
                      <LayoutDashboard className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
