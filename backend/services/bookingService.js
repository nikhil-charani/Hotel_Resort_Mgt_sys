/**
 * Booking transaction service.
 * Handles bookings collection in Firestore or local JSON fallback.
 */
const fs = require('fs').promises;
const path = require('path');
const crypto = require('crypto');
const { db, isFirebaseEnabled } = require('../config/firebase');
const roomService = require('./roomService');

const bookingsFilePath = path.join(__dirname, '../bookings.json');

// Helper to read bookings from local JSON
const readLocalBookings = async () => {
  try {
    const data = await fs.readFile(bookingsFilePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
};

// Helper to write bookings to local JSON
const writeLocalBookings = async (bookings) => {
  try {
    await fs.writeFile(bookingsFilePath, JSON.stringify(bookings, null, 2), 'utf8');
  } catch (error) {
    console.error('Error writing to local bookings database:', error);
    throw new Error('Bookings database write failure');
  }
};

/**
 * Creates a new booking.
 * Performs availability validation and price checking.
 */
const createBooking = async (bookingData) => {
  const { customerId, customerName, roomId, checkInDate, checkOutDate, guests } = bookingData;

  // Retrieve room details to ensure correct pricing
  const room = await roomService.getRoomById(roomId);
  if (!room) {
    throw new Error('Selected room does not exist.');
  }

  // Check capacity
  if (parseInt(guests, 10) > room.capacity) {
    throw new Error(`Guests exceed room capacity of ${room.capacity}.`);
  }

  // Verify dates
  const checkIn = new Date(checkInDate);
  const checkOut = new Date(checkOutDate);
  if (isNaN(checkIn.getTime()) || isNaN(checkOut.getTime()) || checkIn >= checkOut) {
    throw new Error('Invalid check-in or check-out dates.');
  }

  // Check for availability
  const isAvailable = await roomService.checkRoomAvailability(roomId, checkInDate, checkOutDate);
  if (!isAvailable) {
    throw new Error('The room is already booked for the selected dates.');
  }

  // Calculate duration and price
  const diffTime = Math.abs(checkOut - checkIn);
  const numberOfNights = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  const totalAmount = numberOfNights * room.price;

  const bookingId = `BK-${Math.floor(100000 + Math.random() * 900000)}`;
  const timestamp = new Date().toISOString();

  const newBooking = {
    bookingId,
    customerId,
    customerName,
    roomId,
    roomType: room.roomType,
    roomNumber: room.roomNumber,
    checkInDate,
    checkOutDate,
    numberOfGuests: parseInt(guests, 10),
    totalAmount,
    bookingStatus: 'Confirmed',
    paymentStatus: 'Paid', // Assuming immediate payment mock
    createdAt: timestamp
  };

  if (isFirebaseEnabled()) {
    await db.collection('bookings').doc(bookingId).set(newBooking);
  } else {
    const bookings = await readLocalBookings();
    bookings.push(newBooking);
    await writeLocalBookings(bookings);
  }

  return newBooking;
};

/**
 * Get all bookings of a particular customer.
 */
const getBookingsByCustomer = async (customerId) => {
  if (isFirebaseEnabled()) {
    const snapshot = await db.collection('bookings')
      .where('customerId', '==', customerId)
      .get();
    const bookings = [];
    snapshot.forEach(doc => bookings.push(doc.data()));
    return bookings.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  } else {
    const bookings = await readLocalBookings();
    return bookings
      .filter(b => b.customerId === customerId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }
};

/**
 * Get a specific booking by ID.
 */
const getBookingById = async (bookingId) => {
  if (isFirebaseEnabled()) {
    const doc = await db.collection('bookings').doc(bookingId).get();
    return doc.exists ? doc.data() : null;
  } else {
    const bookings = await readLocalBookings();
    return bookings.find(b => b.bookingId === bookingId) || null;
  }
};

/**
 * Cancel a booking (only allowed if check-in is in the future).
 */
const cancelBooking = async (bookingId, customerId) => {
  const booking = await getBookingById(bookingId);
  if (!booking) {
    throw new Error('Booking not found.');
  }

  // Security Check: Customer can only cancel their own booking
  if (booking.customerId !== customerId) {
    throw new Error('Unauthorized. You can only cancel your own bookings.');
  }

  if (booking.bookingStatus === 'Cancelled') {
    throw new Error('Booking is already cancelled.');
  }

  // Check if check-in date is in the future
  const checkIn = new Date(booking.checkInDate);
  const now = new Date();
  // Clear times to allow same-day cancellation before check-in or strict check
  if (checkIn.getTime() <= now.getTime()) {
    throw new Error('Cannot cancel reservation on or after check-in date.');
  }

  if (isFirebaseEnabled()) {
    await db.collection('bookings').doc(bookingId).update({
      bookingStatus: 'Cancelled',
      paymentStatus: 'Refunded'
    });
  } else {
    const bookings = await readLocalBookings();
    const index = bookings.findIndex(b => b.bookingId === bookingId);
    if (index !== -1) {
      bookings[index].bookingStatus = 'Cancelled';
      bookings[index].paymentStatus = 'Refunded';
      await writeLocalBookings(bookings);
    }
  }

  return { ...booking, bookingStatus: 'Cancelled', paymentStatus: 'Refunded' };
};

module.exports = {
  createBooking,
  getBookingsByCustomer,
  getBookingById,
  cancelBooking
};
