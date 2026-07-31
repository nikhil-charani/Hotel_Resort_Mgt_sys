import React from 'react';
import { ShieldCheck, Compass, Sparkles, MapPin, Eye } from 'lucide-react';

export default function Facilities() {
  const venues = [
    {
      title: "Solarium Thermal Spa",
      desc: "Our award-winning spa features Turkish hammams, sea-salt inhalation chambers, mineral flotation pools, and bespoke massage suites.",
      hours: "8:00 AM - 9:00 PM",
      img: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Infinity Horizon Pool",
      desc: "An adults-only infinity pool that blends seamlessly into the ocean skyline. Includes private poolside cabanas with butler service.",
      hours: "6:00 AM - 8:00 PM",
      img: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Championship Golf Links",
      desc: "An 18-hole oceanfront links course designed by golf legends, offering rolling fairways and challenging breezes from the cliffs.",
      hours: "Sunrise - Sunset",
      img: "https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&q=80&w=600"
    }
  ];

  return (
    <div className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs uppercase tracking-widest text-gold-500 font-bold">Resort Grounds</span>
        <h1 className="text-4xl font-serif text-white">Facilities & Amenities</h1>
        <div className="w-12 h-0.5 bg-gold-500 mx-auto"></div>
        <p className="text-slate-400 text-xs font-light">
          From thermal relaxation pools to oceanfront greens, we curate world-class amenities to fulfill your vacation desires.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {venues.map((venue, idx) => (
          <div key={idx} className="glass-card rounded-2xl overflow-hidden group">
            <div className="relative h-52 overflow-hidden">
              <img src={venue.img} alt={venue.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              <div className="absolute bottom-4 left-4 bg-navy-950/80 backdrop-blur border border-white/10 px-3 py-1 rounded text-[10px] font-bold text-gold-400 flex items-center gap-1">
                <Compass className="h-3.5 w-3.5" />
                <span>Hours: {venue.hours}</span>
              </div>
            </div>
            <div className="p-6 space-y-3">
              <h3 className="text-xl font-serif text-white group-hover:text-gold-300 transition">{venue.title}</h3>
              <p className="text-xs text-slate-400 font-light leading-relaxed">{venue.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
