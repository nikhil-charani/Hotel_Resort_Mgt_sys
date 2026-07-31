import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';

export default function ContactUs() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
        <span className="text-xs uppercase tracking-widest text-gold-500 font-bold">Connect With Us</span>
        <h1 className="text-4xl font-serif text-white">Concierge Desk</h1>
        <div className="w-12 h-0.5 bg-gold-500 mx-auto"></div>
        <p className="text-slate-400 text-xs font-light">
          Whether you need a bespoke room arrangement, dining reservations, or yacht logistics, our team is at your command.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Contact Info Cards */}
        <div className="lg:col-span-1 space-y-6">
          <div className="glass-card p-6 rounded-2xl border border-white/5 space-y-4">
            <MapPin className="h-6 w-6 text-gold-500" />
            <h3 className="text-base font-serif text-white">Resort Location</h3>
            <p className="text-xs text-slate-400 leading-relaxed font-light">
              777 Serene Heights Blvd,<br />
              Amalfi Coast, 84011 Italy
            </p>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-white/5 space-y-4">
            <Phone className="h-6 w-6 text-gold-500" />
            <h3 className="text-base font-serif text-white">Reservations</h3>
            <p className="text-xs text-slate-400 leading-relaxed font-light">
              Main Desk: +1 (555) 888-9900<br />
              Direct Concierge: +1 (555) 888-9901
            </p>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-white/5 space-y-4">
            <Mail className="h-6 w-6 text-gold-500" />
            <h3 className="text-base font-serif text-white">Inquiries</h3>
            <p className="text-xs text-slate-400 leading-relaxed font-light">
              Booking: concierge@grandsierraresort.com<br />
              Management: info@grandsierraresort.com
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2">
          <div className="glass-panel p-8 rounded-2xl border border-white/10 shadow-2xl">
            {submitted ? (
              <div className="bg-emerald-500/10 border border-emerald-500/20 p-8 rounded-xl text-center space-y-3 animate-fade-in">
                <CheckCircle2 className="h-10 w-10 text-emerald-400 mx-auto" />
                <h3 className="text-lg font-semibold text-white">Message Transmitted</h3>
                <p className="text-xs text-slate-400 max-w-sm mx-auto">
                  Your request has been successfully routed to our Concierge Team. We will respond within two hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-bold text-gold-400 uppercase tracking-widest mb-1.5">Your Name</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Lord Sterling"
                      className="glass-input w-full text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gold-400 uppercase tracking-widest mb-1.5">Email Address</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="sterling@example.com"
                      className="glass-input w-full text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gold-400 uppercase tracking-widest mb-1.5">Subject</label>
                  <input
                    type="text"
                    required
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="Penthouse Helicopter Charter Setup"
                    className="glass-input w-full text-xs"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gold-400 uppercase tracking-widest mb-1.5">Request Details</label>
                  <textarea
                    rows="4"
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Specify any dietary restrictions, valet pickup timing, or special butler requests..."
                    className="glass-input w-full text-xs"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="golden-solid-btn px-6 py-3 flex items-center justify-center gap-2 font-bold uppercase tracking-wider text-xs"
                >
                  <Send className="h-4.5 w-4.5" />
                  <span>Transmit Inquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
