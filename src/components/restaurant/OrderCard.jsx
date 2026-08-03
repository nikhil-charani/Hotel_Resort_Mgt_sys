import React from 'react';
import { Clock, User, Coffee, ChevronRight, XCircle } from 'lucide-react';

export default function OrderCard({ order, onUpdateStatus }) {
  const { orderId, customerName, roomNumber, items = [], totalAmount, orderStatus, createdAt } = order;

  // Format time since creation
  const getTimeString = (isoStr) => {
    const elapsedMs = Date.now() - new Date(isoStr).getTime();
    const mins = Math.max(0, Math.floor(elapsedMs / 60000));
    return `${mins}m ago`;
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Preparing':
        return 'bg-blue-500/10 text-blue-400 border border-blue-500/20';
      case 'Ready':
        return 'bg-amber-500/10 text-amber-400 border border-amber-500/20';
      case 'Delivered':
        return 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20';
      case 'Cancelled':
        return 'bg-rose-500/10 text-rose-400 border border-rose-500/20';
      default:
        return 'bg-slate-500/10 text-slate-400 border border-slate-500/20';
    }
  };

  return (
    <div className="glass-panel p-5 rounded-2xl border border-white/10 bg-navy-900/30 flex flex-col justify-between space-y-4 hover:border-gold-500/10 transition-all duration-300 relative">
      <div className="absolute top-0 right-0 w-16 h-16 bg-gold-500/5 rounded-full blur-lg"></div>

      <div className="space-y-3">
        {/* Header: ID and Time */}
        <div className="flex justify-between items-center text-[10px] font-semibold text-slate-500">
          <span className="font-mono text-gold-400 font-bold uppercase tracking-wider">{orderId}</span>
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3 text-gold-500" />
            {getTimeString(createdAt)}
          </span>
        </div>

        {/* Customer & Room */}
        <div className="text-xs space-y-1.5 border-b border-white/5 pb-2">
          <p className="font-bold text-slate-200 flex items-center gap-1.5">
            <User className="h-3.5 w-3.5 text-gold-500" />
            {customerName}
          </p>
          <p className="text-[10px] uppercase font-extrabold tracking-widest text-gold-400">
            Room Number: <span className="text-white font-mono">{roomNumber}</span>
          </p>
        </div>

        {/* Items List */}
        <div className="space-y-1.5 min-h-[50px] text-xs">
          {items.map((item, idx) => (
            <div key={idx} className="flex justify-between text-slate-300">
              <span className="font-light truncate max-w-[150px]">{item.itemName}</span>
              <span className="font-bold text-slate-400 font-mono">x{item.quantity}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer amount, status and actions */}
      <div className="pt-3 border-t border-white/5 space-y-3">
        <div className="flex justify-between items-baseline text-xs">
          <span className={`px-2 py-0.5 rounded text-[8px] font-extrabold uppercase ${getStatusBadge(orderStatus)}`}>
            {orderStatus}
          </span>
          <span className="font-serif font-extrabold text-white font-mono">${totalAmount}</span>
        </div>

        {/* Action transitions buttons */}
        {onUpdateStatus && orderStatus !== 'Delivered' && orderStatus !== 'Cancelled' && (
          <div className="flex gap-2">
            {orderStatus === 'Pending' && (
              <button
                onClick={() => onUpdateStatus(orderId, 'Preparing')}
                className="flex-grow flex items-center justify-center space-x-1.5 bg-blue-500/15 hover:bg-blue-500/25 text-blue-400 border border-blue-500/20 py-2 rounded-xl text-[9px] font-extrabold uppercase tracking-wider transition-all"
              >
                <span>Accept & Prep</span>
                <ChevronRight className="h-3 w-3" />
              </button>
            )}
            {orderStatus === 'Preparing' && (
              <button
                onClick={() => onUpdateStatus(orderId, 'Ready')}
                className="flex-grow flex items-center justify-center space-x-1.5 bg-amber-500/15 hover:bg-amber-500/25 text-amber-400 border border-amber-500/20 py-2 rounded-xl text-[9px] font-extrabold uppercase tracking-wider transition-all"
              >
                <span>Mark Ready</span>
                <ChevronRight className="h-3 w-3" />
              </button>
            )}
            {orderStatus === 'Ready' && (
              <button
                onClick={() => onUpdateStatus(orderId, 'Delivered')}
                className="flex-grow flex items-center justify-center space-x-1.5 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-400 border border-emerald-500/20 py-2 rounded-xl text-[9px] font-extrabold uppercase tracking-wider transition-all"
              >
                <span>Deliver Order</span>
                <ChevronRight className="h-3 w-3" />
              </button>
            )}

            {/* Cancel Button */}
            {(orderStatus === 'Pending' || orderStatus === 'Preparing') && (
              <button
                onClick={() => onUpdateStatus(orderId, 'Cancelled')}
                title="Cancel Order"
                className="flex items-center justify-center bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 px-2.5 py-2 rounded-xl transition-all"
              >
                <XCircle className="h-4 w-4" />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
