import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, CalendarDays, Compass, HelpCircle, Star, ShieldAlert } from 'lucide-react';
import { useSimulation } from '../../context/SimulationContext';

export default function Home() {
  const { reviews } = useSimulation();

  const promotions = [
    {
      title: "Honeymoon In Paradise",
      desc: "5 Nights in a Grand Penthouse, complimentary helicopter pickup, champagne dinner, and daily couples spa treatments.",
      tag: "Honeymoon Special",
      price: "$6,500 total"
    },
    {
      title: "Golf & Wellness Escape",
      desc: "3 Nights in an Executive Suite, unlimited greens access, custom club fittings, and deep tissue therapeutic massages.",
      tag: "Active Luxury",
      price: "$2,800 total"
    }
  ];

  return (
    <div className="font-sans space-y-16 py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Welcome banner */}
      <section className="glass-panel p-8 sm:p-12 rounded-3xl border border-white/10 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="space-y-4 max-w-xl">
          <span className="text-xs uppercase font-extrabold tracking-widest text-gold-500">Welcome to Grand Sierra Resort</span>
          <h1 className="text-3xl sm:text-5xl font-serif text-white leading-tight">Your Mediterranean Sanctuary</h1>
          <p className="text-slate-400 text-sm leading-relaxed font-light">
            Indulge in a curated sanctuary crafted for travelers seeking deep tranquility. Our oceanside suites, gourmet dining rooms, and award-winning thermal spas provide a complete escape.
          </p>
          <div className="pt-2">
            <Link to="/rooms" className="golden-solid-btn px-6 py-2.5 inline-block text-xs font-bold uppercase tracking-wider">
              Reserve Your Stay
            </Link>
          </div>
        </div>
        <div className="w-full md:w-96 h-64 rounded-2xl overflow-hidden border border-white/5 shadow-2xl">
          <img 
            src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80&w=600" 
            alt="Resort pool deck" 
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Seasonal Packages */}
      <section className="space-y-6">
        <div className="text-center space-y-2">
          <span className="text-xs uppercase font-bold text-gold-500 tracking-wider">Limited Privileges</span>
          <h2 className="text-3xl font-serif text-white">Seasonal Packages & Offers</h2>
          <div className="w-10 h-0.5 bg-gold-500 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {promotions.map((promo, idx) => (
            <div key={idx} className="glass-card p-8 rounded-2xl border border-white/5 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <span className="px-2 py-0.5 text-[9px] font-extrabold bg-gold-500/10 text-gold-300 border border-gold-500/20 rounded uppercase tracking-wider">
                  {promo.tag}
                </span>
                <h3 className="text-2xl font-serif text-white">{promo.title}</h3>
                <p className="text-slate-400 text-xs leading-relaxed font-light">{promo.desc}</p>
              </div>
              <div className="flex justify-between items-center border-t border-white/5 pt-4">
                <span className="text-sm font-serif font-bold text-gold-300">{promo.price}</span>
                <Link to="/offers" className="text-xs font-bold text-slate-300 hover:text-gold-400 flex items-center gap-1 transition">
                  <span>View Offer</span>
                  <span>&rarr;</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Guest Reviews Preview */}
      <section className="space-y-6 border-t border-white/5 pt-16">
        <div className="text-center space-y-2">
          <span className="text-xs uppercase font-bold text-gold-500 tracking-wider">Guest Validation</span>
          <h2 className="text-3xl font-serif text-white">Voices of Satisfaction</h2>
          <div className="w-10 h-0.5 bg-gold-500 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.slice(0, 3).map((rev) => (
            <div key={rev.id} className="glass-panel p-6 rounded-2xl border border-white/5 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex space-x-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`h-3.5 w-3.5 ${
                        i < Math.floor(rev.rating) 
                          ? 'text-gold-500 fill-gold-500' 
                          : 'text-slate-600'
                      }`} 
                    />
                  ))}
                </div>
                <p className="text-xs text-slate-300 italic leading-relaxed font-light">"{rev.comment}"</p>
              </div>
              <div className="border-t border-white/5 pt-4 mt-6 flex justify-between items-center text-[10px] text-slate-500">
                <span className="font-semibold text-slate-400">{rev.name}</span>
                <span>{rev.date}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
