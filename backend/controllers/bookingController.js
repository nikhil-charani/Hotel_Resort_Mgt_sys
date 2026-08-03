/**
 * Booking controller.
 * Handles customer-facing booking transactions and details.
 */
const bookingService = require('../services/bookingService');
const dbService = require('../services/dbService');
const emailService = require('../services/emailService');
const { sendSuccess, sendError } = require('../utils/response');
const { ROLES } = require('../constants/roles');

/**
 * Create a new booking reservation.
 */
const createBooking = async (req, res, next) => {
  try {
    const { roomId, checkInDate, checkOutDate, guests } = req.body;
    const customerId = req.user.uid;

    // Fetch user details for booking invoice name
    const user = await dbService.findUserById(customerId);
    if (!user) {
      return sendError(res, 'User session invalid. Please log in again.', 401);
    }

    const booking = await bookingService.createBooking({
      customerId,
      customerName: user.fullName,
      roomId,
      checkInDate,
      checkOutDate,
      guests
    });

    // Send booking confirmation email
    await emailService.sendBookingConfirmationEmail(user.email, booking);

    return sendSuccess(res, 'Room booked successfully!', { booking }, 201);
  } catch (err) {
    return sendError(res, err.message, 400);
  }
};

/**
 * Get bookings for the authenticated customer.
 */
const getMyBookings = async (req, res, next) => {
  try {
    const customerId = req.user.uid;
    const bookings = await bookingService.getBookingsByCustomer(customerId);
    return sendSuccess(res, 'Bookings retrieved successfully.', { bookings });
  } catch (err) {
    next(err);
  }
};

/**
 * Get detailed info of a booking.
 */
const getBookingDetails = async (req, res, next) => {
  try {
    const { id } = req.params;
    const customerId = req.user.uid;
    const role = req.user.role;

    const booking = await bookingService.getBookingById(id);
    if (!booking) {
      return sendError(res, 'Booking reservation not found.', 404);
    }

    // Auth verification: customer must own the booking, unless they are staff/admin
    if (booking.customerId !== customerId && role === ROLES.GUEST) {
      return sendError(res, 'Access denied. You do not have permission to view this booking.', 403);
    }

    return sendSuccess(res, 'Booking details retrieved successfully.', { booking });
  } catch (err) {
    next(err);
  }
};

/**
 * Cancel a booking reservation.
 */
const cancelBooking = async (req, res, next) => {
  try {
    const { id } = req.params;
    const customerId = req.user.uid;

    const cancelledBooking = await bookingService.cancelBooking(id, customerId);
    
    // Send status update notification email
    const user = await dbService.findUserById(customerId);
    if (user) {
      await emailService.sendBookingStatusNotificationEmail(user.email, cancelledBooking);
    }

    return sendSuccess(res, 'Booking reservation cancelled successfully.', { booking: cancelledBooking });
  } catch (err) {
    return sendError(res, err.message, 400);
  }
};

module.exports = {
  createBooking,
  getMyBookings,
  getBookingDetails,
  cancelBooking
};
