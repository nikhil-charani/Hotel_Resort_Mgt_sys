import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SlidersHorizontal, Eye, Bed, DollarSign, Filter, Search } from 'lucide-react';
import { useSimulation } from '../../context/SimulationContext';

export default function Rooms() {
  const { rooms } = useSimulation();
  const [selectedType, setSelectedType] = useState('All');
  const [selectedView, setSelectedView] = useState('All');
  const [priceRange, setPriceRange] = useState(1500);
  const [searchTerm, setSearchTerm] = useState('');

  // Filtering Logic
  const filteredRooms = rooms.filter(room => {
    const matchType = selectedType === 'All' || room.type === selectedType;
    const matchView = selectedView === 'All' || room.view.includes(selectedView);
    const matchPrice = room.price <= priceRange;
    const matchSearch = room.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                        room.view.toLowerCase().includes(searchTerm.toLowerCase());
    return matchType && matchView && matchPrice && matchSearch;
  });

  return (
    <div className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
        <span className="text-xs uppercase tracking-widest text-gold-500 font-bold">Uncompromising Grandeur</span>
        <h1 className="text-4xl md:text-5xl font-serif text-white">Luxury Accommodations</h1>
        <div className="w-12 h-0.5 bg-gold-500 mx-auto"></div>
        <p className="text-slate-400 text-sm font-light">
          Each residence at Grand Sierra Resort combines classic elegant architecture with modern luxury features. Find your perfect escape.
        </p>
      </div>

      {/* Main Grid: Filters + Room Listing */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Left Column: Filters Panel */}
        <div className="lg:col-span-1 space-y-6">
          <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h2 className="font-semibold text-white tracking-wide flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-gold-500" />
                <span>Filters</span>
              </h2>
              <button 
                onClick={() => {
                  setSelectedType('All');
                  setSelectedView('All');
                  setPriceRange(1500);
                  setSearchTerm('');
                }}
                className="text-[10px] uppercase font-bold text-gold-400 hover:text-gold-300"
              >
                Reset All
              </button>
            </div>

            {/* Search Input */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search rooms..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="glass-input w-full pl-10 text-xs"
              />
              <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-500" />
            </div>

            {/* Room Type Selector */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-gold-400">Room Type</label>
              <div className="flex flex-col space-y-1.5">
                {['All', 'Superior', 'Deluxe', 'Suite', 'Penthouse'].map((type) => (
                  <button
                    key={type}
                    onClick={() => setSelectedType(type)}
                    className={`text-left px-3 py-2 rounded-lg text-xs transition-all ${
                      selectedType === type
                        ? 'bg-gold-500/20 text-gold-300 border border-gold-500/30'
                        : 'text-slate-400 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Room View Selector */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-gold-400">View</label>
              <div className="flex flex-col space-y-1.5">
                {['All', 'Ocean', 'Mountain', 'Garden'].map((view) => (
                  <button
                    key={view}
                    onClick={() => setSelectedView(view)}
                    className={`text-left px-3 py-2 rounded-lg text-xs transition-all ${
                      selectedView === view
                        ? 'bg-gold-500/20 text-gold-300 border border-gold-500/30'
                        : 'text-slate-400 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {view === 'All' ? 'All Views' : `${view} View`}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range Slider */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="block text-xs font-bold uppercase tracking-wider text-gold-400">Max Price</label>
                <span className="text-xs font-semibold text-gold-300">${priceRange}</span>
              </div>
              <input
                type="range"
                min="190"
                max="1500"
                step="50"
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="w-full h-1 bg-navy-800 rounded-lg appearance-none cursor-pointer accent-gold-500"
              />
            </div>
          </div>
        </div>

        {/* Right Column: Room Cards Grid */}
        <div className="lg:col-span-3">
          {filteredRooms.length === 0 ? (
            <div className="glass-panel p-16 text-center rounded-2xl border border-white/5 flex flex-col items-center">
              <Filter className="h-10 w-10 text-slate-600 mb-2" />
              <h3 className="text-lg font-semibold text-white">No Suites Found</h3>
              <p className="text-xs text-slate-500 mt-1">Try resetting your filters or modifying your search terms.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredRooms.map((room) => {
                const getStatusColor = (status) => {
                  switch (status) {
                    case 'Occupied': return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
                    case 'Dirty': return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
                    case 'Maintenance': return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
                    default: return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
                  }
                };

                return (
                  <div key={room.id} className="glass-card rounded-2xl overflow-hidden group flex flex-col justify-between">
                    <div>
                      {/* Image section */}
                      <div className="relative h-56 overflow-hidden">
                        <img
                          src={room.type === 'Penthouse'
                            ? 'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&q=80&w=600'
                            : room.type === 'Suite'
                            ? 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=600'
                            : room.type === 'Deluxe'
                            ? 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&q=80&w=600'
                            : 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&q=80&w=600'
                          }
                          alt={room.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                        />
                        <div className="absolute top-4 left-4">
                          <span className={`px-2 py-0.5 text-[9px] font-extrabold uppercase border rounded tracking-wider ${getStatusColor(room.status)}`}>
                            {room.status}
                          </span>
                        </div>
                        <div className="absolute top-4 right-4 bg-navy-950/80 backdrop-blur border border-white/10 px-3 py-1 rounded text-xs font-bold text-gold-400">
                          ${room.price} / Night
                        </div>
                      </div>

                      {/* Info section */}
                      <div className="p-6 space-y-3">
                        <div className="flex justify-between items-start">
                          <h3 className="text-xl font-serif text-white group-hover:text-gold-400 transition">{room.name}</h3>
                        </div>
                        <p className="text-xs text-slate-400 font-light flex items-center gap-1.5">
                          <Eye className="h-3.5 w-3.5 text-gold-500" /> {room.view}
                        </p>
                        <p className="text-xs text-slate-400 font-light flex items-center gap-1.5">
                          <Bed className="h-3.5 w-3.5 text-gold-500" /> {room.type} Bed Layout
                        </p>

                        <div className="flex flex-wrap gap-1 mt-2">
                          {room.amenities.map((am, i) => (
                            <span key={i} className="text-[9px] bg-white/5 border border-white/10 px-2 py-0.5 rounded text-slate-400">
                              {am}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-2">
                      <Link 
                        to={`/rooms/${room.id}`}
                        className="block w-full text-center golden-border-btn py-2.5 text-xs font-bold uppercase tracking-wider"
                      >
                        View Room Details
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
