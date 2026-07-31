import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Bed, Eye, DollarSign, Calendar, Users, Shield, CheckCircle2, ChevronLeft, MapPin } from 'lucide-react';
import { useSimulation } from '../../context/SimulationContext';

export default function RoomDetails() {
  const { id } = useParams();
  const { rooms, bookRoom, currentUser } = useSimulation();
  const navigate = useNavigate();

  const room = rooms.find(r => r.id === id);

  // Form parameters
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('2');
  const [guestName, setGuestName] = useState(currentUser?.name || '');
  const [guestEmail, setGuestEmail] = useState(currentUser?.email || '');
  const [bookedSuccessfully, setBookedSuccessfully] = useState(false);
  const [bookingId, setBookingId] = useState('');

  if (!room) {
    return (
      <div className="py-24 text-center max-w-md mx-auto">
        <h2 className="text-2xl font-serif text-white">Room Not Found</h2>
        <p className="text-xs text-slate-500 mt-2 mb-6">The requested accommodation does not exist in our listings.</p>
        <Link to="/rooms" className="golden-solid-btn px-6 py-2">Back to Rooms</Link>
      </div>
    );
  }

  // Calculate price dynamically
  const getDays = () => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diff = Math.floor((end - start) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 0;
  };

  const days = getDays();
  const taxRate = 0.12;
  const subtotal = room.price * days;
  const tax = subtotal * taxRate;
  const total = subtotal + tax;

  const handleBooking = (e) => {
    e.preventDefault();
    if (days <= 0) {
      alert('Please select valid check-in and check-out dates.');
      return;
    }

    const details = {
      roomId: room.id,
      roomNumber: room.id, // using id as mock room number
      roomType: room.type,
      guestName: guestName || 'John Doe',
      guestEmail: guestEmail || 'john@example.com',
      checkIn,
      checkOut,
      totalAmount: total,
      paymentStatus: 'Pending',
      checkInImmediately: false
    };

    const newBooking = bookRoom(details);
    setBookingId(newBooking.id);
    setBookedSuccessfully(true);
  };

  const imagesMap = {
    'Superior': 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&q=80&w=800',
    'Deluxe': 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&q=80&w=800',
    'Suite': 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=800',
    'Penthouse': 'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&q=80&w=800'
  };

  return (
    <div className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Back button */}
      <Link to="/rooms" className="inline-flex items-center space-x-1.5 text-xs font-semibold text-slate-400 hover:text-gold-400 transition mb-6">
        <ChevronLeft className="h-4 w-4" />
        <span>Back to Room Listings</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Left Side: Room Gallery & Description */}
        <div className="lg:col-span-2 space-y-8">
          {/* Main Image */}
          <div className="relative h-[450px] rounded-2xl overflow-hidden shadow-2xl border border-white/5">
            <img
              src={imagesMap[room.type] || imagesMap['Deluxe']}
              alt={room.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-6 space-y-2">
              <span className="px-2.5 py-0.5 text-[10px] font-extrabold uppercase bg-gold-500 text-navy-950 rounded tracking-wider">
                {room.type} Suite
              </span>
              <h1 className="text-3xl md:text-5xl font-serif text-white tracking-wide">{room.name}</h1>
              <p className="text-xs text-slate-300 flex items-center gap-1.5 font-light">
                <MapPin className="h-4 w-4 text-gold-500" /> East Wing Resort Grounds, Floor 3
              </p>
            </div>
          </div>

          {/* Highlights Info Grid */}
          <div className="grid grid-cols-3 gap-4 border-y border-white/10 py-6">
            <div className="text-center">
              <p className="text-xs text-slate-500 uppercase tracking-widest">Room Type</p>
              <p className="text-base font-semibold text-white mt-1">{room.type}</p>
            </div>
            <div className="text-center border-x border-white/10">
              <p className="text-xs text-slate-500 uppercase tracking-widest">Bed Layout</p>
              <p className="text-base font-semibold text-white mt-1">1 King size</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-slate-500 uppercase tracking-widest">View Range</p>
              <p className="text-base font-semibold text-white mt-1">{room.view}</p>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-4">
            <h2 className="text-2xl font-serif text-white border-b border-white/5 pb-2">The Sanctuary Details</h2>
            <p className="text-sm text-slate-400 leading-relaxed font-light">
              Designed with bespoke luxury furnishings, our {room.name} delivers a tranquil retreat from the outside world. Soak in the panoramic {room.view.toLowerCase()} from your private glass balcony, relax in our high-thread-count cotton linens, and enjoy personalized refreshment collections restocked daily.
            </p>
            <p className="text-sm text-slate-400 leading-relaxed font-light">
              Equipped with a fully automated comfort console (controlling drapery, lights, temperature, and audio), high-speed fiber connectivity, and a marble bath suite featuring rain-heads and local organic lavender oils.
            </p>
          </div>

          {/* Amenities Grid */}
          <div className="space-y-4">
            <h2 className="text-2xl font-serif text-white border-b border-white/5 pb-2">Included Amenities</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {room.amenities.map((am, i) => (
                <div key={i} className="flex items-center space-x-2 text-xs text-slate-300 bg-white/5 border border-white/5 px-3 py-2.5 rounded-lg">
                  <CheckCircle2 className="h-4 w-4 text-gold-500 flex-shrink-0" />
                  <span>{am}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Booking Panel */}
        <div className="lg:col-span-1">
          {bookedSuccessfully ? (
            <div className="glass-panel p-8 rounded-2xl border border-gold-500/40 text-center space-y-6 animate-fade-in">
              <div className="inline-flex p-3 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                <CheckCircle2 className="h-10 w-10" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-serif text-white">Booking Confirmed</h3>
                <p className="text-xs text-slate-400">Your reservation has been created in the simulation context.</p>
              </div>

              <div className="bg-white/5 p-4 rounded-xl border border-white/5 space-y-2 text-left text-xs">
                <div className="flex justify-between"><span className="text-slate-400">Reservation ID:</span><span className="font-semibold text-white">{bookingId}</span></div>
                <div className="flex justify-between"><span className="text-slate-400">Guest:</span><span className="font-semibold text-white">{guestName}</span></div>
                <div className="flex justify-between"><span className="text-slate-400">Dates:</span><span className="font-semibold text-white">{checkIn} to {checkOut}</span></div>
                <div className="flex justify-between border-t border-white/5 pt-2 mt-2 font-bold"><span className="text-gold-400">Simulated Total:</span><span className="text-gold-400">${total.toFixed(2)}</span></div>
              </div>

              <div className="space-y-2.5">
                <Link
                  to={`/dashboard/customer/bookings`}
                  className="block w-full text-center golden-solid-btn py-2.5 text-xs font-bold uppercase tracking-wider"
                >
                  View in Customer Dashboard
                </Link>
                <button
                  onClick={() => setBookedSuccessfully(false)}
                  className="block w-full text-center golden-border-btn py-2.5 text-xs font-bold uppercase tracking-wider"
                >
                  Book Another Stay
                </button>
              </div>
            </div>
          ) : (
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 shadow-2xl space-y-6">
              <div className="flex justify-between items-baseline border-b border-white/10 pb-4">
                <span className="text-xs text-slate-400">Rate:</span>
                <div>
                  <span className="text-2xl font-serif font-bold text-white">${room.price}</span>
                  <span className="text-xs text-slate-400"> / Night</span>
                </div>
              </div>

              <form onSubmit={handleBooking} className="space-y-4">
                {/* Guest Details */}
                {!currentUser && (
                  <>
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
                  </>
                )}

                {/* Dates */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-gold-400 uppercase tracking-widest mb-1.5 flex items-center gap-1">
                      <Calendar className="h-3 w-3 text-gold-500" /> Check In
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
                      <Calendar className="h-3 w-3 text-gold-500" /> Check Out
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
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                  </select>
                </div>

                {/* Invoice breakdown */}
                {days > 0 && (
                  <div className="bg-navy-950/60 p-4 rounded-xl border border-white/5 space-y-2 text-xs animate-fade-in">
                    <div className="flex justify-between text-slate-400">
                      <span>Rate: ${room.price} x {days} Nights</span>
                      <span>${subtotal}</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>Spa & Resort Tax (12%)</span>
                      <span>${tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between border-t border-white/15 pt-2 font-bold text-white">
                      <span>Grand Total</span>
                      <span className="text-gold-400">${total.toFixed(2)}</span>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full golden-solid-btn py-3 font-bold uppercase tracking-wider text-xs"
                >
                  Book Luxury Suite
                </button>
              </form>

              <div className="pt-2 flex items-center justify-center space-x-2 text-[10px] text-slate-500">
                <Shield className="h-3.5 w-3.5 text-gold-500" />
                <span>Simulated Secure Payment Escrow</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
