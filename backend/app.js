/**
 * Express application configuration.
 * Configures middleware, security, logging, and routing.
 */
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');

// Load environment config first
const config = require('./config/env');

const app = express();

// Security Middlewares
app.use(helmet());
app.use(cors({
  origin: true, // In development, allow frontend connections
  credentials: true
}));

// Request Logging
app.use(morgan('dev'));

// JSON Body Parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Centralized Rate Limiter for sensitive Auth Endpoints
const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 20, // Limit each IP to 20 auth attempts per windowMs
  message: {
    success: false,
    message: 'Too many authentication attempts from this IP, please try again after 15 minutes.'
  },
  standardHeaders: true,
  legacyHeaders: false
});

// Import route definitions
const authRoutes = require('./routes/authRoutes');
const roomRoutes = require('./routes/roomRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const reviewRoutes = require('./routes/reviewRoutes');
const errorHandler = require('./middleware/errorHandler');

// Map Authentication Routes with rate limiter
app.use('/api/auth', authRateLimiter, authRoutes);
app.use('/api/rooms', roomRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/manager', require('./routes/managerRoutes'));
app.use('/api/restaurant', require('./routes/restaurantRoutes'));

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is healthy',
    data: { timestamp: new Date().toISOString() }
  });
});

// Fallback 404 Route handler
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: `Resource not found: ${req.method} ${req.originalUrl}`
  });
});

// Centralized Error Handling Middleware
app.use(errorHandler);

module.exports = app;
