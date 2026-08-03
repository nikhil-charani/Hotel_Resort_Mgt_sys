import React from 'react';

export default function StatCard({ label, value, icon: Icon, trend }) {
  return (
    <div className="glass-panel p-6 rounded-2xl border border-white/5 bg-navy-900/30 flex flex-col justify-between h-36 hover:border-gold-500/20 transition-all duration-300 relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-24 h-24 bg-gold-500/5 rounded-full blur-xl pointer-events-none group-hover:bg-gold-500/10 transition-all duration-500"></div>
      
      <div className="flex justify-between items-start">
        <span className="text-[10px] text-slate-500 uppercase tracking-widest font-extrabold">{label}</span>
        {Icon && <Icon className="h-5 w-5 text-gold-500" />}
      </div>
      <div>
        <p className="text-2xl sm:text-3xl font-serif font-extrabold text-white tracking-wide">{value}</p>
        {trend && (
          <p className="text-[9px] text-emerald-400 font-semibold mt-1 uppercase tracking-wider">
            {trend}
          </p>
        )}
      </div>
    </div>
  );
}
