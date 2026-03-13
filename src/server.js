// Load environment variables as the first step to ensure configuration is available globally
require('dotenv').config();

// Import the configured Express application and Database instance
const app = require('./app');
const sequelize = require('./config/database');
const { User, Project, DailyReport } = require('./models');

// Configuration constants derived from environment with safe fallbacks
const PORT = process.env.PORT || 5000;
const NODE_ENV = process.env.NODE_ENV || 'development';

/**
 * Server Lifecycle Initialization
 * This asynchronous function ensures the database is ready before starting the web server.
 * This prevents "connection refused" errors or model inconsistency on startup.
 */
const startServer = async () => {
  try {
    console.log('🚀 Starting internship backend server...');
    console.log(`📝 Environment: ${NODE_ENV}`);

    // Step 1: Verify the connection to the MySQL database
    console.log('🔗 Authenticating database connection...');
    await sequelize.authenticate();
    console.log('✅ Database connection established');

    /**
     * Step 2: Database Schema Synchronization
     * { alter: false } ensures we don't accidentally drop or change production columns.
     * In a production environment, migrations are preferred over .sync().
     */
    console.log('📦 Synchronizing database models...');
    await sequelize.sync({ alter: false });
    console.log('✅ Database models synchronized');

    // Step 3: Listen for incoming traffic
    console.log(`🌐 Starting Express server on port ${PORT}...`);
    app.listen(PORT, () => {
      console.log(`✅ Server running on http://localhost:${PORT}`);
      console.log(`📚 API Documentation: http://localhost:${PORT}/api`);
      console.log(`❤️  Health check: http://localhost:${PORT}/health`);
      console.log('\n✨ Backend is ready to accept requests!\n');
    });
  } catch (error) {
    // Graceful error handling for startup failures
    console.error('❌ Failed to start server:');
    console.error(`   Error: ${error.message}`);
    if (error.original) {
      console.error(`   Database: ${error.original.message}`);
    }
    console.error('\n⚠️  Please check your configuration and try again.\n');
    process.exit(1);
  }
};

// Initiate server startup
startServer();

module.exports = app;
