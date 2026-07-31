import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { SimulationProvider } from './context/SimulationContext';

// Layouts
import PublicLayout from './layouts/PublicLayout';
import DashboardLayout from './layouts/DashboardLayout';

// Public Pages
import LandingPage from './pages/public/LandingPage';
import Home from './pages/public/Home';
import AboutUs from './pages/public/AboutUs';
import Rooms from './pages/public/Rooms';
import RoomDetails from './pages/public/RoomDetails';
import Restaurant from './pages/public/Restaurant';
import Gallery from './pages/public/Gallery';
import Facilities from './pages/public/Facilities';
import Offers from './pages/public/Offers';
import ContactUs from './pages/public/ContactUs';
import FAQ from './pages/public/FAQ';

// Auth Pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';

// Customer Pages
import CustomerDashboard from './pages/customer/Dashboard';
import CustomerProfile from './pages/customer/Profile';
import CustomerBookRoom from './pages/customer/BookRoom';
import CustomerBookingHistory from './pages/customer/BookingHistory';
import CustomerPaymentHistory from './pages/customer/PaymentHistory';
import CustomerReviews from './pages/customer/Reviews';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';
import AdminUserManagement from './pages/admin/UserManagement';
import AdminRoomManagement from './pages/admin/RoomManagement';
import AdminBookingManagement from './pages/admin/BookingManagement';
import AdminEmployeeManagement from './pages/admin/EmployeeManagement';
import AdminReports from './pages/admin/Reports';
import AdminSettings from './pages/admin/Settings';

// Staff Portals
import ManagerPortal from './pages/manager/ManagerPortal';
import ReceptionistPortal from './pages/receptionist/ReceptionistPortal';
import HousekeepingPortal from './pages/housekeeping/HousekeepingPortal';
import RestaurantPortal from './pages/restaurant/RestaurantPortal';
import MaintenancePortal from './pages/maintenance/MaintenancePortal';

export default function App() {
  return (
    <SimulationProvider>
      <Router>
        <Routes>
          {/* Public Website Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/home" element={<Home />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/rooms" element={<Rooms />} />
            <Route path="/rooms/:id" element={<RoomDetails />} />
            <Route path="/restaurant" element={<Restaurant />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/facilities" element={<Facilities />} />
            <Route path="/offers" element={<Offers />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/faq" element={<FAQ />} />
            
            {/* Auth Screens */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
          </Route>

          {/* Secure Intranet & Guest Portal Dashboards */}
          <Route path="/dashboard" element={<DashboardLayout />}>
            {/* Default redirect if base path is loaded */}
            <Route index element={<Navigate to="customer" replace />} />
            
            {/* Customer Portal */}
            <Route path="customer" element={<CustomerDashboard />} />
            <Route path="customer/profile" element={<CustomerProfile />} />
            <Route path="customer/book" element={<CustomerBookRoom />} />
            <Route path="customer/bookings" element={<CustomerBookingHistory />} />
            <Route path="customer/payments" element={<CustomerPaymentHistory />} />
            <Route path="customer/reviews" element={<CustomerReviews />} />

            {/* Admin Portal */}
            <Route path="admin" element={<AdminDashboard />} />
            <Route path="admin/users" element={<AdminUserManagement />} />
            <Route path="admin/rooms" element={<AdminRoomManagement />} />
            <Route path="admin/bookings" element={<AdminBookingManagement />} />
            <Route path="admin/employees" element={<AdminEmployeeManagement />} />
            <Route path="admin/reports" element={<AdminReports />} />
            <Route path="admin/settings" element={<AdminSettings />} />

            {/* Manager Portal */}
            <Route path="manager" element={<ManagerPortal />} />
            <Route path="manager/:subpage" element={<ManagerPortal />} />

            {/* Receptionist Portal */}
            <Route path="receptionist" element={<ReceptionistPortal />} />
            <Route path="receptionist/:subpage" element={<ReceptionistPortal />} />

            {/* Housekeeping Portal */}
            <Route path="housekeeping" element={<HousekeepingPortal />} />
            <Route path="housekeeping/:subpage" element={<HousekeepingPortal />} />

            {/* Restaurant Portal */}
            <Route path="restaurant" element={<RestaurantPortal />} />
            <Route path="restaurant/:subpage" element={<RestaurantPortal />} />

            {/* Maintenance Portal */}
            <Route path="maintenance" element={<MaintenancePortal />} />
            <Route path="maintenance/:subpage" element={<MaintenancePortal />} />
          </Route>

          {/* Fallback route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </SimulationProvider>
  );
}
