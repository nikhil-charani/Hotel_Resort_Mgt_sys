import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Utensils, BookOpen, Clock, CheckCircle2, DollarSign } from 'lucide-react';
import { useSimulation } from '../../context/SimulationContext';

export default function RestaurantPortal() {
  const { subpage } = useParams();
  const { restaurantOrders, updateRestaurantOrderStatus, addNotification } = useSimulation();

  // Tab: Dashboard (Stats)
  const renderDashboard = () => {
    const activeOrders = restaurantOrders.filter(o => o.status === 'Preparing').length;
    const servedOrders = restaurantOrders.filter(o => o.status === 'Served').length;
    const totalSales = restaurantOrders.reduce((sum, o) => sum + o.total, 0);

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="glass-card p-6 rounded-xl border border-white/5 space-y-2">
            <Clock className="h-5 w-5 text-gold-500" />
            <h3 className="text-xs text-slate-500 uppercase tracking-widest">Active Kitchen Tickets</h3>
            <p className="text-2xl font-serif font-bold text-white">{activeOrders}</p>
          </div>
          <div className="glass-card p-6 rounded-xl border border-white/5 space-y-2">
            <CheckCircle2 className="h-5 w-5 text-gold-500" />
            <h3 className="text-xs text-slate-500 uppercase tracking-widest">Served Dining Tables</h3>
            <p className="text-2xl font-serif font-bold text-white">{servedOrders}</p>
          </div>
          <div className="glass-card p-6 rounded-xl border border-white/5 space-y-2">
            <DollarSign className="h-5 w-5 text-gold-500" />
            <h3 className="text-xs text-slate-500 uppercase tracking-widest">Gourmet Sales</h3>
            <p className="text-2xl font-serif font-bold text-white">${totalSales}</p>
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-4">
          <h3 className="text-sm font-serif font-bold text-slate-300 border-b border-white/5 pb-2">Active Kitchen Tickets</h3>
          {restaurantOrders.filter(o => o.status === 'Preparing').length === 0 ? (
            <p className="text-xs text-slate-500 py-4 text-center">No active kitchen orders. Everything has been served!</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {restaurantOrders.filter(o => o.status === 'Preparing').map((ord) => (
                <div key={ord.id} className="p-4 bg-white/[0.01] border border-white/5 rounded-xl space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-slate-500 font-mono">{ord.id}</span>
                    <span className="text-xs text-gold-400 font-bold">{ord.tableNumber}</span>
                  </div>
                  <div className="space-y-1">
                    {ord.items.map((it, idx) => (
                      <p key={idx} className="text-xs text-white">
                        {it.qty}x {it.name}
                      </p>
                    ))}
                  </div>
                  <button
                    onClick={() => updateRestaurantOrderStatus(ord.id, 'Served')}
                    className="w-full text-center py-1.5 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 rounded text-[9px] font-bold uppercase transition"
                  >
                    Mark Served
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  // Tab: Menu Builder
  const renderMenu = () => (
    <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-6">
      <div className="border-b border-white/10 pb-4">
        <h3 className="text-lg font-serif text-white flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-gold-500" />
          <span>F&B Menu Catalog</span>
        </h3>
        <p className="text-xs text-slate-400 font-light mt-1">Review active menu options, pricing details, and ingredients.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-4 bg-white/[0.01] border border-white/5 rounded-xl space-y-1">
          <h4 className="text-sm font-semibold text-white">Dry Aged Ribeye</h4>
          <p className="text-xs text-slate-400 font-light">Price: $55. Restocked daily.</p>
        </div>
        <div className="p-4 bg-white/[0.01] border border-white/5 rounded-xl space-y-1">
          <h4 className="text-sm font-semibold text-white">Grilled Lobster Tail</h4>
          <p className="text-xs text-slate-400 font-light">Price: $45. Fresh caught daily.</p>
        </div>
      </div>
    </div>
  );

  // Tab: Live Orders List
  const renderOrders = () => (
    <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-6">
      <div className="border-b border-white/10 pb-4">
        <h3 className="text-lg font-serif text-white flex items-center gap-2">
          <Utensils className="h-5 w-5 text-gold-500" />
          <span>All Kitchen Tickets</span>
        </h3>
        <p className="text-xs text-slate-400 font-light mt-1">Logs of all restaurant tables and room service orders.</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/10 text-[10px] text-slate-500 uppercase tracking-wider font-bold">
              <th className="py-2">Ticket ID</th>
              <th className="py-2">Table / Room</th>
              <th className="py-2">Summary</th>
              <th className="py-2 font-bold">Total</th>
              <th className="py-2 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 text-xs text-slate-300">
            {restaurantOrders.map((ord) => (
              <tr key={ord.id}>
                <td className="py-3 font-mono">{ord.id}</td>
                <td className="py-3 font-semibold text-white">{ord.tableNumber}</td>
                <td className="py-3 truncate max-w-[150px]">
                  {ord.items.map(i => `${i.qty}x ${i.name}`).join(', ')}
                </td>
                <td className="py-3 text-gold-400 font-bold">${ord.total}</td>
                <td className="py-3 text-right">
                  {ord.status === 'Preparing' ? (
                    <button
                      onClick={() => updateRestaurantOrderStatus(ord.id, 'Served')}
                      className="py-1 px-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded text-[10px] font-bold uppercase hover:bg-emerald-500/20"
                    >
                      Mark Served
                    </button>
                  ) : (
                    <span className="text-[10px] text-slate-500 font-bold uppercase">{ord.status}</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  // Tab: Billing Calculator
  const renderBilling = () => (
    <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-6">
      <div className="border-b border-white/10 pb-4">
        <h3 className="text-lg font-serif text-white flex items-center gap-2">
          <DollarSign className="h-5 w-5 text-gold-500" />
          <span>F&B Invoice Records</span>
        </h3>
        <p className="text-xs text-slate-400 font-light mt-1">Review table settlement receipts.</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/10 text-[10px] text-slate-500 uppercase tracking-wider font-bold">
              <th className="py-2">Receipt ID</th>
              <th className="py-2">Location</th>
              <th className="py-2">Total Amount</th>
              <th className="py-2">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 text-xs text-slate-300">
            {restaurantOrders.map((o) => (
              <tr key={o.id}>
                <td className="py-3 font-mono">RCP-{o.id.split('-')[1]}</td>
                <td className="py-3 font-semibold text-white">{o.tableNumber}</td>
                <td className="py-3 text-gold-400 font-bold">${o.total}</td>
                <td className="py-3 font-semibold text-slate-400 uppercase text-[10px]">
                  {o.status === 'Delivered' || o.status === 'Served' ? 'BILLED' : 'PENDING'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const getSubpageContent = () => {
    switch (subpage) {
      case 'menu': return renderMenu();
      case 'orders': return renderOrders();
      case 'billing': return renderBilling();
      default: return renderDashboard();
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-serif text-white tracking-wide capitalize">
          {subpage ? `Restaurant: ${subpage}` : 'Restaurant Command'}
        </h1>
        <p className="text-xs text-slate-400 font-light mt-1">Manage kitchen order tickets, check menus, and dining table settlements.</p>
      </div>

      {getSubpageContent()}
    </div>
  );
}
