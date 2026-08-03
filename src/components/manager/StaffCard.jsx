import React from 'react';
import { Mail, Phone, Tag, Briefcase } from 'lucide-react';

export default function StaffCard({ member }) {
  const { fullName, role, email, phone, department, status } = member;

  // Render department badge style
  const getDeptColor = (dept) => {
    switch ((dept || '').toLowerCase()) {
      case 'administration':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'front desk':
      case 'reception':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'housekeeping':
        return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      case 'maintenance':
        return 'bg-orange-500/10 text-orange-400 border-orange-500/20';
      case 'food & beverage':
      case 'restaurant':
        return 'bg-pink-500/10 text-pink-400 border-pink-500/20';
      default:
        return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    }
  };

  return (
    <div className="glass-panel p-6 rounded-2xl border border-white/10 bg-navy-900/30 flex flex-col justify-between h-fit hover:border-gold-500/20 transition-all duration-300 relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-20 h-20 bg-gold-500/5 rounded-full blur-xl pointer-events-none"></div>

      <div className="space-y-4">
        {/* Name and status */}
        <div className="flex justify-between items-start gap-2">
          <div>
            <h3 className="text-sm font-semibold text-white group-hover:text-gold-400 transition-colors">{fullName}</h3>
            <span className={`inline-block mt-1.5 px-2 py-0.5 rounded text-[8px] font-extrabold uppercase tracking-widest border ${getDeptColor(department)}`}>
              {department}
            </span>
          </div>
          <span className={`px-2 py-0.5 rounded text-[8px] font-extrabold uppercase tracking-widest border ${
            status === 'Active' 
              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
              : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
          }`}>
            {status}
          </span>
        </div>

        {/* Contact details */}
        <div className="space-y-2 text-[10px] text-slate-400 pt-2 border-t border-white/5">
          <div className="flex items-center gap-2">
            <Mail className="h-3.5 w-3.5 text-gold-500" />
            <span className="truncate">{email}</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="h-3.5 w-3.5 text-gold-500" />
            <span>{phone}</span>
          </div>
          <div className="flex items-center gap-2">
            <Briefcase className="h-3.5 w-3.5 text-gold-500" />
            <span className="uppercase font-bold tracking-wider text-slate-300">Access Level: {role}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
