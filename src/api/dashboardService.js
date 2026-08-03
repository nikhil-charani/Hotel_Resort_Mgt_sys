/**
 * Frontend Dashboard Service.
 * Serves as the API interface layer for all dashboard module endpoints
 * (such as Rooms, Bookings, Service Tickets, etc.) to keep UI components decoupled.
 */

// Simulated delay helper
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const dashboardService = {
  /**
   * Fetch active dashboard statistics (for future API expansion).
   */
  getSummaryStats: async (accessToken, role) => {
    await delay(300);
    return {
      success: true,
      message: 'Dashboard reports compiled successfully',
      data: {
        role,
        lastSync: new Date().toISOString()
      }
    };
  }
};
