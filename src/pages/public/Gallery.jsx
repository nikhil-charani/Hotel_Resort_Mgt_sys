import React, { useState } from 'react';
import { Camera, Image as ImageIcon } from 'lucide-react';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All');

  const photos = [
    { title: "Grand Suite Bedding", category: "Suites", url: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&q=80&w=600" },
    { title: "Ocean View Balcony", category: "Suites", url: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=600" },
    { title: "Michelin Platter Dining", category: "Dining", url: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&q=80&w=600" },
    { title: "Thermal Spa Floatation Pool", category: "Wellness", url: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=600" },
    { title: "Horizon Infinity Deck", category: "Grounds", url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80&w=600" },
    { title: "Lobby Columns Arch", category: "Grounds", url: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=600" }
  ];

  const filteredPhotos = activeFilter === 'All' 
    ? photos 
    : photos.filter(p => p.category === activeFilter);

  return (
    <div className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs uppercase tracking-widest text-gold-500 font-bold">Visual Splendor</span>
        <h1 className="text-4xl font-serif text-white flex items-center justify-center gap-2">
          <Camera className="h-6 w-6 text-gold-500" />
          <span>Resort Gallery</span>
        </h1>
        <div className="w-12 h-0.5 bg-gold-500 mx-auto"></div>
        <p className="text-slate-400 text-xs font-light">
          A visual journey through the suites, dining venues, and thermal pools of Grand Sierra Resort.
        </p>
      </div>

      {/* Filters */}
      <div className="flex justify-center space-x-2 md:space-x-4 border-b border-white/5 pb-6">
        {['All', 'Suites', 'Dining', 'Wellness', 'Grounds'].map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveFilter(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all ${
              activeFilter === cat
                ? 'bg-gold-500/20 text-gold-300 border border-gold-500/30'
                : 'text-slate-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filteredPhotos.map((photo, idx) => (
          <div key={idx} className="glass-card rounded-2xl overflow-hidden group relative h-72 border border-white/5">
            <img src={photo.url} alt={photo.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
              <div className="space-y-1">
                <span className="text-[9px] font-extrabold uppercase text-gold-400 tracking-wider bg-gold-500/10 border border-gold-500/20 px-2 py-0.5 rounded">
                  {photo.category}
                </span>
                <h4 className="text-sm font-serif text-white">{photo.title}</h4>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
