import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, User, CalendarPlus, History, CreditCard, Star,
  Users, BedDouble, CalendarDays, Contact, BarChart3, Settings,
  ClipboardList, CheckCircle2, LogOut, DollarSign, Utensils, 
  MenuSquare, ShoppingBag, Hammer, Wrench, ShieldAlert, Award
} from 'lucide-react';
import useAuth from '../../hooks/useAuth';

export default function Sidebar({ role, isOpen, toggleSidebar }) {
  const location = useLocation();

  const { logout } = useAuth();
  const navigate = useNavigate();
  const logoutItem = { name: 'Logout', path: '#logout', icon: LogOut };

  const navigationMap = {
    guest: [
      { name: 'Dashboard', path: '/customer/dashboard', icon: LayoutDashboard },
      { name: 'Search Rooms', path: '/customer/search-rooms', icon: CalendarPlus },
      { name: 'My Bookings', path: '/customer/bookings', icon: History },
      { name: 'Restaurant', path: '/customer/restaurant', icon: Utensils },
      { name: 'My Food Orders', path: '/customer/restaurant/orders', icon: ShoppingBag },
      { name: 'Profile', path: '/customer/profile', icon: User },
      { name: 'Reviews', path: '/customer/reviews', icon: Star },
      logoutItem
    ],
    admin: [
      { name: 'Dashboard', path: '/dashboard/admin', icon: LayoutDashboard },
      { name: 'User Management', path: '/dashboard/admin/users', icon: Users },
      { name: 'Room Management', path: '/dashboard/admin/rooms', icon: BedDouble },
      { name: 'Booking Management', path: '/dashboard/admin/bookings', icon: CalendarDays },
      { name: 'Employee Directory', path: '/dashboard/admin/employees', icon: Contact },
      { name: 'System Reports', path: '/dashboard/admin/reports', icon: BarChart3 },
      { name: 'Settings', path: '/dashboard/admin/settings', icon: Settings }
    ],
    manager: [
      { name: 'Dashboard', path: '/manager/dashboard', icon: LayoutDashboard },
      { name: 'Bookings', path: '/manager/bookings', icon: CalendarDays },
      { name: 'Revenue Reports', path: '/manager/revenue', icon: BarChart3 },
      { name: 'Staff Management', path: '/manager/staff', icon: Users },
      { name: 'Customer Feedback', path: '/manager/reviews', icon: Star },
      logoutItem
    ],
    restaurant: [
      { name: 'Dashboard', path: '/restaurant/dashboard', icon: LayoutDashboard },
      { name: 'Menu Management', path: '/restaurant/menu', icon: MenuSquare },
      { name: 'Order Queues', path: '/restaurant/orders', icon: ClipboardList },
      logoutItem
    ],
    receptionist: [
      { name: 'Dashboard', path: '/dashboard/receptionist', icon: LayoutDashboard },
      { name: 'Guest Registry', path: '/dashboard/receptionist/guests', icon: Users },
      { name: 'Check-In Portal', path: '/dashboard/receptionist/checkin', icon: CheckCircle2 },
      { name: 'Check-Out Panel', path: '/dashboard/receptionist/checkout', icon: LogOut },
      { name: 'Log Payments', path: '/dashboard/receptionist/payments', icon: DollarSign }
    ],
    housekeeping: [
      { name: 'Dashboard', path: '/dashboard/housekeeping', icon: LayoutDashboard },
      { name: 'Assigned Rooms', path: '/dashboard/housekeeping/rooms', icon: ClipboardList },
      { name: 'Cleaning Status', path: '/dashboard/housekeeping/status', icon: BedDouble },
      { name: 'Laundry Control', path: '/dashboard/housekeeping/laundry', icon: ShoppingBag }
    ],
    maintenance: [
      { name: 'Dashboard', path: '/dashboard/maintenance', icon: LayoutDashboard },
      { name: 'Service Requests', path: '/dashboard/maintenance/requests', icon: Hammer },
      { name: 'Equipment Log', path: '/dashboard/maintenance/equipment', icon: Wrench }
    ]
  };

  const navItems = navigationMap[role] || [];

  return (
    <aside 
      className={`fixed inset-y-0 left-0 z-40 w-64 glass-panel border-r border-white/10 pt-20 transition-transform duration-300 ease-in-out md:translate-x-0 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      <div className="h-full flex flex-col justify-between py-6 px-4 overflow-y-auto no-scrollbar">
        {/* Navigation Items */}
        <div className="space-y-1.5">
          <div className="px-3 mb-6">
            <span className="text-[10px] uppercase font-bold tracking-widest text-gold-500 bg-gold-500/10 border border-gold-500/20 px-2 py-1 rounded">
              {role} Panel
            </span>
          </div>

          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                to={item.path}
                onClick={(e) => {
                  if (item.path === '#logout') {
                    e.preventDefault();
                    logout();
                    navigate('/login');
                  }
                  if (window.innerWidth < 768) {
                    toggleSidebar();
                  }
                }}
                className={`flex items-center space-x-3 px-3 py-3 rounded-xl text-sm font-medium tracking-wide transition-all duration-300 ${
                  item.path === '#logout'
                    ? 'text-red-400 hover:bg-red-500/10'
                    : isActive
                    ? 'bg-gradient-to-r from-gold-500/20 to-gold-500/5 text-gold-400 font-semibold border-l-2 border-gold-500'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                }`}
              >
                <Icon className={`h-5 w-5 ${item.path === '#logout' ? 'text-red-400' : isActive ? 'text-gold-400' : 'text-slate-400'}`} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </div>

        {/* Brand Bottom Panel */}
        <div className="mt-8 pt-6 border-t border-white/5 text-center px-4">
          <Link to="/" onClick={() => { if (window.innerWidth < 768) { toggleSidebar(); } }}>
            <div className="flex justify-center mb-1">
              <Award className="h-5 w-5 text-gold-500 opacity-60 hover:text-gold-400 transition-colors" />
            </div>
            <span className="text-[10px] text-slate-500 font-serif tracking-widest hover:text-gold-400 transition-colors duration-300">
              GRAND SIERRA RESORT
            </span>
          </Link>
        </div>
      </div>
    </aside>
  );
}
