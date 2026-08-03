import React, { useState, useEffect } from 'react';
import useAuth from '../hooks/useAuth';
import { bookingService } from '../services/bookingService';
import CustomerNavbar from '../components/CustomerNavbar';
import BookingCard from '../components/BookingCard';
import { Loader2 } from 'lucide-react';

export default function MyBookings() {
  const { accessToken } = useAuth();
  const [loading, setLoading] = useState(true);
  const [bookings, setBookings] = useState([]);
  const [filteredBookings, setFilteredBookings] = useState([]);
  const [activeTab, setActiveTab] = useState('all');
  const [errorMsg, setErrorMsg] = useState('');

  const fetchBookings = async () => {
    try {
      setLoading(true);
      setErrorMsg('');
      const data = await bookingService.getMyBookings(accessToken);
      setBookings(data);
    } catch (err) {
      console.error(err);
      setErrorMsg('Failed to retrieve reservations directory.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (accessToken) {
      fetchBookings();
    }
  }, [accessToken]);

  // Apply tab filters
  useEffect(() => {
    let filtered = [...bookings];
    if (activeTab === 'upcoming') {
      filtered = bookings.filter(b => ['Confirmed', 'Checked-In'].includes(b.bookingStatus));
    } else if (activeTab === 'completed') {
      filtered = bookings.filter(b => b.bookingStatus === 'Checked-Out');
    } else if (activeTab === 'cancelled') {
      filtered = bookings.filter(b => b.bookingStatus === 'Cancelled');
    }
    setFilteredBookings(filtered);
  }, [bookings, activeTab]);

  const handleCancelSuccess = async (bookingId) => {
    try {
      await bookingService.cancelBooking(accessToken, bookingId);
      // Re-fetch bookings directory
      await fetchBookings();
    } catch (err) {
      alert(err.message || 'Failed to cancel reservation.');
    }
  };

  return (
    <div className="min-h-screen bg-navy-950 text-slate-100 font-sans pb-12">
      <CustomerNavbar />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8 animate-fade-in">
        {/* Header */}
        <div className="space-y-1">
          <h1 className="text-3xl font-serif font-extrabold text-white">Your Stay Directory</h1>
          <p className="text-xs text-slate-400 font-light">Explore, review, and manage your upcoming, current, and past resort stays.</p>
        </div>

        {errorMsg && (
          <div className="bg-rose-500/10 border border-rose-500/20 p-4 rounded-xl text-center text-xs font-semibold text-rose-400">
            {errorMsg}
          </div>
        )}

        {/* Tab Controls */}
        <div className="flex border-b border-white/10 space-x-6 text-xs font-bold uppercase tracking-wider">
          <button
            onClick={() => setActiveTab('all')}
            className={`pb-3.5 border-b-2 transition-all duration-300 ${
              activeTab === 'all' 
                ? 'border-gold-500 text-gold-400 font-extrabold' 
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            All Bookings ({bookings.length})
          </button>
          <button
            onClick={() => setActiveTab('upcoming')}
            className={`pb-3.5 border-b-2 transition-all duration-300 ${
              activeTab === 'upcoming' 
                ? 'border-gold-500 text-gold-400 font-extrabold' 
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Upcoming ({bookings.filter(b => ['Confirmed', 'Checked-In'].includes(b.bookingStatus)).length})
          </button>
          <button
            onClick={() => setActiveTab('completed')}
            className={`pb-3.5 border-b-2 transition-all duration-300 ${
              activeTab === 'completed' 
                ? 'border-gold-500 text-gold-400 font-extrabold' 
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Completed ({bookings.filter(b => b.bookingStatus === 'Checked-Out').length})
          </button>
          <button
            onClick={() => setActiveTab('cancelled')}
            className={`pb-3.5 border-b-2 transition-all duration-300 ${
              activeTab === 'cancelled' 
                ? 'border-gold-500 text-gold-400 font-extrabold' 
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Cancelled ({bookings.filter(b => b.bookingStatus === 'Cancelled').length})
          </button>
        </div>

        {/* Bookings Directory List */}
        {loading ? (
          <div className="flex flex-col justify-center items-center py-32 space-y-4">
            <Loader2 className="h-10 w-10 text-gold-500 animate-spin" />
            <p className="text-xs text-gold-500 font-serif tracking-widest uppercase">Loading Reservations...</p>
          </div>
        ) : filteredBookings.length === 0 ? (
          <div className="text-center py-24 border border-dashed border-white/10 rounded-2xl space-y-3">
            <p className="text-slate-500 font-light text-xs">No bookings logged under this filter.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredBookings.map((booking) => (
              <BookingCard
                key={booking.bookingId}
                booking={booking}
                onCancelSuccess={handleCancelSuccess}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
