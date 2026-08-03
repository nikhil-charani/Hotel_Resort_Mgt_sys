import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { getHealthStatus } from './controllers/healthController.js';
import apiRouter from './routes/index.js';
import { errorHandler } from './middleware/errorHandler.js';
import { NotFoundError } from './utils/errors.js';

// Handle uncaught exceptions globally before doing anything else
process.on('uncaughtException', (err) => {
  console.error('UNCAUGHT EXCEPTION! 💥 Shutting down...');
  console.error(err.name, err.message, err.stack);
  process.exit(1);
});

// Load environment variables
dotenv.config();

const app = express();

// 1. CORS Middleware Configuration
const corsOptions = {
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
  optionsSuccessStatus: 200
};
app.use(cors(corsOptions));

// 2. Body Parser Middleware
app.use(express.json({ limit: '10kb' })); // Parsers JSON bodies with limit
app.use(express.urlencoded({ extended: true, limit: '10kb' })); // Parses urlencoded payloads

// 3. Root Endpoint Health Check (GET /)
// Returns simple server-running confirmation as required by Phase 2 spec
app.get('/', getHealthStatus);

// 4. API Routes Router
app.use('/api/v1', apiRouter);

// 5. Catch-all for undefined routes
app.all('*', (req, res, next) => {
  next(new NotFoundError(`Can't find ${req.originalUrl} on this server!`));
});

// 6. Centralized Global Error Handler Middleware
app.use(errorHandler);

// Set up server listening port
const port = process.env.PORT || 5000;
const server = app.listen(port, () => {
  console.log(`===================================================`);
  console.log(`Hotel Management Backend running in ${process.env.NODE_ENV || 'development'} mode.`);
  console.log(`Server listening on port: ${port}`);
  console.log(`Health Check: GET http://localhost:${port}/`);
  console.log(`API Base:     GET http://localhost:${port}/api/v1/health`);
  console.log(`===================================================`);
});

// Handle unhandled promise rejections globally
process.on('unhandledRejection', (err) => {
  console.error('UNHANDLED REJECTION! 💥 Shutting down gracefully...');
  console.error(err.name, err.message, err.stack);
  server.close(() => {
    process.exit(1);
  });
});

// Handle termination signals gracefully
process.on('SIGTERM', () => {
  console.log('👋 SIGTERM received. Shutting down gracefully...');
  server.close(() => {
    console.log('💥 Process terminated!');
  });
});
