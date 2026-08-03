/**
 * Room management service.
 * Handles rooms collection in Firestore or local JSON fallback.
 */
const fs = require('fs').promises;
const path = require('path');
const { db, isFirebaseEnabled } = require('../config/firebase');

const roomsFilePath = path.join(__dirname, '../rooms.json');

// Helper to read rooms from local JSON
const readLocalRooms = async () => {
  try {
    const data = await fs.readFile(roomsFilePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    // If file doesn't exist, return empty array
    return [];
  }
};

// Helper to write rooms to local JSON
const writeLocalRooms = async (rooms) => {
  try {
    await fs.writeFile(roomsFilePath, JSON.stringify(rooms, null, 2), 'utf8');
  } catch (error) {
    console.error('Error writing to local rooms database:', error);
    throw new Error('Rooms database write failure');
  }
};

// Seed data definition
const seedRooms = [
  {
    roomId: 'room-101',
    roomNumber: '101',
    roomType: 'Standard Room',
    price: 150,
    capacity: 2,
    amenities: ['WiFi', 'AC', 'TV'],
    images: ['https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=600'],
    availability: true,
    description: 'Our Standard Room offers comfort and value, equipped with basic modern amenities. Perfect for business travelers or short-stay couples looking for standard resort hospitality.',
    facilities: ['En-suite Shower', 'Work Desk', 'Electronic Safe', 'Complimentary Bottled Water']
  },
  {
    roomId: 'room-102',
    roomNumber: '102',
    roomType: 'Standard Room',
    price: 150,
    capacity: 2,
    amenities: ['WiFi', 'AC', 'TV'],
    images: ['https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=600'],
    availability: true,
    description: 'A cozy standard retreat offering modern design, a queen bed, and quick access to the resort amenities. Ideal for a relaxed stay.',
    facilities: ['En-suite Shower', 'Hair Dryer', 'Electronic Safe', 'Complimentary Bottled Water']
  },
  {
    roomId: 'room-201',
    roomNumber: '201',
    roomType: 'Deluxe Room',
    price: 280,
    capacity: 3,
    amenities: ['WiFi', 'AC', 'TV', 'Breakfast'],
    images: ['https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&q=80&w=600'],
    availability: true,
    description: 'A spacious Deluxe Room boasting refined interiors, a private balcony with garden views, and a complimentary buffet breakfast. Perfect for small families.',
    facilities: ['Bathtub & Shower', 'Balcony', 'Mini Bar', 'Bathrobes', 'Daily Newspaper']
  },
  {
    roomId: 'room-202',
    roomNumber: '202',
    roomType: 'Deluxe Room',
    price: 280,
    capacity: 3,
    amenities: ['WiFi', 'AC', 'TV', 'Breakfast'],
    images: ['https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&q=80&w=600'],
    availability: true,
    description: 'An elegant Deluxe sanctuary with double beds, garden view veranda, and a complementary gourmet breakfast card. Feel the luxury comfort.',
    facilities: ['Bathtub & Shower', 'Veranda', 'Mini Bar', 'Coffee & Tea Maker']
  },
  {
    roomId: 'room-301',
    roomNumber: '301',
    roomType: 'Suite Room',
    price: 550,
    capacity: 4,
    amenities: ['WiFi', 'AC', 'TV', 'Breakfast', 'Swimming Pool'],
    images: ['https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&q=80&w=600'],
    availability: true,
    description: 'The Executive Suite Room includes a separate living area, high-end decor, panoramic windows overlooking the resort lagoon, and direct swimming pool access passes.',
    facilities: ['Lagoon View', 'Separate Living Room', 'Espresso Machine', 'Luxury Spa Toiletries', 'Walk-in Closet']
  },
  {
    roomId: 'room-401',
    roomNumber: '401',
    roomType: 'Luxury Villa',
    price: 1200,
    capacity: 6,
    amenities: ['WiFi', 'AC', 'TV', 'Breakfast', 'Swimming Pool'],
    images: ['https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=600'],
    availability: true,
    description: 'Indulge in our ultimate Luxury Villa. Featuring a private heated swimming pool, butler service, large terrace overlooking the ocean, and space for a large party or family.',
    facilities: ['Private Swimming Pool', 'Personal Butler Service', 'Ocean View Terrace', 'Fully Equipped Kitchenette', 'Home Theatre Sound System']
  }
];

/**
 * Initialize rooms collection.
 * Creates seed rooms if they do not exist.
 */
const initializeRooms = async () => {
  if (isFirebaseEnabled()) {
    try {
      const snapshot = await db.collection('rooms').limit(1).get();
      if (snapshot.empty) {
        console.log('Seeding rooms to Cloud Firestore...');
        for (const room of seedRooms) {
          await db.collection('rooms').doc(room.roomId).set(room);
        }
        console.log('Successfully seeded rooms in Firestore.');
      }
    } catch (err) {
      console.error('Failed to seed rooms in Firestore:', err);
    }
  } else {
    try {
      const rooms = await readLocalRooms();
      if (rooms.length === 0) {
        console.log('Seeding rooms to local JSON...');
        await writeLocalRooms(seedRooms);
        console.log('Successfully seeded rooms in local JSON database.');
      }
    } catch (err) {
      console.error('Failed to seed rooms in local database:', err);
    }
  }
};

/**
 * Get all rooms with optional filters.
 */
const getAllRooms = async (filters = {}) => {
  let rooms = [];
  if (isFirebaseEnabled()) {
    const snapshot = await db.collection('rooms').get();
    snapshot.forEach(doc => rooms.push(doc.data()));
  } else {
    rooms = await readLocalRooms();
  }

  // Apply filters in code to ensure uniform behaviour in both modes
  if (filters.roomType) {
    rooms = rooms.filter(r => r.roomType === filters.roomType);
  }
  if (filters.capacity) {
    const minCap = parseInt(filters.capacity, 10);
    rooms = rooms.filter(r => r.capacity >= minCap);
  }
  if (filters.minPrice) {
    rooms = rooms.filter(r => r.price >= parseFloat(filters.minPrice));
  }
  if (filters.maxPrice) {
    rooms = rooms.filter(r => r.price <= parseFloat(filters.maxPrice));
  }
  if (filters.amenities) {
    // Expecting array of strings or comma-separated string
    const targetAmenities = Array.isArray(filters.amenities) 
      ? filters.amenities 
      : filters.amenities.split(',').map(a => a.trim());
    rooms = rooms.filter(r => 
      targetAmenities.every(amenity => r.amenities.includes(amenity))
    );
  }

  return rooms;
};

/**
 * Get room by ID.
 */
const getRoomById = async (id) => {
  if (isFirebaseEnabled()) {
    const doc = await db.collection('rooms').doc(id).get();
    return doc.exists ? doc.data() : null;
  } else {
    const rooms = await readLocalRooms();
    return rooms.find(r => r.roomId === id) || null;
  }
};

/**
 * Update room status.
 */
const updateRoomStatus = async (roomId, availabilityStatus) => {
  const isAvailable = availabilityStatus === 'Available' || availabilityStatus === true;
  
  if (isFirebaseEnabled()) {
    await db.collection('rooms').doc(roomId).update({ availability: isAvailable });
  } else {
    const rooms = await readLocalRooms();
    const index = rooms.findIndex(r => r.roomId === roomId);
    if (index !== -1) {
      rooms[index].availability = isAvailable;
      await writeLocalRooms(rooms);
    }
  }
};

/**
 * Check if a room is available for a date range.
 * Overlaps occur if: BookingStart < EndDate AND BookingEnd > StartDate
 */
const checkRoomAvailability = async (roomId, checkInStr, checkOutStr) => {
  const checkIn = new Date(checkInStr);
  const checkOut = new Date(checkOutStr);

  if (isNaN(checkIn.getTime()) || isNaN(checkOut.getTime()) || checkIn >= checkOut) {
    return false;
  }

  let bookings = [];
  if (isFirebaseEnabled()) {
    const snapshot = await db.collection('bookings')
      .where('roomId', '==', roomId)
      .where('bookingStatus', 'in', ['Confirmed', 'Checked-In', 'Pending'])
      .get();
    snapshot.forEach(doc => bookings.push(doc.data()));
  } else {
    try {
      const allBookings = JSON.parse(await fs.readFile(path.join(__dirname, '../bookings.json'), 'utf8'));
      bookings = allBookings.filter(b => b.roomId === roomId && ['Confirmed', 'Checked-In', 'Pending'].includes(b.bookingStatus));
    } catch (e) {
      bookings = [];
    }
  }

  // Check overlap: start1 < end2 AND end1 > start2
  const isOverlapping = bookings.some(b => {
    const bIn = new Date(b.checkInDate);
    const bOut = new Date(b.checkOutDate);
    return checkIn < bOut && checkOut > bIn;
  });

  return !isOverlapping;
};

module.exports = {
  initializeRooms,
  getAllRooms,
  getRoomById,
  updateRoomStatus,
  checkRoomAvailability
};
