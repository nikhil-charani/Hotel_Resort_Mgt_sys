import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Calendar, User, Star, Compass, Award, ShieldAlert, Sparkles, ChevronRight } from 'lucide-react';
import { useSimulation } from '../../context/SimulationContext';

export default function LandingPage() {
  const { rooms } = useSimulation();
  const navigate = useNavigate();

  const [searchParams, setSearchParams] = useState({
    checkIn: '',
    checkOut: '',
    guests: '2',
    roomType: 'Deluxe'
  });

  const handleSearch = (e) => {
    e.preventDefault();
    // Redirect to rooms page with query params
    navigate(`/rooms?type=${searchParams.roomType}&guests=${searchParams.guests}`);
  };

  const features = [
    {
      icon: Sparkles,
      title: "Royal Butler Service",
      desc: "Around-the-clock personalized assistance catering to your every whim with absolute discretion."
    },
    {
      icon: Compass,
      title: "Private Yacht Charters",
      desc: "Explore the scenic coastlines on one of our privately owned and fully crewed luxury yachts."
    },
    {
      icon: Award,
      title: "Michelin Star Dining",
      desc: "Delight your palate with gastronomy designed by award-winning global culinary artists."
    }
  ];

  return (
    <div className="font-sans overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center text-center px-4">
        {/* Background image with dark/gold overlays */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1920')` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-navy-950/80 via-navy-950/60 to-navy-950"></div>
        </div>

        {/* Content */}
        <div className="relative max-w-4xl mx-auto space-y-6 animate-fade-in">
          <span className="text-xs uppercase font-extrabold tracking-widest text-gold-500 bg-gold-500/10 border border-gold-500/30 px-3 py-1.5 rounded-full">
            The Pinnacle of Luxury Hospitality
          </span>
          <h1 className="text-4xl md:text-7xl font-serif text-white tracking-wide leading-tight">
            An Sanctuary For The <br />
            <span className="gold-text-gradient font-semibold italic">Refined Traveler</span>
          </h1>
          <p className="text-sm md:text-lg text-slate-300 max-w-2xl mx-auto font-light leading-relaxed">
            Welcome to Grand Sierra Resort, where breathtaking Mediterranean vistas meet unparalleled five-star luxury. Your private paradise awaits.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link to="/rooms" className="golden-solid-btn px-8 py-3">
              Explore Our Suites
            </Link>
            <Link to="/about" className="golden-border-btn px-8 py-3 flex items-center gap-2">
              <span>Virtual Tour</span>
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Floating Availability Widget */}
      <section className="relative -mt-16 max-w-6xl mx-auto px-4 z-20">
        <form onSubmit={handleSearch} className="glass-panel p-6 sm:p-8 rounded-2xl shadow-2xl grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
          <div>
            <label className="block text-xs font-bold text-gold-400 uppercase tracking-widest mb-2 flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-gold-500" /> Check In
            </label>
            <input 
              type="date" 
              required
              value={searchParams.checkIn}
              onChange={(e) => setSearchParams({ ...searchParams, checkIn: e.target.value })}
              className="glass-input w-full text-slate-300"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gold-400 uppercase tracking-widest mb-2 flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-gold-500" /> Check Out
            </label>
            <input 
              type="date" 
              required
              value={searchParams.checkOut}
              onChange={(e) => setSearchParams({ ...searchParams, checkOut: e.target.value })}
              className="glass-input w-full text-slate-300"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gold-400 uppercase tracking-widest mb-2 flex items-center gap-1.5">
              <User className="h-3.5 w-3.5 text-gold-500" /> Guests
            </label>
            <select 
              value={searchParams.guests}
              onChange={(e) => setSearchParams({ ...searchParams, guests: e.target.value })}
              className="glass-input w-full"
            >
              <option value="1">1 Adult</option>
              <option value="2">2 Adults</option>
              <option value="4">4 Adults</option>
              <option value="6">6 Adults</option>
            </select>
          </div>

          <div>
            <button type="submit" className="golden-solid-btn w-full py-3.5 font-bold uppercase tracking-wider text-xs">
              Check Availability
            </button>
          </div>
        </form>
      </section>

      {/* Signature Elements */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-widest text-gold-500 font-bold">Unrivaled Refinement</span>
          <h2 className="text-3xl md:text-5xl font-serif text-white">The Grand Sierra Resort Experience</h2>
          <div className="w-12 h-0.5 bg-gold-500 mx-auto"></div>
          <p className="text-slate-400 text-sm md:text-base font-light">
            Indulge in a curated collection of sensory pleasures, bespoke amenities, and personalized attention crafted to redefine your vacation standards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div key={idx} className="glass-card p-8 rounded-2xl text-center space-y-4">
                <div className="inline-flex p-3.5 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-400 mb-2">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-serif text-white">{feat.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed font-light">{feat.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Showcase Rooms Preview */}
      <section className="py-20 bg-navy-950/60 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div className="space-y-3">
              <span className="text-xs uppercase tracking-widest text-gold-500 font-bold">Our Residences</span>
              <h2 className="text-3xl md:text-5xl font-serif text-white">Luxury Accommodations</h2>
            </div>
            <Link to="/rooms" className="text-sm font-semibold text-gold-400 hover:text-gold-300 flex items-center gap-1.5 transition mt-4 md:mt-0">
              <span>View All Rooms</span>
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {rooms.slice(0, 3).map((room) => (
              <div key={room.id} className="glass-card rounded-2xl overflow-hidden group">
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={room.id === '101' 
                      ? 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&q=80&w=600'
                      : room.id === '201'
                      ? 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=600'
                      : 'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&q=80&w=600'
                    } 
                    alt={room.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4 bg-navy-950/80 backdrop-blur border border-white/10 px-3 py-1 rounded text-xs font-bold text-gold-400">
                    ${room.price} / Night
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-serif text-white">{room.name}</h3>
                  <div className="flex justify-between items-center text-xs text-slate-400 border-b border-white/5 pb-4">
                    <span>{room.view}</span>
                    <span>{room.type} Suite</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {room.amenities.slice(0, 3).map((am, i) => (
                      <span key={i} className="text-[10px] bg-white/5 border border-white/10 px-2 py-0.5 rounded-full text-slate-300">
                        {am}
                      </span>
                    ))}
                  </div>
                  <Link to={`/rooms/${room.id}`} className="block w-full text-center golden-border-btn py-2.5 mt-2 text-xs uppercase tracking-wider font-bold">
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 max-w-5xl mx-auto px-4 text-center">
        <div className="space-y-6">
          <div className="flex justify-center space-x-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-5 w-5 text-gold-500 fill-gold-500" />
            ))}
          </div>
          <p className="text-xl md:text-3xl font-serif italic text-slate-100 leading-relaxed font-light">
            "Grand Sierra Resort is not merely a hotel; it is a sensory sanctuary. The service is bespoke, the culinary selections are exquisite, and the tranquility is absolute. The penthouses offer views that defy adjectives."
          </p>
          <div className="space-y-1">
            <h4 className="text-sm uppercase tracking-wider font-bold text-gold-400">Lord Harrison Sterling</h4>
            <p className="text-xs text-slate-500">Regular Resident since 2021</p>
          </div>
        </div>
      </section>
    </div>
  );
}
