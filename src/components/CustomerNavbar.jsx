import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import { Menu, X, User, LogOut, Award, CalendarDays, History, Star } from 'lucide-react';

export default function CustomerNavbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinks = [
    { name: 'Dashboard', path: '/customer/dashboard', icon: Award },
    { name: 'Search Rooms', path: '/customer/search-rooms', icon: CalendarDays },
    { name: 'My Bookings', path: '/customer/bookings', icon: History },
    { name: 'Profile', path: '/customer/profile', icon: User },
    { name: 'Reviews', path: '/customer/reviews', icon: Star }
  ];

  return (
    <nav className="bg-navy-950/80 backdrop-blur-md border-b border-white/10 sticky top-0 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Resort Branding Logo */}
          <div className="flex items-center">
            <Link to="/customer/dashboard" className="flex items-center space-x-2">
              <Award className="h-8 w-8 text-gold-500" />
              <span className="font-serif text-lg tracking-widest text-white hover:text-gold-400 transition-colors duration-300">
                GRAND SIERRA
              </span>
            </Link>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-slate-300 hover:text-gold-400 text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 transition-colors duration-300"
                >
                  <Icon className="h-4 w-4 text-gold-500/80" />
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </div>

          {/* User Account Controls */}
          <div className="hidden md:flex items-center">
            {isAuthenticated && user ? (
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center space-x-3 focus:outline-none p-1.5 rounded-full hover:bg-white/5 transition-all"
                >
                  <img
                    src={user.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=120'}
                    alt={user.fullName}
                    className="h-9 w-9 rounded-full object-cover border border-gold-500/50"
                  />
                  <span className="text-sm font-semibold text-slate-200">{user.fullName}</span>
                </button>

                {dropdownOpen && (
                  <div className="origin-top-right absolute right-0 mt-2 w-48 rounded-xl shadow-2xl glass-panel border border-white/10 overflow-hidden py-1 animate-fade-in bg-navy-900/95">
                    <div className="px-4 py-2 border-b border-white/5">
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Access Scope</p>
                      <span className="inline-block mt-0.5 px-2 py-0.5 text-[9px] font-extrabold bg-gold-500/20 text-gold-300 border border-gold-500/30 rounded uppercase">
                        {user.role}
                      </span>
                    </div>

                    <Link
                      to="/customer/profile"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center space-x-2 px-4 py-2.5 text-xs text-slate-200 hover:bg-white/10 transition-colors"
                    >
                      <User className="h-4 w-4 text-gold-500" />
                      <span>My Profile</span>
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
            ) : (
              <Link
                to="/login"
                className="bg-gradient-to-r from-gold-600 to-gold-500 text-slate-950 px-5 py-2.5 rounded-lg text-xs uppercase font-extrabold tracking-wider hover:opacity-90 transition-all"
              >
                Sign In
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-white hover:bg-white/5 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-navy-950 border-b border-white/10 px-2 pt-2 pb-4 space-y-1 sm:px-3 animate-slide-in">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className="text-slate-300 hover:text-gold-400 block px-3 py-3 rounded-md text-sm font-semibold uppercase tracking-wider flex items-center gap-3 transition-colors"
              >
                <Icon className="h-5 w-5 text-gold-500" />
                <span>{link.name}</span>
              </Link>
            );
          })}
          {isAuthenticated && (
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleLogout();
              }}
              className="w-full text-left text-red-400 hover:bg-white/5 block px-3 py-3 rounded-md text-sm font-semibold uppercase tracking-wider flex items-center gap-3 transition-colors"
            >
              <LogOut className="h-5 w-5" />
              <span>Log Out</span>
            </button>
          )}
        </div>
      )}
    </nav>
  );
}
