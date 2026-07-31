import React from 'react';
import { History, Calendar } from 'lucide-react';
import { useSimulation } from '../../context/SimulationContext';

export default function CustomerBookingHistory() {
  const { currentUser, bookings } = useSimulation();

  const myBookings = bookings.filter(b => b.guestEmail === currentUser?.email);

  return (
    <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 space-y-6 animate-fade-in">
      <div className="border-b border-white/10 pb-4 flex items-center space-x-2">
        <History className="h-6 w-6 text-gold-500" />
        <div>
          <h2 className="text-2xl font-serif text-white">Booking Ledger</h2>
          <p className="text-xs text-slate-400 font-light">A comprehensive log of your stays and active reservations at Grand Sierra Resort.</p>
        </div>
      </div>

      {myBookings.length === 0 ? (
        <div className="text-center py-8 border border-dashed border-white/10 rounded-xl text-xs text-slate-500">
          No bookings recorded.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-[10px] text-slate-500 uppercase tracking-wider font-bold">
                <th className="py-3">Reservation ID</th>
                <th className="py-3">Suite Name</th>
                <th className="py-3">Check-In</th>
                <th className="py-3">Check-Out</th>
                <th className="py-3">Total Cost</th>
                <th className="py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-xs text-slate-300">
              {myBookings.map((b) => (
                <tr key={b.id} className="hover:bg-white/[0.02]">
                  <td className="py-4 font-mono font-semibold text-white">{b.id}</td>
                  <td className="py-4">Suite {b.roomNumber} ({b.roomType})</td>
                  <td className="py-4">{b.checkIn}</td>
                  <td className="py-4">{b.checkOut}</td>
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
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
