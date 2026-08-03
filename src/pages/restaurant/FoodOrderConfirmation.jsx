import React, { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import { restaurantService } from '../../services/restaurantService';
import CustomerNavbar from '../../components/CustomerNavbar';
import { useToast } from '../../context/ToastContext';
import { Utensils, ClipboardCheck, ArrowLeft, Loader2 } from 'lucide-react';

export default function FoodOrderConfirmation() {
  const { accessToken } = useAuth();
  const { addToast } = useToast();
  const location = useLocation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [roomNumber, setRoomNumber] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const cartItems = location.state?.cartItems || [];

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-navy-950 text-slate-100 flex flex-col font-sans">
        <CustomerNavbar />
        <div className="flex-grow flex flex-col justify-center items-center space-y-4 p-6">
          <Utensils className="h-12 w-12 text-slate-600 animate-pulse" />
          <h2 className="text-sm font-serif font-bold text-slate-400 uppercase tracking-widest">No dishes selected</h2>
          <Link
            to="/customer/restaurant"
            className="text-[10px] uppercase font-extrabold tracking-widest text-gold-400 bg-gold-500/10 border border-gold-500/20 px-4 py-2.5 rounded-xl hover:bg-gold-500/20 transition-all"
          >
            Browse Menu
          </Link>
        </div>
      </div>
    );
  }

  const totalAmount = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleConfirmOrder = async (e) => {
    e.preventDefault();
    if (!roomNumber.trim()) {
      setErrorMsg('Please specify your suite number.');
      return;
    }

    try {
      setLoading(true);
      setErrorMsg('');

      const submission = {
        roomNumber: roomNumber.trim(),
        items: cartItems,
        totalAmount,
        paymentStatus: 'Pending'
      };

      await restaurantService.createOrder(submission, accessToken);
      addToast('Your room service gourmet order has been placed successfully!', 'success');
      // Navigate directly to the client's orders history
      navigate('/customer/restaurant/orders');
    } catch (err) {
      console.error(err);
      setErrorMsg(err.message || 'Failed to place food order.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-navy-950 text-slate-100 flex flex-col font-sans overflow-x-hidden relative">
      <CustomerNavbar />

      <main className="flex-grow p-6 md:p-8 max-w-2xl mx-auto w-full space-y-8">
        {/* Back Link */}
        <Link to="/customer/restaurant" className="inline-flex items-center space-x-2 text-xs font-semibold text-slate-400 hover:text-gold-400 transition-colors">
          <ArrowLeft className="h-4 w-4" />
          <span>Adjust Order</span>
        </Link>

        {/* Header */}
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-serif text-white tracking-wide">Confirm Room Service</h1>
          <p className="text-xs text-slate-400 font-light">Verify selected dishes and specify room delivery details.</p>
        </div>

        {errorMsg && (
          <div className="bg-rose-500/10 border border-rose-500/20 p-4 rounded-xl text-center text-xs font-semibold text-rose-400">
            {errorMsg}
          </div>
        )}

        {/* Confirmation Form */}
        <form onSubmit={handleConfirmOrder} className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 bg-navy-900/30 space-y-6 text-xs">
          <h3 className="text-sm font-serif font-bold text-white border-b border-white/5 pb-2 flex items-center gap-2">
            <ClipboardCheck className="h-4.5 w-4.5 text-gold-500" />
            <span>Order Summary</span>
          </h3>

          {/* Table display */}
          <div className="divide-y divide-white/5 space-y-3 pb-3">
            {cartItems.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center py-2">
                <div>
                  <p className="font-semibold text-slate-200">{item.itemName}</p>
                  <p className="text-[9px] text-slate-500">${item.price} each</p>
                </div>
                <span className="font-bold text-slate-400 font-mono">x{item.quantity}</span>
              </div>
            ))}
          </div>

          {/* Pricing Total */}
          <div className="flex justify-between items-baseline pt-4 border-t border-white/10 font-bold">
            <span className="text-slate-400">Total Amount Charged to Room:</span>
            <span className="text-lg font-serif text-gold-400 font-mono">${totalAmount}</span>
          </div>

          {/* Room Number Input */}
          <div className="space-y-1.5 pt-4 border-t border-white/5">
            <label className="text-slate-400 uppercase font-bold tracking-wider">Suite / Room Number</label>
            <input
              type="text"
              required
              value={roomNumber}
              onChange={(e) => setRoomNumber(e.target.value)}
              placeholder="e.g. 305"
              className="w-full bg-navy-950 border border-white/10 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-gold-500 font-mono text-center font-bold"
            />
            <p className="text-[9px] text-slate-500 font-light leading-relaxed">Please ensure the suite matches your check-in card for validation by kitchen staff.</p>
          </div>

          {/* Confirm Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-navy-950 font-extrabold uppercase tracking-widest py-3.5 rounded-xl transition-all duration-300 disabled:opacity-50 shadow-lg shadow-gold-500/25"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <span>Confirm Order</span>
            )}
          </button>
        </form>
      </main>
    </div>
  );
}
