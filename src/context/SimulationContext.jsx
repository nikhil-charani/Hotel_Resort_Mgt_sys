import React, { createContext, useContext, useState, useEffect } from 'react';
import useAuth from '../hooks/useAuth';

const SimulationContext = createContext();

export const useSimulation = () => {
  const context = useContext(SimulationContext);
  if (!context) {
    throw new Error('useSimulation must be used within a SimulationProvider');
  }
  return context;
};

export const SimulationProvider = ({ children }) => {
  const { user, logout: apiLogout } = useAuth();

  const currentUser = user ? {
    name: user.fullName,
    email: user.email,
    role: user.role,
    avatar: user.role === 'admin' 
      ? 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=120' 
      : user.role === 'manager'
      ? 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=120'
      : user.role === 'receptionist'
      ? 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120'
      : 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=120'
  } : null;

  // Notifications state
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'Welcome!', message: 'Thank you for choosing Grand Sierra Resort.', time: 'Just now', read: false, type: 'info' },
    { id: 2, title: 'Cleanliness Alert', message: 'Room 202 needs inspection before guest check-in.', time: '10 mins ago', read: false, type: 'warning' },
    { id: 3, title: 'New Booking', message: 'Suite 301 has been booked by Sarah Connor.', time: '30 mins ago', read: true, type: 'success' }
  ]);

  // Initial Rooms List
  const [rooms, setRooms] = useState([
    { id: '101', name: 'Deluxe Room 101', type: 'Deluxe', view: 'Ocean View', price: 299, status: 'Available', amenities: ['King Bed', 'Balcony', 'Mini Bar', 'Wi-Fi'] },
    { id: '102', name: 'Deluxe Room 102', type: 'Deluxe', view: 'Ocean View', price: 299, status: 'Occupied', amenities: ['King Bed', 'Balcony', 'Mini Bar', 'Wi-Fi'] },
    { id: '201', name: 'Executive Suite 201', type: 'Suite', view: 'Mountain View', price: 549, status: 'Occupied', amenities: ['King Bed', 'Living Area', 'Espresso Machine', 'Wi-Fi', 'Jacuzzi'] },
    { id: '202', name: 'Executive Suite 202', type: 'Suite', view: 'Garden View', price: 499, status: 'Dirty', amenities: ['King Bed', 'Living Area', 'Espresso Machine', 'Wi-Fi'] },
    { id: '301', name: 'Grand Penthouse 301', type: 'Penthouse', view: '360 Panoramic View', price: 1299, status: 'Available', amenities: ['2 King Beds', 'Private Pool', 'Kitchen', 'Butler Service', 'Wi-Fi'] },
    { id: '302', name: 'Grand Penthouse 302', type: 'Penthouse', view: 'Ocean View', price: 1199, status: 'Maintenance', amenities: ['2 King Beds', 'Private Pool', 'Kitchen', 'Wi-Fi'] },
    { id: '103', name: 'Superior Room 103', type: 'Superior', view: 'Garden View', price: 199, status: 'Available', amenities: ['Queen Bed', 'Wi-Fi', 'Desk'] },
    { id: '104', name: 'Superior Room 104', type: 'Superior', view: 'Garden View', price: 199, status: 'Available', amenities: ['Queen Bed', 'Wi-Fi', 'Desk'] }
  ]);

  // Initial Bookings List
  const [bookings, setBookings] = useState([
    {
      id: 'BK-1001',
      guestName: 'John Doe',
      guestEmail: 'john@example.com',
      roomNumber: '102',
      roomType: 'Deluxe',
      checkIn: '2026-07-15',
      checkOut: '2026-07-20',
      totalAmount: 1495,
      status: 'Checked-In',
      paymentStatus: 'Paid'
    },
    {
      id: 'BK-1002',
      guestName: 'Sarah Connor',
      guestEmail: 'sarah@example.com',
      roomNumber: '201',
      roomType: 'Suite',
      checkIn: '2026-07-16',
      checkOut: '2026-07-22',
      totalAmount: 3294,
      status: 'Checked-In',
      paymentStatus: 'Paid'
    },
    {
      id: 'BK-1003',
      guestName: 'Jane Smith',
      guestEmail: 'jane@example.com',
      roomNumber: '301',
      roomType: 'Penthouse',
      checkIn: '2026-07-21',
      checkOut: '2026-07-25',
      totalAmount: 5196,
      status: 'Confirmed',
      paymentStatus: 'Pending'
    }
  ]);

  // Initial Maintenance / Service Requests
  const [serviceRequests, setServiceRequests] = useState([
    { id: 'SR-201', roomNumber: '202', type: 'Maintenance', description: 'AC unit blowing warm air, needs filter check.', priority: 'High', status: 'Pending', assignedTo: 'Unassigned', date: '2026-07-17' },
    { id: 'SR-202', roomNumber: '102', type: 'Housekeeping', description: 'Extra fluffy pillows and two bath towels.', priority: 'Medium', status: 'In-Progress', assignedTo: 'Maria Gomez', date: '2026-07-17' },
    { id: 'SR-203', roomNumber: '201', type: 'Maintenance', description: 'Jacuzzi jets pressure adjustment requested.', priority: 'Low', status: 'Completed', assignedTo: 'David Miller', date: '2026-07-16' }
  ]);

  // Initial Restaurant Orders
  const [restaurantOrders, setRestaurantOrders] = useState([
    { id: 'ORD-501', tableNumber: '12', items: [{ name: 'Grilled Lobster Tail', qty: 2, price: 45 }, { name: 'Chardonnay Gold Spec', qty: 1, price: 65 }], total: 155, status: 'Preparing', date: '2026-07-17' },
    { id: 'ORD-502', tableNumber: 'Room 102 (IRD)', items: [{ name: 'Grand Sierra Resort Club Sandwich', qty: 1, price: 24 }, { name: 'Fresh Mango Juice', qty: 1, price: 10 }], total: 34, status: 'Delivered', date: '2026-07-17' },
    { id: 'ORD-503', tableNumber: '8', items: [{ name: 'Dry Aged Ribeye', qty: 1, price: 55 }, { name: 'Cabernet Sauvignon', qty: 2, price: 18 }], total: 91, status: 'Served', date: '2026-07-17' }
  ]);

  // Initial Employees
  const [employees, setEmployees] = useState([
    { id: 'EMP-01', name: 'Arthur Pendragon', email: 'manager@grandsierraresort.com', role: 'manager', department: 'Administration', salary: 8500, status: 'Active' },
    { id: 'EMP-02', name: 'Maria Gomez', email: 'housekeeping@grandsierraresort.com', role: 'housekeeping', department: 'Housekeeping', salary: 3200, status: 'Active' },
    { id: 'EMP-03', name: 'David Miller', email: 'engineering@grandsierraresort.com', role: 'maintenance', department: 'Maintenance', salary: 4100, status: 'Active' },
    { id: 'EMP-04', name: 'Chef Francois', email: 'chef@grandsierraresort.com', role: 'restaurant', department: 'Food & Beverage', salary: 6500, status: 'Active' },
    { id: 'EMP-05', name: 'Emily Watson', email: 'receptionist@grandsierraresort.com', role: 'receptionist', department: 'Front Desk', salary: 3500, status: 'Active' }
  ]);

  // Initial Guest Reviews
  const [reviews, setReviews] = useState([
    { id: 1, name: 'Alice Thorne', rating: 5, comment: 'An absolute masterpiece of a resort. The penthouse view is worth every penny. Impeccable butler service.', date: '2026-07-14' },
    { id: 2, name: 'Marcus Brody', rating: 4.8, comment: 'Exceptional dining experience at the restaurant. Clean rooms, comfortable beds, though checking in took a few extra minutes.', date: '2026-07-15' },
    { id: 3, name: 'Sven Lindqvist', rating: 5, comment: 'Outstanding hospitality. Spa facilities are top-tier. Will definitely return next summer.', date: '2026-07-16' }
  ]);

  // Predefined users for quick login switches
  const mockUsers = [
    { name: 'John Doe', email: 'john@example.com', role: 'customer', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=120' },
    { name: 'Arthur Pendragon', email: 'manager@grandsierraresort.com', role: 'manager', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=120' },
    { name: 'Emily Watson', email: 'receptionist@grandsierraresort.com', role: 'receptionist', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120' },
    { name: 'Maria Gomez', email: 'housekeeping@grandsierraresort.com', role: 'housekeeping', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=120' },
    { name: 'Chef Francois', email: 'chef@grandsierraresort.com', role: 'restaurant', avatar: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&q=80&w=120' },
    { name: 'David Miller', email: 'engineering@grandsierraresort.com', role: 'maintenance', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120' },
    { name: 'Admin Manager', email: 'admin@grandsierraresort.com', role: 'admin', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=120' }
  ];

  // Helper Actions
  const loginAs = (role) => {
    // Demo switcher now logs in via real API backend, no-op.
  };

  const logout = () => {
    apiLogout();
  };

  const addNotification = (title, message, type = 'info') => {
    const newNotif = {
      id: Date.now(),
      title,
      message,
      time: 'Just now',
      read: false,
      type
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const bookRoom = (details) => {
    const bookingId = `BK-${Math.floor(1000 + Math.random() * 9000)}`;
    const newBooking = {
      id: bookingId,
      guestName: details.guestName || currentUser?.name || 'Walk-in Guest',
      guestEmail: details.guestEmail || currentUser?.email || 'walkin@example.com',
      roomNumber: details.roomNumber,
      roomType: details.roomType,
      checkIn: details.checkIn,
      checkOut: details.checkOut,
      totalAmount: details.totalAmount,
      status: 'Confirmed',
      paymentStatus: details.paymentStatus || 'Pending'
    };

    setBookings(prev => [newBooking, ...prev]);
    
    // Auto-update room status to "Occupied" if checked in immediately, or keep available but block dates in high-fidelity
    setRooms(prev => prev.map(r => {
      if (r.id === details.roomId) {
        return { ...r, status: details.checkInImmediately ? 'Occupied' : r.status };
      }
      return r;
    }));

    addNotification('Booking Created', `New reservation ${bookingId} for Room ${details.roomNumber}`, 'success');
    return newBooking;
  };

  const updateRoomStatus = (roomId, status) => {
    setRooms(prev => prev.map(r => r.id === roomId ? { ...r, status } : r));
    addNotification('Room Updated', `Room ${roomId} status changed to ${status}`, 'info');
  };

  const updateBookingStatus = (bookingId, status) => {
    setBookings(prev => prev.map(b => {
      if (b.id === bookingId) {
        // Synchronously update room occupancy on check-in / check-out
        if (status === 'Checked-In') {
          setRooms(roomsPrev => roomsPrev.map(r => r.name.includes(b.roomNumber) || r.id === b.roomNumber ? { ...r, status: 'Occupied' } : r));
        } else if (status === 'Checked-Out') {
          setRooms(roomsPrev => roomsPrev.map(r => r.name.includes(b.roomNumber) || r.id === b.roomNumber ? { ...r, status: 'Dirty' } : r));
        }
        return { ...b, status };
      }
      return b;
    }));
    addNotification('Booking Updated', `Booking ${bookingId} status changed to ${status}`, 'success');
  };

  const addServiceRequest = (request) => {
    const newReq = {
      id: `SR-${Math.floor(200 + Math.random() * 800)}`,
      roomNumber: request.roomNumber,
      type: request.type, // Housekeeping or Maintenance
      description: request.description,
      priority: request.priority || 'Medium',
      status: 'Pending',
      assignedTo: 'Unassigned',
      date: new Date().toISOString().split('T')[0]
    };
    setServiceRequests(prev => [newReq, ...prev]);

    // If housekeeping flagged dirty, update room
    if (request.type === 'Housekeeping' && request.description.toLowerCase().includes('clean')) {
      setRooms(prev => prev.map(r => r.id === request.roomId ? { ...r, status: 'Dirty' } : r));
    }
    
    // If maintenance flagged, update room
    if (request.type === 'Maintenance') {
      setRooms(prev => prev.map(r => r.id === request.roomId ? { ...r, status: 'Maintenance' } : r));
    }

    addNotification('Service Requested', `${request.type} request registered for Room ${request.roomNumber}`, 'warning');
  };

  const updateServiceRequest = (id, updates) => {
    setServiceRequests(prev => prev.map(sr => {
      if (sr.id === id) {
        const updated = { ...sr, ...updates };
        if (updated.status === 'Completed') {
          // If clean was completed, make room available
          if (updated.type === 'Housekeeping') {
            setRooms(roomsPrev => roomsPrev.map(r => r.id === updated.roomNumber || r.name.includes(updated.roomNumber) ? { ...r, status: 'Available' } : r));
          }
          if (updated.type === 'Maintenance') {
            setRooms(roomsPrev => roomsPrev.map(r => r.id === updated.roomNumber || r.name.includes(updated.roomNumber) ? { ...r, status: 'Available' } : r));
          }
        }
        return updated;
      }
      return sr;
    }));
    addNotification('Request Updated', `Service ticket ${id} updated`, 'info');
  };

  const addRestaurantOrder = (order) => {
    const newOrd = {
      id: `ORD-${Math.floor(500 + Math.random() * 500)}`,
      tableNumber: order.tableNumber,
      items: order.items,
      total: order.items.reduce((acc, curr) => acc + (curr.price * curr.qty), 0),
      status: 'Preparing',
      date: new Date().toISOString().split('T')[0]
    };
    setRestaurantOrders(prev => [newOrd, ...prev]);
    addNotification('Food Order Placed', `Order ${newOrd.id} placed for ${order.tableNumber}`, 'info');
  };

  const updateRestaurantOrderStatus = (id, status) => {
    setRestaurantOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
    addNotification('Food Order Updated', `Order ${id} is now ${status}`, 'success');
  };

  const addReview = (review) => {
    const newRev = {
      id: Date.now(),
      name: review.name || currentUser?.name || 'Anonymous',
      rating: Number(review.rating),
      comment: review.comment,
      date: new Date().toISOString().split('T')[0]
    };
    setReviews(prev => [newRev, ...prev]);
    addNotification('New Guest Review', `${newRev.name} left a ${newRev.rating}-star review.`, 'success');
  };

  const updateEmployee = (id, updates) => {
    setEmployees(prev => prev.map(emp => emp.id === id ? { ...emp, ...updates } : emp));
  };

  const addEmployee = (emp) => {
    const newEmp = {
      id: `EMP-${Math.floor(10 + Math.random() * 90)}`,
      name: emp.name,
      email: emp.email,
      role: emp.role,
      department: emp.department,
      salary: Number(emp.salary),
      status: 'Active'
    };
    setEmployees(prev => [...prev, newEmp]);
  };

  return (
    <SimulationContext.Provider value={{
      currentUser,
      mockUsers,
      loginAs,
      logout,
      notifications,
      addNotification,
      markAllNotificationsRead,
      rooms,
      setRooms,
      updateRoomStatus,
      bookings,
      bookRoom,
      updateBookingStatus,
      serviceRequests,
      addServiceRequest,
      updateServiceRequest,
      restaurantOrders,
      addRestaurantOrder,
      updateRestaurantOrderStatus,
      employees,
      addEmployee,
      updateEmployee,
      reviews,
      addReview
    }}>
      {children}
    </SimulationContext.Provider>
  );
};
