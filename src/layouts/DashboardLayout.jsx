import React, { useState } from 'react';
import { Outlet, Navigate, Link, useLocation } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar';
import NotificationPanel from '../components/layout/NotificationPanel';
import FloatingRoleSwitcher from '../components/layout/FloatingRoleSwitcher';
import { useSimulation } from '../context/SimulationContext';
import { Menu, Bell, User, LogOut, ChevronRight, Home } from 'lucide-react';

import useAuth from '../hooks/useAuth';

export default function DashboardLayout() {
  const { user, logout: apiLogout } = useAuth();
  const { notifications } = useSimulation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const location = useLocation();

  const currentUser = user;

  // If not logged in, redirect to login page
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  // Enforce role-based pathing. If a housekeeper tries to view /dashboard/admin, redirect to /dashboard/housekeeping.
  const pathSegments = location.pathname.split('/').filter(Boolean);
  const requestedRole = pathSegments[1]; // path is /dashboard/:role

  // Support shared profile route under /dashboard/profile
  if (requestedRole && requestedRole !== 'profile' && requestedRole !== currentUser.role) {
    return <Navigate to={`/dashboard/${currentUser.role}`} replace />;
  }

  const handleLogout = () => {
    apiLogout();
    setProfileDropdownOpen(false);
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="min-h-screen bg-navy-950 text-slate-100 flex font-sans overflow-x-hidden">
      {/* Collapsible Sidebar */}
      <Sidebar 
        role={currentUser.role} 
        isOpen={sidebarOpen} 
        toggleSidebar={() => setSidebarOpen(!sidebarOpen)} 
      />

      {/* Main Content Area Container */}
      <div className="flex-1 flex flex-col md:pl-64 min-h-screen transition-all duration-300">
        
        {/* Top Header */}
        <header className="sticky top-0 z-30 h-20 glass-panel border-b border-white/10 flex items-center justify-between px-6 backdrop-blur-md">
          {/* Breadcrumbs Navigation */}
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 md:hidden"
            >
              <Menu className="h-6 w-6" />
            </button>

            <nav className="hidden sm:flex items-center space-x-1.5 text-xs font-semibold text-slate-400">
              <Link to="/" className="hover:text-gold-400 transition-colors flex items-center gap-1">
                <Home className="h-3.5 w-3.5" />
              </Link>
              {pathSegments.map((seg, index) => {
                const path = `/${pathSegments.slice(0, index + 1).join('/')}`;
                const isLast = index === pathSegments.length - 1;
                return (
                  <React.Fragment key={path}>
                    <ChevronRight className="h-3 w-3 text-slate-600" />
                    {isLast ? (
                      <span className="text-gold-400 capitalize">{seg.replace('-', ' ')}</span>
                    ) : (
                      <Link to={path} className="hover:text-gold-400 transition-colors capitalize">
                        {seg.replace('-', ' ')}
                      </Link>
                    )}
                  </React.Fragment>
                );
              })}
            </nav>
          </div>

          {/* Utility Icons & Profile Dropdown */}
          <div className="flex items-center space-x-4">
            {/* Notification trigger */}
            <button
              onClick={() => setNotificationsOpen(true)}
              className="relative p-2 rounded-full text-slate-400 hover:text-gold-400 hover:bg-white/5 transition-all duration-300 focus:outline-none"
            >
              <Bell className="h-5 w-5" />
              {unreadCount > 0 && (
                <span className="absolute top-0 right-0 block h-2.5 w-2.5 rounded-full bg-amber-500 ring-2 ring-navy-950 animate-ping"></span>
              )}
            </button>

            {/* Profile trigger */}
            <div className="relative">
              <button
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className="flex items-center space-x-2.5 p-1 rounded-full hover:bg-white/5 transition-all duration-300 focus:outline-none"
              >
                <img
                  className="h-9 w-9 rounded-full object-cover border border-gold-500/50"
                  src={currentUser.avatar}
                  alt={currentUser.name}
                />
                <span className="text-sm font-semibold text-slate-200 hidden lg:inline">{currentUser.name}</span>
              </button>

              {profileDropdownOpen && (
                <div className="origin-top-right absolute right-0 mt-2 w-48 rounded-xl shadow-2xl glass-panel border border-white/10 overflow-hidden py-1 animate-fade-in">
                  <div className="px-4 py-2.5 border-b border-white/5">
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Access Scope</p>
                    <span className="inline-block mt-0.5 px-2 py-0.5 text-[9px] font-extrabold bg-gold-500/20 text-gold-300 border border-gold-500/30 rounded uppercase">
                      {currentUser.role}
                    </span>
                  </div>

                  <Link
                    to={`/dashboard/profile`}
                    onClick={() => setProfileDropdownOpen(false)}
                    className="flex items-center space-x-2 px-4 py-2.5 text-xs text-slate-200 hover:bg-white/10 transition-colors"
                  >
                    <User className="h-4 w-4 text-gold-500" />
                    <span>My Account</span>
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center space-x-2 px-4 py-2.5 text-xs text-red-400 hover:bg-white/10 transition-colors text-left"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Log Out</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Dashboard Main Workspace */}
        <main className="flex-grow p-6 md:p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto space-y-6">
            <Outlet />
          </div>
        </main>

        {/* Mini Admin Footer */}
        <footer className="py-4 border-t border-white/5 text-center text-[10px] text-slate-500">
          Grand Sierra Resort. Confidential Staff Intranet Portal. Local Time: 15:37
        </footer>
      </div>

      {/* Notifications Drawer */}
      <NotificationPanel 
        isOpen={notificationsOpen} 
        onClose={() => setNotificationsOpen(false)} 
      />

      {/* Floating Demo switcher */}
      <FloatingRoleSwitcher />
    </div>
  );
}
