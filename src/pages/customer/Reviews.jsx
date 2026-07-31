import React, { useState } from 'react';
import { Star, CheckCircle2 } from 'lucide-react';
import { useSimulation } from '../../context/SimulationContext';

export default function CustomerReviews() {
  const { addReview } = useSimulation();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!comment) return;
    addReview({ rating, comment });
    setComment('');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 space-y-6 max-w-2xl mx-auto animate-fade-in">
      <div className="border-b border-white/10 pb-4">
        <h2 className="text-2xl font-serif text-white">Guest Ledger & Feedback</h2>
        <p className="text-xs text-slate-400 font-light">Share your thoughts on our accommodations, butler services, and dining rooms.</p>
      </div>

      {submitted && (
        <div className="bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-xl text-center text-xs font-semibold text-emerald-400">
          Review Recorded in Guest Book
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Rating Stars Selection */}
        <div className="space-y-2">
          <label className="block text-[10px] font-bold text-gold-400 uppercase tracking-widest">Your Rating</label>
          <div className="flex space-x-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                type="button"
                key={star}
                onClick={() => setRating(star)}
                className="focus:outline-none transition-transform hover:scale-110"
              >
                <Star
                  className={`h-8 w-8 ${
                    star <= rating ? 'text-gold-500 fill-gold-500' : 'text-slate-600'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Comment */}
        <div>
          <label className="block text-[10px] font-bold text-gold-400 uppercase tracking-widest mb-2">Detailed Comments</label>
          <textarea
            rows="5"
            required
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Describe your spa therapy, dining ambiance at L'Étoile, or the cliffside sunset view from your balcony..."
            className="glass-input w-full text-xs"
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full golden-solid-btn py-3 font-bold uppercase tracking-wider text-xs"
        >
          Submit Feedback
        </button>
      </form>
    </div>
  );
}
