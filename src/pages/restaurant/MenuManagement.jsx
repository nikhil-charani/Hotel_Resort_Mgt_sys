import React, { useState, useEffect } from 'react';
import useAuth from '../../hooks/useAuth';
import { restaurantService } from '../../services/restaurantService';
import RestaurantNavbar from '../../components/restaurant/RestaurantNavbar';
import RestaurantSidebar from '../../components/restaurant/RestaurantSidebar';
import FoodCard from '../../components/restaurant/FoodCard';
import { Loader2, Plus, X } from 'lucide-react';

export default function MenuManagement() {
  const { accessToken } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Modal forms
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null); // null if adding
  const [formData, setFormData] = useState({
    itemName: '',
    category: 'Breakfast',
    price: '',
    description: '',
    image: '',
    ingredients: ''
  });

  const fetchMenu = async () => {
    try {
      setLoading(true);
      setErrorMsg('');
      const data = await restaurantService.getMenu(accessToken);
      setMenu(data);
    } catch (err) {
      console.error(err);
      setErrorMsg('Failed to load menu catalog database.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (accessToken) {
      fetchMenu();
    }
  }, [accessToken]);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const handleOpenAdd = () => {
    setEditingItem(null);
    setFormData({
      itemName: '',
      category: 'Breakfast',
      price: '',
      description: '',
      image: '',
      ingredients: ''
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (item) => {
    setEditingItem(item);
    setFormData({
      itemName: item.itemName,
      category: item.category,
      price: item.price,
      description: item.description,
      image: item.image,
      ingredients: (item.ingredients || []).join(', ')
    });
    setModalOpen(true);
  };

  const handleDelete = async (itemId) => {
    if (!window.confirm('Are you sure you want to remove this gourmet dish?')) return;
    try {
      setErrorMsg('');
      setSuccessMsg('');
      await restaurantService.deleteMenuItem(itemId, accessToken);
      setSuccessMsg('Gourmet dish removed from menu successfully.');
      setMenu(menu.filter(item => item.itemId !== itemId));
    } catch (err) {
      console.error(err);
      setErrorMsg('Failed to delete menu item.');
    }
  };

  const handleToggleAvailability = async (itemId, available) => {
    try {
      setErrorMsg('');
      const updated = await restaurantService.updateMenuItem(itemId, { availability: available }, accessToken);
      setMenu(menu.map(item => item.itemId === itemId ? updated : item));
    } catch (err) {
      console.error(err);
      setErrorMsg('Failed to toggle food availability.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setErrorMsg('');
      setSuccessMsg('');

      const parsedIngredients = formData.ingredients
        ? formData.ingredients.split(',').map(s => s.trim()).filter(Boolean)
        : [];

      const submission = {
        itemName: formData.itemName,
        category: formData.category,
        price: Number(formData.price),
        description: formData.description,
        image: formData.image,
        ingredients: parsedIngredients
      };

      if (editingItem) {
        const updated = await restaurantService.updateMenuItem(editingItem.itemId, submission, accessToken);
        setMenu(menu.map(item => item.itemId === editingItem.itemId ? updated : item));
        setSuccessMsg('Menu item updated successfully.');
      } else {
        const created = await restaurantService.addMenuItem(submission, accessToken);
        setMenu([...menu, created]);
        setSuccessMsg('New gourmet dish added successfully.');
      }

      setModalOpen(false);
    } catch (err) {
      console.error(err);
      setErrorMsg('Failed to save menu changes.');
    }
  };

  return (
    <div className="min-h-screen bg-navy-950 text-slate-100 flex font-sans overflow-x-hidden">
      <RestaurantSidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />

      <div className="flex-1 flex flex-col md:pl-64 min-h-screen transition-all duration-300">
        <RestaurantNavbar toggleSidebar={toggleSidebar} />

        <main className="flex-grow p-6 md:p-8 space-y-8 overflow-y-auto">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="space-y-1">
              <h1 className="text-2xl sm:text-3xl font-serif text-white tracking-wide">Menu Catalog</h1>
              <p className="text-xs text-slate-400 font-light">Inspect, update, and manage availability of dishes for guest room-service.</p>
            </div>
            <button
              onClick={handleOpenAdd}
              className="flex items-center space-x-2 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-navy-950 font-extrabold text-[10px] uppercase tracking-widest px-4 py-2.5 rounded-xl transition-all duration-300 shadow-lg shadow-gold-500/10 focus:outline-none"
            >
              <Plus className="h-4 w-4" />
              <span>Add Dish</span>
            </button>
          </div>

          {errorMsg && (
            <div className="bg-rose-500/10 border border-rose-500/20 p-4 rounded-xl text-center text-xs font-semibold text-rose-400">
              {errorMsg}
            </div>
          )}

          {successMsg && (
            <div className="bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-xl text-center text-xs font-semibold text-emerald-400">
              {successMsg}
            </div>
          )}

          {loading ? (
            <div className="flex flex-col justify-center items-center py-32 space-y-4">
              <Loader2 className="h-10 w-10 text-gold-500 animate-spin" />
              <p className="text-xs text-gold-500 font-serif tracking-widest uppercase">Fetching Menu Catalog...</p>
            </div>
          ) : menu.length === 0 ? (
            <div className="text-center py-20 text-xs text-slate-500 border border-dashed border-white/10 rounded-2xl">
              No menu items created. Click "Add Dish" to seed.
            </div>
          ) : (
            /* Menu Card grid */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {menu.map((item) => (
                <FoodCard
                  key={item.itemId}
                  item={item}
                  mode="manage"
                  onEdit={handleOpenEdit}
                  onDelete={handleDelete}
                  onToggleAvailability={handleToggleAvailability}
                />
              ))}
            </div>
          )}

          {/* Add/Edit Modal */}
          {modalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/80 backdrop-blur-sm">
              <div className="glass-panel w-full max-w-lg rounded-2xl border border-white/10 bg-navy-900 overflow-hidden relative p-6 space-y-6">
                <button
                  onClick={() => setModalOpen(false)}
                  className="absolute top-4 right-4 p-1 rounded hover:bg-white/5 text-slate-400 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>

                <h3 className="font-serif text-md font-bold text-white uppercase tracking-wider border-b border-white/5 pb-2">
                  {editingItem ? 'Edit Gourmet Dish' : 'Add Gourmet Dish'}
                </h3>

                <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                  {/* Item Name */}
                  <div className="space-y-1">
                    <label className="text-slate-400 uppercase font-bold tracking-wider">Item Name</label>
                    <input
                      type="text"
                      required
                      value={formData.itemName}
                      onChange={(e) => setFormData({ ...formData, itemName: e.target.value })}
                      placeholder="e.g. Lobster Thermidor"
                      className="w-full bg-navy-950 border border-white/10 rounded-xl px-4 py-2.5 text-slate-200 focus:outline-none focus:border-gold-500"
                    />
                  </div>

                  {/* Category & Price */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-slate-400 uppercase font-bold tracking-wider">Category</label>
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="w-full bg-navy-950 border border-white/10 rounded-xl px-4 py-2.5 text-slate-200 focus:outline-none focus:border-gold-500"
                      >
                        {['Breakfast', 'Starters', 'Main Course', 'Desserts', 'Beverages'].map(cat => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-slate-400 uppercase font-bold tracking-wider">Price ($)</label>
                      <input
                        type="number"
                        required
                        min="1"
                        value={formData.price}
                        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                        placeholder="e.g. 45"
                        className="w-full bg-navy-950 border border-white/10 rounded-xl px-4 py-2.5 text-slate-200 focus:outline-none focus:border-gold-500"
                      />
                    </div>
                  </div>

                  {/* Description */}
                  <div className="space-y-1">
                    <label className="text-slate-400 uppercase font-bold tracking-wider">Description</label>
                    <textarea
                      required
                      rows="3"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="Gourmet description of flavours and presentation..."
                      className="w-full bg-navy-950 border border-white/10 rounded-xl px-4 py-2.5 text-slate-200 focus:outline-none focus:border-gold-500"
                    ></textarea>
                  </div>

                  {/* Image Link */}
                  <div className="space-y-1">
                    <label className="text-slate-400 uppercase font-bold tracking-wider">Image URL (Optional)</label>
                    <input
                      type="url"
                      value={formData.image}
                      onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                      placeholder="https://unsplash.com/..."
                      className="w-full bg-navy-950 border border-white/10 rounded-xl px-4 py-2.5 text-slate-200 focus:outline-none focus:border-gold-500"
                    />
                  </div>

                  {/* Ingredients */}
                  <div className="space-y-1">
                    <label className="text-slate-400 uppercase font-bold tracking-wider">Ingredients (Comma-separated)</label>
                    <input
                      type="text"
                      value={formData.ingredients}
                      onChange={(e) => setFormData({ ...formData, ingredients: e.target.value })}
                      placeholder="e.g. Lobster, Garlic, Cream, Parmigiano"
                      className="w-full bg-navy-950 border border-white/10 rounded-xl px-4 py-2.5 text-slate-200 focus:outline-none focus:border-gold-500"
                    />
                  </div>

                  {/* Submit CTA */}
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-navy-950 font-extrabold uppercase tracking-widest py-3.5 rounded-xl transition-all duration-300 mt-4"
                  >
                    {editingItem ? 'Save Item Changes' : 'Publish Menu Item'}
                  </button>
                </form>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
