import React from 'react';
import { Award, Compass, Landmark } from 'lucide-react';

export default function AboutUs() {
  const leadership = [
    { name: "Arthur Pendragon", role: "General Manager", desc: "Two decades of luxury hospitality management on the Italian coastline." },
    { name: "Chef Francois", role: "Culinary Director", desc: "Michelin-starred creator who curates our dining rooms and private cellar collections." },
    { name: "Emily Watson", role: "Guest Relations Chief", desc: "Devoted to orchestrating bespoke traveler itineraries and checking details." }
  ];

  return (
    <div className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs uppercase tracking-widest text-gold-500 font-bold">Our Heritage</span>
        <h1 className="text-4xl font-serif text-white">Grand Sierra Resort Legend</h1>
        <div className="w-12 h-0.5 bg-gold-500 mx-auto"></div>
        <p className="text-slate-400 text-xs font-light">
          A timeless sanctuary built in 1928, marrying classic Romanesque columns with premium modern design.
        </p>
      </div>

      {/* History section */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h2 className="text-2xl md:text-3xl font-serif text-white">Ninety Years of Excellence</h2>
          <p className="text-xs text-slate-400 leading-relaxed font-light">
            Originally commissioned as a private summer retreat for royalty, the estate was transformed into a premium resort in 1954. Over the decades, it has served as the preferred sanctuary for authors, diplomats, and artists seeking peace.
          </p>
          <p className="text-xs text-slate-400 leading-relaxed font-light">
            In 2024, Grand Sierra Resort underwent a detailed architectural preservation and modernization project, updating amenities with smart comfort consoles, pool heating, and high-tech fiber infrastructure while safeguarding our iconic vaults.
          </p>
        </div>
        <div className="h-80 rounded-2xl overflow-hidden border border-white/5 shadow-2xl">
          <img src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=600" alt="Resort columns" className="w-full h-full object-cover" />
        </div>
      </section>

      {/* Leadership */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-serif text-white">Resort Stewardship</h2>
          <div className="w-10 h-0.5 bg-gold-500 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {leadership.map((member, idx) => (
            <div key={idx} className="glass-card p-6 rounded-2xl text-center space-y-4">
              <div className="w-20 h-20 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center mx-auto text-gold-400">
                <Landmark className="h-8 w-8" />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-serif text-white">{member.name}</h3>
                <span className="text-[10px] text-gold-400 font-bold uppercase tracking-wider">{member.role}</span>
              </div>
              <p className="text-slate-400 text-xs leading-relaxed font-light">{member.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
