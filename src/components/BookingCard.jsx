import React, { useState } from 'react';
import { Calendar, CreditCard, User, Layers, Receipt, ShieldAlert, CheckCircle2, Ban } from 'lucide-react';
import { bookingService } from '../services/bookingService';

export default function BookingCard({ booking, onCancelSuccess }) {
  const {
    bookingId,
    roomNumber,
    roomType,
    checkInDate,
    checkOutDate,
    numberOfGuests,
    totalAmount,
    bookingStatus,
    paymentStatus,
    createdAt
  } = booking;

  const [cancelling, setCancelling] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Check if booking is cancelable (check-in must be in future)
  const isCancelable = () => {
    if (bookingStatus === 'Cancelled') return false;
    const checkIn = new Date(checkInDate);
    const now = new Date();
    return checkIn.getTime() > now.getTime();
  };

  const handleCancel = async () => {
    if (!window.confirm('Are you sure you want to cancel this reservation?')) {
      return;
    }

    setCancelling(true);
    setErrorMsg('');

    try {
      const storedToken = localStorage.getItem('refreshToken');
      // Resolve token dynamically via storage refresh or access token
      // We can fetch from local session storage or pass token. 
      // If we read from API context, we can just grab local storage session.
      // Wait, let's grab the token from context/storage. Since useAuth stores refresh token in localStorage,
      // we can use a temporary trick to refresh/read or extract it, or pass it from parent.
      // Wait, let's pass a handleCancel prop from parent which handles token auth, that's much cleaner!
      // Yes! A callback `onCancel(bookingId)` passed from MyBookings page is 100% cleaner and follows state architecture.
      if (onCancelSuccess) {
        await onCancelSuccess(bookingId);
      }
    } catch (err) {
      setErrorMsg(err.message || 'Cancellation failed.');
    } finally {
      setCancelling(false);
    }
  };

  const handleInvoice = () => {
    bookingService.downloadInvoice(booking);
  };

  // Status color helpers
  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'Confirmed':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'Checked-In':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'Checked-Out':
        return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
      case 'Cancelled':
        return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
      default:
        return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
    }
  };

  const getPaymentBadgeClass = (status) => {
    switch (status) {
      case 'Paid':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'Refunded':
        return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      default:
        return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
    }
  };

  const checkInFormatted = new Date(checkInDate).toLocaleDateString('en-US', { dateStyle: 'medium' });
  const checkOutFormatted = new Date(checkOutDate).toLocaleDateString('en-US', { dateStyle: 'medium' });

  return (
    <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-6 bg-navy-900/30 relative overflow-hidden group hover:border-gold-500/20 transition-all duration-300">
      <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/5 rounded-full blur-xl pointer-events-none"></div>

      {/* Header - Booking ID & Status */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-white/5 pb-4">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 block mb-0.5">Booking ID</span>
          <span className="font-mono text-sm font-extrabold text-gold-400 tracking-wider uppercase">{bookingId}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className={`px-2.5 py-1 rounded-lg text-[10px] font-extrabold uppercase tracking-widest border ${getStatusBadgeClass(bookingStatus)}`}>
            {bookingStatus}
          </span>
          <span className={`px-2.5 py-1 rounded-lg text-[10px] font-extrabold uppercase tracking-widest border ${getPaymentBadgeClass(paymentStatus)}`}>
            Payment: {paymentStatus}
          </span>
        </div>
      </div>

      {/* Booking Details Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs">
        {/* Room Info */}
        <div className="space-y-1">
          <p className="text-[10px] uppercase font-bold tracking-wider text-slate-500 flex items-center gap-1">
            <Layers className="h-3 w-3 text-gold-500" /> Room Details
          </p>
          <p className="text-slate-200 font-semibold">{roomType}</p>
          <p className="text-slate-400">Room Number: {roomNumber}</p>
        </div>

        {/* Dates */}
        <div className="space-y-1">
          <p className="text-[10px] uppercase font-bold tracking-wider text-slate-500 flex items-center gap-1">
            <Calendar className="h-3 w-3 text-gold-500" /> Duration
          </p>
          <p className="text-slate-200 font-semibold">{checkInFormatted}</p>
          <p className="text-slate-400">to {checkOutFormatted}</p>
        </div>

        {/* Guest Count */}
        <div className="space-y-1">
          <p className="text-[10px] uppercase font-bold tracking-wider text-slate-500 flex items-center gap-1">
            <User className="h-3 w-3 text-gold-500" /> Occupancy
          </p>
          <p className="text-slate-200 font-semibold">{numberOfGuests} Guest{numberOfGuests > 1 ? 's' : ''}</p>
          <p className="text-slate-400">Billed Name: {booking.customerName}</p>
        </div>

        {/* Total Price */}
        <div className="space-y-1">
          <p className="text-[10px] uppercase font-bold tracking-wider text-slate-500 flex items-center gap-1">
            <CreditCard className="h-3 w-3 text-gold-500" /> Total Cost
          </p>
          <p className="text-lg font-serif font-extrabold text-gold-400">$${totalAmount}</p>
          <p className="text-slate-500 text-[10px]">Taxes included (12%)</p>
        </div>
      </div>

      {errorMsg && (
        <div className="bg-rose-500/10 border border-rose-500/20 px-4 py-2.5 rounded-xl text-center text-xs font-semibold text-rose-400">
          {errorMsg}
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-wrap justify-between items-center gap-4 pt-4 border-t border-white/5">
        <span className="text-[10px] text-slate-500 font-medium">
          Reserved on: {new Date(createdAt).toLocaleDateString('en-US', { dateStyle: 'medium' })}
        </span>
        <div className="flex items-center space-x-3">
          <button
            onClick={handleInvoice}
            className="flex items-center space-x-1.5 border border-white/10 hover:border-gold-500/40 text-slate-300 hover:text-gold-400 bg-white/[0.01] px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300"
          >
            <Receipt className="h-3.5 w-3.5" />
            <span>Invoice</span>
          </button>

          {isCancelable() && (
            <button
              onClick={handleCancel}
              disabled={cancelling}
              className="flex items-center space-x-1.5 bg-rose-500/10 border border-rose-500/20 hover:bg-rose-500/20 text-rose-400 hover:text-rose-300 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 disabled:opacity-50"
            >
              <Ban className="h-3.5 w-3.5" />
              <span>{cancelling ? 'Cancelling...' : 'Cancel Stay'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
