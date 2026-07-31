import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bed, Calendar, Users, DollarSign, CheckCircle2 } from 'lucide-react';
import { useSimulation } from '../../context/SimulationContext';

export default function CustomerBookRoom() {
  const { rooms, bookRoom, currentUser } = useSimulation();
  const navigate = useNavigate();

  const [roomId, setRoomId] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('2');
  const [success, setSuccess] = useState(false);

  const availableRooms = rooms.filter(r => r.status === 'Available');
  const selectedRoom = rooms.find(r => r.id === roomId);

  // Calculate pricing
  const getDays = () => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diff = Math.floor((end - start) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 0;
  };
  const days = getDays();
  const subtotal = selectedRoom ? selectedRoom.price * days : 0;
  const tax = subtotal * 0.12;
  const total = subtotal + tax;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedRoom || days <= 0) return;

    bookRoom({
      roomId: selectedRoom.id,
      roomNumber: selectedRoom.id,
      roomType: selectedRoom.type,
      guestName: currentUser?.name || 'John Doe',
      guestEmail: currentUser?.email || 'john@example.com',
      checkIn,
      checkOut,
      totalAmount: total,
      paymentStatus: 'Pending',
      checkInImmediately: false
    });

    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      navigate('/dashboard/customer');
    }, 2000);
  };

  return (
    <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 max-w-2xl mx-auto animate-fade-in space-y-6">
      <div className="border-b border-white/10 pb-4">
        <h2 className="text-2xl font-serif text-white">Book a Luxury Residence</h2>
        <p className="text-xs text-slate-400 font-light">Select from our available penthouses, oceanview suites, and superior configurations.</p>
      </div>

      {success ? (
        <div className="bg-emerald-500/10 border border-emerald-500/20 p-6 rounded-xl text-center space-y-2">
          <CheckCircle2 className="h-10 w-10 text-emerald-400 mx-auto" />
          <h3 className="text-sm font-semibold text-white font-serif">Stay Booked Successfully</h3>
          <p className="text-xs text-slate-400">Your reservation has been appended to your dossier.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[10px] font-bold text-gold-400 uppercase tracking-widest mb-1.5 flex items-center gap-1">
              <Bed className="h-3.5 w-3.5 text-gold-500" /> Select Accommodations
            </label>
            <select
              required
              value={roomId}
              onChange={(e) => setRoomId(e.target.value)}
              className="glass-input w-full text-xs"
            >
              <option value="">-- Choose a Suite --</option>
              {availableRooms.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name} - {r.view} (${r.price}/night)
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold text-gold-400 uppercase tracking-widest mb-1.5 flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5 text-gold-500" /> Check In
              </label>
              <input
                type="date"
                required
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="glass-input w-full text-xs"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-gold-400 uppercase tracking-widest mb-1.5 flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5 text-gold-500" /> Check Out
              </label>
              <input
                type="date"
                required
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="glass-input w-full text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-gold-400 uppercase tracking-widest mb-1.5">Guests count</label>
            <select
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="glass-input w-full text-xs"
            >
              <option value="1">1 Adult</option>
              <option value="2">2 Adults</option>
              <option value="4">4 Adults</option>
            </select>
          </div>

          {days > 0 && selectedRoom && (
            <div className="bg-navy-950/60 p-4 rounded-xl border border-white/5 space-y-2 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>Daily Rate: ${selectedRoom.price} x {days} Nights</span>
                <span>${subtotal}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Spa & Resort VAT (12%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between border-t border-white/10 pt-2 font-bold text-white">
                <span>Grand Total Estimate</span>
                <span className="text-gold-400">${total.toFixed(2)}</span>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={!roomId || days <= 0}
            className="w-full golden-solid-btn py-3 font-bold uppercase tracking-wider text-xs disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Confirm Simulated Booking
          </button>
        </form>
      )}
    </div>
  );
}
