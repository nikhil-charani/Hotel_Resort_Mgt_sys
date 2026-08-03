import React, { useState, useEffect } from 'react';
import useAuth from '../../hooks/useAuth';
import { managerService } from '../../services/managerService';
import ManagerNavbar from '../../components/manager/ManagerNavbar';
import ManagerSidebar from '../../components/manager/ManagerSidebar';
import StatCard from '../../components/manager/StatCard';
import AnalyticsChart from '../../components/manager/AnalyticsChart';
import { DollarSign, Percent, Loader2, ArrowUpRight, TrendingUp } from 'lucide-react';

export default function RevenueReports() {
  const { accessToken } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [revenueStats, setRevenueStats] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  const fetchRevenue = async () => {
    try {
      setLoading(true);
      setErrorMsg('');
      const data = await managerService.getRevenue(accessToken);
      setRevenueStats(data);
    } catch (err) {
      console.error(err);
      setErrorMsg('Failed to load yield analytics reports.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (accessToken) {
      fetchRevenue();
    }
  }, [accessToken]);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  if (loading) {
    return (
      <div className="min-h-screen bg-navy-950 text-slate-100 flex flex-col justify-center items-center space-y-4 font-sans">
        <Loader2 className="h-10 w-10 text-gold-500 animate-spin" />
        <p className="text-xs text-gold-500 font-serif tracking-widest uppercase">Compiling Revenue Metrics...</p>
      </div>
    );
  }

  // Pre-formatted payment distribution mock
  const paymentDistribData = [
    { name: 'Credit Cards', value: 75 },
    { name: 'UPI Handles', value: 15 },
    { name: 'Net Banking', value: 10 }
  ];

  return (
    <div className="min-h-screen bg-navy-950 text-slate-100 flex font-sans overflow-x-hidden">
      <ManagerSidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />

      <div className="flex-1 flex flex-col md:pl-64 min-h-screen transition-all duration-300">
        <ManagerNavbar toggleSidebar={toggleSidebar} />

        <main className="flex-grow p-6 md:p-8 space-y-8 overflow-y-auto">
          {/* Header */}
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-serif text-white tracking-wide">Yield & Financial Reports</h1>
            <p className="text-xs text-slate-400 font-light">Audit daily earnings, monthly yield comparisons, and billing distribution.</p>
          </div>

          {errorMsg && (
            <div className="bg-rose-500/10 border border-rose-500/20 p-4 rounded-xl text-center text-xs font-semibold text-rose-400">
              {errorMsg}
            </div>
          )}

          {revenueStats && (
            <>
              {/* Revenue cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard 
                  label="Daily Revenue" 
                  value={`$${revenueStats.dailyRevenue}`} 
                  icon={DollarSign} 
                  trend="Today's bookings check-ins" 
                />
                <StatCard 
                  label="Monthly Revenue" 
                  value={`$${revenueStats.monthlyRevenue}`} 
                  icon={TrendingUp} 
                  trend="Current Calendar Month" 
                />
                <StatCard 
                  label="Yearly Revenue" 
                  value={`$${revenueStats.yearlyRevenue}`} 
                  icon={DollarSign} 
                  trend="Annual Accrued Yield" 
                />
              </div>

              {/* Revenue Charts */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <AnalyticsChart
                  title="Monthly Revenue Growth Velocity ($)"
                  type="bar"
                  data={revenueStats.revenueTrends}
                  xKey="name"
                  yKey="revenue"
                />
                <AnalyticsChart
                  title="Payment Distribution Share (%)"
                  type="bar"
                  data={paymentDistribData}
                  xKey="name"
                  yKey="value"
                />
              </div>

              {/* Yield Analysis */}
              <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 bg-navy-900/30 space-y-4">
                <h3 className="text-md font-serif font-bold text-white border-b border-white/5 pb-2">Operational Analytics</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs pt-2">
                  <div className="space-y-3">
                    <h4 className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Average Daily Rate (ADR) Index</h4>
                    <p className="text-2xl font-serif font-bold text-white">$420 <span className="text-xs text-emerald-400 font-bold ml-1">+8% vs last month</span></p>
                    <p className="text-slate-400 font-light leading-relaxed">Yield-per-stay calculations demonstrate strong demand for premium suite classifications. Recommended to optimize seasonal package margins.</p>
                  </div>
                  <div className="space-y-3">
                    <h4 className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Revenue Per Available Room (RevPAR)</h4>
                    <p className="text-2xl font-serif font-bold text-white">$315 <span className="text-xs text-emerald-400 font-bold ml-1">+12% vs last month</span></p>
                    <p className="text-slate-400 font-light leading-relaxed">Effective marketing channels and early reservation incentives are producing higher average occupancy durations across luxury villas.</p>
                  </div>
                </div>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
