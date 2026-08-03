import React from 'react';
import { BedDouble, Users, CreditCard, Wrench, BarChart2 } from 'lucide-react';
import { useSimulation } from '../../context/SimulationContext';
import AnalyticsChart from '../../components/manager/AnalyticsChart';

export default function AdminDashboard() {
  const { rooms, bookings, serviceRequests, employees } = useSimulation();

  // Metrics
  const occupiedCount = rooms.filter(r => r.status === 'Occupied').length;
  const occupancyRate = Math.round((occupiedCount / rooms.length) * 100);
  const activeRequests = serviceRequests.filter(s => s.status !== 'Completed').length;
  const totalRevenue = bookings.reduce((sum, b) => sum + b.totalAmount, 0);

  const revenueData = [
    { name: 'Feb', value: 12000 },
    { name: 'Mar', value: 15000 },
    { name: 'Apr', value: 18000 },
    { name: 'May', value: 25000 },
    { name: 'Jun', value: 32000 },
    { name: 'Jul', value: totalRevenue }
  ];

  const roomStatusData = [
    { name: 'Available', value: rooms.filter(r => r.status === 'Available').length },
    { name: 'Occupied', value: rooms.filter(r => r.status === 'Occupied').length },
    { name: 'Dirty', value: rooms.filter(r => r.status === 'Dirty').length },
    { name: 'Maintenance', value: rooms.filter(r => r.status === 'Maintenance').length }
  ];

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
        <div className="lg:col-span-2">
          <AnalyticsChart
            title="Revenue Overview (Trend Line)"
            type="line"
            data={revenueData}
            xKey="name"
            yKey="value"
          />
        </div>
        <div>
          <AnalyticsChart
            title="Room Availability (Suite Status)"
            type="pie"
            data={roomStatusData}
            xKey="name"
            yKey="value"
          />
        </div>
      </div>
    </div>
  );
}
