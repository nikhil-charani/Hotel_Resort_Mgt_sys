import React, { useState, useEffect } from 'react';
import useAuth from '../../hooks/useAuth';
import { restaurantService } from '../../services/restaurantService';
import RestaurantNavbar from '../../components/restaurant/RestaurantNavbar';
import RestaurantSidebar from '../../components/restaurant/RestaurantSidebar';
import OrderTable from '../../components/restaurant/OrderTable';
import { Loader2 } from 'lucide-react';

export default function RestaurantOrders() {
  const { accessToken } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setErrorMsg('');
      const data = await restaurantService.getRestaurantOrders(accessToken);
      setOrders(data);
    } catch (err) {
      console.error(err);
      setErrorMsg('Failed to load active kitchen queues.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (accessToken) {
      fetchOrders();
    }
  }, [accessToken]);

  const handleUpdateStatus = async (orderId, newStatus) => {
    try {
      setErrorMsg('');
      const updated = await restaurantService.updateOrderStatus(orderId, { orderStatus: newStatus }, accessToken);
      // Update local state arrays
      setOrders(orders.map(o => o.orderId === orderId ? updated : o));
    } catch (err) {
      console.error(err);
      setErrorMsg('Failed to transition order status.');
    }
  };

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <div className="min-h-screen bg-navy-950 text-slate-100 flex font-sans overflow-x-hidden">
      <RestaurantSidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />

      <div className="flex-1 flex flex-col md:pl-64 min-h-screen transition-all duration-300">
        <RestaurantNavbar toggleSidebar={toggleSidebar} />

        <main className="flex-grow p-6 md:p-8 space-y-8 overflow-y-auto">
          {/* Header */}
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-serif text-white tracking-wide">Active Order Queues</h1>
            <p className="text-xs text-slate-400 font-light">Monitor preparation, track ready-for-delivery room service trays, and update statuses.</p>
          </div>

          {errorMsg && (
            <div className="bg-rose-500/10 border border-rose-500/20 p-4 rounded-xl text-center text-xs font-semibold text-rose-400">
              {errorMsg}
            </div>
          )}

          {loading ? (
            <div className="flex flex-col justify-center items-center py-32 space-y-4">
              <Loader2 className="h-10 w-10 text-gold-500 animate-spin" />
              <p className="text-xs text-gold-500 font-serif tracking-widest uppercase">Fetching Active Queues...</p>
            </div>
          ) : (
            <OrderTable orders={orders} onUpdateStatus={handleUpdateStatus} />
          )}
        </main>
      </div>
    </div>
  );
}
