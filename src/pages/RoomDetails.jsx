import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import { roomService } from '../services/roomService';
import CustomerNavbar from '../components/CustomerNavbar';
import { Check, Star, Calendar, Users, ArrowLeft, Loader2, Waves, Coffee, Wind, Tv, Wifi } from 'lucide-react';

export default function RoomDetails() {
  const { id } = useParams();
  const { accessToken } = useAuth();
  const navigate = useNavigate();
  
  const [room, setRoom] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  // Booking Calculator States
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [calcNights, setCalcNights] = useState(0);
  const [calcTotal, setCalcTotal] = useState(0);

  const fetchRoomAndReviews = async () => {
    try {
      setLoading(true);
      setErrorMsg('');

      // Fetch room details
      const roomData = await roomService.getRoomDetails(id);
      setRoom(roomData);

      // Fetch reviews
      const revResponse = await fetch('/api/reviews');
      const revJson = await revResponse.json();
      if (revJson.success) {
        // Show general reviews or filter if there's association
        setReviews(revJson.data.reviews || []);
      }
    } catch (err) {
      console.error(err);
      setErrorMsg('Failed to load room details.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRoomAndReviews();
  }, [id]);

  // Recalculate cost when dates change
  useEffect(() => {
    if (checkIn && checkOut && room) {
      const start = new Date(checkIn);
      const end = new Date(checkOut);
      if (start < end) {
        const diffTime = Math.abs(end - start);
        const nights = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        setCalcNights(nights);
        setCalcTotal(nights * room.price);
      } else {
        setCalcNights(0);
        setCalcTotal(0);
      }
    } else {
      setCalcNights(0);
      setCalcTotal(0);
    }
  }, [checkIn, checkOut, room]);

  const handleBookNow = () => {
    if (!room.availability) return;
    
    // Route to booking page with date parameters if entered
    const dateParams = checkIn && checkOut ? `?checkIn=${checkIn}&checkOut=${checkOut}` : '';
    navigate(`/customer/booking/${room.roomId}${dateParams}`);
  };

  const getAmenityIcon = (amenity) => {
    switch (amenity.toLowerCase()) {
      case 'wifi':
      case 'wi-fi':
        return <Wifi className="h-4 w-4 text-gold-500" />;
      case 'ac':
        return <Wind className="h-4 w-4 text-gold-500" />;
      case 'tv':
        return <Tv className="h-4 w-4 text-gold-500" />;
      case 'breakfast':
        return <Coffee className="h-4 w-4 text-gold-500" />;
      case 'swimming pool':
      case 'pool':
        return <Waves className="h-4 w-4 text-gold-500" />;
      default:
        return null;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-navy-950 text-slate-100 flex flex-col justify-center items-center space-y-4 font-sans">
        <Loader2 className="h-10 w-10 text-gold-500 animate-spin" />
        <p className="text-xs text-gold-500 font-serif tracking-widest uppercase">Fetching Accommodations Details...</p>
      </div>
    );
  }

  if (errorMsg || !room) {
    return (
      <div className="min-h-screen bg-navy-950 text-slate-100 font-sans">
        <CustomerNavbar />
        <div className="max-w-xl mx-auto pt-24 text-center space-y-4">
          <p className="text-slate-400 font-serif text-lg">{errorMsg || 'Room not found.'}</p>
          <Link to="/customer/search-rooms" className="text-gold-400 hover:text-gold-300 text-xs font-bold uppercase tracking-wider underline">
            Back to Room Browser
          </Link>
        </div>
      </div>
    );
  }

  const mainImage = room.images && room.images.length > 0 
    ? room.images[0] 
    : 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=600';

  return (
    <div className="min-h-screen bg-navy-950 text-slate-100 font-sans pb-12">
      <CustomerNavbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8 animate-fade-in">
        {/* Back Link */}
        <Link
          to="/customer/search-rooms"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-gold-400 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Search</span>
        </Link>

        {/* Room Header Info */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-4 border-b border-white/10 pb-6">
          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl font-serif font-extrabold text-white">{room.roomType}</h1>
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
              <span className="bg-gold-500/10 text-gold-400 border border-gold-500/20 px-3 py-1 rounded-full font-extrabold tracking-wider uppercase">
                Room {room.roomNumber}
              </span>
              <span className="flex items-center gap-1.5">
                <Users className="h-4 w-4 text-gold-500" />
                Capacity: {room.capacity} Guests Max
              </span>
            </div>
          </div>
          <div className="text-left md:text-right">
            <p className="text-[10px] uppercase font-bold tracking-wider text-slate-500">Rate per night</p>
            <p className="text-3xl font-serif font-extrabold text-gold-400">
              $${room.price}
              <span className="text-xs font-sans font-normal text-slate-400 ml-1">/ night</span>
            </p>
          </div>
        </div>

        {/* Room Media & Description Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Visual Carousel / Info Column */}
          <div className="lg:col-span-2 space-y-8">
            <div className="h-96 w-full rounded-2xl overflow-hidden border border-white/10 shadow-2xl relative">
              <img
                src={mainImage}
                alt={room.roomType}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 to-transparent"></div>
            </div>

            {/* Description Card */}
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 bg-navy-900/30 space-y-4">
              <h2 className="text-xl font-serif font-bold text-white">Suite Overview</h2>
              <p className="text-slate-300 font-light text-sm leading-relaxed">
                {room.description}
              </p>
            </div>

            {/* Amenities & Facilities details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Amenities Card */}
              <div className="glass-panel p-6 rounded-2xl border border-white/10 bg-navy-900/30 space-y-4">
                <h3 className="text-md font-serif font-bold text-white border-b border-white/5 pb-2">Provided Amenities</h3>
                <div className="grid grid-cols-1 gap-3">
                  {room.amenities.map((amenity, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-xs text-slate-300">
                      <div className="bg-white/5 border border-white/10 p-1.5 rounded-lg">
                        {getAmenityIcon(amenity) || <Check className="h-3.5 w-3.5 text-gold-500" />}
                      </div>
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Facilities Card */}
              <div className="glass-panel p-6 rounded-2xl border border-white/10 bg-navy-900/30 space-y-4">
                <h3 className="text-md font-serif font-bold text-white border-b border-white/5 pb-2">Room Facilities</h3>
                <div className="grid grid-cols-1 gap-3">
                  {(room.facilities || ['En-suite Shower', 'Electronic Safe', 'Work Desk', 'Mini Bar']).map((fac, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-xs text-slate-300">
                      <div className="bg-gold-500/10 border border-gold-500/20 p-1 rounded-full">
                        <Check className="h-3 w-3 text-gold-400" />
                      </div>
                      <span>{fac}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Booking Price Calculator Widget */}
          <div className="lg:col-span-1 space-y-8">
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 bg-navy-900/30 space-y-6 sticky top-24">
              <h3 className="text-md font-serif font-bold text-white uppercase tracking-wider border-b border-white/5 pb-3">Reserve This Suite</h3>

              <div className="space-y-4 text-xs">
                {/* Check In */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400 flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-gold-500" /> Check-In Date
                  </label>
                  <input
                    type="date"
                    value={checkIn}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full bg-navy-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-slate-200 focus:outline-none focus:border-gold-500 transition-colors"
                  />
                </div>

                {/* Check Out */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400 flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-gold-500" /> Check-Out Date
                  </label>
                  <input
                    type="date"
                    value={checkOut}
                    min={checkIn || new Date().toISOString().split('T')[0]}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full bg-navy-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-slate-200 focus:outline-none focus:border-gold-500 transition-colors"
                  />
                </div>

                {/* Price Summary details */}
                {calcNights > 0 && (
                  <div className="bg-white/5 border border-white/5 p-4 rounded-xl space-y-2 pt-3">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Duration:</span>
                      <span className="font-semibold text-slate-200">{calcNights} Night{calcNights > 1 ? 's' : ''}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Base Cost ($${room.price} x {calcNights}):</span>
                      <span className="font-semibold text-slate-200">$${calcTotal}</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-2">
                      <span className="text-slate-400">Resort Tax (12%):</span>
                      <span className="font-semibold text-slate-200">$${Math.round(calcTotal * 0.12 * 100) / 100}</span>
                    </div>
                    <div className="flex justify-between font-bold text-sm pt-1">
                      <span className="text-white">Estimated Grand Total:</span>
                      <span className="text-gold-400">$${Math.round(calcTotal * 1.12 * 100) / 100}</span>
                    </div>
                  </div>
                )}

                {/* Reservation Status / Book Trigger */}
                {room.availability ? (
                  <button
                    onClick={handleBookNow}
                    className="w-full bg-gradient-to-r from-gold-600 to-gold-500 text-slate-950 py-3.5 rounded-xl text-center text-xs font-extrabold uppercase tracking-widest hover:opacity-95 hover:shadow-[0_0_15px_rgba(217,119,6,0.25)] transition-all duration-300 mt-4"
                  >
                    Proceed To Booking
                  </button>
                ) : (
                  <button
                    disabled
                    className="w-full bg-white/5 text-slate-500 border border-white/5 cursor-not-allowed py-3.5 rounded-xl text-center text-xs font-bold uppercase tracking-widest mt-4"
                  >
                    Room Currently Reserved
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Testimonials Segment */}
        <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 bg-navy-900/30 space-y-6">
          <h2 className="text-xl font-serif font-bold text-white">Guest Testimonials</h2>
          {reviews.length === 0 ? (
            <p className="text-xs text-slate-500 font-light py-4 text-center">No testimonials loaded yet.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {reviews.slice(0, 3).map((rev, idx) => (
                <div key={idx} className="bg-white/5 border border-white/5 p-5 rounded-xl space-y-3 flex flex-col justify-between">
                  <div className="space-y-2">
                    {/* Stars */}
                    <div className="flex text-gold-400 gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-3 w-3 ${i < rev.rating ? 'fill-gold-400' : 'text-slate-600'}`}
                        />
                      ))}
                    </div>
                    <p className="text-xs text-slate-300 italic font-light">"{rev.comment}"</p>
                  </div>
                  <div className="flex justify-between items-center text-[10px] text-slate-500 font-semibold pt-2 border-t border-white/5">
                    <span className="text-slate-400">{rev.customerName}</span>
                    <span>{rev.date}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
