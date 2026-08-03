import React, { useState, useEffect } from 'react';
import useAuth from '../hooks/useAuth';
import { userService } from '../services/userService';
import CustomerNavbar from '../components/CustomerNavbar';
import { useToast } from '../context/ToastContext';
import { User, Phone, MapPin, Mail, Lock, Loader2, CheckCircle2 } from 'lucide-react';

export default function Profile() {
  const { user, accessToken, restoreSession } = useAuth();
  const { addToast } = useToast();
  
  // Profile settings state
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [avatar, setAvatar] = useState('');
  const [loading, setLoading] = useState(false);
  const [profileSuccess, setProfileSuccess] = useState(false);
  const [profileError, setProfileError] = useState('');

  // Password fields state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [pwdLoading, setPwdLoading] = useState(false);
  const [pwdSuccess, setPwdSuccess] = useState(false);
  const [pwdError, setPwdError] = useState('');

  useEffect(() => {
    if (user) {
      setFullName(user.fullName || '');
      setPhone(user.phone || '');
      setAddress(user.address || '');
      setAvatar(user.avatar || '');
    }
  }, [user]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setAvatar(reader.result); // Base64 data URL
    };
    reader.readAsDataURL(file);
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setLoading(true);
    setProfileError('');
    setProfileSuccess(false);

    try {
      await userService.updateProfile(accessToken, fullName, phone, address, avatar);
      setProfileSuccess(true);
      addToast('Personal settings saved successfully.', 'success');
      // Refresh current authentication context to load updated details
      await restoreSession();
      setTimeout(() => setProfileSuccess(false), 3000);
    } catch (err) {
      setProfileError(err.message || 'Failed to update profile details.');
      addToast(err.message || 'Failed to update profile details.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setPwdError('Confirm password does not match new password.');
      return;
    }

    setPwdLoading(true);
    setPwdError('');
    setPwdSuccess(false);

    try {
      await userService.changePassword(accessToken, currentPassword, newPassword, confirmPassword);
      setPwdSuccess(true);
      addToast('Access password updated successfully.', 'success');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setTimeout(() => setPwdSuccess(false), 3000);
    } catch (err) {
      setPwdError(err.message || 'Failed to modify account password.');
      addToast(err.message || 'Failed to modify account password.', 'error');
    } finally {
      setPwdLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-navy-950 text-slate-100 font-sans pb-12">
      <CustomerNavbar />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8 animate-fade-in">
        {/* Header */}
        <div className="space-y-1">
          <h1 className="text-3xl font-serif font-extrabold text-white">Guest Settings</h1>
          <p className="text-xs text-slate-400 font-light">Manage your contact information, residential address, and credentials.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Profile Card */}
          <div className="md:col-span-2 glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 bg-navy-900/30 space-y-6">
            <h2 className="text-lg font-serif font-bold text-white border-b border-white/5 pb-3">Personal Details</h2>

            {profileSuccess && (
              <div className="bg-emerald-500/10 border border-emerald-500/20 px-4 py-2.5 rounded-xl text-center text-xs font-semibold text-emerald-400 flex items-center justify-center gap-2">
                <CheckCircle2 className="h-4 w-4" />
                <span>Profile details saved successfully.</span>
              </div>
            )}

            {profileError && (
              <div className="bg-rose-500/10 border border-rose-500/20 px-4 py-2.5 rounded-xl text-center text-xs font-semibold text-rose-400">
                {profileError}
              </div>
            )}

            <form onSubmit={handleUpdateProfile} className="space-y-4 text-xs">
              {/* Profile Image Uploader */}
              <div className="flex items-center space-x-6 pb-4 border-b border-white/5">
                <div className="relative">
                  <img
                    className="h-16 w-16 rounded-full object-cover border border-gold-500/50 bg-navy-950"
                    src={avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=120'}
                    alt="Profile Avatar"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block">Profile Avatar Image</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="block w-full text-[10px] text-slate-500 file:mr-4 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-[9px] file:font-extrabold file:uppercase file:tracking-wider file:bg-gold-500/10 file:text-gold-400 hover:file:bg-gold-500/20 file:cursor-pointer"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400 flex items-center gap-1">
                    <User className="h-3.5 w-3.5 text-gold-500" /> Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-navy-950 border border-white/10 rounded-xl px-3.5 py-3 text-slate-200 focus:outline-none focus:border-gold-500 transition-colors"
                  />
                </div>
                {/* Phone */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400 flex items-center gap-1">
                    <Phone className="h-3.5 w-3.5 text-gold-500" /> Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-navy-950 border border-white/10 rounded-xl px-3.5 py-3 text-slate-200 focus:outline-none focus:border-gold-500 transition-colors"
                  />
                </div>
              </div>

              {/* Email (Disabled) */}
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400 flex items-center gap-1">
                  <Mail className="h-3.5 w-3.5 text-gold-500" /> Email Address
                </label>
                <input
                  type="email"
                  disabled
                  value={user?.email || ''}
                  className="w-full bg-navy-950/60 border border-white/5 rounded-xl px-3.5 py-3 text-slate-400 cursor-not-allowed focus:outline-none"
                />
                <p className="text-[9px] text-slate-500">Contact admin to modify your registered email address.</p>
              </div>

              {/* Address */}
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400 flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-gold-500" /> Residential Address
                </label>
                <textarea
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="e.g. Suite 400, Luxury Lagoon Boulevard, Seattle, WA"
                  rows="3"
                  className="w-full bg-navy-950 border border-white/10 rounded-xl px-3.5 py-3 text-slate-200 focus:outline-none focus:border-gold-500 transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="bg-gradient-to-r from-gold-600 to-gold-500 text-slate-950 px-6 py-3 rounded-xl text-xs uppercase font-extrabold tracking-wider hover:opacity-90 transition-all duration-300 disabled:opacity-50"
              >
                {loading ? 'Saving...' : 'Save Settings'}
              </button>
            </form>
          </div>

          {/* Password Card */}
          <div className="md:col-span-1 glass-panel p-6 rounded-2xl border border-white/10 bg-navy-900/30 space-y-6">
            <h2 className="text-md font-serif font-bold text-white border-b border-white/5 pb-2 uppercase tracking-wider">Access Codes</h2>

            {pwdSuccess && (
              <div className="bg-emerald-500/10 border border-emerald-500/20 px-4 py-2.5 rounded-xl text-center text-xs font-semibold text-emerald-400 flex items-center justify-center gap-1">
                <CheckCircle2 className="h-4 w-4" />
                <span>Password updated.</span>
              </div>
            )}

            {pwdError && (
              <div className="bg-rose-500/10 border border-rose-500/20 p-3 rounded-xl text-center text-[11px] font-medium text-rose-400">
                {pwdError}
              </div>
            )}

            <form onSubmit={handleChangePassword} className="space-y-4 text-xs">
              {/* Current Password */}
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400 flex items-center gap-1">
                  <Lock className="h-3.5 w-3.5 text-gold-500" /> Current Password
                </label>
                <input
                  type="password"
                  required
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full bg-navy-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-slate-200 focus:outline-none focus:border-gold-500 transition-colors"
                />
              </div>

              {/* New Password */}
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400 flex items-center gap-1">
                  <Lock className="h-3.5 w-3.5 text-gold-500" /> New Password
                </label>
                <input
                  type="password"
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full bg-navy-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-slate-200 focus:outline-none focus:border-gold-500 transition-colors"
                />
              </div>

              {/* Confirm Password */}
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400 flex items-center gap-1">
                  <Lock className="h-3.5 w-3.5 text-gold-500" /> Confirm Password
                </label>
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full bg-navy-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-slate-200 focus:outline-none focus:border-gold-500 transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={pwdLoading}
                className="w-full border border-white/10 hover:border-gold-500/40 text-slate-300 hover:text-gold-400 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 bg-white/[0.01]"
              >
                {pwdLoading ? 'Updating...' : 'Change Password'}
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
