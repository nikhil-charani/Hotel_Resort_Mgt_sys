import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, CheckCircle2, ChevronLeft } from 'lucide-react';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleReset = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md glass-panel p-8 rounded-3xl border border-white/10 shadow-2xl space-y-6 animate-fade-in">
        <Link to="/login" className="inline-flex items-center space-x-1 text-xs text-slate-400 hover:text-gold-400 transition">
          <ChevronLeft className="h-4 w-4" />
          <span>Back to Login</span>
        </Link>

        <div className="text-center space-y-2">
          <span className="text-xs uppercase tracking-widest text-gold-500 font-bold">Account Recovery</span>
          <h2 className="text-3xl font-serif text-white">Reset Password</h2>
          <p className="text-slate-400 text-xs font-light">Input your email address to receive secure recovery links.</p>
        </div>

        {sent ? (
          <div className="bg-emerald-500/10 border border-emerald-500/20 p-6 rounded-xl text-center space-y-3">
            <CheckCircle2 className="h-10 w-10 text-emerald-400 mx-auto" />
            <h3 className="text-sm font-semibold text-white">Recovery Link Sent</h3>
            <p className="text-xs text-slate-400">Please check your inbox at {email} for instructions.</p>
          </div>
        ) : (
          <form onSubmit={handleReset} className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold text-gold-400 uppercase tracking-widest mb-1.5 flex items-center gap-1">
                <Mail className="h-3.5 w-3.5 text-gold-500" /> Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="sterling@example.com"
                className="glass-input w-full text-xs"
              />
            </div>

            <button
              type="submit"
              className="w-full golden-solid-btn py-3 font-bold uppercase tracking-wider text-xs"
            >
              Send Recovery Link
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
