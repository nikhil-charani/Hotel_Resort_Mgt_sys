/**
 * Seeding script for development database.
 * Pre-populates Firestore or local JSON users.json with accounts for all roles.
 * Passwords are encrypted with bcrypt.
 */
const { getFallbackPath, initializeDatabase } = require('./database/db');
const { isFirebaseEnabled } = require('./config/firebase');
const dbService = require('./services/dbService');
const authService = require('./services/authService');
const { ROLES } = require('./constants/roles');

const defaultPassword = 'Password123!';

const seedUsers = [
  {
    uid: 'seed-admin-001',
    fullName: 'Admin Manager',
    email: 'admin@grandsierraresort.com',
    phone: '+1 (555) 019-2834',
    role: ROLES.ADMIN
  },
  {
    uid: 'seed-manager-002',
    fullName: 'Arthur Pendragon',
    email: 'manager@grandsierraresort.com',
    phone: '+1 (555) 017-4829',
    role: ROLES.MANAGER
  },
  {
    uid: 'seed-receptionist-003',
    fullName: 'Emily Watson',
    email: 'receptionist@grandsierraresort.com',
    phone: '+1 (555) 016-1192',
    role: ROLES.RECEPTIONIST
  },
  {
    uid: 'seed-housekeeping-004',
    fullName: 'Maria Gomez',
    email: 'housekeeping@grandsierraresort.com',
    phone: '+1 (555) 014-9928',
    role: ROLES.HOUSEKEEPING
  },
  {
    uid: 'seed-restaurant-005',
    fullName: 'Chef Francois',
    email: 'chef@grandsierraresort.com',
    phone: '+1 (555) 013-4422',
    role: ROLES.RESTAURANT
  },
  {
    uid: 'seed-maintenance-006',
    fullName: 'David Miller',
    email: 'engineering@grandsierraresort.com',
    phone: '+1 (555) 012-7733',
    role: ROLES.MAINTENANCE
  },
  {
    uid: 'seed-guest-007',
    fullName: 'John Doe',
    email: 'john@example.com',
    phone: '+1 (555) 301-4455',
    role: ROLES.GUEST
  },
  {
    uid: 'seed-guest-008',
    fullName: 'Guest Account',
    email: 'guest@grandsierraresort.com',
    phone: '+1 (555) 201-8899',
    role: ROLES.GUEST
  }
];

const runSeeding = async () => {
  console.log('Starting database seeding...');
  
  try {
    await initializeDatabase();
    const hash = await authService.hashPassword(defaultPassword);
    
    for (const seedUser of seedUsers) {
      const email = seedUser.email.toLowerCase().trim();
      
      // Check if user already exists
      const existingUser = await dbService.findUserByEmail(email);
      if (existingUser) {
        console.log(`User ${email} already exists. Skipping.`);
        continue;
      }
      
      const record = {
        ...seedUser,
        passwordHash: hash
      };
      
      await dbService.createUser(record);
      console.log(`Seeded user account: ${email} (${seedUser.role.toUpperCase()})`);
    }
    
    console.log('Database seeding process completed successfully.');
    process.exit(0);
  } catch (error) {
    console.error('Database seeding failed:', error);
    process.exit(1);
  }
};

runSeeding();
