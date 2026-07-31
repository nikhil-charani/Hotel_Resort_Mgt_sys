import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, Mail, Lock, LogIn } from 'lucide-react';
import { useSimulation } from '../../context/SimulationContext';

export default function Login() {
  const { loginAs, mockUsers } = useSimulation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // In demo mode, try to match by email role, else log in as first available or default guest
    const matchedUser = mockUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (matchedUser) {
      loginAs(matchedUser.role);
      navigate(`/dashboard/${matchedUser.role}`);
    } else {
      loginAs('customer');
      navigate('/dashboard/customer');
    }
  };

  const handleDemoLogin = (role) => {
    loginAs(role);
    navigate(`/dashboard/${role}`);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 relative">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8 glass-panel rounded-3xl overflow-hidden border border-white/10 shadow-2xl p-6 sm:p-8 relative">
        {/* Left Side: Standard Login Form */}
        <div className="space-y-6 pr-0 md:pr-6 border-r-0 md:border-r border-white/10">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-widest text-gold-500 font-bold">Portal Access</span>
            <h2 className="text-3xl font-serif text-white">Guest & Staff Login</h2>
            <p className="text-slate-400 text-xs font-light">Input your credentials or use the helper panel to switch roles.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold text-gold-400 uppercase tracking-widest mb-1.5 flex items-center gap-1">
                <Mail className="h-3.5 w-3.5 text-gold-500" /> Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="john@example.com"
                className="glass-input w-full text-xs"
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
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="glass-input w-full text-xs"
              />
            </div>

            <button
              type="submit"
              className="w-full golden-solid-btn py-3 flex items-center justify-center gap-2 font-bold uppercase tracking-wider text-xs"
            >
              <LogIn className="h-4.5 w-4.5" />
              <span>Sign In</span>
            </button>
          </form>

          <div className="text-center text-xs text-slate-500">
            <span>New resident? </span>
            <Link to="/register" className="text-gold-400 hover:text-gold-300 font-semibold underline">
              Create an Account
            </Link>
          </div>
        </div>

        {/* Right Side: Demo Quick-Connect Panel */}
        <div className="space-y-6 pl-0 md:pl-6 flex flex-col justify-between pt-6 md:pt-0">
          <div className="space-y-2">
            <h3 className="text-xl font-serif text-gold-300 flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-gold-500" />
              <span>Demo Quick-Connect</span>
            </h3>
            <p className="text-[10px] text-slate-400 leading-relaxed font-light">
              Since there is no backend, you can click any role below to bypass authentication and launch that specific role dashboard.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2 flex-1 pt-4">
            {mockUsers.map((user) => (
              <button
                key={user.role}
                onClick={() => handleDemoLogin(user.role)}
                className="flex flex-col items-center justify-center p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:border-gold-500/40 hover:bg-white/5 transition-all text-center space-y-1.5"
              >
                <img src={user.avatar} alt="" className="h-8 w-8 rounded-full border border-white/10 object-cover" />
                <span className="text-[10px] font-bold text-white capitalize">{user.role}</span>
                <span className="text-[8px] text-slate-500 truncate max-w-full">{user.name.split(' ')[0]}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
