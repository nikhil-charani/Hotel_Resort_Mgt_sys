import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Calendar, CreditCard, Star, Compass, User } from 'lucide-react';
import { useSimulation } from '../../context/SimulationContext';

export default function CustomerDashboard() {
  const { currentUser, bookings, reviews } = useSimulation();

  // Filter bookings for this guest
  const myBookings = bookings.filter(b => b.guestEmail === currentUser?.email);
  const activeStays = myBookings.filter(b => b.status === 'Checked-In');
  const upcomingStays = myBookings.filter(b => b.status === 'Confirmed');

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome Card */}
      <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 relative overflow-hidden flex flex-col sm:flex-row justify-between items-center gap-6">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/5 rounded-full blur-2xl pointer-events-none"></div>
        <div className="flex items-center space-x-4">
          <img src={currentUser?.avatar} alt="" className="h-16 w-16 rounded-full border border-gold-500/50 object-cover" />
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-serif text-white">Welcome back, {currentUser?.name}</h1>
            <p className="text-xs text-slate-400 font-light">Manage your stays, claim rewards, and adjust comfort consoles.</p>
          </div>
        </div>

        {/* Loyalty details */}
        <div className="flex items-center space-x-3 bg-gold-500/10 border border-gold-500/20 px-4 py-2.5 rounded-xl text-gold-300">
          <Award className="h-6 w-6 text-gold-500" />
          <div className="text-left">
            <p className="text-[9px] uppercase font-bold tracking-wider opacity-60">Loyalty Status</p>
            <p className="text-xs font-bold uppercase tracking-wider">Gold Resident</p>
          </div>
        </div>
      </div>

      {/* Quick Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="glass-card p-6 rounded-xl border border-white/5 space-y-2">
          <Calendar className="h-5 w-5 text-gold-500" />
          <h3 className="text-xs text-slate-500 uppercase tracking-widest">Active Stays</h3>
          <p className="text-2xl font-serif font-bold text-white">{activeStays.length}</p>
        </div>

        <div className="glass-card p-6 rounded-xl border border-white/5 space-y-2">
          <Compass className="h-5 w-5 text-gold-500" />
          <h3 className="text-xs text-slate-500 uppercase tracking-widest">Upcoming Stays</h3>
          <p className="text-2xl font-serif font-bold text-white">{upcomingStays.length}</p>
        </div>

        <div className="glass-card p-6 rounded-xl border border-white/5 space-y-2">
          <Star className="h-5 w-5 text-gold-500" />
          <h3 className="text-xs text-slate-500 uppercase tracking-widest">Loyalty Points</h3>
          <p className="text-2xl font-serif font-bold text-white">4,850 pts</p>
        </div>
      </div>

      {/* Active Stays list */}
      <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-4">
        <h2 className="text-lg font-serif text-white">Active & Upcoming Reservations</h2>
        {myBookings.length === 0 ? (
          <div className="text-center py-8 border border-dashed border-white/10 rounded-xl text-xs text-slate-500">
            No active reservations. 
            <Link to="/dashboard/customer/book" className="text-gold-400 hover:text-gold-300 font-bold ml-1">
              Book a Suite
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-[10px] text-slate-500 uppercase tracking-wider font-bold">
                  <th className="py-3">Booking ID</th>
                  <th className="py-3">Room</th>
                  <th className="py-3">Check-In</th>
                  <th className="py-3">Check-Out</th>
                  <th className="py-3">Price</th>
                  <th className="py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-xs">
                {myBookings.map((b) => (
                  <tr key={b.id} className="text-slate-300 hover:bg-white/[0.02]">
                    <td className="py-4 font-mono font-semibold text-white">{b.id}</td>
                    <td className="py-4">Suite {b.roomNumber} ({b.roomType})</td>
                    <td className="py-4">{b.checkIn}</td>
                    <td className="py-4">{b.checkOut}</td>
                    <td className="py-4 text-gold-400 font-bold">${b.totalAmount}</td>
                    <td className="py-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase ${
                        b.status === 'Checked-In' 
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                          : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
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
    </div>
  );
}
