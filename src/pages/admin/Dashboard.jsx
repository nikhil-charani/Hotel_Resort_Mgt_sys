import React from 'react';
import { BedDouble, Users, CreditCard, Wrench, BarChart2 } from 'lucide-react';
import { useSimulation } from '../../context/SimulationContext';

export default function AdminDashboard() {
  const { rooms, bookings, serviceRequests, employees } = useSimulation();

  // Metrics
  const occupiedCount = rooms.filter(r => r.status === 'Occupied').length;
  const occupancyRate = Math.round((occupiedCount / rooms.length) * 100);
  const activeRequests = serviceRequests.filter(s => s.status !== 'Completed').length;
  const totalRevenue = bookings.reduce((sum, b) => sum + b.totalAmount, 0);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Page Title */}
      <div>
        <h1 className="text-3xl font-serif text-white tracking-wide">Administrator Command</h1>
        <p className="text-xs text-slate-400 font-light mt-1">Real-time resort operations oversight and configuration controls.</p>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-card p-6 rounded-xl border border-white/5 space-y-2">
          <BedDouble className="h-5 w-5 text-gold-500" />
          <h3 className="text-xs text-slate-500 uppercase tracking-widest">Resort Occupancy</h3>
          <p className="text-2xl font-serif font-bold text-white">{occupancyRate}%</p>
          <p className="text-[10px] text-slate-400">{occupiedCount} of {rooms.length} Suites occupied</p>
        </div>

        <div className="glass-card p-6 rounded-xl border border-white/5 space-y-2">
          <Users className="h-5 w-5 text-gold-500" />
          <h3 className="text-xs text-slate-500 uppercase tracking-widest">Total Staff</h3>
          <p className="text-2xl font-serif font-bold text-white">{employees.length}</p>
          <p className="text-[10px] text-slate-400">Across 4 departments</p>
        </div>

        <div className="glass-card p-6 rounded-xl border border-white/5 space-y-2">
          <CreditCard className="h-5 w-5 text-gold-500" />
          <h3 className="text-xs text-slate-500 uppercase tracking-widest">Gross Sales</h3>
          <p className="text-2xl font-serif font-bold text-white">${totalRevenue}</p>
          <p className="text-[10px] text-slate-400">Lodging invoices only</p>
        </div>

        <div className="glass-card p-6 rounded-xl border border-white/5 space-y-2">
          <Wrench className="h-5 w-5 text-gold-500" />
          <h3 className="text-xs text-slate-500 uppercase tracking-widest">Active Tickets</h3>
          <p className="text-2xl font-serif font-bold text-white">{activeRequests}</p>
          <p className="text-[10px] text-slate-400">Maintenance & Housekeeping</p>
        </div>
      </div>

      {/* Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Revenue SVG Chart */}
        <div className="glass-panel p-6 rounded-2xl border border-white/10 lg:col-span-2 space-y-6">
          <div className="flex justify-between items-center border-b border-white/10 pb-4">
            <h3 className="text-base font-serif text-white flex items-center gap-2">
              <BarChart2 className="h-4.5 w-4.5 text-gold-500" />
              <span>Revenue Trend (Simulated)</span>
            </h3>
            <span className="text-[10px] text-slate-500">Last 6 Months</span>
          </div>

          <div className="h-64 flex items-end justify-between px-2 pt-6">
            {[
              { month: 'Feb', rev: 12000, height: '40%' },
              { month: 'Mar', rev: 15000, height: '50%' },
              { month: 'Apr', rev: 18000, height: '60%' },
              { month: 'May', rev: 25000, height: '80%' },
              { month: 'Jun', rev: 32000, height: '95%' },
              { month: 'Jul', rev: totalRevenue, height: '75%' }
            ].map((d, i) => (
              <div key={i} className="flex flex-col items-center gap-2 w-12 group">
                <span className="text-[9px] text-gold-400 font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                  ${d.rev}
                </span>
                <div 
                  style={{ height: d.height }} 
                  className="w-8 rounded-t bg-gradient-to-t from-gold-500/20 to-gold-500 border border-gold-500/30 transition-all group-hover:scale-105"
                ></div>
                <span className="text-[10px] text-slate-500">{d.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Room Status Breakdown (Pie simulation) */}
        <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-6">
          <div className="border-b border-white/10 pb-4">
            <h3 className="text-base font-serif text-white">Suite Status Metrics</h3>
          </div>
          <div className="space-y-4 pt-2">
            {[
              { label: 'Available', count: rooms.filter(r => r.status === 'Available').length, color: 'bg-emerald-500' },
              { label: 'Occupied', count: rooms.filter(r => r.status === 'Occupied').length, color: 'bg-rose-500' },
              { label: 'Dirty', count: rooms.filter(r => r.status === 'Dirty').length, color: 'bg-amber-500' },
              { label: 'Maintenance', count: rooms.filter(r => r.status === 'Maintenance').length, color: 'bg-slate-500' }
            ].map((item, idx) => {
              const pct = Math.round((item.count / rooms.length) * 100);
              return (
                <div key={idx} className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-slate-300">
                    <span className="flex items-center gap-2">
                      <span className={`h-2.5 w-2.5 rounded-full ${item.color}`}></span>
                      {item.label}
                    </span>
                    <span className="font-semibold">{item.count} ({pct}%)</span>
                  </div>
                  <div className="w-full h-1.5 bg-navy-800 rounded-full overflow-hidden">
                    <div style={{ width: `${pct}%` }} className={`h-full ${item.color}`}></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
