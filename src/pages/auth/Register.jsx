import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, CheckCircle2 } from 'lucide-react';
import { useSimulation } from '../../context/SimulationContext';

export default function Register() {
  const { loginAs } = useSimulation();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [registered, setRegistered] = useState(false);
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) {
      alert('Passwords do not match');
      return;
    }
    setRegistered(true);
    setTimeout(() => {
      loginAs('customer');
      navigate('/dashboard/customer');
    }, 2000);
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md glass-panel p-8 rounded-3xl border border-white/10 shadow-2xl space-y-6 animate-fade-in">
        <div className="text-center space-y-2">
          <span className="text-xs uppercase tracking-widest text-gold-500 font-bold">New Account</span>
          <h2 className="text-3xl font-serif text-white">Guest Registration</h2>
          <p className="text-slate-400 text-xs font-light">Join Grand Sierra Resort to unlock reservations and check details.</p>
        </div>

        {registered ? (
          <div className="bg-emerald-500/10 border border-emerald-500/20 p-6 rounded-xl text-center space-y-3">
            <CheckCircle2 className="h-10 w-10 text-emerald-400 mx-auto" />
            <h3 className="text-sm font-semibold text-white">Registration Complete</h3>
            <p className="text-xs text-slate-400">Welcome to Grand Sierra Resort! Logging you in...</p>
          </div>
        ) : (
          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold text-gold-400 uppercase tracking-widest mb-1.5 flex items-center gap-1">
                <User className="h-3.5 w-3.5 text-gold-500" /> Full Name
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Lord Arthur Sterling"
                className="glass-input w-full text-xs"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-gold-400 uppercase tracking-widest mb-1.5 flex items-center gap-1">
                <Mail className="h-3.5 w-3.5 text-gold-500" /> Email Address
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="sterling@example.com"
                className="glass-input w-full text-xs"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-gold-400 uppercase tracking-widest mb-1.5 flex items-center gap-1">
                <Lock className="h-3.5 w-3.5 text-gold-500" /> Password
              </label>
              <input
                type="password"
                required
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="••••••••"
                className="glass-input w-full text-xs"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-gold-400 uppercase tracking-widest mb-1.5 flex items-center gap-1">
                <Lock className="h-3.5 w-3.5 text-gold-500" /> Confirm Password
              </label>
              <input
                type="password"
                required
                value={form.confirm}
                onChange={(e) => setForm({ ...form, confirm: e.target.value })}
                placeholder="••••••••"
                className="glass-input w-full text-xs"
              />
            </div>

            <button
              type="submit"
              className="w-full golden-solid-btn py-3 font-bold uppercase tracking-wider text-xs"
            >
              Register & Sign In
            </button>
          </form>
        )}

        <div className="text-center text-xs text-slate-500">
          <span>Already registered? </span>
          <Link to="/login" className="text-gold-400 hover:text-gold-300 font-semibold underline">
            Sign In here
          </Link>
        </div>
      </div>
    </div>
  );
}
