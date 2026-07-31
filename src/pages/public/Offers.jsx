import React from 'react';
import { Link } from 'react-router-dom';
import { Gift, Calendar, Tag, ShieldCheck } from 'lucide-react';

export default function Offers() {
  const packages = [
    {
      title: "Honeymoon In Paradise",
      code: "HONEY5",
      price: "$6,500",
      valid: "Until Dec 2026",
      desc: "5 Nights in a Grand Penthouse, complimentary helicopter airport transfer, champagne dinner, and daily couples spa treatments.",
      img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Golf & Wellness Escape",
      code: "GOLFWELL",
      price: "$2,800",
      valid: "Year-Round",
      desc: "3 Nights in an Executive Suite, unlimited greens access, custom club fittings, and deep tissue therapeutic massages.",
      img: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Early Bird Escape (20% Off)",
      code: "EARLYBIRD",
      price: "Variable",
      valid: "90 days booking adv",
      desc: "Reserve your suite 90 days in advance to secure 20% off standard rates, inclusive of daily gourmet buffet breakfast.",
      img: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=600"
    }
  ];

  return (
    <div className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs uppercase tracking-widest text-gold-500 font-bold">Privileged Rates</span>
        <h1 className="text-4xl font-serif text-white">Offers & Packages</h1>
        <div className="w-12 h-0.5 bg-gold-500 mx-auto"></div>
        <p className="text-slate-400 text-xs font-light">
          Unlock seasonal rates, curated itineraries, and exclusive resort privileges designed to elevate your stay.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {packages.map((pkg, idx) => (
          <div key={idx} className="glass-card rounded-2xl overflow-hidden group flex flex-col justify-between">
            <div>
              <div className="relative h-48 overflow-hidden">
                <img src={pkg.img} alt={pkg.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                <div className="absolute top-4 left-4 bg-gold-500 text-navy-950 text-[9px] font-bold px-2 py-0.5 rounded tracking-wider uppercase">
                  Promo Code: {pkg.code}
                </div>
              </div>
              <div className="p-6 space-y-3">
                <h3 className="text-xl font-serif text-white">{pkg.title}</h3>
                <p className="text-xs text-slate-400 font-light leading-relaxed">{pkg.desc}</p>
                <div className="flex items-center gap-1.5 text-xs text-slate-500 pt-2">
                  <Calendar className="h-3.5 w-3.5 text-gold-500" />
                  <span>Validity: {pkg.valid}</span>
                </div>
              </div>
            </div>

            <div className="px-6 pb-6 pt-2 space-y-3">
              <div className="flex justify-between items-center border-t border-white/5 pt-4">
                <span className="text-xs text-slate-400">Package starts at</span>
                <span className="text-base font-serif font-bold text-gold-300">{pkg.price}</span>
              </div>
              <Link to="/rooms" className="block w-full text-center golden-solid-btn py-2.5 text-xs font-bold uppercase tracking-wider">
                Claim Offer / Book
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
