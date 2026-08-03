import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import { restaurantService } from '../../services/restaurantService';
import CustomerNavbar from '../../components/CustomerNavbar';
import FoodCard from '../../components/restaurant/FoodCard';
import Cart from '../../components/restaurant/Cart';
import { Loader2, Search, ShoppingBag } from 'lucide-react';

export default function CustomerFoodOrdering() {
  const { accessToken } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [menu, setMenu] = useState([]);
  const [filteredMenu, setFilteredMenu] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const fetchMenu = async () => {
    try {
      setLoading(true);
      setErrorMsg('');
      const data = await restaurantService.getMenu(accessToken);
      setMenu(data);
    } catch (err) {
      console.error(err);
      setErrorMsg('Failed to load restaurant menu.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (accessToken) {
      fetchMenu();
    }
  }, [accessToken]);

  // Handle Menu Filter and search queries
  useEffect(() => {
    let list = [...menu];

    if (activeCategory !== 'all') {
      list = list.filter(item => item.category === activeCategory);
    }

    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      list = list.filter(item => 
        item.itemName.toLowerCase().includes(q) || 
        item.description.toLowerCase().includes(q)
      );
    }

    setFilteredMenu(list);
  }, [menu, activeCategory, searchQuery]);

  // Cart operations
  const handleAddToCart = (item) => {
    const existing = cart.find(c => c.itemId === item.itemId);
    if (existing) {
      setCart(cart.map(c => c.itemId === item.itemId ? { ...c, quantity: c.quantity + 1 } : c));
    } else {
      setCart([...cart, { itemId: item.itemId, itemName: item.itemName, price: item.price, quantity: 1 }]);
    }
    setCartOpen(true);
  };

  const handleUpdateQuantity = (itemId, qty) => {
    if (qty <= 0) {
      handleRemoveItem(itemId);
    } else {
      setCart(cart.map(c => c.itemId === itemId ? { ...c, quantity: qty } : c));
    }
  };

  const handleRemoveItem = (itemId) => {
    setCart(cart.filter(c => c.itemId !== itemId));
  };

  const handleCheckout = () => {
    navigate('/customer/restaurant/confirm', { state: { cartItems: cart } });
  };

  const categories = [
    { name: 'Full Menu', value: 'all' },
    { name: 'Breakfast', value: 'Breakfast' },
    { name: 'Starters', value: 'Starters' },
    { name: 'Main Course', value: 'Main Course' },
    { name: 'Desserts', value: 'Desserts' },
    { name: 'Beverages', value: 'Beverages' }
  ];

  return (
    <div className="min-h-screen bg-navy-950 text-slate-100 flex flex-col font-sans overflow-x-hidden relative">
      <CustomerNavbar />

      <main className="flex-grow p-6 md:p-8 space-y-8 max-w-7xl mx-auto w-full">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-serif text-white tracking-wide">Fine Dining Room Service</h1>
            <p className="text-xs text-slate-400 font-light">Order gourmet delicacies and signature mocktails directly to your suite.</p>
          </div>
          {/* Cart toggle for mobile */}
          <button
            onClick={() => setCartOpen(!cartOpen)}
            className="md:hidden relative p-3 rounded-full bg-white/5 border border-white/5 text-slate-200 hover:text-white"
          >
            <ShoppingBag className="h-5 w-5" />
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-gold-500 text-navy-950 font-bold font-mono text-[9px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-navy-950">
                {cart.reduce((sum, c) => sum + c.quantity, 0)}
              </span>
            )}
          </button>
        </div>

        {errorMsg && (
          <div className="bg-rose-500/10 border border-rose-500/20 p-4 rounded-xl text-center text-xs font-semibold text-rose-400">
            {errorMsg}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
          {/* Menu Catalog list */}
          <div className="lg:col-span-3 space-y-6">
            {/* Filter and Search controls */}
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-stretch sm:items-center">
              <div className="flex flex-wrap gap-2 text-[10px] font-bold uppercase tracking-wider">
                {categories.map(cat => (
                  <button
                    key={cat.value}
                    onClick={() => setActiveCategory(cat.value)}
                    className={`px-3.5 py-2 rounded-xl border transition-all duration-300 ${
                      activeCategory === cat.value
                        ? 'bg-gold-500/15 text-gold-400 border-gold-500/40 font-extrabold'
                        : 'bg-white/5 border-white/5 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>

              {/* Search bar input */}
              <div className="relative">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search gourmet dishes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-navy-900 border border-white/10 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-200 focus:outline-none focus:border-gold-500 transition-colors"
                />
              </div>
            </div>

            {loading ? (
              <div className="flex flex-col justify-center items-center py-32 space-y-4">
                <Loader2 className="h-10 w-10 text-gold-500 animate-spin" />
                <p className="text-xs text-gold-500 font-serif tracking-widest uppercase">Preparing Dining Menu...</p>
              </div>
            ) : filteredMenu.length === 0 ? (
              <div className="text-center py-20 text-xs text-slate-500 border border-dashed border-white/10 rounded-2xl">
                No matching dishes found.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredMenu.map(item => (
                  <FoodCard
                    key={item.itemId}
                    item={item}
                    mode="order"
                    onAddToCart={handleAddToCart}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Desktop static Cart display */}
          <div className="hidden lg:block lg:col-span-1 border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
            <Cart
              items={cart}
              onUpdateQuantity={handleUpdateQuantity}
              onRemoveItem={handleRemoveItem}
              onCheckout={handleCheckout}
            />
          </div>
        </div>
      </main>

      {/* Mobile Drawer Slide-over Cart */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 bg-navy-950/60 backdrop-blur-sm lg:hidden flex justify-end">
          <div className="w-80 h-full animate-slide-left border-l border-white/10">
            <Cart
              items={cart}
              onUpdateQuantity={handleUpdateQuantity}
              onRemoveItem={handleRemoveItem}
              onCheckout={handleCheckout}
              onClose={() => setCartOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
