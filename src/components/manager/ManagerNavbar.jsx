import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import { ShieldCheck, LogOut, Calendar, Menu, Bell, User } from 'lucide-react';

export default function ManagerNavbar({ toggleSidebar }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const todayStr = new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <header className="sticky top-0 z-30 h-20 bg-navy-950/80 border-b border-white/10 flex items-center justify-between px-6 backdrop-blur-md">
      {/* Mobile Toggle & Branding */}
      <div className="flex items-center space-x-4">
        {toggleSidebar && (
          <button
            onClick={toggleSidebar}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 md:hidden focus:outline-none"
          >
            <Menu className="h-6 w-6" />
          </button>
        )}

        <div className="flex items-center space-x-2">
          <ShieldCheck className="h-7 w-7 text-gold-500" />
          <span className="font-serif text-md sm:text-lg tracking-widest text-white">
            GRAND SIERRA <span className="text-gold-400 text-xs font-sans font-bold uppercase tracking-widest bg-gold-500/10 border border-gold-500/20 px-2 py-0.5 rounded ml-1.5 hidden sm:inline-block">Manager</span>
          </span>
        </div>
      </div>

      {/* Date & Profile details */}
      <div className="flex items-center space-x-4">
        {/* Date Display */}
        <div className="hidden lg:flex items-center space-x-2 text-xs text-slate-400 font-semibold bg-white/5 border border-white/5 px-3 py-1.5 rounded-xl">
          <Calendar className="h-4 w-4 text-gold-500" />
          <span>{todayStr}</span>
        </div>

        {/* Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center space-x-2.5 p-1 rounded-full hover:bg-white/5 transition-all duration-300 focus:outline-none"
          >
            <img
              className="h-9 w-9 rounded-full object-cover border border-gold-500/50"
              src={user?.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=120'}
              alt={user?.fullName || 'Manager'}
            />
            <span className="text-sm font-semibold text-slate-200 hidden sm:inline">{user?.fullName}</span>
          </button>

          {dropdownOpen && (
            <div className="origin-top-right absolute right-0 mt-2 w-48 rounded-xl shadow-2xl glass-panel border border-white/10 overflow-hidden py-1 animate-fade-in bg-navy-900/95 text-xs">
              <div className="px-4 py-2 border-b border-white/5">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Access Scope</p>
                <span className="inline-block mt-0.5 px-2 py-0.5 text-[9px] font-extrabold bg-gold-500/20 text-gold-300 border border-gold-500/30 rounded uppercase">
                  {user?.role} Portal
                </span>
              </div>

              <Link
                to="/manager/profile"
                onClick={() => setDropdownOpen(false)}
                className="flex items-center space-x-2 px-4 py-2.5 text-slate-200 hover:bg-white/10 transition-colors"
              >
                <User className="h-4 w-4 text-gold-500" />
                <span>Account Settings</span>
              </Link>

              <button
                onClick={handleLogout}
                className="w-full flex items-center space-x-2 px-4 py-2.5 text-red-400 hover:bg-white/10 transition-colors text-left"
              >
                <LogOut className="h-4 w-4" />
                <span>Log Out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
