/**
 * Email Service (Development Mode).
 * Simulates sending recovery messages by printing access links to the console.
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

  // Simulate networking lag
  await new Promise(resolve => setTimeout(resolve, 800));
  
  return true;
};

module.exports = {
  sendPasswordResetEmail
};
