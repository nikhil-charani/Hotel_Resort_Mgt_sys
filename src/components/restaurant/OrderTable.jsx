import React, { useState, useEffect } from 'react';
import OrderCard from './OrderCard';

export default function OrderTable({ orders = [], onUpdateStatus }) {
  const [activeTab, setActiveTab] = useState('active');
  const [filteredList, setFilteredList] = useState([]);

  useEffect(() => {
    let list = [...orders];

    if (activeTab === 'active') {
      list = orders.filter(o => o.orderStatus === 'Pending' || o.orderStatus === 'Preparing' || o.orderStatus === 'Ready');
    } else if (activeTab === 'delivered') {
      list = orders.filter(o => o.orderStatus === 'Delivered');
    } else if (activeTab === 'cancelled') {
      list = orders.filter(o => o.orderStatus === 'Cancelled');
    }

    setFilteredList(list);
  }, [orders, activeTab]);

  const tabs = [
    { name: 'Active Orders Queue', value: 'active' },
    { name: 'Completed & Delivered', value: 'delivered' },
    { name: 'Cancelled Orders', value: 'cancelled' }
  ];

  return (
    <div className="space-y-6">
      {/* Tabs */}
      <div className="flex border-b border-white/10 space-x-6 text-[10px] font-bold uppercase tracking-wider overflow-x-auto no-scrollbar">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setActiveTab(tab.value)}
            className={`pb-3.5 border-b-2 whitespace-nowrap transition-all duration-300 ${
              activeTab === tab.value
                ? 'border-gold-500 text-gold-400 font-extrabold'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            {tab.name}
          </button>
        ))}
      </div>

      {/* Grid List */}
      {filteredList.length === 0 ? (
        <div className="text-center py-20 text-xs text-slate-500 font-light border border-dashed border-white/10 rounded-2xl">
          No food orders logged under this classification.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredList.map((order) => (
            <OrderCard
              key={order.orderId}
              order={order}
              onUpdateStatus={onUpdateStatus}
            />
          ))}
        </div>
      )}
    </div>
  );
}
