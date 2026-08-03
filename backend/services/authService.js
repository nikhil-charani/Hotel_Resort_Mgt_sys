import { db, auth as firebaseAuth } from '../config/firebase.js';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import { BadRequestError, ConflictError, UnauthorizedError, NotFoundError } from '../utils/errors.js';

// In-memory fallback DB for testing when Firebase credentials are not supplied
const inMemoryUsers = new Map();

/**
 * Normalizes email address for comparison (lowercase & trim).
 */
const normalizeEmail = (email) => (email ? email.trim().toLowerCase() : '');

/**
 * Registers a new user.
 * Creates records in Firestore (if available) and falls back to in-memory storage.
 * If Firebase Admin is available, registers the user in Firebase Auth and sets custom claims.
 */
export const registerUser = async ({ email, password, name, role = 'customer' }) => {
  const normEmail = normalizeEmail(email);
  const hashedPassword = await bcrypt.hash(password, 12);

  // Default standard roles
  const validRoles = ['admin', 'manager', 'receptionist', 'customer', 'housekeeping', 'restaurant', 'maintenance'];
  const userRole = validRoles.includes(role) ? role : 'customer';

  // 1. Check if user already exists
  let userExists = false;
  if (db) {
    try {
      const userRef = db.collection('users').doc(normEmail);
      const doc = await userRef.get();
      userExists = doc.exists;
    } catch (err) {
      console.warn('Firestore read error during registration. Falling back to memory checks.', err.message);
      userExists = inMemoryUsers.has(normEmail);
    }
  } else {
    userExists = inMemoryUsers.has(normEmail);
  }

  if (userExists) {
    throw new ConflictError('A user with this email address already exists.');
  }

  let uid = crypto.randomUUID();
  let firebaseUid = null;

  // 2. Try registering in Firebase Auth first if SDK is initialized
  if (firebaseAuth) {
    try {
      const firebaseUser = await firebaseAuth.createUser({
        email: normEmail,
        password: password,
        displayName: name
      });
      firebaseUid = firebaseUser.uid;
      uid = firebaseUser.uid; // Align local UID with Firebase UID

      // Set custom claims (roles) inside the Firebase token
      await firebaseAuth.setCustomUserClaims(firebaseUid, { role: userRole });
      console.log(`Firebase credentials and custom role claims (${userRole}) set for UID: ${firebaseUid}`);
    } catch (err) {
      console.error('Firebase Auth creation failed during registration:', err.message);
      // We don't crash, we fall back to local credentials registration
    }
  }

  const userData = {
    uid,
    email: normEmail,
    name,
    role: userRole,
    createdAt: new Date().toISOString(),
    firebaseUid
  };

  // 3. Save user with hashed password locally
  const saveUserData = { ...userData, password: hashedPassword };

  if (db) {
    try {
      // Use email as doc ID for quick lookups
      await db.collection('users').doc(normEmail).set(saveUserData);
      console.log(`User registered in Firestore users collection: ${normEmail}`);
    } catch (err) {
      console.error('Failed to save user in Firestore. Saving in memory instead:', err.message);
      inMemoryUsers.set(normEmail, saveUserData);
    }
  } else {
    inMemoryUsers.set(normEmail, saveUserData);
    console.log(`User registered in-memory: ${normEmail}`);
  }

  return userData;
};

/**
 * Authenticates user credentials.
 * Compares hashed password and signs custom JWT payload.
 */
export const loginUser = async ({ email, password }) => {
  const normEmail = normalizeEmail(email);
  let user = null;

  if (db) {
    try {
      const doc = await db.collection('users').doc(normEmail).get();
      if (doc.exists) {
        user = doc.data();
      }
    } catch (err) {
      console.warn('Firestore read error during login. Checking memory fallback.', err.message);
      user = inMemoryUsers.get(normEmail);
    }
  } else {
    user = inMemoryUsers.get(normEmail);
  }

  if (!user) {
    throw new UnauthorizedError('Invalid email or password.');
  }

  // Verify password using bcryptjs
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new UnauthorizedError('Invalid email or password.');
  }

  // Remove password hash from response object
  const { password: _, ...userProfile } = user;
  return userProfile;
};

/**
 * Synchronizes client-side Firebase Auth logins with the backend Firestore profile.
 * Verifies ID token, populates custom role claims, and syncs document profiles.
 */
