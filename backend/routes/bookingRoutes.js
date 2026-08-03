/**
 * Booking routes.
 * Maps endpoints to bookingController handlers under JWT protection.
 */
const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');
const authenticateToken = require('../middleware/authenticateToken');

// All booking routes require a valid customer/user token session
router.use(authenticateToken);

router.post('/', bookingController.createBooking);
router.get('/my', bookingController.getMyBookings);
router.get('/:id', bookingController.getBookingDetails);
router.put('/:id/cancel', bookingController.cancelBooking);

module.exports = router;
