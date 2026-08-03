import React, { useState, useEffect } from 'react';
import { Calendar, User, Search, CreditCard, ChevronRight } from 'lucide-react';

export default function BookingTable({ bookings = [] }) {
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredList, setFilteredList] = useState([]);

  useEffect(() => {
    let list = [...bookings];
    
    // Status Filter
    if (filter === 'pending') {
      list = bookings.filter(b => b.bookingStatus === 'Pending');
    } else if (filter === 'confirmed') {
      list = bookings.filter(b => b.bookingStatus === 'Confirmed' || b.bookingStatus === 'Checked-In');
    } else if (filter === 'completed') {
      list = bookings.filter(b => b.bookingStatus === 'Checked-Out');
    } else if (filter === 'cancelled') {
      list = bookings.filter(b => b.bookingStatus === 'Cancelled');
    }

    // Text Search
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      list = list.filter(b => 
        b.bookingId.toLowerCase().includes(q) || 
        (b.customerName || b.guestName || '').toLowerCase().includes(q) ||
        (b.roomNumber || '').toLowerCase().includes(q)
      );
    }

    setFilteredList(list);
  }, [bookings, filter, searchQuery]);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Confirmed':
        return 'bg-blue-500/10 text-blue-400 border border-blue-500/20';
      case 'Checked-In':
        return 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20';
      case 'Checked-Out':
        return 'bg-slate-500/10 text-slate-400 border border-slate-500/20';
      case 'Cancelled':
        return 'bg-rose-500/10 text-rose-400 border border-rose-500/20';
      default:
        return 'bg-amber-500/10 text-amber-400 border border-amber-500/20';
    }
  };

  return (
    <div className="glass-panel p-6 rounded-2xl border border-white/10 bg-navy-900/30 space-y-6">
      {/* Filtering Header controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        {/* Tab filters */}
        <div className="flex flex-wrap gap-2 text-[10px] font-bold uppercase tracking-wider">
          {['all', 'pending', 'confirmed', 'completed', 'cancelled'].map(tab => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-3 py-1.5 rounded-lg border transition-all duration-300 ${
                filter === tab 
                  ? 'bg-gold-500/15 text-gold-400 border-gold-500/40 font-extrabold' 
                  : 'bg-white/5 border-white/5 text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Search Input bar */}
        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search booking ref, guest name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-navy-950 border border-white/10 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-200 focus:outline-none focus:border-gold-500 transition-colors"
          />
        </div>
      </div>

      {/* Roster Table grid */}
      <div className="overflow-x-auto">
        {filteredList.length === 0 ? (
          <div className="text-center py-16 text-xs text-slate-500 font-light border border-dashed border-white/10 rounded-xl">
            No matching bookings logged.
          </div>
        ) : (
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-white/10 text-[10px] text-slate-500 uppercase tracking-wider font-bold">
                <th className="py-3">Booking ID</th>
                <th className="py-3">Primary Guest</th>
                <th className="py-3">Room Details</th>
                <th className="py-3">Dates</th>
                <th className="py-3">Amount</th>
                <th className="py-3">Payment</th>
                <th className="py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredList.map((b) => (
                <tr key={b.bookingId} className="text-slate-300 hover:bg-white/[0.01] transition-colors">
                  <td className="py-4 font-mono font-bold text-gold-400 uppercase tracking-wider">{b.bookingId}</td>
                  <td className="py-4">
                    <p className="font-semibold text-slate-200">{b.customerName || b.guestName}</p>
                    <p className="text-[9px] text-slate-500">ID: {b.customerId}</p>
                  </td>
                  <td className="py-4">
                    <p className="font-semibold text-slate-300">Room {b.roomNumber}</p>
                    <p className="text-[9px] text-slate-500">{b.roomType}</p>
                  </td>
                  <td className="py-4 text-slate-400 font-medium">
                    {new Date(b.checkInDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} to{' '}
                    {new Date(b.checkOutDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </td>
                  <td className="py-4 font-semibold text-slate-200">$${b.totalAmount}</td>
                  <td className="py-4">
                    <span className={`px-2 py-0.5 rounded text-[9px] font-extrabold uppercase ${
                      b.paymentStatus === 'Paid' 
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                        : b.paymentStatus === 'Refunded'
                        ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                        : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                    }`}>
                      {b.paymentStatus}
                    </span>
                  </td>
                  <td className="py-4">
                    <span className={`px-2.5 py-0.5 rounded text-[9px] font-extrabold uppercase ${getStatusBadge(b.bookingStatus)}`}>
                      {b.bookingStatus}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
