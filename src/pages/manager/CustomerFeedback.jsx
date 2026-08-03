import React, { useState, useEffect } from 'react';
import useAuth from '../../hooks/useAuth';
import { managerService } from '../../services/managerService';
import ManagerNavbar from '../../components/manager/ManagerNavbar';
import ManagerSidebar from '../../components/manager/ManagerSidebar';
import ReviewCard from '../../components/manager/ReviewCard';
import { Star, Loader2, BarChart2 } from 'lucide-react';

export default function CustomerFeedback() {
  const { accessToken } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  const fetchFeedback = async () => {
    try {
      setLoading(true);
      setErrorMsg('');
      const data = await managerService.getReviews(accessToken);
      setFeedback(data);
    } catch (err) {
      console.error(err);
      setErrorMsg('Failed to load feedback directories.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (accessToken) {
      fetchFeedback();
    }
  }, [accessToken]);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  if (loading) {
    return (
      <div className="min-h-screen bg-navy-950 text-slate-100 flex flex-col justify-center items-center space-y-4 font-sans">
        <Loader2 className="h-10 w-10 text-gold-500 animate-spin" />
        <p className="text-xs text-gold-500 font-serif tracking-widest uppercase">Fetching Guest Testimonials...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-navy-950 text-slate-100 flex font-sans overflow-x-hidden">
      <ManagerSidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />

      <div className="flex-1 flex flex-col md:pl-64 min-h-screen transition-all duration-300">
        <ManagerNavbar toggleSidebar={toggleSidebar} />

        <main className="flex-grow p-6 md:p-8 space-y-8 overflow-y-auto">
          {/* Header */}
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-serif text-white tracking-wide">Guest Testimonials Feed</h1>
            <p className="text-xs text-slate-400 font-light">Monitor guest ratings, check comments indices, and read general feedback logs.</p>
          </div>

          {errorMsg && (
            <div className="bg-rose-500/10 border border-rose-500/20 p-4 rounded-xl text-center text-xs font-semibold text-rose-400">
              {errorMsg}
            </div>
          )}

          {feedback && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Analytics Summary */}
              <div className="lg:col-span-1 space-y-6">
                {/* Score Panel */}
                <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 bg-navy-900/30 text-center space-y-4">
                  <h3 className="text-xs font-serif font-bold text-slate-400 uppercase tracking-widest border-b border-white/5 pb-2">Average Star Rating</h3>
                  <div className="space-y-2">
                    <p className="text-5xl font-serif font-extrabold text-gold-400">{feedback.averageRating}</p>
                    <div className="flex justify-center text-gold-400 gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-5 w-5 ${i < Math.round(feedback.averageRating) ? 'fill-gold-400 text-gold-400' : 'text-slate-700'}`}
                        />
                      ))}
                    </div>
                    <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider pt-2">Based on {feedback.totalReviews} total entries</p>
                  </div>
                </div>

                {/* Star Distribution */}
                <div className="glass-panel p-6 rounded-2xl border border-white/10 bg-navy-900/30 space-y-4">
                  <h3 className="text-xs font-serif font-bold text-slate-400 uppercase tracking-widest border-b border-white/5 pb-2">Stars Distribution</h3>
                  <div className="space-y-3 pt-2 text-[10px] font-bold text-slate-400 uppercase">
                    {[5, 4, 3, 2, 1].map((stars) => {
                      const count = feedback.distribution[stars] || 0;
                      const percentage = feedback.totalReviews > 0 ? (count / feedback.totalReviews) * 100 : 0;
                      return (
                        <div key={stars} className="space-y-1">
                          <div className="flex justify-between items-center">
                            <span className="flex items-center gap-1">
                              {stars} <Star className="h-3.5 w-3.5 text-gold-500 fill-gold-500" />
                            </span>
                            <span>{count} review{count !== 1 ? 's' : ''} ({Math.round(percentage)}%)</span>
                          </div>
                          <div className="w-full h-2 bg-navy-950 rounded-full overflow-hidden border border-white/5">
                            <div 
                              style={{ width: `${percentage}%` }} 
                              className="h-full bg-gold-500 rounded-full"
                            ></div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Feed List */}
              <div className="lg:col-span-2 space-y-4">
                <h3 className="text-sm font-serif font-bold text-white border-b border-white/5 pb-2 uppercase tracking-wider">Testimonials Log</h3>
                
                {feedback.reviews.length === 0 ? (
                  <p className="text-xs text-slate-500 font-light text-center py-10">No reviews submitted yet.</p>
                ) : (
                  <div className="grid grid-cols-1 gap-4">
                    {feedback.reviews.map((review) => (
                      <ReviewCard key={review.reviewId} review={review} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
