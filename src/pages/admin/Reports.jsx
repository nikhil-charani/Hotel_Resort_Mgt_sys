import React from 'react';
import { BarChart3, TrendingUp, DollarSign, Activity } from 'lucide-react';
import { useSimulation } from '../../context/SimulationContext';

export default function AdminReports() {
  const { bookings, rooms } = useSimulation();

  const totalRev = bookings.reduce((acc, curr) => acc + curr.totalAmount, 0);
  const averageBooking = bookings.length > 0 ? Math.round(totalRev / bookings.length) : 0;
  const occupiedCount = rooms.filter(r => r.status === 'Occupied').length;
  const occupancyRate = Math.round((occupiedCount / rooms.length) * 100);

  return (
    <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 space-y-8 animate-fade-in">
      <div className="border-b border-white/10 pb-4">
        <h2 className="text-2xl font-serif text-white flex items-center gap-2">
          <BarChart3 className="h-6 w-6 text-gold-500" />
          <span>System Financial Reports</span>
        </h2>
        <p className="text-xs text-slate-400 font-light mt-1">Analytical records of Average Daily Rate (ADR) and Revenue Per Available Room (RevPAR).</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white/[0.02] border border-white/5 p-6 rounded-xl space-y-2">
          <TrendingUp className="h-5 w-5 text-emerald-400" />
          <p className="text-xs text-slate-500 uppercase tracking-wider">Average Daily Rate (ADR)</p>
          <p className="text-xl font-serif font-bold text-white">${averageBooking}</p>
        </div>

        <div className="bg-white/[0.02] border border-white/5 p-6 rounded-xl space-y-2">
          <DollarSign className="h-5 w-5 text-gold-500" />
          <p className="text-xs text-slate-500 uppercase tracking-wider">Lodging Revenue</p>
          <p className="text-xl font-serif font-bold text-white">${totalRev}</p>
        </div>

        <div className="bg-white/[0.02] border border-white/5 p-6 rounded-xl space-y-2">
          <Activity className="h-5 w-5 text-blue-400" />
          <p className="text-xs text-slate-500 uppercase tracking-wider">Occupancy Performance</p>
          <p className="text-xl font-serif font-bold text-white">{occupancyRate}%</p>
        </div>
      </div>

      {/* Detail Table */}
      <div className="space-y-4">
        <h3 className="text-sm font-serif font-bold text-slate-300">Revenue Log</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-[10px] text-slate-500 uppercase tracking-wider font-bold">
                <th className="py-2">Month</th>
                <th className="py-2">Active Stays</th>
                <th className="py-2">ADR Est</th>
                <th className="py-2">Total Yield</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-xs text-slate-400">
              <tr><td className="py-3 font-semibold text-white">May 2026</td><td className="py-3">45</td><td className="py-3">$320</td><td className="py-3 text-gold-300 font-bold">$14,400</td></tr>
              <tr><td className="py-3 font-semibold text-white">June 2026</td><td className="py-3">68</td><td className="py-3">$350</td><td className="py-3 text-gold-300 font-bold">$23,800</td></tr>
              <tr><td className="py-3 font-semibold text-white">July 2026</td><td className="py-3">12</td><td className="py-3">${averageBooking}</td><td className="py-3 text-gold-300 font-bold">${totalRev}</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
