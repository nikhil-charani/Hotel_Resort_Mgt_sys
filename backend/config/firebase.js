import admin from 'firebase-admin';
import fs from 'fs';
import path from 'path';

let firebaseApp = null;
let auth = null;
let db = null;

const initializeFirebase = () => {
  try {
    // Check if service account key is directly in environment variables
    if (process.env.FIREBASE_SERVICE_ACCOUNT_KEY) {
      const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY);
      firebaseApp = admin.initializeApp({
        credential: admin.credential.cert(serviceAccount)
      });
      console.log('Firebase Admin SDK initialized successfully via inline environment key.');
    }
    // Check if path to credential file exists
    else if (process.env.FIREBASE_CREDENTIALS_PATH) {
      const resolvedPath = path.resolve(process.env.FIREBASE_CREDENTIALS_PATH);
      if (fs.existsSync(resolvedPath)) {
        const fileContent = fs.readFileSync(resolvedPath, 'utf8');
        const serviceAccount = JSON.parse(fileContent);
        firebaseApp = admin.initializeApp({
          credential: admin.credential.cert(serviceAccount)
        });
        console.log(`Firebase Admin SDK initialized successfully via file: ${resolvedPath}`);
      } else {
        console.warn(`Firebase warning: Credentials file not found at path "${resolvedPath}". Firebase features will be disabled.`);
      }
    } else {
      console.warn('Firebase warning: Neither FIREBASE_SERVICE_ACCOUNT_KEY nor FIREBASE_CREDENTIALS_PATH environment variable is configured.');
    }

    if (firebaseApp) {
      auth = admin.auth(firebaseApp);
      db = admin.firestore(firebaseApp);
    }
  } catch (error) {
    console.error('Failed to initialize Firebase Admin SDK:', error.message);
  }
};

// Execute initialization
initializeFirebase();

export { admin, auth, db };
export default firebaseApp;
