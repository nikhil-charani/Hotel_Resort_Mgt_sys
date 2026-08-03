import React, { useState } from 'react';
import { User, Phone, MapPin, Mail, ShieldCheck, Lock, Loader2 } from 'lucide-react';
import { useSimulation } from '../../context/SimulationContext';
import useAuth from '../../hooks/useAuth';

export default function CustomerProfile() {
  const { user, updateProfile, changePassword } = useAuth();
  const { addNotification } = useSimulation();

  // Profile Form State
  const [name, setName] = useState(user?.fullName || '');
  const [email] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [address, setAddress] = useState('456 Sterling Heights Way, Seattle, WA');
  const [loading, setLoading] = useState(false);
  const [profileError, setProfileError] = useState('');
  const [saved, setSaved] = useState(false);

  // Password Form State
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [pwdLoading, setPwdLoading] = useState(false);
  const [pwdError, setPwdError] = useState('');
  const [pwdSuccess, setPwdSuccess] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    setProfileError('');
    setSaved(false);

    try {
      await updateProfile(name, phone);
      setSaved(true);
      addNotification('Profile Updated', 'Your profile details have been saved.', 'success');
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      setProfileError(err.message || 'Failed to update profile details.');
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (pwdLoading) return;

    setPwdError('');
    setPwdSuccess(false);

    if (newPassword !== confirmPassword) {
      return setPwdError('New passwords do not match.');
    }

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/;
    if (!passwordRegex.test(newPassword)) {
      return setPwdError('Password must be at least 8 characters long and contain uppercase, lowercase, number, and special character.');
    }

    setPwdLoading(true);

    try {
      await changePassword(currentPassword, newPassword, confirmPassword);
      setPwdSuccess(true);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      addNotification('Password Updated', 'Your access credentials have been changed.', 'success');
      setTimeout(() => setPwdSuccess(false), 3000);
    } catch (err) {
      setPwdError(err.message || 'Failed to change password. Verify your current password.');
    } finally {
      setPwdLoading(false);
    }
  };

  const getPortalLabel = () => {
    switch (user?.role) {
      case 'admin': return 'Gold Admin';
      case 'manager': return 'Executive Manager';
      case 'guest': return 'Gold Resident';
      default: return 'Corporate Staff';
    }
  };

  return (
    <div className="space-y-8 max-w-2xl mx-auto animate-fade-in font-sans">
      {/* Profile Details Card */}
      <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 space-y-6">
        <div className="border-b border-white/10 pb-4">
          <h2 className="text-2xl font-serif text-white">Profile Details</h2>
          <p className="text-xs text-slate-400 font-light">Edit your contact details and preferences for your account.</p>
        </div>

        {saved && (
          <div className="bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-xl text-center text-xs font-semibold text-emerald-400">
            Changes Saved Successfully
          </div>
        )}

        {profileError && (
          <div className="bg-rose-500/10 border border-rose-500/20 p-4 rounded-xl text-center text-xs font-semibold text-rose-400">
            {profileError}
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-4">
          <div className="flex items-center space-x-4 mb-6">
            <img 
              src={
                user?.role === 'admin' 
                  ? 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=120' 
                  : user?.role === 'manager'
                  ? 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=120'
                  : 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=120'
              } 
              alt="" 
              className="h-16 w-16 rounded-full border border-gold-500/50 object-cover" 
            />
            <div>
              <h3 className="text-sm font-semibold text-white">{name}</h3>
              <span className="text-[10px] text-gold-400 font-bold uppercase tracking-wider">{getPortalLabel()}</span>
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-gold-400 uppercase tracking-widest mb-1.5 flex items-center gap-1">
              <User className="h-3.5 w-3.5 text-gold-500" /> Full Name
            </label>
            <input
              type="text"
              required
              disabled={loading}
              value={name}
              onChange={(e) => setName(e.target.value)}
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
              disabled
              value={email}
              className="glass-input w-full text-xs opacity-50 cursor-not-allowed"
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
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="glass-input w-full text-xs disabled:opacity-50"
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-gold-400 uppercase tracking-widest mb-1.5 flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-gold-500" /> Residential Address
            </label>
            <input
              type="text"
              required
              disabled={loading}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="glass-input w-full text-xs disabled:opacity-50"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full golden-solid-btn py-3 flex items-center justify-center gap-2 font-bold uppercase tracking-wider text-xs cursor-pointer disabled:opacity-50"
          >
            {loading && <Loader2 className="h-4.5 w-4.5 animate-spin" />}
            <span>{loading ? 'Saving Details...' : 'Save Profile Details'}</span>
          </button>
        </form>
      </div>

      {/* Change Password Card */}
      <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 space-y-6">
        <div className="border-b border-white/10 pb-4">
          <h2 className="text-2xl font-serif text-white flex items-center gap-2">
            <Lock className="h-5 w-5 text-gold-500" />
            <span>Update Password</span>
          </h2>
          <p className="text-xs text-slate-400 font-light">Modify your security access passkey. Keep it secure.</p>
        </div>

        {pwdSuccess && (
          <div className="bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-xl text-center text-xs font-semibold text-emerald-400 animate-fade-in">
            Password Changed Successfully
          </div>
        )}

        {pwdError && (
          <div className="bg-rose-500/10 border border-rose-500/20 p-4 rounded-xl text-center text-xs font-semibold text-rose-400 animate-fade-in">
            {pwdError}
          </div>
        )}

        <form onSubmit={handlePasswordChange} className="space-y-4">
          <div>
            <label className="block text-[10px] font-bold text-gold-400 uppercase tracking-widest mb-1.5 flex items-center gap-1">
              Current Password
            </label>
            <input
              type="password"
              required
              disabled={pwdLoading}
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="••••••••"
              className="glass-input w-full text-xs disabled:opacity-50"
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-gold-400 uppercase tracking-widest mb-1.5 flex items-center gap-1">
              New Password
            </label>
            <input
              type="password"
              required
              disabled={pwdLoading}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="••••••••"
              className="glass-input w-full text-xs disabled:opacity-50"
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-gold-400 uppercase tracking-widest mb-1.5 flex items-center gap-1">
              Confirm New Password
            </label>
            <input
              type="password"
              required
              disabled={pwdLoading}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              className="glass-input w-full text-xs disabled:opacity-50"
            />
          </div>

          <button
            type="submit"
            disabled={pwdLoading}
            className="w-full golden-solid-btn py-3 flex items-center justify-center gap-2 font-bold uppercase tracking-wider text-xs cursor-pointer disabled:opacity-50"
          >
            {pwdLoading && <Loader2 className="h-4.5 w-4.5 animate-spin" />}
            <span>{pwdLoading ? 'Updating Security Passkey...' : 'Update Password'}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
