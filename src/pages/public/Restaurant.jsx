import React, { useState } from 'react';
import { Utensils, Clock, Award, ShieldAlert, Sparkles, BookOpen } from 'lucide-react';
import { useSimulation } from '../../context/SimulationContext';

export default function Restaurant() {
  const { addRestaurantOrder } = useSimulation();
  const [activeTab, setActiveTab] = useState('Entrees');
  const [tableNo, setTableNo] = useState('');
  const [selectedItems, setSelectedItems] = useState([]);
  const [ordered, setOrdered] = useState(false);

  const menu = {
    Starters: [
      { name: 'Oysters Rockefeller', desc: 'Baked in the half shell with spinach, butter, and breadcrumbs', price: 28 },
      { name: 'Foie Gras Torchon', desc: 'Sauternes gelée, toasted house-made brioche, fig compote', price: 34 },
      { name: 'Truffle Burrata', desc: 'Heirloom tomatoes, micro-basil, aged balsamic droplets', price: 24 }
    ],
    Entrees: [
      { name: 'Dry Aged Ribeye', desc: 'Bone-in steak served with gold potato foam and truffle reduction', price: 55 },
      { name: 'Grilled Lobster Tail', desc: 'Saffron butter sauce, baby leaks, fennel confit', price: 45 },
      { name: 'Pan Seared Turbot', desc: 'Caviar butter sauce, white asparagus, sea greens', price: 48 }
    ],
    Desserts: [
      { name: 'Grand Sierra Resort Soufflé', desc: 'Grand Marnier scent, Madagascar vanilla creme anglaise', price: 18 },
      { name: 'Deconstructed Chocolate Dome', desc: 'Warm espresso ganache poured over dark cocoa crunch', price: 20 },
      { name: 'Gold Leaf Crème Brûlée', desc: 'Tahitian vanilla bean custard under sugar caramel glass', price: 16 }
    ],
    Cellar: [
      { name: 'Chardonnay Gold Spec', desc: 'Reserve vintage, oak-aged with light citrus tones', price: 65 },
      { name: 'Cabernet Sauvignon', desc: 'Napa Valley selection, bold fruit notes and velvety finish', price: 18 },
      { name: 'Dom Pérignon Vintage', desc: 'Premium luxury champagne, crisp, toasted aromas', price: 220 }
    ]
  };

  const handleOrder = (e) => {
    e.preventDefault();
    if (selectedItems.length === 0) {
      alert('Please select at least one item from the menu.');
      return;
    }
    if (!tableNo) {
      alert('Please specify Table Number or Room Number.');
      return;
    }

    addRestaurantOrder({
      tableNumber: tableNo,
      items: selectedItems
    });
    setOrdered(true);
    setSelectedItems([]);
    setTableNo('');
    setTimeout(() => setOrdered(false), 5000);
  };

  const toggleItemSelection = (item) => {
    const exists = selectedItems.find(i => i.name === item.name);
    if (exists) {
      setSelectedItems(selectedItems.filter(i => i.name !== item.name));
    } else {
      setSelectedItems([...selectedItems, { ...item, qty: 1 }]);
    }
  };

  return (
    <div className="font-sans">
      {/* Hero */}
      <section 
        className="relative h-[55vh] flex items-center justify-center text-center px-4 bg-cover bg-center"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&q=80&w=1200')` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/80 via-navy-950/60 to-navy-950"></div>
        <div className="relative max-w-3xl space-y-4 animate-fade-in">
          <span className="text-xs uppercase font-extrabold tracking-widest text-gold-500 bg-gold-500/10 border border-gold-500/30 px-3 py-1">
            L'Étoile Fine Dining
          </span>
          <h1 className="text-4xl md:text-6xl font-serif text-white tracking-wide">Gastronomy Redefined</h1>
          <p className="text-slate-300 text-sm max-w-xl mx-auto font-light leading-relaxed">
            Delight in Michelin-star culinary creations designed by Chef Francois. An intimate setting overlooking the cliffs.
          </p>
        </div>
      </section>

      {/* Intro info */}
      <section className="py-16 max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="glass-card p-6 rounded-2xl text-center space-y-3">
          <Clock className="h-6 w-6 text-gold-500 mx-auto" />
          <h3 className="text-lg font-serif text-white">Opening Hours</h3>
          <p className="text-xs text-slate-400">Breakfast: 7:00 AM - 11:00 AM<br />Dinner: 6:00 PM - 11:00 PM</p>
        </div>
        <div className="glass-card p-6 rounded-2xl text-center space-y-3">
          <Award className="h-6 w-6 text-gold-500 mx-auto" />
          <h3 className="text-lg font-serif text-white">Dress Code</h3>
          <p className="text-xs text-slate-400">Elegant Evening wear recommended.<br />Collar shirts required for gentlemen.</p>
        </div>
        <div className="glass-card p-6 rounded-2xl text-center space-y-3">
          <Sparkles className="h-6 w-6 text-gold-500 mx-auto" />
          <h3 className="text-lg font-serif text-white">Chef's Spec</h3>
          <p className="text-xs text-slate-400">Bespoke 7-course Tasting Menu<br />With custom curated cellar pairings.</p>
        </div>
      </section>

      {/* Menu / Booking Simulator Split */}
      <section className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-10 pb-24">
        
        {/* Menu columns */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex justify-between items-center border-b border-white/10 pb-4">
            <h2 className="text-2xl font-serif text-white tracking-wide flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-gold-500" />
              <span>Dinner & Cellar Menu</span>
            </h2>
            <div className="flex space-x-2">
              {Object.keys(menu).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveTab(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all ${
                    activeTab === cat
                      ? 'bg-gold-500/20 text-gold-300 border border-gold-500/30'
                      : 'text-slate-400 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {menu[activeTab].map((item, idx) => {
              const isSelected = selectedItems.some(i => i.name === item.name);
              return (
                <div 
                  key={idx}
                  onClick={() => toggleItemSelection(item)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer flex justify-between items-center ${
                    isSelected
                      ? 'bg-gold-500/10 border-gold-500/50 shadow-md'
                      : 'bg-white/[0.01] border-white/5 hover:bg-white/5'
                  }`}
                >
                  <div className="space-y-1.5 flex-1 pr-4">
                    <div className="flex items-center gap-2">
                      <h4 className="font-serif text-base text-white">{item.name}</h4>
                      {isSelected && <span className="text-[9px] bg-gold-500 text-navy-950 font-bold px-1.5 py-0.5 rounded">SELECTED</span>}
                    </div>
                    <p className="text-xs text-slate-400 font-light leading-relaxed">{item.desc}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-base font-serif font-bold text-gold-300">${item.price}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Live Order / Table Reservation Panel */}
        <div className="lg:col-span-1">
          <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 shadow-2xl space-y-6">
            <div className="border-b border-white/10 pb-4">
              <h3 className="text-xl font-serif text-gold-300">Simulate Order Placing</h3>
              <p className="text-[10px] text-slate-400 mt-1">Select items on the left menu, input your table/room number, and submit. This simulates putting an order directly into the Restaurant Portal kitchen dashboard.</p>
            </div>

            {ordered ? (
              <div className="bg-emerald-500/10 border border-emerald-500/20 p-6 rounded-xl text-center space-y-2 animate-fade-in">
                <p className="text-sm font-semibold text-emerald-400">Order Sent to Kitchen!</p>
                <p className="text-[10px] text-slate-400">Check the chef's Restaurant Dashboard under orders to see the ticket progress.</p>
              </div>
            ) : (
              <form onSubmit={handleOrder} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-gold-400 uppercase tracking-widest mb-1.5">Selected Items</label>
                  {selectedItems.length === 0 ? (
                    <div className="text-center py-4 border border-dashed border-white/10 rounded-xl text-xs text-slate-500">
                      No items selected. Click menu items to add.
                    </div>
                  ) : (
                    <div className="space-y-2 max-h-48 overflow-y-auto no-scrollbar">
                      {selectedItems.map((item, idx) => (
                        <div key={idx} className="flex justify-between items-center text-xs bg-white/5 p-2 rounded-lg border border-white/5">
                          <span className="text-white font-medium">{item.name}</span>
                          <span className="text-gold-300 font-bold">${item.price}</span>
                        </div>
                      ))}
                      <div className="pt-2 border-t border-white/10 flex justify-between font-bold text-xs text-white">
                        <span>Total order estimate</span>
                        <span className="text-gold-400">
                          ${selectedItems.reduce((acc, curr) => acc + curr.price, 0)}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gold-400 uppercase tracking-widest mb-1.5">Table or Room No</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Table 8 or Room 201"
                    value={tableNo}
                    onChange={(e) => setTableNo(e.target.value)}
                    className="glass-input w-full text-xs"
                  />
                </div>

                <button
                  type="submit"
                  disabled={selectedItems.length === 0}
                  className="w-full golden-solid-btn py-3 font-bold uppercase tracking-wider text-xs disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Send Order to Chef
                </button>
              </form>
            )}
          </div>
        </div>

      </section>

    </div>
  );
}
