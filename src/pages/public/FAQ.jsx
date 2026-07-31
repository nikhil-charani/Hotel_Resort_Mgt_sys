import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      q: "What are the check-in and check-out times at Grand Sierra Resort?",
      a: "Our standard check-in is from 3:00 PM onwards, and check-out is before 12:00 PM. Early check-in or late check-out requests are subject to room availability and can be requested via our Front Desk or Concierge. In-room checkout is available via our customer dashboard."
    },
    {
      q: "Is airport shuttle service provided by the resort?",
      a: "Yes, we offer premium private Mercedes Benz chauffeur transfer services to and from the international airport. Please notify our Concierge at least 24 hours prior to your flight details to secure a booking."
    },
    {
      q: "Do you have parking facilities and what is the fee?",
      a: "Grand Sierra Resort provides complimentary 24-hour valet parking services for all staying guests in our secure underground private lot. Guests dining at L'Étoile or visiting the spa receive complimentary valet validation."
    },
    {
      q: "What is your cancellation and deposit policy?",
      a: "Cancellation policies vary depending on the package or rate chosen. For standard bookings, cancellations must be made 48 hours prior to arrival date to avoid a one-night room charge. Special holiday packages require a non-refundable deposit."
    },
    {
      q: "Are pets allowed in the guest suites or pool areas?",
      a: "We welcome dogs weighing up to 25 lbs in designated Pet-Friendly Deluxe rooms. A pet fee of $150 per stay is applicable. Pets are not permitted in dining rooms, spa, or main pool deck environments, with the exception of certified service animals."
    }
  ];

  return (
    <div className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
        <span className="text-xs uppercase tracking-widest text-gold-500 font-bold">Frequently Asked Questions</span>
        <h1 className="text-4xl font-serif text-white">Guest Information</h1>
        <div className="w-12 h-0.5 bg-gold-500 mx-auto"></div>
        <p className="text-slate-400 text-xs font-light">
          Everything you need to know about your luxury retreat. Contact our front desk if you need further assistance.
        </p>
      </div>

      {/* Accordions */}
      <div className="space-y-4">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div 
              key={index} 
              className="glass-card rounded-2xl border border-white/5 overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="w-full flex justify-between items-center p-6 text-left focus:outline-none"
              >
                <span className="font-serif text-base text-white pr-4">{faq.q}</span>
                {isOpen ? (
                  <ChevronUp className="h-5 w-5 text-gold-500 flex-shrink-0" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-slate-500 flex-shrink-0" />
                )}
              </button>

              {isOpen && (
                <div className="px-6 pb-6 pt-1 text-slate-400 text-xs leading-relaxed font-light border-t border-white/5 animate-fade-in">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="text-center mt-12">
        <p className="text-xs text-slate-500">
          Still have questions? Send a direct request to our concierge desk.
        </p>
      </div>
    </div>
  );
}