export const syncFirebaseUser = async (firebaseIdToken) => {
  if (!firebaseAuth) {
    throw new BadRequestError('Firebase Admin SDK is not initialized. Firebase login sync unavailable.');
  }

  try {
    // Verify Firebase ID Token
    const decodedToken = await firebaseAuth.verifyIdToken(firebaseIdToken);
    const { uid, email, name, picture } = decodedToken;
    const normEmail = normalizeEmail(email);

    let userProfile = null;

    if (db) {
      const userRef = db.collection('users').doc(normEmail);
      const doc = await userRef.get();

      if (!doc.exists) {
        // Create matching Firestore profile
        userProfile = {
          uid,
          email: normEmail,
          name: name || normEmail.split('@')[0],
          role: 'customer', // default role
          createdAt: new Date().toISOString(),
          firebaseUid: uid,
          picture: picture || null
        };
        await userRef.set(userProfile);
        
        // Sync Firebase Custom Claim
        await firebaseAuth.setCustomUserClaims(uid, { role: 'customer' });
        console.log(`Created new Firestore profile & synced customer claims for Firebase user: ${normEmail}`);
      } else {
        userProfile = doc.data();
        
        // Ensure custom claims match Firestore role
        if (decodedToken.role !== userProfile.role) {
          await firebaseAuth.setCustomUserClaims(uid, { role: userProfile.role });
          console.log(`Updated Firebase custom claims to match Firestore role (${userProfile.role}) for user: ${normEmail}`);
        }
      }
    } else {
      // In memory sync mock
      if (!inMemoryUsers.has(normEmail)) {
        userProfile = {
          uid,
          email: normEmail,
          name: name || normEmail.split('@')[0],
          role: 'customer',
          createdAt: new Date().toISOString(),
          firebaseUid: uid,
          picture: picture || null
        };
        inMemoryUsers.set(normEmail, userProfile);
      } else {
        userProfile = inMemoryUsers.get(normEmail);
      }
    }

    const { password: _, ...cleanProfile } = userProfile;
    return cleanProfile;
  } catch (err) {
    throw new UnauthorizedError(`Firebase Token Sync failed: ${err.message}`);
  }
};

/**
 * Creates password reset token, saves it to user record, and returns it.
 */
export const requestPasswordReset = async (email) => {
  const normEmail = normalizeEmail(email);
  let user = null;
  let userDocRef = null;

  if (db) {
    try {
      userDocRef = db.collection('users').doc(normEmail);
      const doc = await userDocRef.get();
      if (doc.exists) {
        user = doc.data();
      }
    } catch (err) {
      console.warn('Firestore error searching user for password reset.', err.message);
    }
  }

  // Try in-memory if not found in db or db isn't available
  if (!user) {
    user = inMemoryUsers.get(normEmail);
  }

  if (!user) {
    throw new NotFoundError('No user registered with this email address.');
  }

  // Generate secure reset token
  const resetToken = crypto.randomBytes(32).toString('hex');
  const hashedToken = crypto.createHash('sha256').update(resetToken).digest('hex');
  const tokenExpiry = Date.now() + 3600000; // 1 hour expiry

  if (db && userDocRef) {
    await userDocRef.update({
      passwordResetToken: hashedToken,
      passwordResetExpires: tokenExpiry
    });
  } else {
    const memUser = inMemoryUsers.get(normEmail);
    if (memUser) {
      memUser.passwordResetToken = hashedToken;
      memUser.passwordResetExpires = tokenExpiry;
      inMemoryUsers.set(normEmail, memUser);
    }
  }

  return resetToken;
};

/**
 * Validates reset token and sets new password.
 */
export const resetUserPassword = async (resetToken, newPassword) => {
  const hashedToken = crypto.createHash('sha256').update(resetToken).digest('hex');
  let user = null;
  let userKey = null;

  // Search Firestore
  if (db) {
    try {
      const querySnap = await db.collection('users')
        .where('passwordResetToken', '==', hashedToken)
        .get();

      if (!querySnap.empty) {
        const doc = querySnap.docs[0];
        user = doc.data();
        userKey = doc.id;
      }
    } catch (err) {
      console.warn('Firestore reset password query failed:', err.message);
    }
  }

  // If not found in db, search in-memory users
  if (!user) {
    for (const [email, memUser] of inMemoryUsers.entries()) {
      if (memUser.passwordResetToken === hashedToken) {
        user = memUser;
        userKey = email;
        break;
      }
    }
  }

  if (!user) {
    throw new BadRequestError('Password reset token is invalid.');
  }

  // Check expiry
  if (user.passwordResetExpires < Date.now()) {
    throw new BadRequestError('Password reset token has expired.');
  }

  // Hash new password and clear tokens
  const hashedPassword = await bcrypt.hash(newPassword, 12);

  if (db && userKey) {
    await db.collection('users').doc(userKey).update({
      password: hashedPassword,
      passwordResetToken: null,
      passwordResetExpires: null
    });
  } else if (userKey) {
    const memUser = inMemoryUsers.get(userKey);
    memUser.password = hashedPassword;
    memUser.passwordResetToken = null;
    memUser.passwordResetExpires = null;
    inMemoryUsers.set(userKey, memUser);
  }

  return { email: user.email };
};

/**
 * Utility to query user details by email for route inspection.
 */
export const getUserByEmail = async (email) => {
  const normEmail = normalizeEmail(email);
  if (db) {
    const doc = await db.collection('users').doc(normEmail).get();
    if (doc.exists) {
      const { password: _, ...profile } = doc.data();
      return profile;
    }
  }
  
  const memUser = inMemoryUsers.get(normEmail);
  if (memUser) {
    const { password: _, ...profile } = memUser;
    return profile;
  }

  throw new NotFoundError('User profile not found.');
};
