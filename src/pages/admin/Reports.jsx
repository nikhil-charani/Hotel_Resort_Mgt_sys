import React, { useState } from 'react';
import { BarChart3, TrendingUp, DollarSign, Activity, Download, Calendar, Filter } from 'lucide-react';
import { useSimulation } from '../../context/SimulationContext';

export default function AdminReports() {
  const { bookings, rooms, employees, serviceRequests, restaurantOrders } = useSimulation();

  // Selection state
  const [reportType, setReportType] = useState('bookings');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const totalRev = bookings.reduce((acc, curr) => acc + curr.totalAmount, 0);
  const averageBooking = bookings.length > 0 ? Math.round(totalRev / bookings.length) : 0;
  const occupiedCount = rooms.filter(r => r.status === 'Occupied').length;
  const occupancyRate = Math.round((occupiedCount / rooms.length) * 100);

  // Helper to compile filtered records
  const getFilteredData = () => {
    let rawData = [];
    if (reportType === 'bookings') {
      rawData = bookings;
    } else if (reportType === 'payments') {
      // payments are derived from bookings totalAmount and restaurant orders totalAmount
      const bookingPayments = bookings.map(b => ({
        id: b.bookingId,
        date: b.checkInDate,
        amount: b.totalAmount,
        type: 'Room Booking',
        status: b.paymentStatus || 'Paid'
      }));
      const foodPayments = restaurantOrders.map(o => ({
        id: o.orderId,
        date: new Date(o.createdAt || Date.now()).toISOString().split('T')[0],
        amount: o.totalAmount,
        type: 'Room Service Dining',
        status: o.paymentStatus || 'Paid'
      }));
      rawData = [...bookingPayments, ...foodPayments];
    } else if (reportType === 'employees') {
      rawData = employees;
    } else if (reportType === 'maintenance') {
      rawData = serviceRequests;
    }

    return rawData.filter(item => {
      // 1. Date Filter
      if (startDate) {
        const itemDate = new Date(item.date || item.checkInDate || item.createdAt || Date.now());
        if (itemDate < new Date(startDate)) return false;
      }
      if (endDate) {
        const itemDate = new Date(item.date || item.checkInDate || item.createdAt || Date.now());
        if (itemDate > new Date(endDate)) return false;
      }

      // 2. Status Filter
      if (statusFilter !== 'all') {
        const status = (item.bookingStatus || item.status || item.paymentStatus || '').toLowerCase();
        if (status !== statusFilter.toLowerCase()) return false;
      }

      // 3. Category Filter
      if (categoryFilter !== 'all') {
        const category = (item.roomType || item.type || item.role || item.category || '').toLowerCase();
        if (category !== categoryFilter.toLowerCase()) return false;
      }

      return true;
    });
  };

  const filteredData = getFilteredData();

  // Helper to trigger browser download
  const handleDownloadCSV = () => {
    if (filteredData.length === 0) return;

    let headers = [];
    let rows = [];

    if (reportType === 'bookings') {
      headers = ['Booking ID', 'Customer Name', 'Room No', 'Room Type', 'Check-In', 'Check-Out', 'Amount', 'Status'];
      rows = filteredData.map(b => [
        b.bookingId,
        b.customerName,
        b.roomNumber,
        b.roomType,
        b.checkInDate,
        b.checkOutDate,
        `$${b.totalAmount}`,
        b.bookingStatus
      ]);
    } else if (reportType === 'payments') {
      headers = ['Payment Ref ID', 'Date', 'Amount', 'Source Type', 'Status'];
      rows = filteredData.map(p => [
        p.id,
        p.date,
        `$${p.amount}`,
        p.type,
        p.status
      ]);
    } else if (reportType === 'employees') {
      headers = ['Employee ID', 'Full Name', 'Email', 'Role', 'Status'];
      rows = filteredData.map(e => [
        e.uid,
        e.fullName,
        e.email,
        e.role,
        e.isActive ? 'Active' : 'Suspended'
      ]);
    } else if (reportType === 'maintenance') {
      headers = ['Request ID', 'Room No', 'Issue Description', 'Urgency', 'Status'];
      rows = filteredData.map(m => [
        m.id,
        m.roomNumber,
        m.description,
        m.urgency,
        m.status
      ]);
    }

    const csvContent = [
      headers.join(','),
      ...rows.map(r => r.map(val => `"${String(val).replace(/"/g, '""')}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `${reportType}_report_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 space-y-8 animate-fade-in text-slate-100 font-sans">
      {/* Header */}
      <div className="border-b border-white/10 pb-4 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-serif text-white flex items-center gap-2">
            <BarChart3 className="h-6 w-6 text-gold-500" />
            <span>Management Analytical Reports</span>
          </h2>
          <p className="text-xs text-slate-400 font-light mt-1">Compile logs, filter by properties, and export spreadsheets.</p>
        </div>
        <button
          onClick={handleDownloadCSV}
          disabled={filteredData.length === 0}
          className="bg-gradient-to-r from-gold-600 to-gold-500 text-slate-950 px-4 py-2.5 rounded-xl text-xs uppercase font-extrabold tracking-wider hover:opacity-90 transition-all flex items-center justify-center gap-2 disabled:opacity-40"
        >
          <Download className="h-4 w-4" />
          <span>Export to CSV</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white/[0.02] border border-white/5 p-6 rounded-xl space-y-2">
          <TrendingUp className="h-5 w-5 text-emerald-400" />
          <p className="text-xs text-slate-500 uppercase tracking-wider">Average Daily Rate (ADR)</p>
          <p className="text-xl font-serif font-bold text-white">${averageBooking}</p>
        </div>

        <div className="bg-white/[0.02] border border-white/5 p-6 rounded-xl space-y-2">
          <DollarSign className="h-5 w-5 text-gold-500" />
          <p className="text-xs text-slate-500 uppercase tracking-wider">Lodging Revenue</p>
          <p className="text-xl font-serif font-bold text-white">${totalRev}</p>
        </div>

        <div className="bg-white/[0.02] border border-white/5 p-6 rounded-xl space-y-2">
          <Activity className="h-5 w-5 text-blue-400" />
          <p className="text-xs text-slate-500 uppercase tracking-wider">Occupancy Performance</p>
          <p className="text-xl font-serif font-bold text-white">{occupancyRate}%</p>
        </div>
      </div>

      {/* Filters Form */}
      <div className="bg-white/[0.01] border border-white/5 p-5 rounded-xl space-y-4">
        <h4 className="text-xs font-serif font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
          <Filter className="h-3.5 w-3.5 text-gold-500" />
          <span>Reports Generator Filters</span>
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 text-xs">
          {/* Report Type */}
          <div className="space-y-1">
            <label className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Report Source</label>
            <select
              value={reportType}
              onChange={(e) => {
                setReportType(e.target.value);
                setStatusFilter('all');
                setCategoryFilter('all');
              }}
              className="w-full bg-navy-950 border border-white/10 rounded-xl px-3 py-2 text-slate-300 focus:outline-none focus:border-gold-500"
            >
              <option value="bookings">Bookings Report</option>
              <option value="payments">Payments Report</option>
              <option value="employees">Employee Register</option>
              <option value="maintenance">Maintenance Logs</option>
            </select>
          </div>

          {/* Start Date */}
          <div className="space-y-1">
            <label className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Start Date</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full bg-navy-950 border border-white/10 rounded-xl px-3 py-2 text-slate-300 focus:outline-none focus:border-gold-500"
            />
          </div>

          {/* End Date */}
          <div className="space-y-1">
            <label className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">End Date</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full bg-navy-950 border border-white/10 rounded-xl px-3 py-2 text-slate-300 focus:outline-none focus:border-gold-500"
            />
          </div>

          {/* Status Filter */}
          <div className="space-y-1">
            <label className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Status</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full bg-navy-950 border border-white/10 rounded-xl px-3 py-2 text-slate-300 focus:outline-none focus:border-gold-500"
            >
              <option value="all">All Statuses</option>
              {reportType === 'bookings' && (
                <>
                  <option value="confirmed">Confirmed</option>
                  <option value="cancelled">Cancelled</option>
                  <option value="checked-in">Checked-In</option>
                  <option value="checked-out">Checked-Out</option>
                </>
              )}
              {reportType === 'payments' && (
                <>
                  <option value="paid">Paid</option>
                  <option value="pending">Pending</option>
                  <option value="refunded">Refunded</option>
                </>
              )}
              {reportType === 'employees' && (
                <>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </>
              )}
              {reportType === 'maintenance' && (
                <>
                  <option value="pending">Pending</option>
                  <option value="completed">Completed</option>
                  <option value="in progress">In Progress</option>
                </>
              )}
            </select>
          </div>

          {/* Category Filter */}
          <div className="space-y-1">
            <label className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Category</label>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full bg-navy-950 border border-white/10 rounded-xl px-3 py-2 text-slate-300 focus:outline-none focus:border-gold-500"
            >
              <option value="all">All Categories</option>
              {reportType === 'bookings' && (
                <>
                  <option value="standard room">Standard Room</option>
                  <option value="deluxe room">Deluxe Room</option>
                  <option value="suite room">Suite Room</option>
                  <option value="luxury villa">Luxury Villa</option>
                </>
              )}
              {reportType === 'payments' && (
                <>
                  <option value="room booking">Room Booking</option>
                  <option value="room service dining">Dining Order</option>
                </>
              )}
              {reportType === 'employees' && (
                <>
                  <option value="manager">Manager</option>
                  <option value="receptionist">Receptionist</option>
                  <option value="housekeeping">Housekeeping</option>
                  <option value="restaurant">Restaurant Chef</option>
                  <option value="maintenance">Engineer</option>
                </>
              )}
              {reportType === 'maintenance' && (
                <>
                  <option value="plumbing">Plumbing</option>
                  <option value="electrical">Electrical</option>
                  <option value="hvac">HVAC/AC</option>
                  <option value="carpentry">Carpentry</option>
                </>
              )}
            </select>
          </div>
        </div>
      </div>

      {/* Reports Live Preview */}
      <div className="space-y-4">
        <div className="flex justify-between items-center border-b border-white/5 pb-2">
          <h3 className="text-sm font-serif font-bold text-slate-300">Live Preview ({filteredData.length} records)</h3>
        </div>
        
        {filteredData.length === 0 ? (
          <div className="text-center py-12 text-slate-500 text-xs font-light">
            No records matched the selected filter parameters.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-[10px] text-slate-500 uppercase tracking-wider font-bold">
                  {reportType === 'bookings' && (
                    <>
                      <th className="py-2.5">ID</th>
                      <th className="py-2.5">Guest</th>
                      <th className="py-2.5">Room</th>
                      <th className="py-2.5">Dates</th>
                      <th className="py-2.5">Total</th>
                      <th className="py-2.5">Status</th>
                    </>
                  )}
                  {reportType === 'payments' && (
                    <>
                      <th className="py-2.5">Ref ID</th>
                      <th className="py-2.5">Date</th>
                      <th className="py-2.5">Amount</th>
                      <th className="py-2.5">Category</th>
                      <th className="py-2.5">Status</th>
                    </>
                  )}
                  {reportType === 'employees' && (
                    <>
                      <th className="py-2.5">ID</th>
                      <th className="py-2.5">Full Name</th>
                      <th className="py-2.5">Email</th>
                      <th className="py-2.5">Role</th>
                      <th className="py-2.5">Status</th>
                    </>
                  )}
                  {reportType === 'maintenance' && (
                    <>
                      <th className="py-2.5">ID</th>
                      <th className="py-2.5">Room</th>
                      <th className="py-2.5">Description</th>
                      <th className="py-2.5">Priority</th>
                      <th className="py-2.5">Status</th>
                    </>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-xs text-slate-400">
                {filteredData.slice(0, 10).map((row, idx) => (
                  <tr key={idx}>
                    {reportType === 'bookings' && (
                      <>
                        <td className="py-3 font-semibold text-white">{row.bookingId}</td>
                        <td className="py-3">{row.customerName}</td>
                        <td className="py-3">{row.roomNumber} ({row.roomType})</td>
                        <td className="py-3 text-[11px]">{row.checkInDate} to {row.checkOutDate}</td>
                        <td className="py-3 text-gold-400 font-bold">${row.totalAmount}</td>
                        <td className="py-3">
                          <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                            row.bookingStatus === 'Cancelled' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                          }`}>{row.bookingStatus}</span>
                        </td>
                      </>
                    )}
                    {reportType === 'payments' && (
                      <>
                        <td className="py-3 font-semibold text-white">{row.id}</td>
                        <td className="py-3">{row.date}</td>
                        <td className="py-3 text-emerald-400 font-bold">${row.amount}</td>
                        <td className="py-3">{row.type}</td>
                        <td className="py-3">
                          <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">{row.status}</span>
                        </td>
                      </>
                    )}
                    {reportType === 'employees' && (
                      <>
                        <td className="py-3 font-semibold text-white">{row.uid}</td>
                        <td className="py-3 text-white">{row.fullName}</td>
                        <td className="py-3">{row.email}</td>
                        <td className="py-3 capitalize">{row.role}</td>
                        <td className="py-3">
                          <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                            row.isActive ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-slate-500/10 text-slate-400 border border-slate-500/20'
                          }`}>{row.isActive ? 'Active' : 'Suspended'}</span>
                        </td>
                      </>
                    )}
                    {reportType === 'maintenance' && (
                      <>
                        <td className="py-3 font-semibold text-white">{row.id}</td>
                        <td className="py-3 text-white">Suite {row.roomNumber}</td>
                        <td className="py-3 truncate max-w-xs">{row.description}</td>
                        <td className="py-3 capitalize">{row.urgency}</td>
                        <td className="py-3">
                          <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                            row.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                          }`}>{row.status}</span>
                        </td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredData.length > 10 && (
              <p className="text-[10px] text-slate-500 italic mt-3 text-right">Showing first 10 records. Click "Export to CSV" to download all {filteredData.length} records.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
