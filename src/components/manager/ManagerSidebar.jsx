import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import { 
  LayoutDashboard, CalendarRange, BarChart3, Users, MessageSquare, LogOut, Award 
} from 'lucide-react';

export default function ManagerSidebar({ isOpen, toggleSidebar }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/manager/dashboard', icon: LayoutDashboard },
    { name: 'Bookings Log', path: '/manager/bookings', icon: CalendarRange },
    { name: 'Revenue Reports', path: '/manager/revenue', icon: BarChart3 },
    { name: 'Staff Management', path: '/manager/staff', icon: Users },
    { name: 'Customer Feedback', path: '/manager/reviews', icon: MessageSquare }
  ];

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-40 w-64 glass-panel border-r border-white/10 pt-20 transition-transform duration-300 ease-in-out md:translate-x-0 bg-navy-950 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      <div className="h-full flex flex-col justify-between py-6 px-4 overflow-y-auto no-scrollbar">
        {/* Navigation Items */}
        <div className="space-y-1.5">
          <div className="px-3 mb-6">
            <span className="text-[10px] uppercase font-bold tracking-widest text-gold-500 bg-gold-500/10 border border-gold-500/20 px-2.5 py-1 rounded">
              Manager Control Center
            </span>
          </div>

          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => {
                  if (window.innerWidth < 768 && toggleSidebar) {
                    toggleSidebar();
                  }
                }}
                className={`flex items-center space-x-3 px-3 py-3 rounded-xl text-sm font-medium tracking-wide transition-all duration-300 ${
                  isActive
                    ? 'bg-gradient-to-r from-gold-500/20 to-gold-500/5 text-gold-400 font-semibold border-l-2 border-gold-500'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                }`}
              >
                <Icon className={`h-5 w-5 ${isActive ? 'text-gold-400' : 'text-slate-400'}`} />
                <span>{item.name}</span>
              </Link>
            );
          })}

          {/* Logout button */}
          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-3 py-3 rounded-xl text-sm font-medium tracking-wide text-red-400 hover:bg-red-500/10 transition-all duration-300 text-left mt-6"
          >
            <LogOut className="h-5 w-5" />
            <span>Logout</span>
          </button>
        </div>

        {/* Brand Bottom Panel */}
        <div className="mt-8 pt-6 border-t border-white/5 text-center px-4">
          <Link to="/" onClick={() => { if (window.innerWidth < 768 && toggleSidebar) { toggleSidebar(); } }}>
            <div className="flex justify-center mb-1">
              <Award className="h-5 w-5 text-gold-500 opacity-60" />
            </div>
            <span className="text-[10px] text-slate-500 font-serif tracking-widest hover:text-gold-400 transition-colors duration-300 block">
              GRAND SIERRA RESORT
            </span>
          </Link>
        </div>
      </div>
    </aside>
  );
}
