import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ClipboardList, Users, CheckCircle2, LogOut, DollarSign, Activity, CreditCard } from 'lucide-react';
import { useSimulation } from '../../context/SimulationContext';

export default function ReceptionistPortal() {
  const { subpage } = useParams();
  const { bookings, rooms, updateBookingStatus, bookRoom } = useSimulation();
  const navigate = useNavigate();

  // Walk-in Registration form params
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [roomId, setRoomId] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [registered, setRegistered] = useState(false);

  const availableRooms = rooms.filter(r => r.status === 'Available');
  const selectedRoom = rooms.find(r => r.id === roomId);

  const handleRegister = (e) => {
    e.preventDefault();
    if (!selectedRoom) return;

    bookRoom({
      roomId: selectedRoom.id,
      roomNumber: selectedRoom.id,
      roomType: selectedRoom.type,
      guestName,
      guestEmail,
      checkIn,
      checkOut,
      totalAmount: selectedRoom.price * 2, // mock 2 days
      paymentStatus: 'Paid',
      checkInImmediately: true
    });

    setGuestName('');
    setGuestEmail('');
    setRoomId('');
    setCheckIn('');
    setCheckOut('');
    setRegistered(true);
    setTimeout(() => {
      setRegistered(false);
      navigate('/dashboard/receptionist/checkin');
    }, 2000);
  };

  // Tab: Dashboard (Stats)
  const renderDashboard = () => {
    const arrivalsToday = bookings.filter(b => b.status === 'Confirmed').length;
    const departuresToday = bookings.filter(b => b.status === 'Checked-In').length;
    const cleanSuitesAvailable = rooms.filter(r => r.status === 'Available').length;

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="glass-card p-6 rounded-xl border border-white/5 space-y-2">
            <ClipboardList className="h-5 w-5 text-gold-500" />
            <h3 className="text-xs text-slate-500 uppercase tracking-widest">Expected Arrivals</h3>
            <p className="text-2xl font-serif font-bold text-white">{arrivalsToday}</p>
          </div>
          <div className="glass-card p-6 rounded-xl border border-white/5 space-y-2">
            <LogOut className="h-5 w-5 text-gold-500" />
            <h3 className="text-xs text-slate-500 uppercase tracking-widest">Active Residents</h3>
            <p className="text-2xl font-serif font-bold text-white">{departuresToday}</p>
          </div>
          <div className="glass-card p-6 rounded-xl border border-white/5 space-y-2">
            <CheckCircle2 className="h-5 w-5 text-gold-500" />
            <h3 className="text-xs text-slate-500 uppercase tracking-widest">Clean Available Rooms</h3>
            <p className="text-2xl font-serif font-bold text-white">{cleanSuitesAvailable}</p>
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-4">
          <h3 className="text-sm font-serif font-bold text-slate-300 border-b border-white/5 pb-2">Suite Directory Overview</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
            {rooms.map((room) => (
              <div key={room.id} className="p-3 bg-white/[0.01] border border-white/5 rounded-xl space-y-1">
                <span className="text-[10px] text-slate-500 font-mono">Suite {room.id}</span>
                <p className="text-xs font-semibold text-white truncate">{room.type}</p>
                <span className={`inline-block text-[8px] font-extrabold uppercase px-1 rounded ${
                  room.status === 'Available' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                  room.status === 'Occupied' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' :
                  'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                }`}>
                  {room.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // Tab: Guest Registry (Walk-in Form)
  const renderGuests = () => (
    <div className="glass-panel p-6 rounded-2xl border border-white/10 max-w-2xl mx-auto space-y-6">
      <div className="border-b border-white/10 pb-4">
        <h3 className="text-lg font-serif text-white flex items-center gap-2">
          <Users className="h-5 w-5 text-gold-500" />
          <span>Register Walk-in Guest</span>
        </h3>
        <p className="text-xs text-slate-400 font-light mt-1">Directly lodge walk-in arrivals.</p>
      </div>

      {registered && (
        <div className="bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-xl text-center text-xs font-semibold text-emerald-400">
          Walk-in Guest Dossier Created & Checked In
        </div>
      )}

      <form onSubmit={handleRegister} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] font-bold text-gold-400 uppercase tracking-widest mb-1.5">Guest Name</label>
            <input
              type="text"
              required
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder="John Doe"
              className="glass-input w-full text-xs"
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold text-gold-400 uppercase tracking-widest mb-1.5">Guest Email</label>
            <input
              type="email"
              required
              value={guestEmail}
              onChange={(e) => setGuestEmail(e.target.value)}
              placeholder="john@example.com"
              className="glass-input w-full text-xs"
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="col-span-1">
            <label className="block text-[10px] font-bold text-gold-400 uppercase tracking-widest mb-1.5">Suite Code</label>
            <select
              required
              value={roomId}
              onChange={(e) => setRoomId(e.target.value)}
              className="glass-input w-full text-xs"
            >
              <option value="">-- Suite --</option>
              {availableRooms.map((r) => (
                <option key={r.id} value={r.id}>Suite {r.id} (${r.price})</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-[10px] font-bold text-gold-400 uppercase tracking-widest mb-1.5">Check In</label>
            <input
              type="date"
              required
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="glass-input w-full text-xs"
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold text-gold-400 uppercase tracking-widest mb-1.5">Check Out</label>
            <input
              type="date"
              required
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="glass-input w-full text-xs"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full golden-solid-btn py-3 font-bold uppercase tracking-wider text-xs"
        >
          Check In Walk-in Guest
        </button>
      </form>
    </div>
  );

  // Tab: Check-In Arrivals
  const renderCheckIn = () => {
    const arrivals = bookings.filter(b => b.status === 'Confirmed');
    return (
      <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-6">
        <div className="border-b border-white/10 pb-4">
          <h3 className="text-lg font-serif text-white flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-gold-500" />
            <span>Check-In Portal</span>
          </h3>
          <p className="text-xs text-slate-400 font-light mt-1">Acknowledge arrivals and issue digital keys.</p>
        </div>

        {arrivals.length === 0 ? (
          <div className="text-center py-8 text-xs text-slate-500">
            No expected check-ins left for today.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-[10px] text-slate-500 uppercase tracking-wider font-bold">
                  <th className="py-2">Booking ID</th>
                  <th className="py-2">Resident</th>
                  <th className="py-2">Suite</th>
                  <th className="py-2">Check-Out</th>
                  <th className="py-2 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-xs text-slate-300">
                {arrivals.map((b) => (
                  <tr key={b.id}>
                    <td className="py-3 font-mono">{b.id}</td>
                    <td className="py-3 font-semibold text-white">{b.guestName}</td>
                    <td className="py-3">Suite {b.roomNumber} ({b.roomType})</td>
                    <td className="py-3">{b.checkOut}</td>
                    <td className="py-3 text-right">
                      <button
                        onClick={() => updateBookingStatus(b.id, 'Checked-In')}
                        className="py-1 px-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded text-[10px] font-bold uppercase hover:bg-emerald-500/20"
                      >
                        Check In
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    );
  };

  // Tab: Check-Out Departures
  const renderCheckOut = () => {
    const departures = bookings.filter(b => b.status === 'Checked-In');
    return (
      <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-6">
        <div className="border-b border-white/10 pb-4">
          <h3 className="text-lg font-serif text-white flex items-center gap-2">
            <LogOut className="h-5 w-5 text-gold-500" />
            <span>Check-Out Panel</span>
          </h3>
          <p className="text-xs text-slate-400 font-light mt-1">Audit guest logs and check out departures.</p>
        </div>

        {departures.length === 0 ? (
          <div className="text-center py-8 text-xs text-slate-500">
            No active checked-in guests.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-[10px] text-slate-500 uppercase tracking-wider font-bold">
                  <th className="py-2">Booking ID</th>
                  <th className="py-2">Resident</th>
                  <th className="py-2">Suite</th>
                  <th className="py-2">Payment</th>
                  <th className="py-2 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-xs text-slate-300">
                {departures.map((b) => (
                  <tr key={b.id}>
                    <td className="py-3 font-mono">{b.id}</td>
                    <td className="py-3 font-semibold text-white">{b.guestName}</td>
                    <td className="py-3">Suite {b.roomNumber}</td>
                    <td className="py-3">
                      <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold ${
                        b.paymentStatus === 'Paid' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                      }`}>
                        {b.paymentStatus}
                      </span>
                    </td>
                    <td className="py-3 text-right">
                      <button
                        onClick={() => updateBookingStatus(b.id, 'Checked-Out')}
                        className="py-1 px-3 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded text-[10px] font-bold uppercase hover:bg-rose-500/20"
                      >
                        Check Out
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    );
  };

  // Tab: Payments Log
  const renderPayments = () => (
    <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-6">
      <div className="border-b border-white/10 pb-4">
        <h3 className="text-lg font-serif text-white flex items-center gap-2">
          <DollarSign className="h-5 w-5 text-gold-500" />
          <span>Billing Records</span>
        </h3>
        <p className="text-xs text-slate-400 font-light mt-1">Review check-out invoice logs.</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/10 text-[10px] text-slate-500 uppercase tracking-wider font-bold">
              <th className="py-2">Reference ID</th>
              <th className="py-2">Resident</th>
              <th className="py-2">Description</th>
              <th className="py-2">Settlement</th>
              <th className="py-2 text-right font-bold">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 text-xs text-slate-300">
            {bookings.map((b) => (
              <tr key={b.id}>
                <td className="py-3 font-mono">REC-{b.id.split('-')[1]}</td>
                <td className="py-3 font-semibold text-white">{b.guestName}</td>
                <td className="py-3">Room Lodge Suite {b.roomNumber}</td>
                <td className="py-3 uppercase text-[10px] font-bold">{b.paymentStatus}</td>
                <td className="py-3 text-right text-gold-400 font-bold">${b.totalAmount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const getSubpageContent = () => {
    switch (subpage) {
      case 'guests': return renderGuests();
      case 'checkin': return renderCheckIn();
      case 'checkout': return renderCheckOut();
      case 'payments': return renderPayments();
      default: return renderDashboard();
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-serif text-white tracking-wide capitalize">
          {subpage ? `Receptionist: ${subpage}` : 'Front Desk Portal'}
        </h1>
        <p className="text-xs text-slate-400 font-light mt-1">Manage guest registration cards, check-in logistics, and checkout billings.</p>
      </div>

      {getSubpageContent()}
    </div>
  );
}
