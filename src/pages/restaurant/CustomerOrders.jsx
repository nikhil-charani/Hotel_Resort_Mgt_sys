import React, { useState, useEffect } from 'react';
import useAuth from '../../hooks/useAuth';
import { restaurantService } from '../../services/restaurantService';
import CustomerNavbar from '../../components/CustomerNavbar';
import { Loader2, ClipboardList, Clock, CheckCircle, XCircle, Utensils } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CustomerOrders() {
  const { accessToken } = useAuth();
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState([]);
  const [errorMsg, setErrorMsg] = useState('');

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setErrorMsg('');
      const data = await restaurantService.getCustomerOrders(accessToken);
      setOrders(data);
    } catch (err) {
      console.error(err);
      setErrorMsg('Failed to load your food orders history.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (accessToken) {
      fetchOrders();
    }
  }, [accessToken]);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Pending':
        return <Clock className="h-4 w-4 text-amber-400" />;
      case 'Preparing':
        return <Loader2 className="h-4 w-4 text-blue-400 animate-spin" />;
      case 'Ready':
        return <Utensils className="h-4 w-4 text-gold-400" />;
      case 'Delivered':
        return <CheckCircle className="h-4 w-4 text-emerald-400" />;
      case 'Cancelled':
        return <XCircle className="h-4 w-4 text-rose-400" />;
      default:
        return null;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'Pending': return 'Waiting for Kitchen';
      case 'Preparing': return 'Chef is preparing';
      case 'Ready': return 'Out for Delivery';
      case 'Delivered': return 'Delivered to Suite';
      case 'Cancelled': return 'Cancelled';
      default: return status;
    }
  };

  return (
    <div className="min-h-screen bg-navy-950 text-slate-100 flex flex-col font-sans overflow-x-hidden relative">
      <CustomerNavbar />

      <main className="flex-grow p-6 md:p-8 max-w-4xl mx-auto w-full space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/5 pb-4">
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-serif text-white tracking-wide">My Food Orders</h1>
            <p className="text-xs text-slate-400 font-light">Track preparation pipelines and inspect past orders.</p>
          </div>
          <Link
            to="/customer/restaurant"
            className="text-[10px] uppercase font-extrabold tracking-widest text-gold-400 bg-gold-500/10 border border-gold-500/20 px-4 py-2.5 rounded-xl hover:bg-gold-500/20 transition-all focus:outline-none"
          >
            Order Food
          </Link>
        </div>

        {errorMsg && (
          <div className="bg-rose-500/10 border border-rose-500/20 p-4 rounded-xl text-center text-xs font-semibold text-rose-400">
            {errorMsg}
          </div>
        )}

        {loading ? (
          <div className="flex flex-col justify-center items-center py-32 space-y-4">
            <Loader2 className="h-10 w-10 text-gold-500 animate-spin" />
            <p className="text-xs text-gold-500 font-serif tracking-widest uppercase">Fetching Order History...</p>
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-20 text-xs text-slate-500 border border-dashed border-white/10 rounded-2xl space-y-4">
            <ClipboardList className="h-10 w-10 text-slate-700 mx-auto" />
            <p className="font-light">No food orders found.</p>
          </div>
        ) : (
          /* Grid lists */
          <div className="space-y-6">
            {orders.map((o) => (
              <div key={o.orderId} className="glass-panel p-6 rounded-2xl border border-white/10 bg-navy-900/30 grid grid-cols-1 md:grid-cols-4 gap-6 items-center hover:border-gold-500/10 transition-all duration-300">
                
                {/* Details */}
                <div className="md:col-span-2 space-y-2">
                  <div className="flex items-center space-x-2 text-[10px] font-semibold text-slate-500">
                    <span className="font-mono text-gold-400 font-bold uppercase tracking-wider">{o.orderId}</span>
                    <span>•</span>
                    <span>{new Date(o.createdAt).toLocaleDateString('en-US', { dateStyle: 'medium' })}</span>
                  </div>
                  
                  {/* Items List */}
                  <div className="text-xs space-y-1">
                    {o.items.map((item, idx) => (
                      <p key={idx} className="text-slate-300">
                        {item.itemName} <span className="text-slate-500 font-mono">x{item.quantity}</span>
                      </p>
                    ))}
                  </div>
                </div>

                {/* Delivery details */}
                <div className="text-xs space-y-1">
                  <p className="text-slate-400 font-medium">Suite / Room:</p>
                  <p className="font-mono font-bold text-white text-sm">{o.roomNumber}</p>
                  <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">Total: ${o.totalAmount}</p>
                </div>

                {/* Status Indicator */}
                <div className="flex flex-col items-start md:items-end justify-center space-y-1.5">
                  <div className="flex items-center gap-2 bg-white/5 border border-white/5 px-3 py-1.5 rounded-xl">
                    {getStatusIcon(o.orderStatus)}
                    <span className="text-xs font-bold text-slate-200">{getStatusText(o.orderStatus)}</span>
                  </div>
                  <span className="text-[9px] text-slate-500 font-semibold uppercase tracking-wider">Payment: {o.paymentStatus}</span>
                </div>

              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
