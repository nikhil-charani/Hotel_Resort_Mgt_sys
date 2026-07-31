import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { BarChart3, Users, ClipboardList, Activity, ArrowRight, ShieldCheck } from 'lucide-react';
import { useSimulation } from '../../context/SimulationContext';

export default function ManagerPortal() {
  const { subpage } = useParams();
  const { employees, bookings, rooms } = useSimulation();

  // Stats
  const activeBookings = bookings.filter(b => b.status === 'Checked-In').length;
  const pendingReservations = bookings.filter(b => b.status === 'Confirmed').length;
  const occupiedCount = rooms.filter(r => r.status === 'Occupied').length;
  const occupancyRate = Math.round((occupiedCount / rooms.length) * 100);

  // Tab: Dashboard (Default)
  const renderDashboard = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="glass-card p-6 rounded-xl border border-white/5 space-y-2">
          <Activity className="h-5 w-5 text-gold-500" />
          <h3 className="text-xs text-slate-500 uppercase tracking-widest">Active Residents</h3>
          <p className="text-2xl font-serif font-bold text-white">{activeBookings}</p>
        </div>
        <div className="glass-card p-6 rounded-xl border border-white/5 space-y-2">
          <ClipboardList className="h-5 w-5 text-gold-500" />
          <h3 className="text-xs text-slate-500 uppercase tracking-widest">Pending Arrivals</h3>
          <p className="text-2xl font-serif font-bold text-white">{pendingReservations}</p>
        </div>
        <div className="glass-card p-6 rounded-xl border border-white/5 space-y-2">
          <BarChart3 className="h-5 w-5 text-gold-500" />
          <h3 className="text-xs text-slate-500 uppercase tracking-widest">Resort Occupancy</h3>
          <p className="text-2xl font-serif font-bold text-white">{occupancyRate}%</p>
        </div>
      </div>

      {/* Overview charts mock */}
      <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-4">
        <h3 className="text-sm font-serif font-bold text-slate-300 border-b border-white/5 pb-2">Resort Yield Performance</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
          <div className="space-y-4">
            <h4 className="text-xs text-slate-400 font-bold uppercase tracking-wider">Average Daily Rate (ADR) Index</h4>
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-serif font-bold text-white">$420</span>
              <span className="text-xs text-emerald-400 font-bold">+8% vs last month</span>
            </div>
            <p className="text-xs text-slate-500 font-light">Occupancy is trending upwards, allowing price optimization on penthouse suites.</p>
          </div>
          <div className="space-y-4">
            <h4 className="text-xs text-slate-400 font-bold uppercase tracking-wider">Revenue Per Available Room (RevPAR)</h4>
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-serif font-bold text-white">$315</span>
              <span className="text-xs text-emerald-400 font-bold">+12% vs last month</span>
            </div>
            <p className="text-xs text-slate-500 font-light">Strong performance metrics indicate effective marketing of early-bird packages.</p>
          </div>
        </div>
      </div>
    </div>
  );

  // Tab: Staff Management
  const renderStaff = () => (
    <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-6">
      <div className="border-b border-white/10 pb-4">
        <h3 className="text-lg font-serif text-white flex items-center gap-2">
          <Users className="h-5 w-5 text-gold-500" />
          <span>Staff Overview</span>
        </h3>
        <p className="text-xs text-slate-400 font-light mt-1">Review active staff members across departments.</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/10 text-[10px] text-slate-500 uppercase tracking-wider font-bold">
              <th className="py-3">Employee</th>
              <th className="py-3">Department</th>
              <th className="py-3">Access Level</th>
              <th className="py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 text-xs text-slate-300">
            {employees.map((emp) => (
              <tr key={emp.id} className="hover:bg-white/[0.02]">
                <td className="py-4">
                  <p className="font-semibold text-white">{emp.name}</p>
                  <p className="text-[10px] text-slate-500">{emp.email}</p>
                </td>
                <td className="py-4 text-slate-400">{emp.department}</td>
                <td className="py-4 font-mono uppercase tracking-wider text-gold-400 font-bold">{emp.role}</td>
                <td className="py-4">
                  <span className="px-2 py-0.5 rounded text-[9px] font-extrabold uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    Active
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  // Tab: Reservation Monitoring
  const renderReservations = () => (
    <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-6">
      <div className="border-b border-white/10 pb-4">
        <h3 className="text-lg font-serif text-white flex items-center gap-2">
          <ClipboardList className="h-5 w-5 text-gold-500" />
          <span>Live Reservation Logs</span>
        </h3>
        <p className="text-xs text-slate-400 font-light mt-1">Real-time audit records of checking-in guests and active suites.</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/10 text-[10px] text-slate-500 uppercase tracking-wider font-bold">
              <th className="py-3">Booking ID</th>
              <th className="py-3">Resident</th>
              <th className="py-3">Suite Code</th>
              <th className="py-3">Check-In</th>
              <th className="py-3">Check-Out</th>
              <th className="py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 text-xs text-slate-300">
            {bookings.map((b) => (
              <tr key={b.id} className="hover:bg-white/[0.02]">
                <td className="py-4 font-mono font-semibold text-white">{b.id}</td>
                <td className="py-4 font-semibold text-slate-200">{b.guestName}</td>
                <td className="py-4">Suite {b.roomNumber}</td>
                <td className="py-4">{b.checkIn}</td>
                <td className="py-4">{b.checkOut}</td>
                <td className="py-4">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase ${
                    b.status === 'Checked-In' 
                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                      : 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                  }`}>
                    {b.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  // Tab: Reports
  const renderReports = () => (
    <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-6">
      <div className="border-b border-white/10 pb-4">
        <h3 className="text-lg font-serif text-white flex items-center gap-2">
          <BarChart3 className="h-5 w-5 text-gold-500" />
          <span>Yield & Analytics</span>
        </h3>
        <p className="text-xs text-slate-400 font-light mt-1">Historical and performance comparisons.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
        <div className="bg-white/[0.02] border border-white/5 p-6 rounded-xl space-y-3">
          <h4 className="text-sm font-semibold text-white">Occupancy Target</h4>
          <div className="flex justify-between items-baseline">
            <span className="text-2xl font-bold text-white">{occupancyRate}%</span>
            <span className="text-xs text-slate-400">Target: 85%</span>
          </div>
          <div className="w-full h-2 bg-navy-800 rounded-full overflow-hidden">
            <div style={{ width: `${occupancyRate}%` }} className="h-full bg-gold-500"></div>
          </div>
        </div>

        <div className="bg-white/[0.02] border border-white/5 p-6 rounded-xl space-y-3">
          <h4 className="text-sm font-semibold text-white">Daily Guest Inflow</h4>
          <p className="text-xs text-slate-400 font-light">
            Expected arrivals today: <span className="text-gold-300 font-bold">{bookings.filter(b => b.status === 'Confirmed').length} guests</span>
          </p>
          <div className="flex gap-2 pt-2">
            {[3, 5, 8, 12, 10, 6, 8].map((h, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div style={{ height: `${h * 4}px` }} className="w-full bg-gold-500/30 rounded border border-gold-500/20"></div>
                <span className="text-[8px] text-slate-500">{i + 1}d</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const getSubpageContent = () => {
    switch (subpage) {
      case 'staff': return renderStaff();
      case 'reservations': return renderReservations();
      case 'reports': return renderReports();
      default: return renderDashboard();
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-serif text-white tracking-wide capitalize">
          {subpage ? `Manager: ${subpage}` : 'General Manager Dashboard'}
        </h1>
        <p className="text-xs text-slate-400 font-light mt-1">Oversee staff directories, reserve registers, and financial yields.</p>
      </div>

      {getSubpageContent()}
    </div>
  );
}
