import React, { useState } from 'react';
import { User, Phone, MapPin, Mail, ShieldCheck } from 'lucide-react';
import { useSimulation } from '../../context/SimulationContext';

export default function CustomerProfile() {
  const { currentUser, addNotification } = useSimulation();
  const [name, setName] = useState(currentUser?.name || 'John Doe');
  const [email, setEmail] = useState(currentUser?.email || 'john@example.com');
  const [phone, setPhone] = useState('+1 (555) 301-4455');
  const [address, setAddress] = useState('456 Sterling Heights Way, Seattle, WA');
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    addNotification('Profile Updated', 'Your profile details have been saved.', 'success');
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 space-y-6 max-w-2xl mx-auto animate-fade-in">
      <div className="border-b border-white/10 pb-4">
        <h2 className="text-2xl font-serif text-white">Profile Details</h2>
        <p className="text-xs text-slate-400 font-light">Edit your contact details and preferences for your next stay.</p>
      </div>

      {saved && (
        <div className="bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-xl text-center text-xs font-semibold text-emerald-400 animate-fade-in">
          Changes Saved Successfully
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-4">
        <div className="flex items-center space-x-4 mb-6">
          <img src={currentUser?.avatar} alt="" className="h-16 w-16 rounded-full border border-gold-500/50 object-cover" />
          <div>
            <h3 className="text-sm font-semibold text-white">{name}</h3>
            <span className="text-[10px] text-gold-400 font-bold uppercase tracking-wider">Gold Resident</span>
          </div>
        </div>

        <div>
          <label className="block text-[10px] font-bold text-gold-400 uppercase tracking-widest mb-1.5 flex items-center gap-1">
            <User className="h-3.5 w-3.5 text-gold-500" /> Full Name
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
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
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="glass-input w-full text-xs"
          />
        </div>

        <div>
          <label className="block text-[10px] font-bold text-gold-400 uppercase tracking-widest mb-1.5 flex items-center gap-1">
            <Phone className="h-3.5 w-3.5 text-gold-500" /> Phone Number
          </label>
          <input
            type="text"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="glass-input w-full text-xs"
          />
        </div>

        <div>
          <label className="block text-[10px] font-bold text-gold-400 uppercase tracking-widest mb-1.5 flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-gold-500" /> Residential Address
          </label>
          <input
            type="text"
            required
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="glass-input w-full text-xs"
          />
        </div>

        <button
          type="submit"
          className="w-full golden-solid-btn py-3 font-bold uppercase tracking-wider text-xs"
        >
          Save Profile Details
        </button>
      </form>
    </div>
  );
}
