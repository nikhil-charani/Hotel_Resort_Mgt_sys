import React from 'react';
import { Star, MessageSquare, Calendar } from 'lucide-react';

export default function ReviewCard({ review }) {
  const { customerName, rating, comment, date } = review;

  return (
    <div className="glass-panel p-5 rounded-2xl border border-white/10 bg-navy-900/20 space-y-4 hover:border-gold-500/10 transition-all duration-300">
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <h4 className="text-xs font-semibold text-slate-200">{customerName}</h4>
          {/* Star ratings */}
          <div className="flex text-gold-400 gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`h-3 w-3 ${i < rating ? 'fill-gold-400 text-gold-400' : 'text-slate-700'}`}
              />
            ))}
          </div>
        </div>
        <span className="text-[9px] text-slate-500 font-semibold">{new Date(date).toLocaleDateString('en-US', { dateStyle: 'medium' })}</span>
      </div>
      <p className="text-xs text-slate-300 leading-relaxed font-light italic">
        "{comment}"
      </p>
    </div>
  );
}
