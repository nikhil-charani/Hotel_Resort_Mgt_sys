import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation, Link } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import { roomService } from '../services/roomService';
import { bookingService } from '../services/bookingService';
import CustomerNavbar from '../components/CustomerNavbar';
import { Calendar, Users, FileText, ArrowLeft, Loader2, CreditCard } from 'lucide-react';

export default function Booking() {
  const { id } = useParams(); // Room ID
  const navigate = useNavigate();
  const location = useLocation();
  const { user, accessToken } = useAuth();

  // Parse check-in and check-out parameters from query string if available
  const queryParams = new URLSearchParams(location.search);
  const initialCheckIn = queryParams.get('checkIn') || '';
  const initialCheckOut = queryParams.get('checkOut') || '';

  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Form parameters
  const [checkInDate, setCheckInDate] = useState(initialCheckIn);
  const [checkOutDate, setCheckOutDate] = useState(initialCheckOut);
  const [guests, setGuests] = useState('1');
  const [nights, setNights] = useState(0);
  const [totalAmount, setTotalAmount] = useState(0);

  // Fetch Room details
  useEffect(() => {
    const fetchRoom = async () => {
      try {
        setLoading(true);
        const data = await roomService.getRoomDetails(id);
        setRoom(data);
      } catch (err) {
        setErrorMsg('Failed to load room details.');
      } finally {
        setLoading(false);
      }
    };
    fetchRoom();
  }, [id]);

  // Recalculate nights and pricing when inputs change
  useEffect(() => {
    if (checkInDate && checkOutDate && room) {
      const start = new Date(checkInDate);
      const end = new Date(checkOutDate);
      if (start < end) {
        const diffTime = Math.abs(end - start);
        const days = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        setNights(days);
        setTotalAmount(days * room.price);
      } else {
        setNights(0);
        setTotalAmount(0);
      }
    } else {
      setNights(0);
      setTotalAmount(0);
    }
  }, [checkInDate, checkOutDate, room]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!room || !checkInDate || !checkOutDate) return;

    const start = new Date(checkInDate);
    const end = new Date(checkOutDate);
    if (start >= end) {
      setErrorMsg('Check-out date must occur after the check-in date.');
      return;
    }

    if (parseInt(guests, 10) > room.capacity) {
      setErrorMsg(`Guest count exceeds maximum suite capacity of ${room.capacity}.`);
      return;
    }

    setBookingLoading(true);
    setErrorMsg('');

    try {
      // 1. Submit reservation request to backend bookingService
      const bookingData = {
        roomId: room.roomId,
        checkInDate,
        checkOutDate,
        guests: parseInt(guests, 10)
      };

      const result = await bookingService.createBooking(accessToken, bookingData);
      
      // 2. Redirect guest directly to Payment interface, passing the newly generated bookingId
      navigate(`/customer/payment?bookingId=${result.bookingId}`);
    } catch (err) {
      console.error(err);
      setErrorMsg(err.message || 'The room is not available for the selected dates.');
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-navy-950 text-slate-100 flex flex-col justify-center items-center space-y-4 font-sans">
        <Loader2 className="h-10 w-10 text-gold-500 animate-spin" />
        <p className="text-xs text-gold-500 font-serif tracking-widest uppercase">Initializing Reservation Form...</p>
      </div>
    );
  }

  if (errorMsg && !room) {
    return (
      <div className="min-h-screen bg-navy-950 text-slate-100 font-sans">
        <CustomerNavbar />
        <div className="max-w-xl mx-auto pt-24 text-center space-y-4">
          <p className="text-slate-400 font-serif text-lg">{errorMsg}</p>
          <Link to="/customer/search-rooms" className="text-gold-400 hover:text-gold-300 text-xs font-bold uppercase tracking-wider underline">
            Back to Room Browser
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-navy-950 text-slate-100 font-sans pb-12">
      <CustomerNavbar />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8 animate-fade-in">
        {/* Back Link */}
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-gold-400 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Room Details</span>
        </button>

        {/* Heading */}
        <div className="space-y-1">
          <h1 className="text-3xl font-serif font-extrabold text-white">Complete Your Reservation</h1>
          <p className="text-xs text-slate-400 font-light">Confirm your stay parameters and submit billing credentials below.</p>
        </div>

        {errorMsg && (
          <div className="bg-rose-500/10 border border-rose-500/20 p-4 rounded-xl text-center text-xs font-semibold text-rose-400">
            {errorMsg}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Reservation Form */}
          <div className="md:col-span-2 glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 bg-navy-900/30 space-y-6">
            <h2 className="text-lg font-serif font-bold text-white border-b border-white/5 pb-3">Guest Information</h2>
            
            <form onSubmit={handleSubmit} className="space-y-5 text-xs">
              {/* Full Name (Read-Only) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Primary Guest</label>
                  <input
                    type="text"
                    disabled
                    value={user?.fullName || ''}
                    className="w-full bg-navy-950/60 border border-white/5 rounded-xl px-3.5 py-3 text-slate-400 cursor-not-allowed focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Email Address</label>
                  <input
                    type="email"
                    disabled
                    value={user?.email || ''}
                    className="w-full bg-navy-950/60 border border-white/5 rounded-xl px-3.5 py-3 text-slate-400 cursor-not-allowed focus:outline-none"
                  />
                </div>
              </div>

              {/* Date Input selectors */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400 flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-gold-500" /> Check-In
                  </label>
                  <input
                    type="date"
                    required
                    value={checkInDate}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) => setCheckInDate(e.target.value)}
                    className="w-full bg-navy-950 border border-white/10 rounded-xl px-3.5 py-3 text-slate-200 focus:outline-none focus:border-gold-500 transition-colors"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400 flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-gold-500" /> Check-Out
                  </label>
                  <input
                    type="date"
                    required
                    value={checkOutDate}
                    min={checkInDate || new Date().toISOString().split('T')[0]}
                    onChange={(e) => setCheckOutDate(e.target.value)}
                    className="w-full bg-navy-950 border border-white/10 rounded-xl px-3.5 py-3 text-slate-200 focus:outline-none focus:border-gold-500 transition-colors"
                  />
                </div>
              </div>

              {/* Guest Count */}
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400 flex items-center gap-1">
                  <Users className="h-3.5 w-3.5 text-gold-500" /> Number of Guests
                </label>
                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full bg-navy-950 border border-white/10 rounded-xl px-3.5 py-3 text-slate-200 focus:outline-none focus:border-gold-500 transition-colors"
                >
                  {Array.from({ length: room.capacity }).map((_, idx) => (
                    <option key={idx + 1} value={idx + 1}>{idx + 1} Guest{idx > 0 ? 's' : ''}</option>
                  ))}
                </select>
                <p className="text-[9px] text-slate-500 mt-1">Maximum suite capacity is {room.capacity} guests.</p>
              </div>

              {/* Action Button */}
              <button
                type="submit"
                disabled={bookingLoading || nights <= 0}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-gold-600 to-gold-500 text-slate-950 py-3.5 rounded-xl text-xs uppercase font-extrabold tracking-wider hover:opacity-90 hover:shadow-[0_0_15px_rgba(217,119,6,0.2)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed mt-4"
              >
                {bookingLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Booking Suite...</span>
                  </>
                ) : (
                  <>
                    <CreditCard className="h-4 w-4" />
                    <span>Confirm Stay & Proceed</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Booking Summary */}
          <div className="md:col-span-1 space-y-6">
            <div className="glass-panel p-6 rounded-2xl border border-white/10 bg-navy-900/30 space-y-4">
              <h3 className="text-sm font-serif font-bold text-white border-b border-white/5 pb-2 uppercase tracking-wider">Stay Summary</h3>
              
              {/* Room Snapshot */}
              <div className="space-y-3">
                <img
                  src={room.images && room.images.length > 0 ? room.images[0] : 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=600'}
                  alt={room.roomType}
                  className="w-full h-28 object-cover rounded-xl border border-white/5"
                />
                <div>
                  <h4 className="text-xs font-bold text-white">{room.roomType}</h4>
                  <p className="text-[10px] text-slate-400 mt-0.5">Suite: Room {room.roomNumber}</p>
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="space-y-2.5 pt-3 border-t border-white/5 text-[11px]">
                <div className="flex justify-between text-slate-400">
                  <span>Room Charge:</span>
                  <span>$${room.price} / night</span>
                </div>
                {nights > 0 && (
                  <>
                    <div className="flex justify-between text-slate-400">
                      <span>Nights:</span>
                      <span>{nights} Night{nights > 1 ? 's' : ''}</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>Subtotal:</span>
                      <span className="font-semibold text-slate-200">$${totalAmount}</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>Resort Tax (12%):</span>
                      <span className="font-semibold text-slate-200">$${Math.round(totalAmount * 0.12 * 100) / 100}</span>
                    </div>
                    <div className="flex justify-between font-bold text-xs text-white border-t border-white/5 pt-2">
                      <span>Total Amount:</span>
                      <span className="text-gold-400">$${Math.round(totalAmount * 1.12 * 100) / 100}</span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
