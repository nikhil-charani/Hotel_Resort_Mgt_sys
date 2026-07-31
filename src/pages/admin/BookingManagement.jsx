import React from 'react';
import { CalendarDays, CheckCircle, LogOut } from 'lucide-react';
import { useSimulation } from '../../context/SimulationContext';

export default function AdminBookingManagement() {
  const { bookings, updateBookingStatus } = useSimulation();

  return (
    <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 space-y-6 animate-fade-in">
      <div className="border-b border-white/10 pb-4">
        <h2 className="text-2xl font-serif text-white flex items-center gap-2">
          <CalendarDays className="h-6 w-6 text-gold-500" />
          <span>System Reservations</span>
        </h2>
        <p className="text-xs text-slate-400 font-light mt-1">Review guest dossiers, authorize checking-in arrivals, and log departure check-outs.</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/10 text-[10px] text-slate-500 uppercase tracking-wider font-bold">
              <th className="py-3">Reservation ID</th>
              <th className="py-3">Guest Details</th>
              <th className="py-3">Suite Info</th>
              <th className="py-3">Dates (In/Out)</th>
              <th className="py-3">Lodging Cost</th>
              <th className="py-3">Status</th>
              <th className="py-3 text-right">Operations</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 text-xs text-slate-300">
            {bookings.map((b) => (
              <tr key={b.id} className="hover:bg-white/[0.02]">
                <td className="py-4 font-mono font-semibold text-white">{b.id}</td>
                <td className="py-4">
                  <p className="font-semibold text-slate-200">{b.guestName}</p>
                  <p className="text-[10px] text-slate-500">{b.guestEmail}</p>
                </td>
                <td className="py-4">Suite {b.roomNumber} ({b.roomType})</td>
                <td className="py-4">
                  <p>{b.checkIn}</p>
                  <p className="text-[10px] text-slate-500">{b.checkOut}</p>
                </td>
                <td className="py-4 text-gold-400 font-bold">${b.totalAmount}</td>
                <td className="py-4">
                  <span className={`px-2.5 py-0.5 rounded text-[9px] font-extrabold uppercase border ${
                    b.status === 'Checked-In'
                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                      : b.status === 'Checked-Out'
                      ? 'bg-slate-500/10 text-slate-400 border-slate-500/20'
                      : 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                  }`}>
                    {b.status}
                  </span>
                </td>
                <td className="py-4 text-right">
                  <div className="flex justify-end gap-2">
                    {b.status === 'Confirmed' && (
                      <button
                        onClick={() => updateBookingStatus(b.id, 'Checked-In')}
                        className="p-1 px-2.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] uppercase font-bold flex items-center gap-1 hover:bg-emerald-500/20 transition-all"
                      >
                        <CheckCircle className="h-3.5 w-3.5" />
                        <span>Check In</span>
                      </button>
                    )}
                    {b.status === 'Checked-In' && (
                      <button
                        onClick={() => updateBookingStatus(b.id, 'Checked-Out')}
                        className="p-1 px-2.5 rounded bg-rose-500/10 border border-rose-500/20 text-rose-400 text-[10px] uppercase font-bold flex items-center gap-1 hover:bg-rose-500/20 transition-all"
                      >
                        <LogOut className="h-3.5 w-3.5" />
                        <span>Check Out</span>
                      </button>
                    )}
                    {b.status === 'Checked-Out' && (
                      <span className="text-[10px] text-slate-500 font-bold uppercase italic mr-2">Complete</span>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
