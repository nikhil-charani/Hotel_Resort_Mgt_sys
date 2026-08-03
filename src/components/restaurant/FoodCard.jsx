import React from 'react';
import { ShoppingBag, Edit, Trash, EyeOff, CheckCircle } from 'lucide-react';

export default function FoodCard({ item, mode = 'order', onAddToCart, onEdit, onDelete, onToggleAvailability }) {
  const { itemId, itemName, category, description, price, image, availability, ingredients = [] } = item;

  return (
    <div className="glass-panel rounded-2xl border border-white/10 bg-navy-900/30 overflow-hidden flex flex-col justify-between h-[360px] hover:border-gold-500/20 transition-all duration-300 relative group">
      {/* Availability mask */}
      {!availability && (
        <div className="absolute inset-0 bg-navy-950/80 backdrop-blur-[2px] z-10 flex flex-col items-center justify-center space-y-2">
          <EyeOff className="h-8 w-8 text-slate-500" />
          <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Sold Out</span>
          {mode === 'manage' && (
            <button
              onClick={() => onToggleAvailability && onToggleAvailability(itemId, true)}
              className="mt-2 text-[9px] uppercase font-extrabold tracking-wider bg-gold-500/20 text-gold-400 border border-gold-500/30 px-3 py-1 rounded-lg hover:bg-gold-500/30 transition-all"
            >
              Mark Available
            </button>
          )}
        </div>
      )}

      {/* Card Cover Image */}
      <div className="relative h-40 w-full overflow-hidden bg-navy-950">
        <img
          src={image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=600'}
          alt={itemName}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-transparent"></div>
        <span className="absolute top-3 left-3 bg-navy-950/80 border border-white/10 px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider text-gold-400">
          {category}
        </span>
      </div>

      {/* Card Content Details */}
      <div className="p-4 flex-grow flex flex-col justify-between space-y-3">
        <div className="space-y-1">
          <div className="flex justify-between items-start gap-2">
            <h3 className="text-xs font-semibold text-slate-200 truncate group-hover:text-gold-400 transition-colors">
              {itemName}
            </h3>
            <span className="text-xs font-bold text-gold-400 font-mono">${price}</span>
          </div>
          <p className="text-[10px] text-slate-400 leading-relaxed line-clamp-2 font-light">
            {description}
          </p>
        </div>

        {/* Ingredients list */}
        {ingredients.length > 0 && (
          <div className="flex flex-wrap gap-1 text-[8px] text-slate-500">
            {ingredients.slice(0, 3).map((ing, idx) => (
              <span key={idx} className="bg-white/5 px-1.5 py-0.5 rounded border border-white/5">
                {ing}
              </span>
            ))}
            {ingredients.length > 3 && <span>+{ingredients.length - 3} more</span>}
          </div>
        )}

        {/* Actions bar based on mode */}
        <div className="pt-2 border-t border-white/5 z-20">
          {mode === 'order' ? (
            <button
              onClick={() => onAddToCart && onAddToCart(item)}
              disabled={!availability}
              className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-navy-950 font-extrabold text-[10px] uppercase tracking-widest py-2 rounded-xl transition-all duration-300 disabled:opacity-50 shadow-lg shadow-gold-500/10 focus:outline-none"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>Add to Order</span>
            </button>
          ) : (
            <div className="flex gap-2">
              <button
                onClick={() => onEdit && onEdit(item)}
                className="flex-1 flex items-center justify-center space-x-1.5 bg-white/5 hover:bg-white/10 text-slate-300 font-bold text-[9px] uppercase tracking-wider py-2 border border-white/5 rounded-xl transition-all"
              >
                <Edit className="h-3 w-3 text-gold-500" />
                <span>Edit</span>
              </button>
              <button
                onClick={() => onDelete && onDelete(itemId)}
                className="flex-1 flex items-center justify-center space-x-1.5 bg-rose-500/15 hover:bg-rose-500/25 text-rose-400 font-bold text-[9px] uppercase tracking-wider py-2 border border-rose-500/20 rounded-xl transition-all"
              >
                <Trash className="h-3 w-3" />
                <span>Delete</span>
              </button>
              {availability && (
                <button
                  onClick={() => onToggleAvailability && onToggleAvailability(itemId, false)}
                  title="Mark Sold Out"
                  className="flex items-center justify-center bg-white/5 hover:bg-white/10 px-2.5 py-2 border border-white/5 rounded-xl text-slate-400 hover:text-slate-200"
                >
                  <EyeOff className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
