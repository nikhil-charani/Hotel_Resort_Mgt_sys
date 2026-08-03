import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Wifi, Wind, Tv, Coffee, Waves, CheckCircle2, AlertTriangle } from 'lucide-react';

export default function RoomCard({ room }) {
  const { roomId, roomNumber, roomType, price, capacity, amenities, images, availability } = room;

  // Icon mapper for amenities
  const getAmenityIcon = (amenity) => {
    switch (amenity.toLowerCase()) {
      case 'wifi':
      case 'wi-fi':
        return <Wifi className="h-4 w-4" title="WiFi" />;
      case 'ac':
        return <Wind className="h-4 w-4" title="Air Conditioning" />;
      case 'tv':
        return <Tv className="h-4 w-4" title="Smart TV" />;
      case 'breakfast':
        return <Coffee className="h-4 w-4" title="Complimentary Breakfast" />;
      case 'swimming pool':
      case 'pool':
        return <Waves className="h-4 w-4" title="Pool Access" />;
      default:
        return null;
    }
  };

  const mainImage = images && images.length > 0 
    ? images[0] 
    : 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=600';

  return (
    <div className="glass-panel rounded-2xl border border-white/10 overflow-hidden group hover:border-gold-500/40 transition-all duration-500 flex flex-col h-full bg-navy-900/40 backdrop-blur-md">
      {/* Room Image with Zoom & Badges */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={mainImage}
          alt={roomType}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-transparent opacity-80"></div>
        
        {/* Top Badges */}
        <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
          <span className="bg-navy-950/80 backdrop-blur-md text-gold-400 border border-gold-500/30 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest">
            Room {roomNumber}
          </span>
          <span className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest border flex items-center gap-1 backdrop-blur-md ${
            availability 
              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' 
              : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
          }`}>
            {availability ? (
              <>
                <CheckCircle2 className="h-3 w-3" /> Available
              </>
            ) : (
              <>
                <AlertTriangle className="h-3 w-3" /> Booked
              </>
            )}
          </span>
        </div>

        {/* Bottom Price Highlight */}
        <div className="absolute bottom-4 left-4">
          <p className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Rate</p>
          <p className="text-xl font-serif font-extrabold text-white">
            <span className="text-gold-400">$${price}</span>
            <span className="text-xs font-sans font-normal text-slate-400">/night</span>
          </p>
        </div>
      </div>

      {/* Room Card Body */}
      <div className="p-6 flex-grow flex flex-col justify-between">
        <div className="space-y-4">
          {/* Room Title */}
          <div>
            <h3 className="text-lg font-serif font-bold text-white group-hover:text-gold-400 transition-colors">
              {roomType}
            </h3>
            <p className="text-xs text-slate-400 flex items-center gap-1.5 mt-1">
              <Users className="h-3.5 w-3.5 text-gold-500" />
              <span>Up to {capacity} Guests</span>
            </p>
          </div>

          {/* Quick Amenities Icons */}
          <div className="flex flex-wrap gap-2.5 pt-1">
            {amenities.map((amenity, idx) => {
              const icon = getAmenityIcon(amenity);
              return icon ? (
                <div
                  key={idx}
                  className="bg-white/5 border border-white/10 p-2 rounded-lg text-gold-400 hover:text-white hover:bg-gold-500/20 transition-all duration-300"
                  title={amenity}
                >
                  {icon}
                </div>
              ) : null;
            })}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3 pt-6 border-t border-white/5 mt-6">
          <Link
            to={`/customer/room/${roomId}`}
            className="border border-white/10 hover:border-gold-500/50 text-slate-300 hover:text-gold-400 px-4 py-2.5 rounded-xl text-center text-xs font-bold uppercase tracking-wider transition-all duration-300 bg-white/[0.01]"
          >
            Details
          </Link>
          {availability ? (
            <Link
              to={`/customer/booking/${roomId}`}
              className="bg-gradient-to-r from-gold-600 to-gold-500 text-slate-950 hover:shadow-[0_0_15px_rgba(217,119,6,0.3)] px-4 py-2.5 rounded-xl text-center text-xs font-extrabold uppercase tracking-wider transition-all duration-300"
            >
              Book Now
            </Link>
          ) : (
            <button
              disabled
              className="bg-white/5 text-slate-500 border border-white/5 cursor-not-allowed px-4 py-2.5 rounded-xl text-center text-xs font-bold uppercase tracking-wider"
            >
              Reserved
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
