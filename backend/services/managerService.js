/**
 * Manager dashboard intelligence service.
 * Performs analytics and report calculations on rooms, bookings, users, and reviews collections.
 */
const fs = require('fs').promises;
const path = require('path');
const { db, isFirebaseEnabled } = require('../config/firebase');

const roomsFilePath = path.join(__dirname, '../rooms.json');
const bookingsFilePath = path.join(__dirname, '../bookings.json');
const reviewsFilePath = path.join(__dirname, '../reviews.json');
const usersFilePath = path.join(__dirname, '../users.json');

// Helper file readers
const readLocalData = async (filePath) => {
  try {
    const data = await fs.readFile(filePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
};

/**
 * Get overall dashboard stats summary.
 */
const getManagerDashboardStats = async () => {
  let rooms = [];
  let bookings = [];
  let reviews = [];

  if (isFirebaseEnabled()) {
    const roomsSnap = await db.collection('rooms').get();
    roomsSnap.forEach(doc => rooms.push(doc.data()));

    const bookingsSnap = await db.collection('bookings').get();
    bookingsSnap.forEach(doc => bookings.push(doc.data()));

    const reviewsSnap = await db.collection('reviews').get();
    reviewsSnap.forEach(doc => reviews.push(doc.data()));
  } else {
    rooms = await readLocalData(roomsFilePath);
    bookings = await readLocalData(bookingsFilePath);
    reviews = await readLocalData(reviewsFilePath);
  }

  const todayStr = new Date().toISOString().split('T')[0];

  // Room Counts
  const totalRooms = rooms.length;
  const occupiedCount = rooms.filter(r => !r.availability || r.status === 'Occupied').length;
  const availableRooms = rooms.filter(r => r.availability && r.status !== 'Occupied').length;

  // Booking Counts
  const totalBookings = bookings.length;

  // Check-ins & Check-outs today
  const todayCheckIns = bookings.filter(b => 
    b.checkInDate === todayStr && b.bookingStatus !== 'Cancelled'
  ).length;

  const todayCheckOuts = bookings.filter(b => 
    b.checkOutDate === todayStr && b.bookingStatus === 'Checked-In'
  ).length;

  // Total revenue (from confirmed/completed stays)
  const totalRevenue = bookings
    .filter(b => b.bookingStatus !== 'Cancelled')
    .reduce((sum, b) => sum + (b.totalAmount || 0), 0);

  // Average Rating
  const validReviews = reviews.filter(r => r.rating !== undefined);
  const averageRating = validReviews.length > 0 
    ? Math.round((validReviews.reduce((sum, r) => sum + r.rating, 0) / validReviews.length) * 10) / 10
    : 5.0;

  return {
    totalRooms,
    availableRooms,
    occupiedRooms: occupiedCount,
    totalBookings,
    todayCheckIns,
    todayCheckOuts,
    totalRevenue,
    averageCustomerRating: averageRating
  };
};

/**
 * Get all bookings with customer details.
 */
const getBookingAnalytics = async () => {
  let bookings = [];
  if (isFirebaseEnabled()) {
    const snap = await db.collection('bookings').get();
    snap.forEach(doc => bookings.push(doc.data()));
  } else {
    bookings = await readLocalData(bookingsFilePath);
  }
  return bookings.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
};

/**
 * Get revenue reports by timeframe.
 */
const getRevenueReports = async () => {
  let bookings = [];
  if (isFirebaseEnabled()) {
    const snap = await db.collection('bookings').get();
    snap.forEach(doc => bookings.push(doc.data()));
  } else {
    bookings = await readLocalData(bookingsFilePath);
  }

  const activeBookings = bookings.filter(b => b.bookingStatus !== 'Cancelled');

  const today = new Date();
  const todayStr = today.toISOString().split('T')[0];
  const curMonth = today.getMonth(); // 0-11
  const curYear = today.getFullYear();

  let dailyRevenue = 0;
  let monthlyRevenue = 0;
  let yearlyRevenue = 0;

  // Monthly trends map (past 6 months)
  const monthlyTrends = {};
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
  // Initialize past 6 months trends
  for (let i = 5; i >= 0; i--) {
    const d = new Date();
    d.setMonth(today.getMonth() - i);
    const label = `${monthNames[d.getMonth()]} ${d.getFullYear()}`;
    monthlyTrends[label] = 0;
  }

  activeBookings.forEach(b => {
    const date = new Date(b.checkInDate); // Yield computed from stay starts
    const checkInStr = b.checkInDate;
    
    // Daily check
    if (checkInStr === todayStr) {
      dailyRevenue += b.totalAmount;
    }
    
    // Monthly check
    if (date.getMonth() === curMonth && date.getFullYear() === curYear) {
      monthlyRevenue += b.totalAmount;
    }

    // Yearly check
    if (date.getFullYear() === curYear) {
      yearlyRevenue += b.totalAmount;
    }

    // Trends grouping
    const label = `${monthNames[date.getMonth()]} ${date.getFullYear()}`;
    if (monthlyTrends[label] !== undefined) {
      monthlyTrends[label] += b.totalAmount;
    }
  });

  const chartData = Object.entries(monthlyTrends).map(([month, amount]) => ({
    name: month,
    revenue: amount
  }));

  return {
    dailyRevenue,
    monthlyRevenue,
    yearlyRevenue,
    revenueTrends: chartData
  };
};

/**
 * Get staff performance roster.
 */
const getStaffPerformance = async () => {
  let users = [];
  if (isFirebaseEnabled()) {
    const snap = await db.collection('users').get();
    snap.forEach(doc => users.push(doc.data()));
  } else {
    users = await readLocalData(usersFilePath);
  }

  // Filter out normal guest clients (staff and managers only)
  const staff = users.filter(u => u.role !== 'guest');
  
  // Standardize department mapping if empty
  return staff.map(s => ({
    uid: s.uid,
    fullName: s.fullName,
    email: s.email,
    phone: s.phone,
    role: s.role,
    department: s.department || (s.role === 'admin' ? 'Administration' : 'Services'),
    status: s.isActive !== false ? 'Active' : 'Disabled'
  }));
};

/**
 * Get guest feedback star rating distribution and commentaries.
 */
const getCustomerFeedbackSummary = async () => {
  let reviews = [];
  if (isFirebaseEnabled()) {
    const snap = await db.collection('reviews').get();
    snap.forEach(doc => reviews.push(doc.data()));
  } else {
    reviews = await readLocalData(reviewsFilePath);
  }

  const ratingCounts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  let sum = 0;

  reviews.forEach(r => {
    const stars = Math.round(r.rating || 5);
    if (ratingCounts[stars] !== undefined) {
      ratingCounts[stars]++;
    }
    sum += (r.rating || 5);
  });

  const totalReviews = reviews.length;
  const averageRating = totalReviews > 0 ? Math.round((sum / totalReviews) * 10) / 10 : 5.0;

  return {
    averageRating,
    totalReviews,
    distribution: ratingCounts,
    reviews: reviews.sort((a, b) => new Date(b.date) - new Date(a.date))
  };
};

module.exports = {
  getManagerDashboardStats,
  getBookingAnalytics,
  getRevenueReports,
  getStaffPerformance,
  getCustomerFeedbackSummary
};
