import React from 'react';
import { useParams } from 'react-router-dom';
import { ClipboardList, CheckCircle2, BedDouble, AlertTriangle, WashingMachine } from 'lucide-react';
import { useSimulation } from '../../context/SimulationContext';

export default function HousekeepingPortal() {
  const { subpage } = useParams();
  const { rooms, updateRoomStatus, addNotification } = useSimulation();

  const dirtyRooms = rooms.filter(r => r.status === 'Dirty');
  const cleanRooms = rooms.filter(r => r.status === 'Available');

  // Action: Finish cleaning
  const handleCleanComplete = (roomId) => {
    updateRoomStatus(roomId, 'Available');
    addNotification('Clean Complete', `Suite ${roomId} has been declared Available for checkout.`, 'success');
  };

  // Tab: Dashboard (Default)
  const renderDashboard = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="glass-card p-6 rounded-xl border border-white/5 space-y-2">
          <AlertTriangle className="h-5 w-5 text-amber-400" />
          <h3 className="text-xs text-slate-500 uppercase tracking-widest">Dirty Suites</h3>
          <p className="text-2xl font-serif font-bold text-white">{dirtyRooms.length}</p>
          <p className="text-[10px] text-slate-400">Needs cleanup attention</p>
        </div>
        <div className="glass-card p-6 rounded-xl border border-white/5 space-y-2">
          <CheckCircle2 className="h-5 w-5 text-emerald-400" />
          <h3 className="text-xs text-slate-500 uppercase tracking-widest">Clean & Ready</h3>
          <p className="text-2xl font-serif font-bold text-white">{cleanRooms.length}</p>
          <p className="text-[10px] text-slate-400">Available for arrivals</p>
        </div>
        <div className="glass-card p-6 rounded-xl border border-white/5 space-y-2">
          <WashingMachine className="h-5 w-5 text-gold-500" />
          <h3 className="text-xs text-slate-500 uppercase tracking-widest">Linen Loads</h3>
          <p className="text-2xl font-serif font-bold text-white">14</p>
          <p className="text-[10px] text-slate-400">In laundry cycle</p>
        </div>
      </div>

      <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-4">
        <h3 className="text-sm font-serif font-bold text-slate-300 border-b border-white/5 pb-2">Active Dirty Rooms</h3>
        {dirtyRooms.length === 0 ? (
          <p className="text-xs text-slate-500 py-4 text-center">No dirty rooms. All suites are clean!</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {dirtyRooms.map((room) => (
              <div key={room.id} className="p-4 bg-white/[0.01] border border-white/5 rounded-xl flex justify-between items-center">
                <div>
                  <span className="text-[10px] text-slate-500 font-mono">Suite {room.id}</span>
                  <p className="text-xs font-semibold text-white">{room.type}</p>
                </div>
                <button
                  onClick={() => handleCleanComplete(room.id)}
                  className="py-1 px-2.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded text-[10px] font-bold uppercase hover:bg-emerald-500/20"
                >
                  Mark Clean
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  // Tab: Assigned Rooms
  const renderAssigned = () => (
    <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-6">
      <div className="border-b border-white/10 pb-4">
        <h3 className="text-lg font-serif text-white flex items-center gap-2">
          <ClipboardList className="h-5 w-5 text-gold-500" />
          <span>Assigned Cleanup Schedule</span>
        </h3>
        <p className="text-xs text-slate-400 font-light mt-1">Linen swapping and mini bar restocking lists.</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/10 text-[10px] text-slate-500 uppercase tracking-wider font-bold">
              <th className="py-2">Suite Code</th>
              <th className="py-2">Type</th>
              <th className="py-2">Task Scope</th>
              <th className="py-2">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 text-xs text-slate-300">
            {dirtyRooms.map((room) => (
              <tr key={room.id}>
                <td className="py-3 font-semibold text-white">Suite {room.id}</td>
                <td className="py-3 text-slate-400">{room.type}</td>
                <td className="py-3">Deep clean, change duvet sheets, restock mini-bar</td>
                <td className="py-3">
                  <span className="px-2 py-0.5 rounded text-[8px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    Dirty
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  // Tab: Cleaning Status Grid
  const renderStatus = () => (
    <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-6">
      <div className="border-b border-white/10 pb-4 flex justify-between items-center">
        <div>
          <h3 className="text-lg font-serif text-white flex items-center gap-2">
            <BedDouble className="h-5 w-5 text-gold-500" />
            <span>Suite Cleaning Status</span>
          </h3>
          <p className="text-xs text-slate-400 font-light mt-1">Audit status of all lodging suites.</p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {rooms.map((room) => (
          <div key={room.id} className="p-4 bg-white/[0.01] border border-white/5 rounded-xl space-y-3 flex flex-col justify-between">
            <div>
              <span className="text-[9px] text-slate-500 font-mono">Suite {room.id}</span>
              <p className="text-xs font-semibold text-white truncate">{room.type}</p>
            </div>
            <div className="space-y-2">
              <span className={`inline-block text-[8px] font-extrabold uppercase px-1.5 py-0.5 rounded ${
                room.status === 'Available' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                room.status === 'Occupied' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' :
                'bg-amber-500/10 text-amber-400 border border-amber-500/20'
              }`}>
                {room.status}
              </span>
              {room.status === 'Dirty' && (
                <button
                  onClick={() => handleCleanComplete(room.id)}
                  className="w-full text-center py-1 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 rounded text-[9px] font-bold uppercase transition"
                >
                  Mark Clean
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // Tab: Laundry Control
  const renderLaundry = () => (
    <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-6">
      <div className="border-b border-white/10 pb-4">
        <h3 className="text-lg font-serif text-white flex items-center gap-2">
          <WashingMachine className="h-5 w-5 text-gold-500" />
          <span>Laundry & Linen Supply</span>
        </h3>
        <p className="text-xs text-slate-400 font-light mt-1">Monitor bedsheet, towel, and uniform laundry cycles.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2">
        <div className="bg-white/[0.02] border border-white/5 p-4 rounded-xl space-y-1">
          <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">King Bed Sheets</span>
          <p className="text-xl font-bold text-white">45 Clean / 12 In Laundry</p>
        </div>
        <div className="bg-white/[0.02] border border-white/5 p-4 rounded-xl space-y-1">
          <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Luxury Bath Towels</span>
          <p className="text-xl font-bold text-white">85 Clean / 28 In Laundry</p>
        </div>
        <div className="bg-white/[0.02] border border-white/5 p-4 rounded-xl space-y-1">
          <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Staff Uniforms</span>
          <p className="text-xl font-bold text-white">32 Clean / 4 In Laundry</p>
        </div>
      </div>
    </div>
  );

  const getSubpageContent = () => {
    switch (subpage) {
      case 'rooms': return renderAssigned();
      case 'status': return renderStatus();
      case 'laundry': return renderLaundry();
      default: return renderDashboard();
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-serif text-white tracking-wide capitalize">
          {subpage ? `Housekeeping: ${subpage}` : 'Housekeeping Command'}
        </h1>
        <p className="text-xs text-slate-400 font-light mt-1">Manage cleaning assignments, room laundry cycles, and suite readiness.</p>
      </div>

      {getSubpageContent()}
    </div>
  );
}
