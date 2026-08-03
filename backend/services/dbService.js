/**
 * Database abstraction service.
 * Implements CRUD actions on the 'users' collection using Firestore or a local JSON file.
 */
const fs = require('fs').promises;
const { db, isFirebaseEnabled } = require('../config/firebase');
const { getFallbackPath } = require('../database/db');

// Helper to read users from the local JSON file
const readLocalUsers = async () => {
  const filePath = getFallbackPath();
  try {
    const data = await fs.readFile(filePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading local JSON database:', error);
    return [];
  }
};

// Helper to write users to the local JSON file
const writeLocalUsers = async (users) => {
  const filePath = getFallbackPath();
  try {
    await fs.writeFile(filePath, JSON.stringify(users, null, 2), 'utf8');
  } catch (error) {
    console.error('Error writing to local JSON database:', error);
    throw new Error('Database write failure');
  }
};

/**
 * Creates a user.
 * @param {Object} user 
 * @returns {Promise<Object>} Created user
 */
const createUser = async (user) => {
  const timestamp = new Date().toISOString();
  const newUser = {
    ...user,
    email: user.email.toLowerCase().trim(),
    fullName: user.fullName.trim(),
    phone: user.phone.trim(),
    isActive: user.isActive !== undefined ? user.isActive : true,
    createdAt: timestamp,
    updatedAt: timestamp
  };

  if (isFirebaseEnabled()) {
    // Firestore write
    const userRef = db.collection('users').doc(newUser.uid);
    await userRef.set(newUser);
    return newUser;
  } else {
    // Local JSON write
    const users = await readLocalUsers();
    
    // Double check email uniqueness
    const exists = users.some(u => u.email.toLowerCase() === newUser.email.toLowerCase());
    if (exists) {
      throw new Error('Email already exists');
    }

    users.push(newUser);
    await writeLocalUsers(users);
    return newUser;
  }
};

/**
 * Finds user by email.
 * @param {string} email 
 * @returns {Promise<Object|null>} User or null
 */
const findUserByEmail = async (email) => {
  const targetEmail = email.toLowerCase().trim();

  if (isFirebaseEnabled()) {
    const snapshot = await db.collection('users')
      .where('email', '==', targetEmail)
      .limit(1)
      .get();
    
    if (snapshot.empty) {
      return null;
    }
    return snapshot.docs[0].data();
  } else {
    const users = await readLocalUsers();
    const user = users.find(u => u.email.toLowerCase() === targetEmail);
    return user || null;
  }
};

/**
 * Finds user by UID.
 * @param {string} uid 
 * @returns {Promise<Object|null>} User or null
 */
const findUserById = async (uid) => {
  if (isFirebaseEnabled()) {
    const doc = await db.collection('users').doc(uid).get();
    if (!doc.exists) {
      return null;
    }
    return doc.data();
  } else {
    const users = await readLocalUsers();
    const user = users.find(u => u.uid === uid);
    return user || null;
  }
};

/**
 * Updates a user's details.
 * @param {string} uid 
 * @param {Object} updates 
 * @returns {Promise<Object|null>} Updated user data
 */
const updateUser = async (uid, updates) => {
  const cleanUpdates = { ...updates, updatedAt: new Date().toISOString() };
  
  // Prevent altering uid
  delete cleanUpdates.uid;

  if (isFirebaseEnabled()) {
    const userRef = db.collection('users').doc(uid);
    await userRef.update(cleanUpdates);
    const updatedDoc = await userRef.get();
    return updatedDoc.data();
  } else {
    const users = await readLocalUsers();
    const index = users.findIndex(u => u.uid === uid);
    if (index === -1) {
      return null;
    }

    // Apply updates
    users[index] = { ...users[index], ...cleanUpdates };
    await writeLocalUsers(users);
    return users[index];
  }
};

/**
 * Lists all users.
 * @returns {Promise<Array>} User array
 */
const getAllUsers = async () => {
  if (isFirebaseEnabled()) {
    const snapshot = await db.collection('users').get();
    const users = [];
    snapshot.forEach(doc => users.push(doc.data()));
    return users;
  } else {
    return await readLocalUsers();
  }
};

module.exports = {
  createUser,
  findUserByEmail,
  findUserById,
  updateUser,
  getAllUsers
};
