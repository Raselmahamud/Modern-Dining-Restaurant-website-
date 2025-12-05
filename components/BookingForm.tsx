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
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-4xl overflow-hidden animate-fade-in-up flex flex-col md:flex-row max-h-[90vh]">
        
        {/* Decorative Side Panel (Desktop only) */}
        <div className="hidden md:block w-1/3 bg-gray-900 relative">
            <img 
                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974&auto=format&fit=crop" 
                alt="Restaurant Interior" 
                className="absolute inset-0 w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-black/90" />
            <div className="relative z-10 p-8 h-full flex flex-col justify-between text-white">
                <div>
                    <h2 className="text-3xl font-serif font-bold text-primary mb-2">Swaad</h2>
                    <p className="text-gray-300 text-sm">Experience the finest dining.</p>
                </div>
                <div className="space-y-6">
                    <div>
                        <h4 className="font-bold text-amber-500 mb-1">Opening Hours</h4>
                        <p className="text-sm text-gray-300">Mon-Sun: 11am - 11pm</p>
                    </div>
                    <div>
                         <h4 className="font-bold text-amber-500 mb-1">Contact</h4>
                         <p className="text-sm text-gray-300">+1 (555) 123-4567</p>
                    </div>
                </div>
            </div>
        </div>

        {/* Form Container */}
        <div className="flex-1 overflow-y-auto">
            {!submitted ? (
            <div className="p-6 sm:p-8 md:p-10">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h2 className="text-3xl font-serif font-bold text-gray-900">Book a Table</h2>
                        <p className="text-gray-500 mt-1">We look forward to hosting you.</p>
                    </div>
                    <button 
                        onClick={onClose} 
                        className="p-2 rounded-full hover:bg-gray-100 text-gray-500 transition-colors"
                    >
                        <X size={24} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Date & Time Group */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Date</label>
                    <div className="relative group">
                        <Calendar className="absolute left-4 top-3.5 text-primary group-focus-within:text-primary transition-colors" size={20} />
                        <input
                        type="date"
                        required
                        className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-medium text-gray-700"
                        value={details.date}
                        onChange={(e) => setDetails({ ...details, date: e.target.value })}
                        />
                    </div>
                    </div>
                    <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Time</label>
                    <div className="relative group">
                        <Clock className="absolute left-4 top-3.5 text-primary group-focus-within:text-primary transition-colors" size={20} />
                        <input
                        type="time"
                        required
                        className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-medium text-gray-700"
                        value={details.time}
                        onChange={(e) => setDetails({ ...details, time: e.target.value })}
                        />
                    </div>
                    </div>
                </div>

                {/* Guests */}
                <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Number of Guests</label>
                    <div className="relative">
                        <div className="flex gap-2 overflow-x-auto pb-2 hide-scrollbar">
                            {[2, 3, 4, 5, 6, 8, 10].map(num => (
                                <button
                                    key={num}
                                    type="button"
                                    onClick={() => setDetails({ ...details, guests: num })}
                                    className={`flex-shrink-0 w-12 h-12 rounded-xl border-2 flex items-center justify-center font-bold transition-all ${
                                        details.guests === num 
                                        ? 'border-primary bg-primary text-white shadow-lg shadow-primary/30 transform scale-105' 
                                        : 'border-gray-200 text-gray-600 hover:border-primary/50 hover:text-primary'
                                    }`}
                                >
                                    {num}
                                </button>
                            ))}
                            <div className="relative flex-1 min-w-[100px]">
                                <select 
                                    className="w-full h-12 pl-3 pr-8 rounded-xl border-2 border-gray-200 bg-transparent focus:border-primary outline-none text-gray-700 font-medium appearance-none"
                                    value={details.guests}
                                    onChange={(e) => setDetails({ ...details, guests: parseInt(e.target.value) })}
                                >
                                    <option value="" disabled>More</option>
                                    {[1, 7, 9, 11, 12, 13, 14, 15].map(n => <option key={n} value={n}>{n}</option>)}
                                </select>
                                <Users className="absolute right-3 top-3.5 text-gray-400 pointer-events-none" size={16} />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="h-px bg-gray-100 my-4" />

                {/* Personal Info */}
                <div className="space-y-5">
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Full Name</label>
                        <div className="relative group">
                            <User className="absolute left-4 top-3.5 text-gray-400 group-focus-within:text-primary transition-colors" size={20} />
                            <input
                                type="text"
                                required
                                placeholder="e.g. Robert Smith"
                                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                                value={details.name}
                                onChange={(e) => setDetails({ ...details, name: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700">Phone Number</label>
                            <div className="relative group">
                                <Phone className="absolute left-4 top-3.5 text-gray-400 group-focus-within:text-primary transition-colors" size={20} />
                                <input
                                type="tel"
                                required
                                placeholder="+1 (555) 000-0000"
                                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                                value={details.phone}
                                onChange={(e) => setDetails({ ...details, phone: e.target.value })}
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700">Email Address</label>
                            <div className="relative group">
                                <Mail className="absolute left-4 top-3.5 text-gray-400 group-focus-within:text-primary transition-colors" size={20} />
                                <input
                                type="email"
                                required
                                placeholder="robert@example.com"
                                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                                value={details.email}
                                onChange={(e) => setDetails({ ...details, email: e.target.value })}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <button 
                    type="submit" 
                    className="w-full py-4 bg-primary text-white rounded-xl font-bold text-lg shadow-lg shadow-amber-500/30 hover:bg-amber-700 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2 mt-4"
                >
                    Confirm Reservation
                </button>
                </form>
            </div>
            ) : (
            <div className="h-full flex flex-col items-center justify-center p-12 text-center animate-fade-in relative overflow-hidden">
                <div className="absolute inset-0 bg-white z-0" />
                <div className="relative z-10 flex flex-col items-center">
                    <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-8 shadow-inner animate-bounce">
                         <CheckCircle size={48} strokeWidth={3} />
                    </div>
                    <h3 className="text-3xl font-serif font-bold text-gray-900 mb-4">Reservation Confirmed!</h3>
                    <p className="text-gray-500 max-w-xs mx-auto mb-8 text-lg">
                    We've saved a table for <span className="font-bold text-gray-900">{details.guests} people</span> on <span className="font-bold text-gray-900">{details.date}</span> at <span className="font-bold text-gray-900">{details.time}</span>.
                    </p>
                    <div className="bg-gray-50 p-6 rounded-2xl w-full max-w-sm border border-gray-100 mb-8">
                         <div className="flex items-center gap-3 mb-2">
                            <User size={18} className="text-gray-400"/>
                            <span className="font-medium">{details.name}</span>
                         </div>
                         <div className="flex items-center gap-3">
                            <Mail size={18} className="text-gray-400"/>
                            <span className="font-medium">{details.email}</span>
                         </div>
                    </div>
                    <button
                    onClick={onClose}
                    className="px-10 py-3 bg-gray-900 text-white rounded-full font-bold hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl"
                    >
                    Done
                    </button>
                </div>
            </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default BookingForm;