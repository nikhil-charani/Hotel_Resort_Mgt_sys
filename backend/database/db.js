/**
 * Database connection setup.
 * Checks for Firebase connectivity and creates fallback files if necessary.
 */
const fs = require('fs').promises;
const path = require('path');
const { isFirebaseEnabled } = require('../config/firebase');

const fallbackPath = path.join(__dirname, '../users.json');

const initializeDatabase = async () => {
  if (isFirebaseEnabled()) {
    console.log('Database Mode: Cloud Firestore Active');
    return;
  }

  console.log('Database Mode: Local JSON File Fallback Active');
  
  // Verify that users.json exists or create it with an empty array
  try {
    await fs.access(fallbackPath);
    console.log(`Local JSON database exists at: ${fallbackPath}`);
  } catch (error) {
    try {
      await fs.writeFile(fallbackPath, JSON.stringify([], null, 2));
      console.log(`Created new local JSON database fallback at: ${fallbackPath}`);
    } catch (writeError) {
      console.error(`Fatal: Failed to create local JSON fallback file: ${writeError.message}`);
      throw writeError;
    }
  }
};

module.exports = {
  initializeDatabase,
  getFallbackPath: () => fallbackPath
};
