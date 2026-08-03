import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import { roomService } from '../services/roomService';
import { bookingService } from '../services/bookingService';
import CustomerNavbar from '../components/CustomerNavbar';
import BookingCard from '../components/BookingCard';
import { Award, CalendarDays, History, CreditCard, BedDouble, ArrowRight, Loader2 } from 'lucide-react';

export default function CustomerDashboard() {
  const { user, accessToken } = useAuth();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    availableRooms: 0,
    totalBookings: 0,
    upcomingStays: 0,
    previousStays: 0,
    totalSpend: 0
  });
  const [upcomingBookings, setUpcomingBookings] = useState([]);
  const [errorMsg, setErrorMsg] = useState('');

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setErrorMsg('');

      // 1. Fetch available rooms
      const roomsList = await roomService.getRooms();
      const availableRoomsCount = roomsList.filter(r => r.availability).length;

      // 2. Fetch customer bookings
      const myBookings = await bookingService.getMyBookings(accessToken);

      // Calculations
      const totalBookings = myBookings.length;
      
      const upcoming = myBookings.filter(b => b.bookingStatus === 'Confirmed');
      const checkedIn = myBookings.filter(b => b.bookingStatus === 'Checked-In');
      const upcomingCount = upcoming.length + checkedIn.length;
      
      const previous = myBookings.filter(b => b.bookingStatus === 'Checked-Out');
      const previousCount = previous.length;

      // Calculate total spend (sum of totalAmount for non-cancelled bookings)
      const spend = myBookings
        .filter(b => b.bookingStatus !== 'Cancelled')
        .reduce((sum, b) => sum + (b.totalAmount || 0), 0);

      setStats({
        availableRooms: availableRoomsCount,
        totalBookings,
        upcomingStays: upcomingCount,
        previousStays: previousCount,
        totalSpend: spend
      });

      // Filter upcoming reservations to show first
      setUpcomingBookings(myBookings.filter(b => ['Confirmed', 'Checked-In'].includes(b.bookingStatus)));
    } catch (err) {
      console.error('Error loading dashboard data:', err);
      setErrorMsg('Failed to load dashboard data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (accessToken) {
      fetchDashboardData();
    }
  }, [accessToken]);

  const handleCancelSuccess = async (bookingId) => {
    try {
      await bookingService.cancelBooking(accessToken, bookingId);
      // Re-fetch dashboard stats after cancellation
      await fetchDashboardData();
    } catch (err) {
      alert(err.message || 'Failed to cancel the booking.');
    }
  };

  return (
    <div className="min-h-screen bg-navy-950 text-slate-100 font-sans pb-12">
      {/* Premium Header */}
      <CustomerNavbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8 animate-fade-in">
        {/* Welcome Hero Banner */}
        <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-white/10 relative overflow-hidden flex flex-col md:flex-row justify-between items-center gap-6 bg-gradient-to-br from-navy-900 via-navy-950 to-navy-900">
          <div className="absolute top-0 right-0 w-80 h-80 bg-gold-500/5 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-blue-500/5 rounded-full blur-2xl pointer-events-none"></div>
          
          <div className="space-y-3 text-center md:text-left">
            <span className="bg-gold-500/10 text-gold-400 border border-gold-500/20 px-3.5 py-1.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest inline-block">
              Gold Resident Member
            </span>
            <h1 className="text-3xl sm:text-4xl font-serif font-extrabold text-white">
              Welcome back, <span className="text-gold-400">{user?.fullName}</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 font-light max-w-xl leading-relaxed">
              Indulge in absolute luxury. Review your upcoming reservations, explore exclusive suites, and coordinate your premium stay parameters seamlessly.
            </p>
          </div>

          <Link
            to="/customer/search-rooms"
            className="flex items-center gap-2 bg-gradient-to-r from-gold-600 to-gold-500 text-slate-950 hover:shadow-[0_0_20px_rgba(217,119,6,0.4)] px-6 py-4 rounded-2xl text-xs uppercase font-extrabold tracking-widest transition-all duration-300"
          >
            <span>Book Exclusive Room</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {errorMsg && (
          <div className="bg-rose-500/15 border border-rose-500/30 p-4 rounded-2xl text-center text-xs font-semibold text-rose-400">
            {errorMsg}
          </div>
        )}

        {loading ? (
          <div className="flex flex-col justify-center items-center py-20 space-y-4">
            <Loader2 className="h-10 w-10 text-gold-500 animate-spin" />
            <p className="text-xs text-gold-500 font-serif tracking-widest uppercase">Fetching Dashboard Intel...</p>
          </div>
        ) : (
          <>
            {/* Quick Cards Schema */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {/* Card 1: Available Rooms */}
              <div className="glass-panel p-6 rounded-2xl border border-white/5 bg-navy-900/30 flex flex-col justify-between h-36 hover:border-gold-500/20 transition-all duration-300">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] text-slate-500 uppercase tracking-widest font-extrabold">Available Suites</span>
                  <BedDouble className="h-5 w-5 text-gold-500" />
                </div>
                <div>
                  <p className="text-3xl font-serif font-extrabold text-white">{stats.availableRooms}</p>
                  <p className="text-[9px] text-slate-400 mt-1">Ready for occupancy</p>
                </div>
              </div>

              {/* Card 2: My Bookings */}
              <div className="glass-panel p-6 rounded-2xl border border-white/5 bg-navy-900/30 flex flex-col justify-between h-36 hover:border-gold-500/20 transition-all duration-300">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] text-slate-500 uppercase tracking-widest font-extrabold">My Bookings</span>
                  <CalendarDays className="h-5 w-5 text-gold-500" />
                </div>
                <div>
                  <p className="text-3xl font-serif font-extrabold text-white">{stats.totalBookings}</p>
                  <p className="text-[9px] text-slate-400 mt-1">Lifetime total reservations</p>
                </div>
              </div>

              {/* Card 3: Upcoming Stay */}
              <div className="glass-panel p-6 rounded-2xl border border-white/5 bg-navy-900/30 flex flex-col justify-between h-36 hover:border-gold-500/20 transition-all duration-300">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] text-slate-500 uppercase tracking-widest font-extrabold">Upcoming Stays</span>
                  <Award className="h-5 w-5 text-gold-500" />
                </div>
                <div>
                  <p className="text-3xl font-serif font-extrabold text-white">{stats.upcomingStays}</p>
                  <p className="text-[9px] text-slate-400 mt-1">Active or confirmed stays</p>
                </div>
              </div>

              {/* Card 4: Previous Stay History */}
              <div className="glass-panel p-6 rounded-2xl border border-white/5 bg-navy-900/30 flex flex-col justify-between h-36 hover:border-gold-500/20 transition-all duration-300">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] text-slate-500 uppercase tracking-widest font-extrabold">Previous Stays</span>
                  <History className="h-5 w-5 text-gold-500" />
                </div>
                <div>
                  <p className="text-3xl font-serif font-extrabold text-white">{stats.previousStays}</p>
                  <p className="text-[9px] text-slate-400 mt-1">Completed stays logged</p>
                </div>
              </div>

              {/* Card 5: Total Spend */}
              <div className="glass-panel p-6 rounded-2xl border border-white/5 bg-navy-900/30 flex flex-col justify-between h-36 hover:border-gold-500/20 transition-all duration-300">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] text-slate-500 uppercase tracking-widest font-extrabold">Total Spend</span>
                  <CreditCard className="h-5 w-5 text-gold-500" />
                </div>
                <div>
                  <p className="text-2xl font-serif font-extrabold text-gold-400">$${stats.totalSpend}</p>
                  <p className="text-[9px] text-slate-400 mt-1">Net spending value</p>
                </div>
              </div>
            </div>

            {/* Upcoming Stays Listing */}
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 space-y-6">
              <div className="flex justify-between items-center border-b border-white/5 pb-4">
                <div>
                  <h2 className="text-xl font-serif font-bold text-white">Upcoming & Active Reservations</h2>
                  <p className="text-xs text-slate-400 mt-0.5">Your luxury stays currently scheduled or in-progress.</p>
                </div>
                <Link
                  to="/customer/bookings"
                  className="text-xs font-semibold text-gold-400 hover:text-gold-300 flex items-center gap-1 uppercase tracking-wider transition-colors"
                >
                  <span>All Bookings</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              {upcomingBookings.length === 0 ? (
                <div className="text-center py-16 border border-dashed border-white/10 rounded-2xl space-y-4">
                  <p className="text-xs text-slate-500 font-light">No upcoming or active stays scheduled.</p>
                  <Link
                    to="/customer/search-rooms"
                    className="inline-block text-gold-400 hover:text-gold-300 text-xs font-bold uppercase tracking-wider"
                  >
                    Find a Suite Room &rarr;
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {upcomingBookings.map((b) => (
                    <BookingCard
                      key={b.bookingId}
                      booking={b}
                      onCancelSuccess={handleCancelSuccess}
                    />
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
