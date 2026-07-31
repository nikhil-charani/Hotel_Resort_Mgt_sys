import React from 'react';
import { BedDouble, Plus, ToggleLeft } from 'lucide-react';
import { useSimulation } from '../../context/SimulationContext';

export default function AdminRoomManagement() {
  const { rooms, updateRoomStatus } = useSimulation();

  const getStatusColor = (status) => {
    switch (status) {
      case 'Occupied': return 'text-rose-400 bg-rose-500/10 border-rose-500/20';
      case 'Dirty': return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
      case 'Maintenance': return 'text-slate-400 bg-slate-500/10 border-slate-500/20';
      default: return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
    }
  };

  return (
    <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/10 pb-4">
        <div>
          <h2 className="text-2xl font-serif text-white flex items-center gap-2">
            <BedDouble className="h-6 w-6 text-gold-500" />
            <span>Room Management</span>
          </h2>
          <p className="text-xs text-slate-400 font-light mt-1">Configure room rates, views, layout groupings, and active status levels.</p>
        </div>
        <button className="golden-solid-btn py-2 flex items-center gap-1.5 text-xs">
          <Plus className="h-4 w-4" />
          <span>Add New Room</span>
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/10 text-[10px] text-slate-500 uppercase tracking-wider font-bold">
              <th className="py-3">Room Code</th>
              <th className="py-3">Suite Type</th>
              <th className="py-3">Scenery View</th>
              <th className="py-3">Daily Rate</th>
              <th className="py-3">Current Status</th>
              <th className="py-3 text-right">Quick Change Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 text-xs text-slate-300">
            {rooms.map((room) => (
              <tr key={room.id} className="hover:bg-white/[0.02]">
                <td className="py-4 font-mono font-semibold text-white">Suite {room.id}</td>
                <td className="py-4">{room.type}</td>
                <td className="py-4">{room.view}</td>
                <td className="py-4 text-gold-400 font-bold">${room.price}</td>
                <td className="py-4">
                  <span className={`px-2.5 py-0.5 rounded text-[9px] font-extrabold uppercase border ${getStatusColor(room.status)}`}>
                    {room.status}
                  </span>
                </td>
                <td className="py-4 text-right">
                  <select
                    value={room.status}
                    onChange={(e) => updateRoomStatus(room.id, e.target.value)}
                    className="bg-navy-900 border border-white/10 text-slate-200 text-xs px-2.5 py-1.5 rounded-lg focus:outline-none focus:border-gold-500/80 cursor-pointer"
                  >
                    <option value="Available">Available</option>
                    <option value="Occupied">Occupied</option>
                    <option value="Dirty">Dirty</option>
                    <option value="Maintenance">Maintenance</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
