import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import { bookingService } from '../services/bookingService';
import CustomerNavbar from '../components/CustomerNavbar';
import { CreditCard, CheckCircle2, QrCode, Building, Receipt, ArrowRight, Loader2, Sparkles } from 'lucide-react';

export default function Payment() {
  const navigate = useNavigate();
  const location = useLocation();
  const { accessToken } = useAuth();
  
  const queryParams = new URLSearchParams(location.search);
  const bookingId = queryParams.get('bookingId') || '';

  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Card details mock state
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');

  useEffect(() => {
    const fetchBookingDetails = async () => {
      if (!bookingId) {
        setErrorMsg('No booking specified.');
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
        // Call the getBookingById endpoint
        const response = await fetch(`/api/bookings/${bookingId}`, {
          headers: {
            'Authorization': `Bearer ${accessToken}`
          }
        });
        const json = await response.json();
        if (json.success) {
          setBooking(json.data.booking);
        } else {
          setErrorMsg(json.message || 'Failed to fetch booking details.');
        }
      } catch (err) {
        setErrorMsg('Error connecting to backend services.');
      } finally {
        setLoading(false);
      }
    };

    if (accessToken && bookingId) {
      fetchBookingDetails();
    }
  }, [accessToken, bookingId]);

  const handlePay = (e) => {
    e.preventDefault();
    setSubmitting(true);
    
    // Simulate transaction delay
    setTimeout(() => {
      setSubmitting(false);
      setPaymentSuccess(true);
    }, 1500);
  };

  const handlePrintInvoice = () => {
    if (booking) {
      bookingService.downloadInvoice(booking);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-navy-950 text-slate-100 flex flex-col justify-center items-center space-y-4 font-sans">
        <Loader2 className="h-10 w-10 text-gold-500 animate-spin" />
        <p className="text-xs text-gold-500 font-serif tracking-widest uppercase">Fetching Checkout Details...</p>
      </div>
    );
  }

  if (errorMsg || !booking) {
    return (
      <div className="min-h-screen bg-navy-950 text-slate-100 font-sans">
        <CustomerNavbar />
        <div className="max-w-xl mx-auto pt-24 text-center space-y-4">
          <p className="text-slate-400 font-serif text-lg">{errorMsg || 'Booking reservation not found.'}</p>
          <Link to="/customer/search-rooms" className="text-gold-400 hover:text-gold-300 text-xs font-bold uppercase tracking-wider underline">
            Back to Room Browser
          </Link>
        </div>
      </div>
    );
  }

  const tax = Math.round(booking.totalAmount * 0.12 * 100) / 100;
  const base = booking.totalAmount - tax;

  return (
    <div className="min-h-screen bg-navy-950 text-slate-100 font-sans pb-12">
      <CustomerNavbar />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 animate-fade-in">
        {paymentSuccess ? (
          /* Payment Success Layout screen */
          <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-white/10 bg-gradient-to-b from-navy-900 to-navy-950 max-w-xl mx-auto text-center space-y-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none"></div>
            
            <div className="flex justify-center">
              <div className="bg-emerald-500/10 border border-emerald-500/20 p-5 rounded-full text-emerald-400 relative">
                <CheckCircle2 className="h-16 w-16" />
                <Sparkles className="h-6 w-6 text-gold-400 absolute -top-1 -right-1 animate-bounce" />
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-400">Transaction Successful</span>
              <h1 className="text-2xl sm:text-3xl font-serif font-extrabold text-white">Payment Confirmed</h1>
              <p className="text-xs text-slate-400 font-light max-w-md mx-auto leading-relaxed">
                Thank you for choosing Grand Sierra Resort. Your booking has been secured. A confirmation email with details has been dispatched.
              </p>
            </div>

            <div className="bg-white/5 border border-white/5 p-4 rounded-xl space-y-3 text-xs text-left">
              <div className="flex justify-between">
                <span className="text-slate-400">Booking ID:</span>
                <span className="font-mono font-bold text-gold-400 uppercase">{booking.bookingId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Room Category:</span>
                <span className="font-semibold text-slate-200">{booking.roomType} (Room {booking.roomNumber})</span>
              </div>
              <div className="flex justify-between border-t border-white/5 pt-2 font-bold text-sm">
                <span className="text-white">Amount Settled:</span>
                <span className="text-gold-400">$${booking.totalAmount}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={handlePrintInvoice}
                className="flex items-center justify-center gap-2 border border-white/10 hover:border-gold-500/40 text-slate-300 hover:text-gold-400 bg-white/[0.01] py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300"
              >
                <Receipt className="h-4 w-4" />
                <span>Invoice PDF</span>
              </button>
              <Link
                to="/customer/dashboard"
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-gold-600 to-gold-500 text-slate-950 py-3.5 rounded-xl text-xs uppercase font-extrabold tracking-wider hover:opacity-90 transition-all duration-300"
              >
                <span>Dashboard</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        ) : (
          /* Payment Form Layout screen */
          <div className="space-y-8">
            <div className="space-y-1">
              <h1 className="text-3xl font-serif font-extrabold text-white">Settle Resort Charges</h1>
              <p className="text-xs text-slate-400 font-light">Choose your preferred settlement method to complete your reservation.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Payment Select Form */}
              <div className="md:col-span-2 glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 bg-navy-900/30 space-y-6">
                <h2 className="text-lg font-serif font-bold text-white border-b border-white/5 pb-3">Payment Methods</h2>

                {/* Mode Selector */}
                <div className="grid grid-cols-3 gap-3">
                  <button
                    onClick={() => setPaymentMethod('card')}
                    className={`flex flex-col items-center justify-center gap-2 p-4 rounded-xl border text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                      paymentMethod === 'card' 
                        ? 'border-gold-500 bg-gold-500/10 text-gold-400' 
                        : 'border-white/10 hover:border-white/20 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <CreditCard className="h-5 w-5" />
                    <span className="text-[9px]">Credit/Debit</span>
                  </button>

                  <button
                    onClick={() => setPaymentMethod('upi')}
                    className={`flex flex-col items-center justify-center gap-2 p-4 rounded-xl border text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                      paymentMethod === 'upi' 
                        ? 'border-gold-500 bg-gold-500/10 text-gold-400' 
                        : 'border-white/10 hover:border-white/20 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <QrCode className="h-5 w-5" />
                    <span className="text-[9px]">UPI</span>
                  </button>

                  <button
                    onClick={() => setPaymentMethod('netbank')}
                    className={`flex flex-col items-center justify-center gap-2 p-4 rounded-xl border text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                      paymentMethod === 'netbank' 
                        ? 'border-gold-500 bg-gold-500/10 text-gold-400' 
                        : 'border-white/10 hover:border-white/20 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Building className="h-5 w-5" />
                    <span className="text-[9px]">Net Banking</span>
                  </button>
                </div>

                {/* Sub Forms */}
                <form onSubmit={handlePay} className="space-y-5 text-xs pt-4">
                  {paymentMethod === 'card' && (
                    <div className="space-y-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Cardholder Name</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. John Doe"
                          className="w-full bg-navy-950 border border-white/10 rounded-xl px-3.5 py-3 text-slate-200 focus:outline-none focus:border-gold-500 transition-colors"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Card Number</label>
                        <input
                          type="text"
                          required
                          maxLength="19"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, '').replace(/(\d{4})/g, '$1 ').trim())}
                          placeholder="XXXX XXXX XXXX XXXX"
                          className="w-full bg-navy-950 border border-white/10 rounded-xl px-3.5 py-3 text-slate-200 focus:outline-none focus:border-gold-500 transition-colors"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Expiry Date</label>
                          <input
                            type="text"
                            required
                            maxLength="5"
                            value={expiry}
                            onChange={(e) => setExpiry(e.target.value.replace(/\D/g, '').replace(/(\d{2})/g, '$1/').replace(/\/$/, ''))}
                            placeholder="MM/YY"
                            className="w-full bg-navy-950 border border-white/10 rounded-xl px-3.5 py-3 text-slate-200 focus:outline-none focus:border-gold-500 transition-colors"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400">CVV</label>
                          <input
                            type="password"
                            required
                            maxLength="3"
                            value={cvv}
                            onChange={(e) => setCvv(e.target.value.replace(/\D/g, ''))}
                            placeholder="***"
                            className="w-full bg-navy-950 border border-white/10 rounded-xl px-3.5 py-3 text-slate-200 focus:outline-none focus:border-gold-500 transition-colors"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {paymentMethod === 'upi' && (
                    <div className="space-y-4">
                      <div className="bg-white/5 border border-white/5 p-5 rounded-2xl flex flex-col items-center justify-center space-y-3">
                        <QrCode className="h-32 w-32 text-slate-300" />
                        <p className="text-[10px] text-slate-400 text-center uppercase tracking-wider">Scan Qr code to settle charges via UPI app</p>
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400">UPI ID / VPA</label>
                        <input
                          type="text"
                          placeholder="e.g. john@upi"
                          className="w-full bg-navy-950 border border-white/10 rounded-xl px-3.5 py-3 text-slate-200 focus:outline-none focus:border-gold-500 transition-colors"
                        />
                      </div>
                    </div>
                  )}

                  {paymentMethod === 'netbank' && (
                    <div className="space-y-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Select Bank</label>
                        <select className="w-full bg-navy-950 border border-white/10 rounded-xl px-3.5 py-3 text-slate-200 focus:outline-none focus:border-gold-500 transition-colors">
                          <option>Chase Bank</option>
                          <option>Bank of America</option>
                          <option>Wells Fargo</option>
                          <option>CitiBank</option>
                          <option>Capital One</option>
                        </select>
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-gold-600 to-gold-500 text-slate-950 py-4 rounded-xl text-xs uppercase font-extrabold tracking-wider hover:opacity-90 hover:shadow-[0_0_15px_rgba(217,119,6,0.2)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed mt-6"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Authorizing Transaction...</span>
                      </>
                    ) : (
                      <span>Complete Payment ($${booking.totalAmount})</span>
                    )}
                  </button>
                </form>
              </div>

              {/* Booking Summary Column */}
              <div className="md:col-span-1 space-y-6">
                <div className="glass-panel p-6 rounded-2xl border border-white/10 bg-navy-900/30 space-y-4">
                  <h3 className="text-sm font-serif font-bold text-white border-b border-white/5 pb-2 uppercase tracking-wider">Checkout Summary</h3>
                  
                  <div className="space-y-2.5 text-xs">
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 block mb-0.5">Booking Reference</span>
                      <span className="font-mono font-bold text-gold-400 uppercase">{booking.bookingId}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 block mb-0.5">Room & Type</span>
                      <span className="font-semibold text-slate-200">Room {booking.roomNumber} - {booking.roomType}</span>
                    </div>
                  </div>

                  <div className="space-y-2.5 pt-3 border-t border-white/5 text-[11px]">
                    <div className="flex justify-between text-slate-400">
                      <span>Stay Subtotal:</span>
                      <span>$${base.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>Resort Tax (12%):</span>
                      <span>$${tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between font-bold text-xs text-white border-t border-white/5 pt-2">
                      <span>Total Amount:</span>
                      <span className="text-gold-400">$${booking.totalAmount.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
