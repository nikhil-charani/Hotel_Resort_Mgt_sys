import React from 'react';
import { Minus, Plus, Trash, ArrowRight, ShoppingBag, X } from 'lucide-react';

export default function Cart({ items = [], onUpdateQuantity, onRemoveItem, onCheckout, onClose }) {
  const totalAmount = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="flex flex-col h-full bg-navy-950 text-slate-100 font-sans border-l border-white/10 relative">
      {/* Header bar */}
      <div className="h-20 border-b border-white/10 px-6 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <ShoppingBag className="h-5 w-5 text-gold-500" />
          <h3 className="font-serif text-sm font-bold text-white uppercase tracking-wider">Your Dinner Order</h3>
        </div>
        {onClose && (
          <button onClick={onClose} className="p-1 rounded hover:bg-white/5 text-slate-400 hover:text-white">
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Item List scroll */}
      <div className="flex-grow overflow-y-auto p-6 space-y-4 no-scrollbar">
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-48 text-center space-y-3">
            <ShoppingBag className="h-10 w-10 text-slate-700" />
            <p className="text-xs text-slate-500 font-light">Your shopping cart is empty.</p>
          </div>
        ) : (
          items.map((item) => (
            <div key={item.itemId} className="flex justify-between items-center bg-white/[0.02] border border-white/5 p-3 rounded-xl gap-4">
              <div className="space-y-1 min-w-0 flex-grow">
                <p className="text-xs font-semibold text-slate-200 truncate">{item.itemName}</p>
                <p className="text-[10px] text-gold-400 font-bold font-mono">${item.price} each</p>
              </div>

              {/* Quantity Controls */}
              <div className="flex items-center space-x-2.5">
                <button
                  onClick={() => onUpdateQuantity(item.itemId, item.quantity - 1)}
                  className="p-1 rounded bg-white/5 border border-white/5 hover:bg-white/10 text-slate-300"
                >
                  <Minus className="h-3 w-3" />
                </button>
                <span className="text-xs font-bold text-slate-200 font-mono w-4 text-center">{item.quantity}</span>
                <button
                  onClick={() => onUpdateQuantity(item.itemId, item.quantity + 1)}
                  className="p-1 rounded bg-white/5 border border-white/5 hover:bg-white/10 text-slate-300"
                >
                  <Plus className="h-3 w-3" />
                </button>
                <button
                  onClick={() => onRemoveItem(item.itemId)}
                  className="p-1 rounded bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 ml-2"
                >
                  <Trash className="h-3 w-3" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Bottom Summary & CTA */}
      <div className="p-6 border-t border-white/10 bg-navy-900/50 space-y-4">
        <div className="flex justify-between items-baseline text-xs">
          <span className="text-slate-400 font-medium">Order Subtotal:</span>
          <span className="text-lg font-serif font-extrabold text-gold-400 font-mono">${totalAmount}</span>
        </div>
        <button
          onClick={onCheckout}
          disabled={items.length === 0}
          className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-navy-950 font-extrabold text-[10px] uppercase tracking-widest py-3.5 rounded-xl transition-all duration-300 disabled:opacity-50 shadow-lg shadow-gold-500/25"
        >
          <span>Verify Order</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
