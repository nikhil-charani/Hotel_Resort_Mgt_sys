import React, { useState } from 'react';
import { Contact, UserPlus, DollarSign } from 'lucide-react';
import { useSimulation } from '../../context/SimulationContext';

export default function AdminEmployeeManagement() {
  const { employees, addEmployee } = useSimulation();
  const [form, setForm] = useState({ name: '', email: '', role: 'housekeeping', department: 'Housekeeping', salary: '' });
  const [success, setSuccess] = useState(false);

  const handleAdd = (e) => {
    e.preventDefault();
    addEmployee(form);
    setForm({ name: '', email: '', role: 'housekeeping', department: 'Housekeeping', salary: '' });
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  const getRoleBadge = (role) => {
    switch (role) {
      case 'admin': return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
      case 'manager': return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      case 'receptionist': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      default: return 'bg-gold-500/10 text-gold-400 border-gold-500/20';
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in">
      {/* Left Column: Staff Directory */}
      <div className="lg:col-span-2 glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 space-y-6">
        <div className="border-b border-white/10 pb-4">
          <h2 className="text-2xl font-serif text-white flex items-center gap-2">
            <Contact className="h-6 w-6 text-gold-500" />
            <span>Staff Directory</span>
          </h2>
          <p className="text-xs text-slate-400 font-light mt-1">Review corporate departments, active status indicators, and payroll summaries.</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-[10px] text-slate-500 uppercase tracking-wider font-bold">
                <th className="py-3">Staff Member</th>
                <th className="py-3">Role</th>
                <th className="py-3">Department</th>
                <th className="py-3">Monthly Wage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-xs text-slate-300">
              {employees.map((emp) => (
                <tr key={emp.id} className="hover:bg-white/[0.02]">
                  <td className="py-4">
                    <p className="font-semibold text-white">{emp.name}</p>
                    <p className="text-[10px] text-slate-500">{emp.email}</p>
                  </td>
                  <td className="py-4">
                    <span className={`px-2 py-0.5 text-[9px] font-extrabold uppercase border rounded tracking-wider ${getRoleBadge(emp.role)}`}>
                      {emp.role}
                    </span>
                  </td>
                  <td className="py-4 text-slate-400">{emp.department}</td>
                  <td className="py-4 text-gold-300 font-bold">${emp.salary}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Right Column: Register Worker Form */}
      <div className="lg:col-span-1">
        <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 shadow-2xl space-y-6">
          <div className="border-b border-white/10 pb-4">
            <h3 className="text-xl font-serif text-gold-300 flex items-center gap-2">
              <UserPlus className="h-5 w-5 text-gold-500" />
              <span>Register Worker</span>
            </h3>
            <p className="text-[10px] text-slate-400 mt-1">Add staff and set details.</p>
          </div>

          {success && (
            <div className="bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-xl text-center text-xs font-semibold text-emerald-400">
              Employee Directory Appended
            </div>
          )}

          <form onSubmit={handleAdd} className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold text-gold-400 uppercase tracking-widest mb-1.5">Full Name</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Jane Doe"
                className="glass-input w-full text-xs"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-gold-400 uppercase tracking-widest mb-1.5">Email Address</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="jane@grandsierraresort.com"
                className="glass-input w-full text-xs"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-gold-400 uppercase tracking-widest mb-1.5">System Role</label>
                <select
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  className="glass-input w-full text-xs"
                >
                  <option value="housekeeping">Housekeeping</option>
                  <option value="maintenance">Maintenance</option>
                  <option value="receptionist">Receptionist</option>
                  <option value="restaurant">Chef / F&B</option>
                  <option value="manager">Manager</option>
                  <option value="admin">Admin</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gold-400 uppercase tracking-widest mb-1.5">Department</label>
                <input
                  type="text"
                  required
                  value={form.department}
                  onChange={(e) => setForm({ ...form, department: e.target.value })}
                  className="glass-input w-full text-xs"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-gold-400 uppercase tracking-widest mb-1.5 flex items-center gap-1">
                <DollarSign className="h-3.5 w-3.5 text-gold-500" /> Monthly Base Wage
              </label>
              <input
                type="number"
                required
                value={form.salary}
                onChange={(e) => setForm({ ...form, salary: e.target.value })}
                placeholder="4200"
                className="glass-input w-full text-xs"
              />
            </div>

            <button
              type="submit"
              className="w-full golden-solid-btn py-3 font-bold uppercase tracking-wider text-xs"
            >
              Add Staff Record
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
