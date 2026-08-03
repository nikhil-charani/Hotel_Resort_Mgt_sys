import React, { useState, useEffect } from 'react';
import useAuth from '../../hooks/useAuth';
import { managerService } from '../../services/managerService';
import ManagerNavbar from '../../components/manager/ManagerNavbar';
import ManagerSidebar from '../../components/manager/ManagerSidebar';
import BookingTable from '../../components/manager/BookingTable';
import { Loader2 } from 'lucide-react';

export default function BookingManagement() {
  const { accessToken } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  const fetchBookings = async () => {
    try {
      setLoading(true);
      setErrorMsg('');
      const data = await managerService.getBookings(accessToken);
      setBookings(data);
    } catch (err) {
      console.error(err);
      setErrorMsg('Failed to load reservations database log.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (accessToken) {
      fetchBookings();
    }
  }, [accessToken]);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <div className="min-h-screen bg-navy-950 text-slate-100 flex font-sans overflow-x-hidden">
      <ManagerSidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />

      <div className="flex-1 flex flex-col md:pl-64 min-h-screen transition-all duration-300">
        <ManagerNavbar toggleSidebar={toggleSidebar} />

        <main className="flex-grow p-6 md:p-8 space-y-8 overflow-y-auto">
          {/* Header */}
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-serif text-white tracking-wide">Reservation Logs</h1>
            <p className="text-xs text-slate-400 font-light">Inspect all guest check-in schedules, pricing breakdowns, and reservation statuses.</p>
          </div>

          {errorMsg && (
            <div className="bg-rose-500/10 border border-rose-500/20 p-4 rounded-xl text-center text-xs font-semibold text-rose-400">
              {errorMsg}
            </div>
          )}

          {loading ? (
            <div className="flex flex-col justify-center items-center py-32 space-y-4">
              <Loader2 className="h-10 w-10 text-gold-500 animate-spin" />
              <p className="text-xs text-gold-500 font-serif tracking-widest uppercase">Fetching Reservations Log...</p>
            </div>
          ) : (
            <BookingTable bookings={bookings} />
          )}
        </main>
      </div>
    </div>
  );
}
