import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams, Navigate } from 'react-router-dom';
import { ShieldCheck, Mail, Lock, LogIn, Loader2 } from 'lucide-react';
import useAuth from '../../hooks/useAuth';
import { useToast } from '../../context/ToastContext';

export default function Login() {
  const { role } = useParams();
  const navigate = useNavigate();
  const { login, isAuthenticated, user, loading: authLoading } = useAuth();
  const { addToast } = useToast();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Validate path parameter role
  const validRoles = ['guest', 'employee', 'manager', 'admin'];
  if (!role || !validRoles.includes(role)) {
    return <Navigate to="/login" replace />;
  }

  // If already authenticated, redirect to appropriate dashboard
  if (isAuthenticated && user) {
    return <Navigate to={`/dashboard/${user.role}`} replace />;
  }

  const handleLogin = async (e) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    setErrorMsg('');

    try {
      const loggedUser = await login(email, password, role);
      addToast(`Welcome back, ${loggedUser.fullName || 'User'}!`, 'success');
      navigate(`/dashboard/${loggedUser.role}`);
    } catch (err) {
      setErrorMsg(err.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  // Mock Users data matching seed script to feed Quick-Connect
  const mockUsers = [
    { name: 'John Doe', email: 'john@example.com', role: 'guest', portal: 'guest', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=120' },
    { name: 'Arthur Pendragon', email: 'manager@grandsierraresort.com', role: 'manager', portal: 'manager', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=120' },
    { name: 'Emily Watson', email: 'receptionist@grandsierraresort.com', role: 'receptionist', portal: 'employee', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120' },
    { name: 'Maria Gomez', email: 'housekeeping@grandsierraresort.com', role: 'housekeeping', portal: 'employee', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=120' },
    { name: 'Chef Francois', email: 'chef@grandsierraresort.com', role: 'restaurant', portal: 'employee', avatar: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&q=80&w=120' },
    { name: 'David Miller', email: 'engineering@grandsierraresort.com', role: 'maintenance', portal: 'employee', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120' },
    { name: 'Admin Manager', email: 'admin@grandsierraresort.com', role: 'admin', portal: 'admin', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=120' }
  ];

  // Filter Quick-Connect users by current login portal
  const filteredDemos = mockUsers.filter(u => u.portal === role);

  const handleDemoLogin = async (demoEmail) => {
    if (loading) return;
    setLoading(true);
    setErrorMsg('');
    try {
      // Seed script populates accounts with 'Password123!'
      const loggedUser = await login(demoEmail, 'Password123!', role);
      addToast(`Logged in as ${loggedUser.fullName} (Demo).`, 'success');
      navigate(`/dashboard/${loggedUser.role}`);
    } catch (err) {
      setErrorMsg(err.message || 'Demo access failed.');
    } finally {
      setLoading(false);
    }
  };

  const getPortalTitle = () => {
    switch (role) {
      case 'admin': return 'Administrator Portal';
      case 'manager': return 'Manager Portal';
      case 'employee': return 'Staff Portal';
      default: return 'Guest Portal';
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 relative font-sans">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8 glass-panel rounded-3xl overflow-hidden border border-white/10 shadow-2xl p-6 sm:p-8 relative animate-fade-in">
        {/* Left Side: Standard Login Form */}
        <div className="space-y-6 pr-0 md:pr-6 border-r-0 md:border-r border-white/10 flex flex-col justify-between">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-widest text-gold-500 font-bold">{getPortalTitle()}</span>
            <h2 className="text-3xl font-serif text-white">Security Sign-In</h2>
            <p className="text-slate-400 text-xs font-light">Input your credentials or use the helper panel to switch roles.</p>
          </div>

          {errorMsg && (
            <div className="bg-rose-500/10 border border-rose-500/20 px-4 py-2.5 rounded-xl text-center text-xs font-semibold text-rose-400">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold text-gold-400 uppercase tracking-widest mb-1.5 flex items-center gap-1">
                <Mail className="h-3.5 w-3.5 text-gold-500" /> Email Address
              </label>
              <input
                type="email"
                required
                disabled={loading}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="john@example.com"
                className="glass-input w-full text-xs disabled:opacity-50"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-[10px] font-bold text-gold-400 uppercase tracking-widest flex items-center gap-1">
                  <Lock className="h-3.5 w-3.5 text-gold-500" /> Password
                </label>
                <Link to="/forgot-password" className="text-[10px] text-gold-400 hover:text-gold-300 font-semibold">
                  Forgot?
                </Link>
              </div>
              <input
                type="password"
                required
                disabled={loading}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="glass-input w-full text-xs disabled:opacity-50"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full golden-solid-btn py-3 flex items-center justify-center gap-2 font-bold uppercase tracking-wider text-xs cursor-pointer disabled:opacity-50"
            >
              {loading ? (
                <Loader2 className="h-4.5 w-4.5 animate-spin" />
              ) : (
                <LogIn className="h-4.5 w-4.5" />
              )}
              <span>{loading ? 'Authenticating...' : 'Sign In'}</span>
            </button>
          </form>

          {role === 'guest' && (
            <div className="text-center text-xs text-slate-500 pt-2">
              <span>New resident? </span>
              <Link to="/register" className="text-gold-400 hover:text-gold-300 font-semibold underline">
                Create an Account
              </Link>
            </div>
          )}
          
          {role !== 'guest' && (
            <div className="text-center text-xs text-slate-500 pt-2">
              <Link to="/login" className="text-gold-400 hover:text-gold-300 font-semibold hover:underline">
                &larr; Access Portals
              </Link>
            </div>
          )}
        </div>

        {/* Right Side: Demo Quick-Connect Panel */}
        <div className="space-y-6 pl-0 md:pl-6 flex flex-col justify-between pt-6 md:pt-0">
          <div className="space-y-2">
            <h3 className="text-xl font-serif text-gold-300 flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-gold-500" />
              <span>Demo Quick-Connect</span>
            </h3>
            <p className="text-[10px] text-slate-400 leading-relaxed font-light">
              Choose one of the authorized accounts below to instantly authenticate and access the {role.toUpperCase()} portal dashboard.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2 flex-1 pt-4 max-h-60 overflow-y-auto no-scrollbar">
            {filteredDemos.map((demoUser) => (
              <button
                key={demoUser.role}
                onClick={() => handleDemoLogin(demoUser.email)}
                disabled={loading}
                className="flex flex-col items-center justify-center p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:border-gold-500/40 hover:bg-white/5 transition-all text-center space-y-1.5 cursor-pointer disabled:opacity-50"
              >
                <img src={demoUser.avatar} alt="" className="h-8 w-8 rounded-full border border-white/10 object-cover" />
                <span className="text-[10px] font-bold text-white capitalize">{demoUser.role}</span>
                <span className="text-[8px] text-slate-500 truncate max-w-full">{demoUser.name.split(' ')[0]}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
