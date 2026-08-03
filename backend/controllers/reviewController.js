/**
 * Review controller.
 * Handles customer reviews submission and fetching.
 */
const reviewService = require('../services/reviewService');
const dbService = require('../services/dbService');
const { sendSuccess, sendError } = require('../utils/response');

/**
 * Fetch all reviews.
 */
const getReviews = async (req, res, next) => {
  try {
    const reviews = await reviewService.getAllReviews();
    return sendSuccess(res, 'Reviews retrieved successfully.', { reviews });
  } catch (err) {
    next(err);
  }
};

/**
 * Post a new review.
 */
const createReview = async (req, res, next) => {
  try {
    const { rating, comment } = req.body;
    const customerId = req.user.uid;

    const user = await dbService.findUserById(customerId);
    if (!user) {
      return sendError(res, 'Session expired. Please log in again.', 401);
    }

    const review = await reviewService.createReview({
      customerId,
      customerName: user.fullName,
      rating,
      comment
    });

    return sendSuccess(res, 'Thank you for your feedback! Review submitted.', { review }, 201);
  } catch (err) {
    return sendError(res, err.message, 400);
  }
};

module.exports = {
  getReviews,
  createReview
};
