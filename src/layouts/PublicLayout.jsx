import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import NotificationPanel from '../components/layout/NotificationPanel';
import FloatingRoleSwitcher from '../components/layout/FloatingRoleSwitcher';

export default function PublicLayout() {
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col justify-between">
      {/* Top Navbar */}
      <Navbar onToggleNotifications={() => setNotificationsOpen(!notificationsOpen)} />

      {/* Main Page Area */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <Footer />

      {/* Notifications Drawer */}
      <NotificationPanel 
        isOpen={notificationsOpen} 
        onClose={() => setNotificationsOpen(false)} 
      />

      {/* Floating Demo Role Panel */}
      <FloatingRoleSwitcher />
    </div>
  );
}
