/**
 * Customer reviews and feedback service.
 * Handles reviews collection in Firestore or local JSON fallback.
 */
const fs = require('fs').promises;
const path = require('path');
const { db, isFirebaseEnabled } = require('../config/firebase');

const reviewsFilePath = path.join(__dirname, '../reviews.json');

// Helper to read reviews from local JSON
const readLocalReviews = async () => {
  try {
    const data = await fs.readFile(reviewsFilePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
};

// Helper to write reviews to local JSON
const writeLocalReviews = async (reviews) => {
  try {
    await fs.writeFile(reviewsFilePath, JSON.stringify(reviews, null, 2), 'utf8');
  } catch (error) {
    console.error('Error writing to local reviews database:', error);
    throw new Error('Reviews database write failure');
  }
};

// Seed reviews list
const seedReviews = [
  {
    reviewId: 'rev-1',
    customerId: 'seed-guest-007',
    customerName: 'John Doe',
    rating: 5,
    comment: 'An absolute masterpiece of a resort. The penthouse view is worth every penny. Impeccable butler service.',
    date: '2026-07-14'
  },
  {
    reviewId: 'rev-2',
    customerId: 'seed-guest-008',
    customerName: 'Marcus Brody',
    rating: 4,
    comment: 'Exceptional dining experience at the restaurant. Clean rooms, comfortable beds, though checking in took a few extra minutes.',
    date: '2026-07-15'
  },
  {
    reviewId: 'rev-3',
    customerId: 'seed-guest-007',
    customerName: 'Sven Lindqvist',
    rating: 5,
    comment: 'Outstanding hospitality. Spa facilities are top-tier. Will definitely return next summer.',
    date: '2026-07-16'
  }
];

/**
 * Initialize reviews collection with seeds if empty.
 */
const initializeReviews = async () => {
  if (isFirebaseEnabled()) {
    try {
      const snapshot = await db.collection('reviews').limit(1).get();
      if (snapshot.empty) {
        console.log('Seeding reviews to Cloud Firestore...');
        for (const review of seedReviews) {
          await db.collection('reviews').doc(review.reviewId).set(review);
        }
        console.log('Successfully seeded reviews in Firestore.');
      }
    } catch (err) {
      console.error('Failed to seed reviews in Firestore:', err);
    }
  } else {
    try {
      const reviews = await readLocalReviews();
      if (reviews.length === 0) {
        console.log('Seeding reviews to local JSON...');
        await writeLocalReviews(seedReviews);
        console.log('Successfully seeded reviews in local JSON database.');
      }
    } catch (err) {
      console.error('Failed to seed reviews in local database:', err);
    }
  }
};

/**
 * Creates a new guest review.
 */
const createReview = async (reviewData) => {
  const { customerId, customerName, rating, comment } = reviewData;

  if (!rating || rating < 1 || rating > 5) {
    throw new Error('Rating must be between 1 and 5 stars.');
  }
  if (!comment || comment.trim().length === 0) {
    throw new Error('Feedback comment cannot be empty.');
  }

  const reviewId = `rev-${Date.now()}`;
  const timestampDate = new Date().toISOString().split('T')[0];

  const newReview = {
    reviewId,
    customerId,
    customerName,
    rating: parseInt(rating, 10),
    comment: comment.trim(),
    date: timestampDate
  };

  if (isFirebaseEnabled()) {
    await db.collection('reviews').doc(reviewId).set(newReview);
  } else {
    const reviews = await readLocalReviews();
    reviews.push(newReview);
    await writeLocalReviews(reviews);
  }

  return newReview;
};

/**
 * Retrieves all reviews.
 */
const getAllReviews = async () => {
  if (isFirebaseEnabled()) {
    const snapshot = await db.collection('reviews').get();
    const reviews = [];
    snapshot.forEach(doc => reviews.push(doc.data()));
    return reviews.sort((a, b) => new Date(b.date) - new Date(a.date));
  } else {
    const reviews = await readLocalReviews();
    return reviews.sort((a, b) => new Date(b.date) - new Date(a.date));
  }
};

module.exports = {
  initializeReviews,
  createReview,
  getAllReviews
};
