import React, { useState, useEffect } from 'react';
import useAuth from '../../hooks/useAuth';
import { restaurantService } from '../../services/restaurantService';
import RestaurantNavbar from '../../components/restaurant/RestaurantNavbar';
import RestaurantSidebar from '../../components/restaurant/RestaurantSidebar';
import StatCard from '../../components/manager/StatCard';
import AnalyticsChart from '../../components/manager/AnalyticsChart';
import { ClipboardList, TrendingUp, Bell, Loader2, Utensils, Star } from 'lucide-react';

export default function RestaurantDashboard() {
  const { accessToken } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState({
    totalOrders: 0,
    todayOrders: 0,
    revenue: 0,
    pending: 0,
    completed: 0
  });
  const [popularDishes, setPopularDishes] = useState([]);
  const [errorMsg, setErrorMsg] = useState('');

  const fetchDashboardStats = async () => {
    try {
      setLoading(true);
      setErrorMsg('');
      const data = await restaurantService.getRestaurantOrders(accessToken);
      setOrders(data);

      const todayStr = new Date().toISOString().split('T')[0];

      // Computations
      const totalOrders = data.length;
      const todayOrders = data.filter(o => o.createdAt.startsWith(todayStr)).length;
      const completed = data.filter(o => o.orderStatus === 'Delivered');
      const revenue = completed.reduce((sum, o) => sum + (o.totalAmount || 0), 0);
      const pending = data.filter(o => o.orderStatus === 'Pending' || o.orderStatus === 'Preparing' || o.orderStatus === 'Ready').length;

      setStats({
        totalOrders,
        todayOrders,
        revenue,
        pending,
        completed: completed.length
      });

      // Compute popular dishes
      const dishCounts = {};
      data.forEach(o => {
        if (o.orderStatus !== 'Cancelled') {
          (o.items || []).forEach(item => {
            dishCounts[item.itemName] = (dishCounts[item.itemName] || 0) + item.quantity;
          });
        }
      });

      const popular = Object.entries(dishCounts)
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 4);

      setPopularDishes(popular);
    } catch (err) {
      console.error(err);
      setErrorMsg('Failed to load kitchen dashboard telemetry.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (accessToken) {
      fetchDashboardStats();
    }
  }, [accessToken]);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  if (loading) {
    return (
      <div className="min-h-screen bg-navy-950 text-slate-100 flex flex-col justify-center items-center space-y-4 font-sans">
        <Loader2 className="h-10 w-10 text-gold-500 animate-spin" />
        <p className="text-xs text-gold-500 font-serif tracking-widest uppercase">Initializing Kitchen Workspace...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-navy-950 text-slate-100 flex font-sans overflow-x-hidden">
      <RestaurantSidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />

      <div className="flex-1 flex flex-col md:pl-64 min-h-screen transition-all duration-300">
        <RestaurantNavbar toggleSidebar={toggleSidebar} />

        <main className="flex-grow p-6 md:p-8 space-y-8 overflow-y-auto">
          {/* Header */}
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-serif text-white tracking-wide">Kitchen Hub</h1>
            <p className="text-xs text-slate-400 font-light">Monitor preparation queues, daily room service yields, and dish velocities.</p>
          </div>

          {errorMsg && (
            <div className="bg-rose-500/10 border border-rose-500/20 p-4 rounded-xl text-center text-xs font-semibold text-rose-400">
              {errorMsg}
            </div>
          )}

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            <StatCard label="Total Orders" value={stats.totalOrders} icon={ClipboardList} />
            <StatCard label="Today's Orders" value={stats.todayOrders} icon={Bell} trend="Incoming" />
            <StatCard label="Room Service Yield" value={`$${stats.revenue}`} icon={TrendingUp} trend="Paid Orders" />
            <StatCard label="Pending Prep" value={stats.pending} icon={Utensils} trend="In-Kitchen" />
            <StatCard label="Delivered Stays" value={stats.completed} icon={ClipboardList} trend="Completed" />
          </div>

          {/* Split Analytics and Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Recent Incoming Orders Checklist */}
            <div className="lg:col-span-1 glass-panel p-6 rounded-2xl border border-white/10 bg-navy-900/30 space-y-4">
              <h3 className="text-xs font-serif font-bold text-white border-b border-white/5 pb-3 uppercase tracking-wider">
                Recent Orders
              </h3>

              {orders.length === 0 ? (
                <p className="text-xs text-slate-500 font-light py-8 text-center">No orders placed today.</p>
              ) : (
                <div className="divide-y divide-white/5">
                  {orders.slice(0, 4).map((o, idx) => (
                    <div key={idx} className="flex justify-between items-center py-3 text-xs">
                      <div>
                        <p className="font-semibold text-slate-200">{o.customerName}</p>
                        <p className="text-[9px] text-slate-500">Room {o.roomNumber} • {o.items.length} dishes</p>
                      </div>
                      <div className="text-right">
                        <span className="font-mono text-gold-400 font-bold uppercase tracking-wider block">{o.orderId}</span>
                        <span className="text-[9px] text-slate-400 font-medium">{o.orderStatus}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Popular dishes pie/donut */}
            <div className="lg:col-span-1">
              <AnalyticsChart
                title="Popular Dishes share"
                type="pie"
                data={popularDishes.map(d => ({ name: d.name, value: d.count }))}
                xKey="name"
                yKey="value"
              />
            </div>

            {/* Prep order queue stats bar */}
            <div className="lg:col-span-1">
              <AnalyticsChart
                title="Fulfillment Metrics"
                type="bar"
                data={[
                  { status: 'Pending', count: stats.pending },
                  { status: 'Completed', count: stats.completed },
                  { status: 'Total', count: stats.totalOrders }
                ]}
                xKey="status"
                yKey="count"
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
