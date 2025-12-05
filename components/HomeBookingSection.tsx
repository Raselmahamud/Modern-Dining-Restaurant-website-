import React, { useState } from 'react';
import { Calendar, Clock, Users, User, Phone, ArrowRight, CheckCircle } from 'lucide-react';

const HomeBookingSection: React.FC = () => {
    const [submitted, setSubmitted] = useState(false);
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [guests, setGuests] = useState('2');
    const [phone, setPhone] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);
    };

    return (
        <section className="relative py-20 overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 z-0">
                <img 
                    src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2069&auto=format&fit=crop" 
                    alt="Dark Restaurant Ambience" 
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gray-900/90"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    
                    {/* Text Side */}
                    <div className="flex-1 text-white space-y-6 text-center lg:text-left">
                        <h2 className="text-base text-primary font-bold tracking-wide uppercase">Reservations</h2>
                        <h3 className="text-4xl md:text-5xl font-serif font-bold leading-tight">
                            Book Your Table<br/>For A <span className="text-primary">Royal Experience</span>
                        </h3>
                        <p className="text-gray-300 text-lg leading-relaxed max-w-xl mx-auto lg:mx-0">
                            Avoid the wait and secure your spot at Swaad. Whether it's a romantic dinner or a family gathering, we are ready to serve you.
                        </p>
                        <div className="flex flex-wrap justify-center lg:justify-start gap-4 text-sm text-gray-400 font-medium">
                            <span className="flex items-center gap-2"><CheckCircle size={16} className="text-primary"/> Instant Confirmation</span>
                            <span className="flex items-center gap-2"><CheckCircle size={16} className="text-primary"/> No Booking Fees</span>
                            <span className="flex items-center gap-2"><CheckCircle size={16} className="text-primary"/> 24/7 Support</span>
                        </div>
                    </div>

                    {/* Form Side */}
                    <div className="w-full lg:w-auto bg-white rounded-3xl p-8 shadow-2xl min-w-[350px] md:min-w-[450px]">
                        {!submitted ? (
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <h4 className="text-2xl font-serif font-bold text-gray-900 mb-6 text-center">Find a Table</h4>
                                
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-gray-500 uppercase">Date & Time</label>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="relative">
                                            <Calendar className="absolute left-3 top-3 text-primary" size={18} />
                                            <input 
                                                type="date" 
                                                required 
                                                className="w-full pl-10 pr-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                                                value={date}
                                                onChange={(e) => setDate(e.target.value)}
                                            />
                                        </div>
                                        <div className="relative">
                                            <Clock className="absolute left-3 top-3 text-primary" size={18} />
                                            <input 
                                                type="time" 
                                                required
                                                className="w-full pl-10 pr-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                                                value={time}
                                                onChange={(e) => setTime(e.target.value)}
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-gray-500 uppercase">Guests</label>
                                    <div className="relative">
                                        <Users className="absolute left-3 top-3 text-primary" size={18} />
                                        <select 
                                            className="w-full pl-10 pr-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none appearance-none"
                                            value={guests}
                                            onChange={(e) => setGuests(e.target.value)}
                                        >
                                            <option value="1">1 Person</option>
                                            <option value="2">2 People</option>
                                            <option value="3">3 People</option>
                                            <option value="4">4 People</option>
                                            <option value="5">5 People</option>
                                            <option value="6">6+ People</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-gray-500 uppercase">Contact</label>
                                    <div className="relative">
                                        <Phone className="absolute left-3 top-3 text-primary" size={18} />
                                        <input 
                                            type="tel" 
                                            placeholder="Phone Number"
                                            required
                                            className="w-full pl-10 pr-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                                            value={phone}
                                            onChange={(e) => setPhone(e.target.value)}
                                        />
                                    </div>
                                </div>

                                <button type="submit" className="w-full bg-primary text-white font-bold py-3.5 rounded-xl hover:bg-amber-700 transition-colors shadow-lg shadow-amber-500/30 flex items-center justify-center gap-2">
                                    Confirm Booking <ArrowRight size={18} />
                                </button>
                            </form>
                        ) : (
                            <div className="py-12 flex flex-col items-center text-center animate-fade-in">
                                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                                    <CheckCircle size={32} />
                                </div>
                                <h4 className="text-2xl font-serif font-bold text-gray-900 mb-2">Request Sent!</h4>
                                <p className="text-gray-500 text-sm">We will contact you shortly to confirm your table.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HomeBookingSection;