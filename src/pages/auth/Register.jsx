import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Phone, CheckCircle2, Loader2 } from 'lucide-react';
import useAuth from '../../hooks/useAuth';
import { useToast } from '../../context/ToastContext';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const { addToast } = useToast();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [registered, setRegistered] = useState(false);

  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/;

  const handleRegister = async (e) => {
    e.preventDefault();
    if (loading) return;

    setErrorMsg('');

    // Input Validations
    if (!form.fullName.trim()) {
      return setErrorMsg('Full Name is required.');
    }
    if (!form.phone.trim()) {
      return setErrorMsg('Phone Number is required.');
    }
    if (!passwordRegex.test(form.password)) {
      return setErrorMsg(
        'Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character.'
      );
    }
    if (form.password !== form.confirmPassword) {
      return setErrorMsg('Passwords do not match.');
    }

    setLoading(true);

    try {
      await register(
        form.fullName,
        form.email,
        form.phone,
        form.password,
        form.confirmPassword
      );
      setRegistered(true);
      addToast('Registration complete! Welcome to Grand Sierra Resort.', 'success');
      setTimeout(() => {
        navigate('/dashboard/guest');
      }, 2000);
    } catch (err) {
      setErrorMsg(err.message || 'Registration failed. Please try again.');
      addToast(err.message || 'Registration failed. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12 font-sans">
      <div className="w-full max-w-md glass-panel p-8 rounded-3xl border border-white/10 shadow-2xl space-y-6 animate-fade-in">
        <div className="text-center space-y-2">
          <span className="text-xs uppercase tracking-widest text-gold-500 font-bold">New Account</span>
          <h2 className="text-3xl font-serif text-white">Guest Registration</h2>
          <p className="text-slate-400 text-xs font-light">Join Grand Sierra Resort to unlock reservations and check details.</p>
        </div>

        {errorMsg && (
          <div className="bg-rose-500/10 border border-rose-500/20 px-4 py-2.5 rounded-xl text-center text-xs font-semibold text-rose-400">
            {errorMsg}
          </div>
        )}

        {registered ? (
          <div className="bg-emerald-500/10 border border-emerald-500/20 p-6 rounded-xl text-center space-y-3">
            <CheckCircle2 className="h-10 w-10 text-emerald-400 mx-auto" />
            <h3 className="text-sm font-semibold text-white">Registration Complete</h3>
            <p className="text-xs text-slate-400">Welcome to Grand Sierra Resort! Redirecting to dashboard...</p>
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
                disabled={loading}
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                placeholder="Lord Arthur Sterling"
                className="glass-input w-full text-xs disabled:opacity-50"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-gold-400 uppercase tracking-widest mb-1.5 flex items-center gap-1">
                <Mail className="h-3.5 w-3.5 text-gold-500" /> Email Address
              </label>
              <input
                type="email"
                required
                disabled={loading}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="sterling@example.com"
                className="glass-input w-full text-xs disabled:opacity-50"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-gold-400 uppercase tracking-widest mb-1.5 flex items-center gap-1">
                <Phone className="h-3.5 w-3.5 text-gold-500" /> Phone Number
              </label>
              <input
                type="text"
                required
                disabled={loading}
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+1 (555) 201-8899"
                className="glass-input w-full text-xs disabled:opacity-50"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-gold-400 uppercase tracking-widest mb-1.5 flex items-center gap-1">
                <Lock className="h-3.5 w-3.5 text-gold-500" /> Password
              </label>
              <input
                type="password"
                required
                disabled={loading}
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="••••••••"
                className="glass-input w-full text-xs disabled:opacity-50"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-gold-400 uppercase tracking-widest mb-1.5 flex items-center gap-1">
                <Lock className="h-3.5 w-3.5 text-gold-500" /> Confirm Password
              </label>
              <input
                type="password"
                required
                disabled={loading}
                value={form.confirmPassword}
                onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                placeholder="••••••••"
                className="glass-input w-full text-xs disabled:opacity-50"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full golden-solid-btn py-3 flex items-center justify-center gap-2 font-bold uppercase tracking-wider text-xs cursor-pointer disabled:opacity-50"
            >
              {loading && <Loader2 className="h-4.5 w-4.5 animate-spin" />}
              <span>{loading ? 'Processing...' : 'Register & Sign In'}</span>
            </button>
          </form>
        )}

        <div className="text-center text-xs text-slate-500">
          <span>Already registered? </span>
          <Link to="/login/guest" className="text-gold-400 hover:text-gold-300 font-semibold underline">
            Sign In here
          </Link>
        </div>
      </div>
    </div>
  );
}
