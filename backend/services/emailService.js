/**
 * Email Service (Development Mode).
 * Simulates sending recovery and booking transaction messages by printing access templates to the console.
 * Decoupled from controllers to easily swap in real email APIs (Nodemailer/SendGrid) later.
 */

/**
 * Send password reset email link.
 * @param {string} email Target recipient
 * @param {string} resetToken Recovery token
 * @returns {Promise<boolean>} Success status
 */
const sendPasswordResetEmail = async (email, resetToken) => {
  const resetUrl = `http://localhost:5173/reset-password?token=${resetToken}`;

  console.log(`\n===================================================`);
  console.log(`[EMAIL SIMULATOR] Outgoing Reset Password Request`);
  console.log(`To: ${email}`);
  console.log(`Date: ${new Date().toISOString()}`);
  console.log(`Recovery URL: ${resetUrl}`);
  console.log(`===================================================\n`);

  await new Promise(resolve => setTimeout(resolve, 800));
  return true;
};

/**
 * Send booking confirmation email.
 * @param {string} email Recipient email address
 * @param {object} booking Booking data
 * @returns {Promise<boolean>} Success status
 */
const sendBookingConfirmationEmail = async (email, booking) => {
  console.log(`\n===================================================`);
  console.log(`[EMAIL SIMULATOR] Booking Confirmed!`);
  console.log(`To: ${email}`);
  console.log(`Date: ${new Date().toISOString()}`);
  console.log(`Subject: Reservation Confirmed - Ref: ${booking.bookingId}`);
  console.log(`---------------------------------------------------`);
  console.log(`Dear ${booking.customerName || 'Valued Guest'},`);
  console.log(`Thank you for choosing Grand Sierra Resort! Your stay is reserved.`);
  console.log(`\nBooking Ref: ${booking.bookingId}`);
  console.log(`Room Details: Suite ${booking.roomNumber} (${booking.roomType})`);
  console.log(`Stay: ${booking.checkInDate} to ${booking.checkOutDate}`);
  console.log(`Guests: ${booking.numberOfGuests}`);
  console.log(`Total Charge: $${booking.totalAmount}`);
  console.log(`Payment Status: ${booking.paymentStatus}`);
  console.log(`\nWe look forward to welcoming you soon.`);
  console.log(`===================================================\n`);

  await new Promise(resolve => setTimeout(resolve, 800));
  return true;
};

/**
 * Send booking status update notification email.
 * @param {string} email Recipient email address
 * @param {object} booking Booking data
 * @returns {Promise<boolean>} Success status
 */
const sendBookingStatusNotificationEmail = async (email, booking) => {
  console.log(`\n===================================================`);
  console.log(`[EMAIL SIMULATOR] Booking Status Update`);
  console.log(`To: ${email}`);
  console.log(`Date: ${new Date().toISOString()}`);
  console.log(`Subject: Update on Your Stay ${booking.bookingId}`);
  console.log(`---------------------------------------------------`);
  console.log(`Dear ${booking.customerName || 'Valued Guest'},`);
  console.log(`The status of your booking ${booking.bookingId} has been updated.`);
  console.log(`\nNew Status: ${booking.bookingStatus}`);
  console.log(`Room Details: Suite ${booking.roomNumber} (${booking.roomType})`);
  console.log(`Stay: ${booking.checkInDate} to ${booking.checkOutDate}`);
  console.log(`===================================================\n`);

  await new Promise(resolve => setTimeout(resolve, 800));
  return true;
};

module.exports = {
  sendPasswordResetEmail,
  sendBookingConfirmationEmail,
  sendBookingStatusNotificationEmail
};
