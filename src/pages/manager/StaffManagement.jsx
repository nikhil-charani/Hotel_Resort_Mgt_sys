import React, { useState, useEffect } from 'react';
import useAuth from '../../hooks/useAuth';
import { managerService } from '../../services/managerService';
import ManagerNavbar from '../../components/manager/ManagerNavbar';
import ManagerSidebar from '../../components/manager/ManagerSidebar';
import StaffCard from '../../components/manager/StaffCard';
import { Users, Loader2 } from 'lucide-react';

export default function StaffManagement() {
  const { accessToken } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [staff, setStaff] = useState([]);
  const [filteredStaff, setFilteredStaff] = useState([]);
  const [activeDept, setActiveDept] = useState('all');
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  const fetchStaff = async () => {
    try {
      setLoading(true);
      setErrorMsg('');
      const data = await managerService.getStaff(accessToken);
      setStaff(data);
    } catch (err) {
      console.error(err);
      setErrorMsg('Failed to load employee directories.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (accessToken) {
      fetchStaff();
    }
  }, [accessToken]);

  // Apply department filters
  useEffect(() => {
    if (activeDept === 'all') {
      setFilteredStaff(staff);
    } else {
      setFilteredStaff(
        staff.filter(member => 
          (member.department || '').toLowerCase().includes(activeDept.toLowerCase()) ||
          (member.role || '').toLowerCase().includes(activeDept.toLowerCase())
        )
      );
    }
  }, [staff, activeDept]);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const departments = [
    { name: 'All Departments', value: 'all' },
    { name: 'Front Desk', value: 'receptionist' },
    { name: 'Housekeeping', value: 'housekeeping' },
    { name: 'Restaurant', value: 'restaurant' },
    { name: 'Maintenance', value: 'maintenance' }
  ];

  return (
    <div className="min-h-screen bg-navy-950 text-slate-100 flex font-sans overflow-x-hidden">
      <ManagerSidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />

      <div className="flex-1 flex flex-col md:pl-64 min-h-screen transition-all duration-300">
        <ManagerNavbar toggleSidebar={toggleSidebar} />

        <main className="flex-grow p-6 md:p-8 space-y-8 overflow-y-auto">
          {/* Header */}
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-serif text-white tracking-wide">Staff & Employee Directories</h1>
            <p className="text-xs text-slate-400 font-light">Coordinate active staff records, department assignments, and access scopes.</p>
          </div>

          {errorMsg && (
            <div className="bg-rose-500/10 border border-rose-500/20 p-4 rounded-xl text-center text-xs font-semibold text-rose-400">
              {errorMsg}
            </div>
          )}

          {/* Department Tabs filter */}
          <div className="flex border-b border-white/10 space-x-6 text-xs font-bold uppercase tracking-wider overflow-x-auto no-scrollbar">
            {departments.map(dept => (
              <button
                key={dept.value}
                onClick={() => setActiveDept(dept.value)}
                className={`pb-3.5 border-b-2 whitespace-nowrap transition-all duration-300 ${
                  activeDept === dept.value 
                    ? 'border-gold-500 text-gold-400 font-extrabold' 
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                {dept.name}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="flex flex-col justify-center items-center py-32 space-y-4">
              <Loader2 className="h-10 w-10 text-gold-500 animate-spin" />
              <p className="text-xs text-gold-500 font-serif tracking-widest uppercase">Fetching Employee Profiles...</p>
            </div>
          ) : filteredStaff.length === 0 ? (
            <div className="text-center py-20 text-xs text-slate-500 border border-dashed border-white/10 rounded-2xl">
              No staff members registered under this department.
            </div>
          ) : (
            /* Staff grid */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredStaff.map((member) => (
                <StaffCard key={member.uid} member={member} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
