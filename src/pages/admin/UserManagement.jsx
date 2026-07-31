import React, { useState } from 'react';
import { Users, UserPlus, Search, Shield } from 'lucide-react';
import { useSimulation } from '../../context/SimulationContext';

export default function AdminUserManagement() {
  const { mockUsers } = useSimulation();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredUsers = mockUsers.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) || 
    user.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/10 pb-4">
        <div>
          <h2 className="text-2xl font-serif text-white flex items-center gap-2">
            <Users className="h-6 w-6 text-gold-500" />
            <span>User Management</span>
          </h2>
          <p className="text-xs text-slate-400 font-light mt-1">Configure system credentials, access roles, and customer files.</p>
        </div>
        <button className="golden-solid-btn py-2 flex items-center gap-1.5 text-xs">
          <UserPlus className="h-4 w-4" />
          <span>New Credential</span>
        </button>
      </div>

      {/* Filter and Search */}
      <div className="relative max-w-sm">
        <input
          type="text"
          placeholder="Search by name, email, or role..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="glass-input w-full pl-10 text-xs"
        />
        <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-500" />
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/10 text-[10px] text-slate-500 uppercase tracking-wider font-bold">
              <th className="py-3">User Profile</th>
              <th className="py-3">Email Address</th>
              <th className="py-3">Authorization Scope</th>
              <th className="py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 text-xs text-slate-300">
            {filteredUsers.map((u, i) => (
              <tr key={i} className="hover:bg-white/[0.02]">
                <td className="py-4 flex items-center space-x-3">
                  <img src={u.avatar} alt="" className="h-8 w-8 rounded-full border border-white/10 object-cover" />
                  <span className="font-semibold text-white">{u.name}</span>
                </td>
                <td className="py-4 font-mono">{u.email}</td>
                <td className="py-4">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[9px] font-extrabold uppercase bg-gold-500/10 text-gold-400 border border-gold-500/20 rounded">
                    <Shield className="h-3 w-3" />
                    <span>{u.role}</span>
                  </span>
                </td>
                <td className="py-4">
                  <span className="px-2 py-0.5 rounded text-[9px] font-extrabold uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    Active
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
