import express from 'express';
import healthRoutes from './healthRoutes.js';
import authRoutes from './authRoutes.js';

const router = express.Router();

// Mount Health Check Routes
router.use('/health', healthRoutes);

// Mount Auth Module Routes
router.use('/auth', authRoutes);

// Room Management Route placeholder
router.use('/rooms', (req, res, next) => {
  res.status(501).json({ message: 'Room management module endpoint placeholder' });
});

// Booking Management Route placeholder
router.use('/bookings', (req, res, next) => {
  res.status(501).json({ message: 'Booking management module endpoint placeholder' });
});

// Payments Route placeholder
router.use('/payments', (req, res, next) => {
  res.status(501).json({ message: 'Payments module endpoint placeholder' });
});

// Housekeeping Route placeholder
router.use('/housekeeping', (req, res, next) => {
  res.status(501).json({ message: 'Housekeeping module endpoint placeholder' });
});

// Restaurant Route placeholder
router.use('/restaurant', (req, res, next) => {
  res.status(501).json({ message: 'Restaurant module endpoint placeholder' });
});

// Maintenance Route placeholder
router.use('/maintenance', (req, res, next) => {
  res.status(501).json({ message: 'Maintenance module endpoint placeholder' });
});

// Reports & Analytics Route placeholder
router.use('/reports', (req, res, next) => {
  res.status(501).json({ message: 'Reports module endpoint placeholder' });
});

export default router;
