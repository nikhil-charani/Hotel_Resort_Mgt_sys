/**
 * Room routes controller.
 * Processes requests for room listings, filtering, and detail lookups.
 */
const roomService = require('../services/roomService');
const { sendSuccess, sendError } = require('../utils/response');

/**
 * Get all rooms with optional filters.
 */
const getRooms = async (req, res, next) => {
  try {
    const { roomType, capacity, minPrice, maxPrice, amenities } = req.query;
    
    // Parse filters
    const filters = {};
    if (roomType) filters.roomType = roomType;
    if (capacity) filters.capacity = capacity;
    if (minPrice) filters.minPrice = minPrice;
    if (maxPrice) filters.maxPrice = maxPrice;
    if (amenities) filters.amenities = amenities;

    const rooms = await roomService.getAllRooms(filters);
    return sendSuccess(res, 'Rooms retrieved successfully.', { rooms });
  } catch (err) {
    next(err);
  }
};

/**
 * Get a specific room's details.
 */
const getRoomDetails = async (req, res, next) => {
  try {
    const { id } = req.params;
    const room = await roomService.getRoomById(id);
    
    if (!room) {
      return sendError(res, 'Selected room not found.', 404);
    }

    return sendSuccess(res, 'Room details retrieved successfully.', { room });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getRooms,
  getRoomDetails
};
