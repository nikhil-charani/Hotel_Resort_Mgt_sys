import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, Bell, User, LogOut, ChevronDown, Key } from 'lucide-react';
import { useSimulation } from '../../context/SimulationContext';

import useAuth from '../../hooks/useAuth';

export default function Navbar({ onToggleNotifications }) {
  const { user, logout: apiLogout } = useAuth();
  const { notifications } = useSimulation();
  const [isOpen, setIsOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const currentUser = user;

  const handleLogout = () => {
    apiLogout();
    setProfileDropdownOpen(false);
    navigate('/');
  };

  const navLinks = [
    { name: 'Rooms', path: '/rooms' },
    { name: 'Restaurant', path: '/restaurant' },
    { name: 'Facilities', path: '/facilities' },
    { name: 'Offers', path: '/offers' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
    { name: 'FAQ', path: '/faq' }
  ];

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <nav className="sticky top-0 z-50 glass-panel border-b border-white/10 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center space-x-2 group">
              <span className="text-2xl font-serif tracking-widest text-gold-500 font-bold group-hover:text-gold-400 transition-colors duration-300">
                GRAND SIERRA RESORT
              </span>
            </Link>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex space-x-1 lg:space-x-4">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`px-3 py-2 rounded-md text-sm font-medium tracking-wide transition-all duration-300 ${
                    isActive
                      ? 'text-gold-400 font-semibold border-b-2 border-gold-500 rounded-none'
                      : 'text-slate-300 hover:text-gold-300 hover:bg-white/5'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* User actions / CTAs */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Notification Bell */}
            <button
              onClick={onToggleNotifications}
              className="relative p-2 rounded-full text-slate-300 hover:text-gold-400 hover:bg-white/5 transition-all duration-300 focus:outline-none"
            >
              <Bell className="h-5 w-5" />
              {unreadCount > 0 && (
                <span className="absolute top-0 right-0 block h-2.5 w-2.5 rounded-full bg-amber-500 ring-2 ring-navy-950 animate-ping"></span>
              )}
            </button>

            {currentUser ? (
              <div className="relative">
                <button
                  onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                  className="flex items-center space-x-2 p-1 rounded-full hover:bg-white/5 transition-all focus:outline-none"
                >
                  <img
                    className="h-9 w-9 rounded-full object-cover border border-gold-500/50"
                    src={currentUser.avatar}
                    alt={currentUser.name}
                  />
                  <span className="text-sm font-medium text-slate-200 hidden lg:inline">{currentUser.name}</span>
                  <ChevronDown className="h-4 w-4 text-slate-400" />
                </button>

                {profileDropdownOpen && (
                  <div className="origin-top-right absolute right-0 mt-2 w-56 rounded-xl shadow-2xl glass-panel border border-white/10 overflow-hidden py-1 animate-fade-in">
                    <div className="px-4 py-3 border-b border-white/5">
                      <p className="text-xs text-slate-400 tracking-wider uppercase font-semibold">Logged in as</p>
                      <p className="text-sm font-semibold text-gold-300 truncate">{currentUser.name}</p>
                      <span className="inline-block mt-1 px-2 py-0.5 text-[10px] font-bold bg-gold-500/20 text-gold-300 border border-gold-500/30 rounded uppercase tracking-wider">
                        {currentUser.role}
                      </span>
                    </div>

                    <Link
                      to={`/dashboard/${currentUser.role}`}
                      onClick={() => setProfileDropdownOpen(false)}
                      className="flex items-center space-x-2 px-4 py-3 text-sm text-slate-200 hover:bg-white/10 transition-colors"
                    >
                      <User className="h-4 w-4 text-gold-500" />
                      <span>Go to Dashboard</span>
                    </Link>

                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center space-x-2 px-4 py-3 text-sm text-red-400 hover:bg-white/10 transition-colors text-left"
                    >
                      <LogOut className="h-4 w-4" />
                      <span>Log Out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link to="/login" className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition">
                  Sign In
                </Link>
                <Link to="/rooms" className="golden-solid-btn">
                  Book Now
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            <button
              onClick={onToggleNotifications}
              className="relative p-2 rounded-full text-slate-300 hover:text-gold-400 hover:bg-white/5 transition-all duration-300"
            >
              <Bell className="h-5 w-5" />
              {unreadCount > 0 && (
                <span className="absolute top-0 right-0 block h-2.5 w-2.5 rounded-full bg-amber-500 ring-2 ring-navy-950"></span>
              )}
            </button>
            
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-white hover:bg-white/5 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden glass-panel border-t border-white/5 animate-fade-in">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`block px-3 py-2 rounded-md text-base font-medium transition-all ${
                    isActive
                      ? 'text-gold-400 bg-white/5 font-semibold'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>
          <div className="pt-4 pb-3 border-t border-white/5 px-5">
            {currentUser ? (
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <img className="h-10 w-10 rounded-full border border-gold-500/50" src={currentUser.avatar} alt="" />
                  <div>
                    <div className="text-base font-medium text-white">{currentUser.name}</div>
                    <div className="text-sm font-medium text-slate-400">{currentUser.email}</div>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Link
                    to={`/dashboard/${currentUser.role}`}
                    onClick={() => setIsOpen(false)}
                    className="p-2 rounded-full text-gold-400 hover:bg-white/5"
                  >
                    <User className="h-5 w-5" />
                  </Link>
                  <button onClick={handleLogout} className="p-2 rounded-full text-red-400 hover:bg-white/5">
                    <LogOut className="h-5 w-5" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col space-y-2">
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="w-full text-center px-4 py-2 border border-white/20 text-slate-300 rounded-lg"
                >
                  Sign In
                </Link>
                <Link
                  to="/rooms"
                  onClick={() => setIsOpen(false)}
                  className="w-full text-center golden-solid-btn"
                >
                  Book Now
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
