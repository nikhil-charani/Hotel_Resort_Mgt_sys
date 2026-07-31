import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Globe, Compass, Share2, ShieldCheck } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="relative bg-navy-950 border-t border-white/10 pt-16 pb-8 overflow-hidden z-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(204,158,58,0.05),transparent_40%)] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div>
            <Link to="/">
              <span className="text-xl font-serif tracking-widest text-gold-500 font-bold hover:text-gold-400 transition-colors duration-300">
                GRAND SIERRA RESORT
              </span>
            </Link>
            <p className="mt-4 text-sm text-slate-400 leading-relaxed">
              Experience the pinnacle of luxury, nestled between pristine sand dunes and beautiful towering mountain cliffs. Our world-class hospitality awaits you.
            </p>
            <div className="flex space-x-4 mt-6">
              <a href="#" className="p-2 rounded-full bg-white/5 border border-white/10 text-slate-400 hover:text-gold-400 hover:border-gold-500/50 hover:bg-white/10 transition-all duration-300">
                <Globe className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 rounded-full bg-white/5 border border-white/10 text-slate-400 hover:text-gold-400 hover:border-gold-500/50 hover:bg-white/10 transition-all duration-300">
                <Compass className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 rounded-full bg-white/5 border border-white/10 text-slate-400 hover:text-gold-400 hover:border-gold-500/50 hover:bg-white/10 transition-all duration-300">
                <Share2 className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4 border-b border-gold-500/30 pb-2 inline-block">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              <li>
                <Link to="/rooms" className="text-sm text-slate-400 hover:text-gold-300 transition-colors">
                  Luxury Rooms & Suites
                </Link>
              </li>
              <li>
                <Link to="/restaurant" className="text-sm text-slate-400 hover:text-gold-300 transition-colors">
                  Fine Dining & Bistro
                </Link>
              </li>
              <li>
                <Link to="/facilities" className="text-sm text-slate-400 hover:text-gold-300 transition-colors">
                  Spa & Wellness Retreat
                </Link>
              </li>
              <li>
                <Link to="/offers" className="text-sm text-slate-400 hover:text-gold-300 transition-colors">
                  Exclusive Packages
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4 border-b border-gold-500/30 pb-2 inline-block">
              Contact & Address
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-slate-400 text-sm">
                <MapPin className="h-5 w-5 text-gold-500 flex-shrink-0 mt-0.5" />
                <span>777 Serene Heights Blvd, Amalfi Coast, Italy</span>
              </li>
              <li className="flex items-center space-x-3 text-slate-400 text-sm">
                <Phone className="h-5 w-5 text-gold-500 flex-shrink-0" />
                <span>+1 (555) 888-9900</span>
              </li>
              <li className="flex items-center space-x-3 text-slate-400 text-sm">
                <Mail className="h-5 w-5 text-gold-500 flex-shrink-0" />
                <span>concierge@grandsierraresort.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter Subscription */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4 border-b border-gold-500/30 pb-2 inline-block">
              Newsletter
            </h3>
            <p className="text-sm text-slate-400 mb-4 leading-relaxed">
              Subscribe to unlock private invitations and exclusive seasonal offers.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col space-y-2">
              <input
                type="email"
                required
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="glass-input text-sm w-full bg-navy-900 border-white/10"
              />
              <button
                type="submit"
                className="golden-solid-btn py-2 text-xs uppercase tracking-widest font-bold"
              >
                {subscribed ? 'Subscribed!' : 'Subscribe'}
              </button>
            </form>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/5 pt-8 mt-12 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} Grand Sierra Resort. All Rights Reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-gold-400 transition-colors flex items-center space-x-1">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Privacy Policy</span>
            </a>
            <a href="#" className="hover:text-gold-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
