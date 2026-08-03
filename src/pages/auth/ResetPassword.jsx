import React, { useState } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { Lock, CheckCircle2, Loader2, ChevronLeft } from 'lucide-react';
import { authService } from '../../api/authService';

export default function ResetPassword() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get('token');

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [success, setSuccess] = useState(false);

  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    setErrorMsg('');

    if (!token) {
      return setErrorMsg('Reset token is missing in URL.');
    }
    if (!passwordRegex.test(password)) {
      return setErrorMsg(
        'Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character.'
      );
    }
    if (password !== confirmPassword) {
      return setErrorMsg('Passwords do not match.');
    }

    setLoading(true);

    try {
      await authService.resetPassword(token, password, confirmPassword);
      setSuccess(true);
      setTimeout(() => {
        navigate('/login');
      }, 3000);
    } catch (err) {
      setErrorMsg(err.message || 'Token expired or invalid.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 font-sans">
      <div className="w-full max-w-md glass-panel p-8 rounded-3xl border border-white/10 shadow-2xl space-y-6 animate-fade-in">
        <Link to="/login" className="inline-flex items-center space-x-1 text-xs text-slate-400 hover:text-gold-400 transition">
          <ChevronLeft className="h-4 w-4" />
          <span>Back to Portal Access</span>
        </Link>

        <div className="text-center space-y-2">
          <span className="text-xs uppercase tracking-widest text-gold-500 font-bold">Secure Reset</span>
          <h2 className="text-3xl font-serif text-white">Create New Password</h2>
          <p className="text-slate-400 text-xs font-light">Input your new password below. It must be strong and secure.</p>
        </div>

        {errorMsg && (
          <div className="bg-rose-500/10 border border-rose-500/20 px-4 py-2.5 rounded-xl text-center text-xs font-semibold text-rose-400">
            {errorMsg}
          </div>
        )}

        {success ? (
          <div className="bg-emerald-500/10 border border-emerald-500/20 p-6 rounded-xl text-center space-y-3">
            <CheckCircle2 className="h-10 w-10 text-emerald-400 mx-auto" />
            <h3 className="text-sm font-semibold text-white">Password Updated</h3>
            <p className="text-xs text-slate-400">Your password was successfully updated. Redirecting to portal access...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold text-gold-400 uppercase tracking-widest mb-1.5 flex items-center gap-1">
                <Lock className="h-3.5 w-3.5 text-gold-500" /> New Password
              </label>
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

            <div>
              <label className="block text-[10px] font-bold text-gold-400 uppercase tracking-widest mb-1.5 flex items-center gap-1">
                <Lock className="h-3.5 w-3.5 text-gold-500" /> Confirm New Password
              </label>
              <input
                type="password"
                required
                disabled={loading}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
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
              <span>{loading ? 'Updating Password...' : 'Save Password'}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
