/**
 * Manager operations controller.
 * Contains endpoint handlers for manager dashboard telemetry, bookings logs,
 * financial report yield aggregations, staff rosters, and reviews feeds.
 */
const managerService = require('../services/managerService');
const { sendSuccess, sendError } = require('../utils/response');

/**
 * Fetch manager dashboard counts and statistics.
 */
const getDashboardStats = async (req, res, next) => {
  try {
    const stats = await managerService.getManagerDashboardStats();
    return sendSuccess(res, 'Dashboard statistics compiled successfully.', stats);
  } catch (err) {
    next(err);
  }
};

/**
 * Get list of bookings with status and client details.
 */
const getBookings = async (req, res, next) => {
  try {
    const bookings = await managerService.getBookingAnalytics();
    return sendSuccess(res, 'Reservations directory retrieved successfully.', { bookings });
  } catch (err) {
    next(err);
  }
};

/**
 * Fetch yield reports (daily, monthly, yearly revenue and trends).
 */
const getRevenue = async (req, res, next) => {
  try {
    const report = await managerService.getRevenueReports();
    return sendSuccess(res, 'Financial yield reports compiled successfully.', report);
  } catch (err) {
    next(err);
  }
};

/**
 * Retrieve active staff members and role departments.
 */
const getStaff = async (req, res, next) => {
  try {
    const staff = await managerService.getStaffPerformance();
    return sendSuccess(res, 'Staff performance roster retrieved successfully.', { staff });
  } catch (err) {
    next(err);
  }
};

/**
 * Fetch customer rating matrices and testimonial summaries.
 */
const getReviews = async (req, res, next) => {
  try {
    const summary = await managerService.getCustomerFeedbackSummary();
    return sendSuccess(res, 'Customer feedback analytics retrieved successfully.', summary);
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getDashboardStats,
  getBookings,
  getRevenue,
  getStaff,
  getReviews
};
