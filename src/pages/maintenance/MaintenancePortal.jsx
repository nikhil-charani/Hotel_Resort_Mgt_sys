import React from 'react';
import { useParams } from 'react-router-dom';
import { Hammer, Wrench, ShieldAlert, CheckCircle2, Clock } from 'lucide-react';
import { useSimulation } from '../../context/SimulationContext';

export default function MaintenancePortal() {
  const { subpage } = useParams();
  const { serviceRequests, updateServiceRequest, addNotification } = useSimulation();

  const maintenanceRequests = serviceRequests.filter(sr => sr.type === 'Maintenance');
  const pendingTickets = maintenanceRequests.filter(r => r.status !== 'Completed');

  // Action: Complete ticket
  const handleResolveTicket = (ticketId) => {
    updateServiceRequest(ticketId, { status: 'Completed' });
    addNotification('Ticket Resolved', `Maintenance ticket ${ticketId} has been successfully completed.`, 'success');
  };

  const handleStartTicket = (ticketId) => {
    updateServiceRequest(ticketId, { status: 'In-Progress' });
  };

  // Tab: Dashboard (Default)
  const renderDashboard = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="glass-card p-6 rounded-xl border border-white/5 space-y-2">
          <ShieldAlert className="h-5 w-5 text-rose-400" />
          <h3 className="text-xs text-slate-500 uppercase tracking-widest">Open Maintenance Issues</h3>
          <p className="text-2xl font-serif font-bold text-white">{pendingTickets.length}</p>
          <p className="text-[10px] text-slate-400">Needs engineer dispatch</p>
        </div>
        <div className="glass-card p-6 rounded-xl border border-white/5 space-y-2">
          <Wrench className="h-5 w-5 text-gold-500" />
          <h3 className="text-xs text-slate-500 uppercase tracking-widest">Resort Infrastructure</h3>
          <p className="text-2xl font-serif font-bold text-white">98%</p>
          <p className="text-[10px] text-slate-400">All systems operational</p>
        </div>
        <div className="glass-card p-6 rounded-xl border border-white/5 space-y-2">
          <CheckCircle2 className="h-5 w-5 text-emerald-400" />
          <h3 className="text-xs text-slate-500 uppercase tracking-widest">Tickets Resolved</h3>
          <p className="text-2xl font-serif font-bold text-white">
            {maintenanceRequests.filter(r => r.status === 'Completed').length}
          </p>
          <p className="text-[10px] text-slate-400">Completed this cycle</p>
        </div>
      </div>

      <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-4">
        <h3 className="text-sm font-serif font-bold text-slate-300 border-b border-white/5 pb-2">Active Engineering Workorders</h3>
        {pendingTickets.length === 0 ? (
          <p className="text-xs text-slate-500 py-4 text-center">No open workorders. All systems operational!</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pendingTickets.map((req) => (
              <div key={req.id} className="p-4 bg-white/[0.01] border border-white/5 rounded-xl space-y-3 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-slate-500 font-mono">{req.id}</span>
                    <span className={`px-2 py-0.5 rounded text-[8px] font-extrabold uppercase border ${
                      req.priority === 'High' ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' : 'bg-slate-500/10 text-slate-400 border-slate-500/20'
                    }`}>
                      {req.priority}
                    </span>
                  </div>
                  <h4 className="text-xs font-semibold text-white">Suite {req.roomNumber} - Repair</h4>
                  <p className="text-xs text-slate-400 font-light leading-relaxed">{req.description}</p>
                </div>
                <div className="flex gap-2">
                  {req.status === 'Pending' ? (
                    <button
                      onClick={() => handleStartTicket(req.id)}
                      className="flex-1 text-center py-1.5 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 rounded text-[9px] font-bold uppercase transition"
                    >
                      Start Repair
                    </button>
                  ) : (
                    <button
                      onClick={() => handleResolveTicket(req.id)}
                      className="flex-1 text-center py-1.5 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 rounded text-[9px] font-bold uppercase transition"
                    >
                      Complete Repair
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  // Tab: Service Requests List
  const renderRequestsList = () => (
    <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-6">
      <div className="border-b border-white/10 pb-4">
        <h3 className="text-lg font-serif text-white flex items-center gap-2">
          <Hammer className="h-5 w-5 text-gold-500" />
          <span>Engineering Workorders</span>
        </h3>
        <p className="text-xs text-slate-400 font-light mt-1">Full audit logs of room repairs and cooling unit service sheets.</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/10 text-[10px] text-slate-500 uppercase tracking-wider font-bold">
              <th className="py-2">Ticket ID</th>
              <th className="py-2">Suite</th>
              <th className="py-2">Work Scope</th>
              <th className="py-2">Priority</th>
              <th className="py-2">Status</th>
              <th className="py-2 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 text-xs text-slate-300">
            {maintenanceRequests.map((req) => (
              <tr key={req.id}>
                <td className="py-3 font-mono">{req.id}</td>
                <td className="py-3 font-semibold text-white">Suite {req.roomNumber}</td>
                <td className="py-3">{req.description}</td>
                <td className="py-3 font-bold uppercase text-gold-500 text-[10px]">{req.priority}</td>
                <td className="py-3">
                  <span className={`px-2 py-0.5 rounded text-[9px] font-extrabold uppercase border ${
                    req.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                  }`}>
                    {req.status}
                  </span>
                </td>
                <td className="py-3 text-right">
                  {req.status !== 'Completed' && (
                    <button
                      onClick={() => handleResolveTicket(req.id)}
                      className="py-1 px-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded text-[10px] font-bold uppercase hover:bg-emerald-500/20"
                    >
                      Resolve
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  // Tab: Equipment Inventory logs
  const renderEquipment = () => (
    <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-6">
      <div className="border-b border-white/10 pb-4">
        <h3 className="text-lg font-serif text-white flex items-center gap-2">
          <Wrench className="h-5 w-5 text-gold-500" />
          <span>Resort Plant Machinery</span>
        </h3>
        <p className="text-xs text-slate-400 font-light mt-1">Review operational log variables for backup power plants and water filters.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
        <div className="p-4 bg-white/[0.01] border border-white/5 rounded-xl space-y-2">
          <div className="flex justify-between items-center">
            <h4 className="text-sm font-semibold text-white">Chiller Plant A (HVAC)</h4>
            <span className="px-2 py-0.5 text-[8px] bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-bold uppercase rounded">ONLINE</span>
          </div>
          <p className="text-xs text-slate-400 font-light leading-relaxed">Compressor pressure: 120 PSI. Outflow temperature: 42°F. Health index: 95%.</p>
        </div>

        <div className="p-4 bg-white/[0.01] border border-white/5 rounded-xl space-y-2">
          <div className="flex justify-between items-center">
            <h4 className="text-sm font-semibold text-white">Main Pool Heater (Thermal)</h4>
            <span className="px-2 py-0.5 text-[8px] bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-bold uppercase rounded">ONLINE</span>
          </div>
          <p className="text-xs text-slate-400 font-light leading-relaxed">Water inlet: 64°F. Outlet flow: 82°F. Fuel reserve: 88%. Health index: 98%.</p>
        </div>
      </div>
    </div>
  );

  const getSubpageContent = () => {
    switch (subpage) {
      case 'requests': return renderRequestsList();
      case 'equipment': return renderEquipment();
      default: return renderDashboard();
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-serif text-white tracking-wide capitalize">
          {subpage ? `Maintenance: ${subpage}` : 'Facilities Maintenance Command'}
        </h1>
        <p className="text-xs text-slate-400 font-light mt-1">Oversee resort utility plants, machinery log sheets, and pending room repairs.</p>
      </div>

      {getSubpageContent()}
    </div>
  );
}
