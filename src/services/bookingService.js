/**
 * Frontend booking API service.
 * Manages reservations and invoice printing layout.
 */

const apiRequest = async (url, method = 'GET', body = null, token = null) => {
  const headers = {
    'Content-Type': 'application/json'
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const config = {
    method,
    headers
  };

  if (body) {
    config.body = JSON.stringify(body);
  }

  const response = await fetch(url, config);
  const json = await response.json();

  if (!response.ok) {
    throw new Error(json.message || 'API Request failed');
  }

  return json;
};

export const bookingService = {
  /**
   * Create a booking.
   */
  createBooking: async (token, bookingData) => {
    const response = await apiRequest('/api/bookings', 'POST', bookingData, token);
    return response.data.booking;
  },

  /**
   * Fetch bookings of currently logged-in customer.
   */
  getMyBookings: async (token) => {
    const response = await apiRequest('/api/bookings/my', 'GET', null, token);
    return response.data.bookings;
  },

  /**
   * Cancel booking by ID.
   */
  cancelBooking: async (token, id) => {
    const response = await apiRequest(`/api/bookings/${id}/cancel`, 'PUT', null, token);
    return response.data.booking;
  },

  /**
   * Open a print window with a premium styled invoice.
   */
  downloadInvoice: (booking) => {
    const printWindow = window.open('', '_blank', 'width=800,height=900');
    if (!printWindow) {
      alert('Popup blocker prevented opening invoice. Please enable popups.');
      return;
    }

    const checkInDate = new Date(booking.checkInDate).toLocaleDateString('en-US', { dateStyle: 'long' });
    const checkOutDate = new Date(booking.checkOutDate).toLocaleDateString('en-US', { dateStyle: 'long' });
    const checkIn = new Date(booking.checkInDate);
    const checkOut = new Date(booking.checkOutDate);
    const nights = Math.ceil(Math.abs(checkOut - checkIn) / (1000 * 60 * 60 * 24));
    
    const tax = Math.round(booking.totalAmount * 0.12 * 100) / 100;
    const base = booking.totalAmount - tax;

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Invoice - ${booking.bookingId}</title>
        <style>
          body {
            font-family: 'Inter', system-ui, sans-serif;
            color: #1e293b;
            margin: 0;
            padding: 40px;
            background-color: #ffffff;
          }
          .invoice-box {
            max-width: 800px;
            margin: auto;
            border: 1px solid #e2e8f0;
            padding: 40px;
            border-radius: 12px;
            box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.05);
          }
          .header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-bottom: 2px solid #f1f5f9;
            padding-bottom: 20px;
            margin-bottom: 30px;
          }
          .logo {
            font-family: serif;
            font-size: 24px;
            font-weight: bold;
            color: #0f172a;
            letter-spacing: 0.1em;
          }
          .title {
            font-size: 28px;
            color: #d97706;
            text-transform: uppercase;
            letter-spacing: 0.05em;
          }
          .grid {
            display: grid;
            grid-template-cols: 1fr 1fr;
            gap: 20px;
            margin-bottom: 40px;
          }
          .meta-label {
            font-size: 11px;
            font-weight: 700;
            text-transform: uppercase;
            color: #64748b;
            margin-bottom: 4px;
          }
          .meta-val {
            font-size: 14px;
            color: #0f172a;
            font-weight: 500;
          }
          .table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 40px;
          }
          .table th {
            background-color: #f8fafc;
            border-bottom: 2px solid #e2e8f0;
            padding: 12px;
            font-size: 11px;
            font-weight: 700;
            text-transform: uppercase;
            text-align: left;
            color: #64748b;
          }
          .table td {
            padding: 16px 12px;
            border-bottom: 1px solid #f1f5f9;
            font-size: 14px;
            color: #334155;
          }
          .totals {
            margin-left: auto;
            width: 300px;
          }
          .total-row {
            display: flex;
            justify-content: space-between;
            padding: 8px 0;
            font-size: 14px;
          }
          .grand-total {
            border-top: 2px solid #e2e8f0;
            font-weight: bold;
            font-size: 18px;
            color: #0f172a;
            padding-top: 12px;
            margin-top: 8px;
          }
          .footer {
            text-align: center;
            font-size: 12px;
            color: #94a3b8;
            margin-top: 60px;
            border-top: 1px solid #f1f5f9;
            padding-top: 20px;
          }
          .print-btn {
            display: block;
            width: 120px;
            margin: 20px auto 0 auto;
            padding: 10px 20px;
            background-color: #d97706;
            color: white;
            border: none;
            border-radius: 6px;
            font-weight: 600;
            cursor: pointer;
            text-align: center;
          }
          @media print {
            .print-btn {
              display: none;
            }
            body {
              padding: 0;
            }
            .invoice-box {
              border: none;
              box-shadow: none;
              padding: 0;
            }
          }
        </style>
      </head>
      <body>
        <div class="invoice-box">
          <div class="header">
            <div>
              <div class="logo">GRAND SIERRA RESORT</div>
              <div style="font-size: 12px; color: #64748b; margin-top: 4px;">Luxury Lagoon Drive, Seattle, WA</div>
            </div>
            <div class="title">Invoice</div>
          </div>
          
          <div class="grid">
            <div>
              <div class="meta-label">Billed To</div>
              <div class="meta-val" style="font-weight: 600;">${booking.customerName}</div>
              <div class="meta-val" style="font-size: 12px; color: #64748b;">Guest ID: ${booking.customerId}</div>
            </div>
            <div style="text-align: right;">
              <div class="meta-label">Booking ID</div>
              <div class="meta-val" style="font-family: monospace; font-weight: bold; color: #d97706;">${booking.bookingId}</div>
              <div class="meta-label" style="margin-top: 12px;">Date Issued</div>
              <div class="meta-val">${new Date(booking.createdAt).toLocaleDateString('en-US')}</div>
            </div>
          </div>

          <div class="grid" style="background-color: #f8fafc; padding: 20px; border-radius: 8px;">
            <div>
              <div class="meta-label">Check-In Date</div>
              <div class="meta-val">${checkInDate}</div>
            </div>
            <div>
              <div class="meta-label">Check-Out Date</div>
              <div class="meta-val">${checkOutDate}</div>
            </div>
          </div>

          <table class="table">
            <thead>
              <tr>
                <th>Accommodation</th>
                <th>Quantity</th>
                <th>Price per Night</th>
                <th style="text-align: right;">Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong style="color: #0f172a;">Room ${booking.roomNumber}</strong><br>
                  <span style="font-size: 12px; color: #64748b;">Category: ${booking.roomType} &bull; ${booking.numberOfGuests} Guests</span>
                </td>
                <td>${nights} Night${nights > 1 ? 's' : ''}</td>
                <td>$${Math.round((booking.totalAmount / nights) * 100) / 100}</td>
                <td style="text-align: right; font-weight: 600;">$${booking.totalAmount}</td>
              </tr>
            </tbody>
          </table>

          <div class="totals">
            <div class="total-row">
              <span style="color: #64748b;">Subtotal (Base)</span>
              <span>$${base.toFixed(2)}</span>
            </div>
            <div class="total-row">
              <span style="color: #64748b;">Resort Tax (12%)</span>
              <span>$${tax.toFixed(2)}</span>
            </div>
            <div class="total-row grand-total">
              <span>Total Paid</span>
              <span>$${booking.totalAmount.toFixed(2)}</span>
            </div>
          </div>

          <div class="footer">
            <p>Thank you for choosing Grand Sierra Resort. We look forward to welcoming you back.</p>
            <p style="font-size: 10px; color: #cbd5e1;">Invoice printed from GSR Customer Portal on ${new Date().toLocaleString()}</p>
          </div>
        </div>
        <button class="print-btn" onclick="window.print()">Print Invoice</button>
      </body>
      </html>
    `);
    printWindow.document.close();
  }
};
