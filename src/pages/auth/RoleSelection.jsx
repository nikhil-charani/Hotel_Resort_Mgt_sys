import React from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Users, Briefcase, ShieldAlert, Award } from 'lucide-react';

export default function RoleSelection() {
  const navigate = useNavigate();

  const portals = [
    {
      id: 'guest',
      title: 'Guest Portal',
      description: 'Access reservations, dining logs, and personal feedback files.',
      icon: User,
      color: 'border-gold-500/30 text-gold-400 hover:border-gold-500'
    },
    {
      id: 'employee',
      title: 'Employee Portal',
      description: 'Access task logs, check-in controls, and department operations.',
      icon: Users,
      color: 'border-blue-500/30 text-blue-400 hover:border-blue-500'
    },
    {
      id: 'manager',
      title: 'Manager Portal',
      description: 'Review staff directories, analytics, and reservation reports.',
      icon: Briefcase,
      color: 'border-purple-500/30 text-purple-400 hover:border-purple-500'
    },
    {
      id: 'admin',
      title: 'Admin Portal',
      description: 'Manage users, rooms, system logs, and corporate settings.',
      icon: ShieldAlert,
      color: 'border-rose-500/30 text-rose-400 hover:border-rose-500'
    }
  ];

  const handleSelect = (portalId) => {
    navigate(`/login/${portalId}`);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 relative font-sans">
      {/* Background radial highlight */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="w-full max-w-3xl glass-panel rounded-3xl border border-white/10 shadow-2xl p-8 sm:p-12 relative text-center space-y-8 animate-fade-in">
        <div className="space-y-3">
          <div className="flex justify-center mb-2">
            <Award className="h-10 w-10 text-gold-500 animate-pulse" />
          </div>
          <span className="text-xs uppercase tracking-widest text-gold-500 font-bold">Portal Access Control</span>
          <h2 className="text-3xl sm:text-5xl font-serif text-white tracking-wide">Select Your Workspace</h2>
          <p className="text-slate-400 text-xs sm:text-sm font-light max-w-lg mx-auto leading-relaxed">
            Welcome to the Grand Sierra Resort intranet system. Please choose your security profile to access the correct login gateway.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
          {portals.map((portal) => {
            const Icon = portal.icon;
            return (
              <button
                key={portal.id}
                onClick={() => handleSelect(portal.id)}
                className={`flex flex-col items-center justify-center p-6 rounded-2xl bg-white/[0.01] border ${portal.color} hover:bg-white/[0.04] active:scale-[0.98] transition-all text-center space-y-3`}
              >
                <div className="p-3 rounded-full bg-white/[0.02] border border-white/5">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-base font-semibold text-white tracking-wide">{portal.title}</h3>
                <p className="text-[10px] text-slate-500 leading-relaxed font-light px-2">
                  {portal.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
