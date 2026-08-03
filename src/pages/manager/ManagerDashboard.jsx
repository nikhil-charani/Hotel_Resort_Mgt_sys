import React, { useState, useEffect } from 'react';
import useAuth from '../../hooks/useAuth';
import { managerService } from '../../services/managerService';
import ManagerNavbar from '../../components/manager/ManagerNavbar';
import ManagerSidebar from '../../components/manager/ManagerSidebar';
import StatCard from '../../components/manager/StatCard';
import AnalyticsChart from '../../components/manager/AnalyticsChart';
import { BedDouble, CalendarCheck, TrendingUp, Star, Loader2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ManagerDashboard() {
  const { accessToken } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);
  const [revenueStats, setRevenueStats] = useState(null);
  const [todayArrivals, setTodayArrivals] = useState([]);
  const [todayDepartures, setTodayDepartures] = useState([]);
  const [errorMsg, setErrorMsg] = useState('');

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setErrorMsg('');

      // 1. Fetch dashboard telemetry stats
      const statsData = await managerService.getDashboardStats(accessToken);
      setStats(statsData);

      // 2. Fetch revenue data
      const revData = await managerService.getRevenue(accessToken);
      setRevenueStats(revData);

      // 3. Fetch all bookings to filter check-ins/outs
      const bookings = await managerService.getBookings(accessToken);
      const todayStr = new Date().toISOString().split('T')[0];

      const arrivals = bookings.filter(b => b.checkInDate === todayStr && b.bookingStatus !== 'Cancelled');
      const departures = bookings.filter(b => b.checkOutDate === todayStr && b.bookingStatus === 'Checked-In');

      setTodayArrivals(arrivals);
      setTodayDepartures(departures);
    } catch (err) {
      console.error(err);
      setErrorMsg('Failed to compile manager yield stats.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (accessToken) {
      fetchDashboardData();
    }
  }, [accessToken]);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  if (loading) {
    return (
      <div className="min-h-screen bg-navy-950 text-slate-100 flex flex-col justify-center items-center space-y-4 font-sans">
        <Loader2 className="h-10 w-10 text-gold-500 animate-spin" />
        <p className="text-xs text-gold-500 font-serif tracking-widest uppercase">Fetching Management Dashboard...</p>
      </div>
    );
  }

  // Pre-formatted chart data
  const bookingTrendData = [
    { name: 'Mon', value: 4 },
    { name: 'Tue', value: 6 },
    { name: 'Wed', value: 9 },
    { name: 'Thu', value: 12 },
    { name: 'Fri', value: 15 },
    { name: 'Sat', value: 18 },
    { name: 'Sun', value: 11 }
  ];

  const occupancyTrendData = [
    { name: 'May', value: 65 },
    { name: 'Jun', value: 72 },
    { name: 'Jul', value: 88 },
    { name: 'Aug', value: Math.round(((stats?.occupiedRooms || 0) / (stats?.totalRooms || 6)) * 100) }
  ];

  return (
    <div className="min-h-screen bg-navy-950 text-slate-100 flex font-sans overflow-x-hidden">
      {/* Sidebar */}
      <ManagerSidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col md:pl-64 min-h-screen transition-all duration-300">
        <ManagerNavbar toggleSidebar={toggleSidebar} />

        <main className="flex-grow p-6 md:p-8 space-y-8 overflow-y-auto">
          {/* Header Banner */}
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-serif text-white tracking-wide">Manager Console</h1>
            <p className="text-xs text-slate-400 font-light">Monitor occupancy, yield indices, guest flow logs, and employee registers.</p>
          </div>

          {errorMsg && (
            <div className="bg-rose-500/10 border border-rose-500/20 p-4 rounded-xl text-center text-xs font-semibold text-rose-400">
              {errorMsg}
            </div>
          )}

          {/* Stat Cards Grid */}
          {stats && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6">
              <StatCard label="Total Rooms" value={stats.totalRooms} icon={BedDouble} />
              <StatCard label="Available Rooms" value={stats.availableRooms} icon={BedDouble} trend="Vacant" />
              <StatCard label="Occupied Rooms" value={stats.occupiedRooms} icon={BedDouble} trend="In-House" />
              <StatCard label="Total Bookings" value={stats.totalBookings} icon={CalendarCheck} />
              <StatCard label="Total Yield" value={`$${stats.totalRevenue}`} icon={TrendingUp} trend="Gross Income" />
              <StatCard label="Guest Star Index" value={`${stats.averageCustomerRating} / 5`} icon={Star} trend="Avg Rating" />
            </div>
          )}

          {/* SVG Graphs Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <AnalyticsChart
              title="Weekly Booking Velocity"
              type="bar"
              data={bookingTrendData}
              xKey="name"
              yKey="value"
            />
            <AnalyticsChart
              title="Resort Occupancy Ratios (%)"
              type="line"
              data={occupancyTrendData}
              xKey="name"
              yKey="value"
            />
            {revenueStats && (
              <AnalyticsChart
                title="Gross Yield Velocity ($)"
                type="bar"
                data={revenueStats.revenueTrends}
                xKey="name"
                yKey="revenue"
              />
            )}
          </div>

          {/* Guest Inflow & Outflow Today Log */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Arrivals Check-ins */}
            <div className="glass-panel p-6 rounded-2xl border border-white/10 bg-navy-900/30 space-y-4">
              <div className="flex justify-between items-center border-b border-white/5 pb-3">
                <h3 className="text-sm font-serif font-bold text-white uppercase tracking-wider">Scheduled Arrivals Today</h3>
                <span className="bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2 py-0.5 rounded text-[10px] font-extrabold uppercase">
                  {todayArrivals.length} Check-Ins
                </span>
              </div>

              {todayArrivals.length === 0 ? (
                <p className="text-xs text-slate-500 font-light py-8 text-center">No check-ins registered for today.</p>
              ) : (
                <div className="divide-y divide-white/5">
                  {todayArrivals.map((b, idx) => (
                    <div key={idx} className="flex justify-between items-center py-3 text-xs">
                      <div>
                        <p className="font-semibold text-slate-200">{b.customerName || b.guestName}</p>
                        <p className="text-[9px] text-slate-500">Suite {b.roomNumber} ({b.roomType})</p>
                      </div>
                      <span className="font-mono text-gold-400 font-bold uppercase tracking-wider">{b.bookingId}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Departures Check-outs */}
            <div className="glass-panel p-6 rounded-2xl border border-white/10 bg-navy-900/30 space-y-4">
              <div className="flex justify-between items-center border-b border-white/5 pb-3">
                <h3 className="text-sm font-serif font-bold text-white uppercase tracking-wider">Scheduled Departures Today</h3>
                <span className="bg-purple-500/10 text-purple-400 border border-purple-500/20 px-2 py-0.5 rounded text-[10px] font-extrabold uppercase">
                  {todayDepartures.length} Check-Outs
                </span>
              </div>

              {todayDepartures.length === 0 ? (
                <p className="text-xs text-slate-500 font-light py-8 text-center">No check-outs registered for today.</p>
              ) : (
                <div className="divide-y divide-white/5">
                  {todayDepartures.map((b, idx) => (
                    <div key={idx} className="flex justify-between items-center py-3 text-xs">
                      <div>
                        <p className="font-semibold text-slate-200">{b.customerName || b.guestName}</p>
                        <p className="text-[9px] text-slate-500">Suite {b.roomNumber} ({b.roomType})</p>
                      </div>
                      <span className="font-mono text-gold-400 font-bold uppercase tracking-wider">{b.bookingId}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
