import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { SimulationProvider } from './context/SimulationContext';
import { AuthProvider } from './context/AuthContext';
import useAuth from './hooks/useAuth';
import ProtectedRoute from './components/layout/ProtectedRoute';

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
import RoleSelection from './pages/auth/RoleSelection';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';
import ResetPassword from './pages/auth/ResetPassword';

// Customer/Guest Pages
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

// Helper component to redirect /dashboard to correct role dashboard
function DashboardIndexRedirect() {
  const { role } = useAuth();
  if (!role) return <Navigate to="/login" replace />;
  return <Navigate to={role} replace />;
}

export default function App() {
  return (
    <AuthProvider>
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
              <Route path="/login" element={<RoleSelection />} />
              <Route path="/login/:role" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/reset-password" element={<ResetPassword />} />
            </Route>

            {/* Secure Intranet & Guest Portal Dashboards */}
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute>
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              {/* Dynamic redirect based on user role */}
              <Route index element={<DashboardIndexRedirect />} />
              
              {/* Shared Profile Page (any authenticated user can access) */}
              <Route path="profile" element={<CustomerProfile />} />

              {/* Guest Portal */}
              <Route 
                path="guest" 
                element={
                  <ProtectedRoute allowedRoles={['guest']}>
                    <CustomerDashboard />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="guest/book" 
                element={
                  <ProtectedRoute allowedRoles={['guest']}>
                    <CustomerBookRoom />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="guest/bookings" 
                element={
                  <ProtectedRoute allowedRoles={['guest']}>
                    <CustomerBookingHistory />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="guest/payments" 
                element={
                  <ProtectedRoute allowedRoles={['guest']}>
                    <CustomerPaymentHistory />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="guest/reviews" 
                element={
                  <ProtectedRoute allowedRoles={['guest']}>
                    <CustomerReviews />
                  </ProtectedRoute>
                } 
              />

              {/* Admin Portal */}
              <Route 
                path="admin" 
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <AdminDashboard />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="admin/users" 
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <AdminUserManagement />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="admin/rooms" 
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <AdminRoomManagement />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="admin/bookings" 
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <AdminBookingManagement />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="admin/employees" 
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <AdminEmployeeManagement />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="admin/reports" 
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <AdminReports />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="admin/settings" 
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <AdminSettings />
                  </ProtectedRoute>
                } 
              />

              {/* Manager Portal */}
              <Route 
                path="manager" 
                element={
                  <ProtectedRoute allowedRoles={['manager']}>
                    <ManagerPortal />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="manager/:subpage" 
                element={
                  <ProtectedRoute allowedRoles={['manager']}>
                    <ManagerPortal />
                  </ProtectedRoute>
                } 
              />

              {/* Receptionist Portal */}
              <Route 
                path="receptionist" 
                element={
                  <ProtectedRoute allowedRoles={['receptionist']}>
                    <ReceptionistPortal />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="receptionist/:subpage" 
                element={
                  <ProtectedRoute allowedRoles={['receptionist']}>
                    <ReceptionistPortal />
                  </ProtectedRoute>
                } 
              />

              {/* Housekeeping Portal */}
              <Route 
                path="housekeeping" 
                element={
                  <ProtectedRoute allowedRoles={['housekeeping']}>
                    <HousekeepingPortal />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="housekeeping/:subpage" 
                element={
                  <ProtectedRoute allowedRoles={['housekeeping']}>
                    <HousekeepingPortal />
                  </ProtectedRoute>
                } 
              />

              {/* Restaurant Portal */}
              <Route 
                path="restaurant" 
                element={
                  <ProtectedRoute allowedRoles={['restaurant']}>
                    <RestaurantPortal />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="restaurant/:subpage" 
                element={
                  <ProtectedRoute allowedRoles={['restaurant']}>
                    <RestaurantPortal />
                  </ProtectedRoute>
                } 
              />

              {/* Maintenance Portal */}
              <Route 
                path="maintenance" 
                element={
                  <ProtectedRoute allowedRoles={['maintenance']}>
                    <MaintenancePortal />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="maintenance/:subpage" 
                element={
                  <ProtectedRoute allowedRoles={['maintenance']}>
                    <MaintenancePortal />
                  </ProtectedRoute>
                } 
              />
            </Route>

            {/* Fallback route */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </SimulationProvider>
    </AuthProvider>
  );
}
