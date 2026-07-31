import React, { useState } from 'react';
import { Settings, ShieldAlert } from 'lucide-react';
import { useSimulation } from '../../context/SimulationContext';

export default function AdminSettings() {
  const { addNotification } = useSimulation();
  const [resortName, setResortName] = useState('Grand Sierra Resort');
  const [taxRate, setTaxRate] = useState(12);
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    addNotification('Settings Modified', 'Resort configuration parameters updated.', 'success');
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 space-y-6 max-w-2xl mx-auto animate-fade-in">
      <div className="border-b border-white/10 pb-4 flex items-center space-x-2">
        <Settings className="h-6 w-6 text-gold-500" />
        <div>
          <h2 className="text-2xl font-serif text-white">System Config</h2>
          <p className="text-xs text-slate-400 font-light">Modify global variables, tax rates, and hotel configurations.</p>
        </div>
      </div>

      {saved && (
        <div className="bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-xl text-center text-xs font-semibold text-emerald-400">
          Configurations Saved Successfully
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-4">
        <div>
          <label className="block text-[10px] font-bold text-gold-400 uppercase tracking-widest mb-1.5">Resort Name</label>
          <input
            type="text"
            required
            value={resortName}
            onChange={(e) => setResortName(e.target.value)}
            className="glass-input w-full text-xs"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] font-bold text-gold-400 uppercase tracking-widest mb-1.5">Vat / Sales Tax (%)</label>
            <input
              type="number"
              required
              value={taxRate}
              onChange={(e) => setTaxRate(Number(e.target.value))}
              className="glass-input w-full text-xs"
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-gold-400 uppercase tracking-widest mb-1.5">Currency Display</label>
            <select className="glass-input w-full text-xs">
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="w-full golden-solid-btn py-3 font-bold uppercase tracking-wider text-xs"
        >
          Save Configurations
        </button>
      </form>
    </div>
  );
}
