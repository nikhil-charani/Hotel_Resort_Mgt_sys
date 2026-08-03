/**
 * Firebase Admin initialization module.
 * Establishes authentication to Firestore if environment parameters are set.
 */
const admin = require('firebase-admin');
const config = require('./env');

let db = null;
let firebaseInitialized = false;

// Check if Firebase service configuration is present
const hasCredentials = config.FIREBASE.projectId && 
                       config.FIREBASE.privateKey && 
                       config.FIREBASE.clientEmail;

if (hasCredentials) {
  try {
    admin.initializeApp({
      credential: admin.credential.cert({
        projectId: config.FIREBASE.projectId,
        privateKey: config.FIREBASE.privateKey,
        clientEmail: config.FIREBASE.clientEmail
      })
    });
    db = admin.firestore();
    firebaseInitialized = true;
    console.log('Firebase Admin SDK initialized successfully.');
  } catch (error) {
    console.warn('Failed to initialize Firebase Admin SDK. Falling back to local database.', error.message);
  }
} else {
  console.log('No Firebase credentials found in environment. Database service will use local JSON fallback.');
}

module.exports = {
  admin,
  db,
  isFirebaseEnabled: () => firebaseInitialized
};
