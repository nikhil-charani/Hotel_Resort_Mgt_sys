import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, ChevronUp, ChevronDown, User, HeartHandshake } from 'lucide-react';
import { useSimulation } from '../../context/SimulationContext';

import useAuth from '../../hooks/useAuth';

export default function FloatingRoleSwitcher() {
  const { user, login } = useAuth();
  const { mockUsers } = useSimulation();
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const currentUser = user;

  const handleRoleSwitch = async (roleKey) => {
    const portalMap = {
      admin: { portal: 'admin', email: 'admin@grandsierraresort.com' },
      manager: { portal: 'manager', email: 'manager@grandsierraresort.com' },
      receptionist: { portal: 'employee', email: 'receptionist@grandsierraresort.com' },
      housekeeping: { portal: 'employee', email: 'housekeeping@grandsierraresort.com' },
      restaurant: { portal: 'employee', email: 'chef@grandsierraresort.com' },
      maintenance: { portal: 'employee', email: 'engineering@grandsierraresort.com' },
      customer: { portal: 'guest', email: 'john@example.com' }
    };

    const target = portalMap[roleKey];
    if (target) {
      try {
        const loggedUser = await login(target.email, 'Password123!', target.portal);
        setIsOpen(false);
        navigate(`/dashboard/${loggedUser.role}`);
      } catch (err) {
        console.error('Demo switcher login failed:', err.message);
      }
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[999] font-sans">
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-4 py-2.5 rounded-full glass-panel border border-gold-500/50 shadow-2xl hover:border-gold-500 transition-all text-sm font-semibold text-gold-300 hover:text-white"
      >
        <ShieldCheck className="h-4.5 w-4.5 text-gold-500 animate-pulse" />
        <span>Demo: {currentUser ? currentUser.role.toUpperCase() : 'GUEST'}</span>
        {isOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
      </button>

      {/* Switcher Menu */}
      {isOpen && (
        <div className="absolute bottom-14 right-0 w-64 glass-panel border border-white/10 rounded-2xl shadow-2xl p-4 animate-fade-in space-y-3">
          <div className="border-b border-white/10 pb-2">
            <h4 className="text-xs font-bold text-gold-400 uppercase tracking-wider">Quick Switch Roles</h4>
            <p className="text-[10px] text-slate-400 mt-0.5">Click any role to load its simulation dashboard.</p>
          </div>
          <div className="grid grid-cols-1 gap-1.5 max-h-60 overflow-y-auto no-scrollbar">
            {mockUsers.map((user) => (
              <button
                key={user.role}
                onClick={() => handleRoleSwitch(user.role)}
                className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                  currentUser?.role === user.role
                    ? 'bg-gold-500/20 text-gold-300 border border-gold-500/30'
                    : 'text-slate-300 hover:bg-white/5 border border-transparent'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <img src={user.avatar} alt="" className="h-5 w-5 rounded-full object-cover" />
                  <span className="capitalize">{user.role}</span>
                </div>
                <span className="text-[9px] opacity-50 font-normal">{user.name.split(' ')[0]}</span>
              </button>
            ))}
          </div>
          <div className="border-t border-white/10 pt-2 flex justify-between items-center text-[9px] text-slate-500">
            <span>System Local: 2026-07-17</span>
            <span className="flex items-center gap-0.5"><HeartHandshake className="h-3 w-3 text-gold-500" /> Demo Mode</span>
          </div>
        </div>
      )}
    </div>
  );
}
