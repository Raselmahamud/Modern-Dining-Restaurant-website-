import React, { useState } from 'react';
import { X, Calendar, Clock, Users, User, Phone, Mail, CheckCircle } from 'lucide-react';
import { BookingDetails } from '../types';

interface BookingFormProps {
  isOpen: boolean;
  onClose: () => void;
}

const BookingForm: React.FC<BookingFormProps> = ({ isOpen, onClose }) => {
  const [details, setDetails] = useState<BookingDetails>({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: 2,
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setSubmitted(true);
    }, 1000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-fade-in">
        {!submitted ? (
          <>
            <div className="bg-primary p-6 text-white flex justify-between items-start">
              <div>
                <h2 className="text-2xl font-serif font-bold">Book a Table</h2>
                <p className="text-amber-100 text-sm mt-1">Reserve your spot at Swaad</p>
              </div>
              <button onClick={onClose} className="text-white/80 hover:text-white">
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase">Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-2.5 text-gray-400" size={18} />
                    <input
                      type="date"
                      required
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
                      value={details.date}
                      onChange={(e) => setDetails({ ...details, date: e.target.value })}
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase">Time</label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-2.5 text-gray-400" size={18} />
                    <input
                      type="time"
                      required
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
                      value={details.time}
                      onChange={(e) => setDetails({ ...details, time: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase">Guests</label>
                <div className="relative">
                  <Users className="absolute left-3 top-2.5 text-gray-400" size={18} />
                  <select
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
                    value={details.guests}
                    onChange={(e) => setDetails({ ...details, guests: parseInt(e.target.value) })}
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, '9+'].map((num) => (
                      <option key={num} value={num}>{num} People</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-2.5 text-gray-400" size={18} />
                  <input
                    type="text"
                    required
                    placeholder="John Doe"
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
                    value={details.name}
                    onChange={(e) => setDetails({ ...details, name: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                 <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500 uppercase">Phone</label>
                    <div className="relative">
                        <Phone className="absolute left-3 top-2.5 text-gray-400" size={18} />
                        <input
                        type="tel"
                        required
                        placeholder="+1 234..."
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
                        value={details.phone}
                        onChange={(e) => setDetails({ ...details, phone: e.target.value })}
                        />
                    </div>
                 </div>
                 <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500 uppercase">Email</label>
                    <div className="relative">
                        <Mail className="absolute left-3 top-2.5 text-gray-400" size={18} />
                        <input
                        type="email"
                        required
                        placeholder="john@example.com"
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
                        value={details.email}
                        onChange={(e) => setDetails({ ...details, email: e.target.value })}
                        />
                    </div>
                 </div>
              </div>

              <button type="submit" className="w-full py-3 bg-gray-900 text-white rounded-lg font-bold hover:bg-gray-800 transition-colors mt-2">
                Confirm Reservation
              </button>
            </form>
          </>
        ) : (
          <div className="p-12 flex flex-col items-center text-center animate-fade-in">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
              <CheckCircle size={32} />
            </div>
            <h3 className="text-2xl font-serif font-bold text-gray-900 mb-2">Reservation Confirmed!</h3>
            <p className="text-gray-600 mb-6">
              Thank you, {details.name}. We have booked a table for {details.guests} people on {details.date} at {details.time}.
            </p>
            <button
              onClick={onClose}
              className="px-8 py-3 bg-primary text-white rounded-lg font-bold hover:bg-amber-700 transition-colors"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingForm;
