import React from 'react';
import { CreditCard, DollarSign } from 'lucide-react';
import { useSimulation } from '../../context/SimulationContext';

export default function CustomerPaymentHistory() {
  const { currentUser, bookings } = useSimulation();

  const myBookings = bookings.filter(b => b.guestEmail === currentUser?.email);

  return (
    <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 space-y-6 animate-fade-in">
      <div className="border-b border-white/10 pb-4 flex items-center space-x-2">
        <CreditCard className="h-6 w-6 text-gold-500" />
        <div>
          <h2 className="text-2xl font-serif text-white">Payment Ledger</h2>
          <p className="text-xs text-slate-400 font-light">Monitor paid transactions and outstanding folio balances.</p>
        </div>
      </div>

      {myBookings.length === 0 ? (
        <div className="text-center py-8 border border-dashed border-white/10 rounded-xl text-xs text-slate-500">
          No payment records found.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-[10px] text-slate-500 uppercase tracking-wider font-bold">
                <th className="py-3">Invoice Ref</th>
                <th className="py-3">Description</th>
                <th className="py-3">Method</th>
                <th className="py-3">Amount</th>
                <th className="py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-xs text-slate-300">
              {myBookings.map((b) => (
                <tr key={b.id} className="hover:bg-white/[0.02]">
                  <td className="py-4 font-mono font-semibold text-white">INV-{b.id.split('-')[1]}</td>
                  <td className="py-4">Room Lodging (Suite {b.roomNumber})</td>
                  <td className="py-4">Visa ending 9944</td>
                  <td className="py-4 text-gold-400 font-bold">${b.totalAmount}</td>
                  <td className="py-4">
                    <span className={`px-2.5 py-0.5 rounded text-[9px] font-extrabold uppercase border ${
                      b.paymentStatus === 'Paid'
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                        : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                    }`}>
                      {b.paymentStatus}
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
