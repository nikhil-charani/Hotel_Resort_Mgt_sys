import React, { useState, useEffect } from 'react';
import useAuth from '../hooks/useAuth';
import CustomerNavbar from '../components/CustomerNavbar';
import { Star, MessageSquare, CheckCircle2, Loader2 } from 'lucide-react';

export default function Reviews() {
  const { user, accessToken } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  // Review Form States
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(null);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const fetchReviews = async () => {
    try {
      setLoading(true);
      setErrorMsg('');
      const response = await fetch('/api/reviews');
      const json = await response.json();
      if (json.success) {
        setReviews(json.data.reviews || []);
      } else {
        setErrorMsg(json.message || 'Failed to retrieve reviews catalog.');
      }
    } catch (err) {
      setErrorMsg('Error connecting to feedback databases.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;

    setSubmitting(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      const response = await fetch('/api/reviews', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`
        },
        body: JSON.stringify({ rating, comment })
      });

      const json = await response.json();
      if (json.success) {
        setSuccessMsg(json.message || 'Feedback submitted successfully.');
        setComment('');
        setRating(5);
        // Refresh catalog list
        await fetchReviews();
        setTimeout(() => setSuccessMsg(''), 3000);
      } else {
        setErrorMsg(json.message || 'Failed to submit review.');
      }
    } catch (err) {
      setErrorMsg('Error dispatching feedback request.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-navy-950 text-slate-100 font-sans pb-12">
      <CustomerNavbar />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8 animate-fade-in">
        {/* Header */}
        <div className="space-y-1">
          <h1 className="text-3xl font-serif font-extrabold text-white">Guest Reviews & Feedback</h1>
          <p className="text-xs text-slate-400 font-light">Share your experiences and read feedback from other Gold Resident members.</p>
        </div>

        {errorMsg && (
          <div className="bg-rose-500/10 border border-rose-500/20 p-4 rounded-xl text-center text-xs font-semibold text-rose-400">
            {errorMsg}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Review Submission Form */}
          <div className="lg:col-span-1 glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 bg-navy-900/30 h-fit space-y-6">
            <h2 className="text-sm font-serif font-bold text-white uppercase tracking-wider border-b border-white/5 pb-3">Submit Feedback</h2>

            {successMsg && (
              <div className="bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-xl text-center text-xs font-semibold text-emerald-400 flex items-center justify-center gap-1.5 animate-bounce">
                <CheckCircle2 className="h-4 w-4" />
                <span>{successMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5 text-xs">
              {/* Star Selection */}
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block">Select Rating</label>
                <div className="flex items-center gap-1.5">
                  {Array.from({ length: 5 }).map((_, idx) => {
                    const currentVal = idx + 1;
                    return (
                      <button
                        type="button"
                        key={idx}
                        onClick={() => setRating(currentVal)}
                        onMouseEnter={() => setHoverRating(currentVal)}
                        onMouseLeave={() => setHoverRating(null)}
                        className="focus:outline-none transition-transform duration-200 hover:scale-125"
                      >
                        <Star
                          className={`h-7 w-7 ${
                            currentVal <= (hoverRating || rating) 
                              ? 'text-gold-400 fill-gold-400' 
                              : 'text-slate-600'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Comment text */}
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400 flex items-center gap-1">
                  <MessageSquare className="h-3.5 w-3.5 text-gold-500" /> Share Details
                </label>
                <textarea
                  required
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Describe your stay, customer service, and dining experiences..."
                  rows="5"
                  className="w-full bg-navy-950 border border-white/10 rounded-xl px-3.5 py-3 text-slate-200 focus:outline-none focus:border-gold-500 transition-colors resize-none leading-relaxed"
                />
              </div>

              <button
                type="submit"
                disabled={submitting || !comment.trim()}
                className="w-full bg-gradient-to-r from-gold-600 to-gold-500 text-slate-950 py-3 rounded-xl text-xs uppercase font-extrabold tracking-wider hover:opacity-90 hover:shadow-[0_0_15px_rgba(217,119,6,0.25)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed mt-2"
              >
                {submitting ? 'Submitting...' : 'Submit Review'}
              </button>
            </form>
          </div>

          {/* Testimonial List */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-lg font-serif font-bold text-white border-b border-white/5 pb-3">Resort Testimonials Directory</h2>

            {loading ? (
              <div className="flex flex-col justify-center items-center py-20 space-y-4">
                <Loader2 className="h-8 w-8 text-gold-500 animate-spin" />
                <p className="text-xs text-gold-500 font-serif tracking-widest uppercase">Retrieving Feedbacks...</p>
              </div>
            ) : reviews.length === 0 ? (
              <p className="text-xs text-slate-500 font-light py-10 text-center border border-dashed border-white/10 rounded-xl">No reviews submitted yet. Be the first to leave one!</p>
            ) : (
              <div className="space-y-4">
                {reviews.map((rev) => (
                  <div
                    key={rev.reviewId}
                    className="glass-panel p-6 rounded-2xl border border-white/10 bg-navy-900/20 space-y-4 flex flex-col justify-between hover:border-gold-500/10 transition-all duration-300 animate-fade-in"
                  >
                    <div className="space-y-2">
                      {/* Rating Stars */}
                      <div className="flex text-gold-400 gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4.5 w-4.5 ${i < rev.rating ? 'fill-gold-400 text-gold-400' : 'text-slate-700'}`}
                          />
                        ))}
                      </div>
                      <p className="text-xs text-slate-200 leading-relaxed font-light">
                        "{rev.comment}"
                      </p>
                    </div>

                    <div className="flex justify-between items-center text-[10px] text-slate-500 font-semibold pt-3 border-t border-white/5">
                      <span className="text-slate-400 flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-gold-400"></span>
                        {rev.customerName}
                      </span>
                      <span>{new Date(rev.date).toLocaleDateString('en-US', { dateStyle: 'medium' })}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
