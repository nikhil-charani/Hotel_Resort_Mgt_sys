/**
 * Server startup entry point.
 * Separates startup listener from Express configuration.
 */
const app = require('./app');
const config = require('./config/env');
const { initializeDatabase } = require('./database/db');

// Start backend listener
const startServer = async () => {
  try {
    // Initialize database connectivity (Firestore or local fallback)
    await initializeDatabase();
    
    const server = app.listen(config.PORT, () => {
      console.log(`===================================================`);
      console.log(`GRAND SIERRA RESORT STAFF INTRANET API SERVING ON:`);
      console.log(`http://localhost:${config.PORT}`);
      console.log(`Environment: Development`);
      console.log(`===================================================`);
    });
    
    // Graceful Shutdown handling
    const gracefulShutdown = (signal) => {
      console.log(`\nReceived ${signal}. Shutting down API server gracefully.`);
      server.close(() => {
        console.log('HTTP server closed.');
        process.exit(0);
      });
    };
    
    process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
    process.on('SIGINT', () => gracefulShutdown('SIGINT'));
    
  } catch (error) {
    console.error('Server failed to start:', error);
    process.exit(1);
  }
};

startServer();
