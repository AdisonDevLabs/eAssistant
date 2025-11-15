import app from './app.js';
import { config } from './config/env.js';
import pool from './config/database.js'; // Import the pool to test connection

const PORT = config.PORT;

const startServer = async () => {
  try {
    // Test the database connection
    await pool.query('SELECT NOW()');
    console.log('✅ Database connection successful');
    
    // Start the server
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });

  } catch (error) {
    console.error('❌ Failed to start server:');
    console.error(error);
    process.exit(1); // Exit with failure
  }
};

startServer();