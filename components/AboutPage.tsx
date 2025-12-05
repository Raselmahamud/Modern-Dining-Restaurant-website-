import React from 'react';
import { Award, Users, Heart, Clock, ChevronRight } from 'lucide-react';

const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <img 
            src="https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=2070&auto=format&fit=crop" 
            alt="Restaurant Interior" 
            className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto animate-fade-in-up">
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6">Our Story</h1>
            <p className="text-xl md:text-2xl font-light text-gray-200">
                A journey of flavors, tradition, and passion for authentic Indian cuisine.
            </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        
        {/* Origin Story */}
        <div className="flex flex-col md:flex-row gap-16 items-center mb-24">
            <div className="w-full md:w-1/2 relative">
                <div className="absolute top-4 left-4 w-full h-full border-2 border-primary rounded-2xl z-0 transform translate-x-4 translate-y-4"></div>
                <img 
                    src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?q=80&w=2070&auto=format&fit=crop" 
                    alt="Chefs Cooking" 
                    className="w-full h-auto rounded-2xl shadow-xl relative z-10"
                />
            </div>
            <div className="w-full md:w-1/2 space-y-6">
                <h4 className="text-primary font-bold uppercase tracking-widest text-sm">Since 1998</h4>
                <h2 className="text-4xl font-serif font-bold text-gray-900">Tradition Meets Modernity</h2>
                <p className="text-gray-600 leading-relaxed text-lg">
                    Swaad began as a humble family kitchen with a simple mission: to share the authentic recipes passed down through generations of our family. What started in a small corner of the city has grown into a beloved culinary destination.
                </p>
                <p className="text-gray-600 leading-relaxed text-lg">
                    We believe that food is not just about sustenance, but about creating memories. Every spice is hand-picked, every sauce is slow-cooked, and every dish is served with the warmth of Indian hospitality.
                </p>
                <div className="pt-4">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/e/e4/Signature_sample.svg" alt="Signature" className="h-12 opacity-60" />
                    <p className="text-sm font-bold text-gray-500 mt-2">Head Chef & Founder</p>
                </div>
            </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-24 bg-gray-900 rounded-3xl p-12 text-white">
            <div className="text-center space-y-2">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                    <Clock size={24} />
                </div>
                <h3 className="text-4xl font-bold font-serif">25+</h3>
                <p className="text-gray-400 text-sm uppercase tracking-wide">Years of Service</p>
            </div>
            <div className="text-center space-y-2">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                    <Users size={24} />
                </div>
                <h3 className="text-4xl font-bold font-serif">50k+</h3>
                <p className="text-gray-400 text-sm uppercase tracking-wide">Happy Customers</p>
            </div>
            <div className="text-center space-y-2">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                    <Award size={24} />
                </div>
                <h3 className="text-4xl font-bold font-serif">15</h3>
                <p className="text-gray-400 text-sm uppercase tracking-wide">Culinary Awards</p>
            </div>
            <div className="text-center space-y-2">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                    <Heart size={24} />
                </div>
                <h3 className="text-4xl font-bold font-serif">100%</h3>
                <p className="text-gray-400 text-sm uppercase tracking-wide">Passion</p>
            </div>
        </div>

        {/* Values */}
        <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-serif font-bold text-gray-900 mb-6">Our Core Values</h2>
            <p className="text-gray-500 text-lg">We don't just serve food; we serve an experience rooted in these three pillars.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
                {
                    title: "Authenticity",
                    desc: "We stay true to the roots of Indian cuisine, using traditional cooking methods and original recipes.",
                    image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?q=80&w=1035&auto=format&fit=crop"
                },
                {
                    title: "Quality",
                    desc: "From farm-fresh vegetables to premium cuts of meat, we never compromise on the quality of our ingredients.",
                    image: "https://images.unsplash.com/photo-1606914501449-b71ff9b7405e?q=80&w=987&auto=format&fit=crop"
                },
                {
                    title: "Hospitality",
                    desc: "Atithi Devo Bhava - 'The guest is equivalent to God'. Serving you with warmth is our highest honor.",
                    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=2070&auto=format&fit=crop"
                }
            ].map((value, idx) => (
                <div key={idx} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group">
                    <div className="h-64 overflow-hidden">
                        <img src={value.image} alt={value.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    </div>
                    <div className="p-8">
                        <h3 className="text-2xl font-serif font-bold text-gray-900 mb-4">{value.title}</h3>
                        <p className="text-gray-600 leading-relaxed">{value.desc}</p>
                    </div>
                </div>
            ))}
        </div>

      </div>
    </div>
  );
};

export default AboutPage;